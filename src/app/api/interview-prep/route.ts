import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAIFetchError } from "@google/generative-ai";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getGeminiModel } from "@/lib/ai/gemini";
import { runWithGeminiRetry } from "@/lib/ai/gemini-retry";
import { getInterviewPrepPrompt } from "@/lib/ai/prompts/career-tools";
import { assertAiCredits, debitAiCredits } from "@/lib/ai/debit-credits";
import { checkRateLimit, getClientIp, rateLimitResponse } from "@/lib/rate-limit";
import { hasActivePaidPlan } from "@/lib/subscription";
import { getAiCreditCost } from "@/lib/ai/credit-costs";

function parseJsonObject(text: string): Record<string, unknown> {
  const cleaned = text.replace(/```json|```/g, "").trim();
  try {
    return JSON.parse(cleaned) as Record<string, unknown>;
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("Failed to parse interview prep response");
    return JSON.parse(match[0]) as Record<string, unknown>;
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Please sign in for interview preparation." }, { status: 401 });
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("plan, plan_expires_at, free_tailors_used, free_tailors_limit")
      .eq("id", user.id)
      .single();

    if (!profile) {
      return NextResponse.json({ error: "Profile not found." }, { status: 404 });
    }

    // Interview prep is a Pro toolkit feature (Weekly / Monthly / equivalent paid).
    if (!hasActivePaidPlan(profile) || profile.plan === "starter") {
      return NextResponse.json(
        {
          error: "Interview preparation requires Weekly Pro or Monthly Pro.",
          upgradeRequired: true,
          creditCost: getAiCreditCost("interview_prep"),
        },
        { status: 403 }
      );
    }

    const creditGate = assertAiCredits(profile, "interview_prep");
    if (!creditGate.ok) {
      return NextResponse.json(creditGate.body, { status: creditGate.status });
    }

    const body = (await request.json()) as {
      jobTitle?: string;
      companyName?: string;
      jobDescription?: string;
      resumeText?: string;
      resumeId?: string;
    };

    if (!body.jobTitle?.trim()) {
      return NextResponse.json({ error: "Job title is required." }, { status: 400 });
    }

    let resumeText = body.resumeText?.trim() || "";
    if (!resumeText && body.resumeId) {
      const { data: resume } = await supabase
        .from("resumes")
        .select("raw_text, structured_data")
        .eq("id", body.resumeId)
        .eq("user_id", user.id)
        .single();
      if (resume?.raw_text) resumeText = resume.raw_text;
      else if (resume?.structured_data) resumeText = JSON.stringify(resume.structured_data, null, 2);
    }

    const limit = checkRateLimit(
      `interview:${user.id}:${getClientIp(request.headers)}`,
      20,
      60 * 60 * 1000
    );
    if (!limit.allowed) {
      return NextResponse.json(rateLimitResponse(limit.retryAfter), {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfter) },
      });
    }

    const model = getGeminiModel();
    const userMessage = `
TARGET ROLE: ${body.jobTitle}
COMPANY: ${body.companyName || "Not specified"}
${body.jobDescription ? `JOB DESCRIPTION:\n${body.jobDescription}` : ""}
${resumeText ? `CANDIDATE RESUME:\n${resumeText}` : "No resume provided."}

Return interview preparation JSON.`;

    const result = await runWithGeminiRetry(() =>
      model.generateContent([getInterviewPrepPrompt(), userMessage])
    );
    const prep = parseJsonObject(result.response.text());

    const debit = await debitAiCredits(user.id, profile, "interview_prep", creditGate.cost);
    if (debit.error) {
      return NextResponse.json({ error: debit.error }, { status: 500 });
    }

    return NextResponse.json({
      prep,
      creditCost: creditGate.cost,
      creditsRemaining: debit.creditsRemaining,
      creditsLimit: creditGate.limit,
      disclaimer:
        prep.disclaimer ||
        "Generated answers are practice frameworks, not claims about your real experience.",
    });
  } catch (error: unknown) {
    console.error("Interview prep error:", error);
    if (error instanceof GoogleGenerativeAIFetchError && error.status === 429) {
      return NextResponse.json(
        { error: "AI rate limit reached. Please wait a minute and try again." },
        { status: 429 }
      );
    }
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}
