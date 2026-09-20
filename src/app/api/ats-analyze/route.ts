import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAIFetchError } from "@google/generative-ai";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getGeminiModel } from "@/lib/ai/gemini";
import { runWithGeminiRetry } from "@/lib/ai/gemini-retry";
import { getAtsAnalyzePrompt } from "@/lib/ai/prompts/career-tools";
import { assertAiCredits, debitAiCredits } from "@/lib/ai/debit-credits";
import { checkRateLimit, getClientIp, rateLimitResponse } from "@/lib/rate-limit";
import { profileHasFeature } from "@/lib/subscription";
import { getAiCreditCost } from "@/lib/ai/credit-costs";

function parseJsonObject(text: string): Record<string, unknown> {
  const cleaned = text.replace(/```json|```/g, "").trim();
  try {
    return JSON.parse(cleaned) as Record<string, unknown>;
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("Failed to parse ATS analysis");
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
      return NextResponse.json({ error: "Please sign in to run ATS analysis." }, { status: 401 });
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("plan, plan_expires_at, free_tailors_used, free_tailors_limit")
      .eq("id", user.id)
      .single();

    if (!profile) {
      return NextResponse.json({ error: "Profile not found." }, { status: 404 });
    }

    if (!profileHasFeature(profile, "fullAtsFeedback")) {
      return NextResponse.json(
        {
          error: "Full ATS analysis requires an active Starter or Pro plan.",
          upgradeRequired: true,
          creditCost: getAiCreditCost("ats_analyze"),
        },
        { status: 403 }
      );
    }

    const creditGate = assertAiCredits(profile, "ats_analyze");
    if (!creditGate.ok) {
      return NextResponse.json(creditGate.body, { status: creditGate.status });
    }

    const body = (await request.json()) as {
      resumeText?: string;
      jobDescription?: string;
      jobTitle?: string;
      resumeId?: string;
    };

    let resumeText = body.resumeText?.trim() || "";
    if (!resumeText && body.resumeId) {
      const { data: resume } = await supabase
        .from("resumes")
        .select("raw_text, structured_data, title")
        .eq("id", body.resumeId)
        .eq("user_id", user.id)
        .single();
      if (resume?.raw_text) resumeText = resume.raw_text;
      else if (resume?.structured_data) resumeText = JSON.stringify(resume.structured_data, null, 2);
    }

    if (!resumeText) {
      return NextResponse.json({ error: "Resume text or resumeId is required." }, { status: 400 });
    }

    const limit = checkRateLimit(
      `ats:${user.id}:${getClientIp(request.headers)}`,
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
RESUME:
${resumeText}

${body.jobTitle ? `TARGET ROLE: ${body.jobTitle}` : ""}
${body.jobDescription ? `JOB DESCRIPTION:\n${body.jobDescription}` : "No job description provided."}

Return the ATS analysis JSON.`;

    const result = await runWithGeminiRetry(() =>
      model.generateContent([getAtsAnalyzePrompt(), userMessage])
    );
    const analysis = parseJsonObject(result.response.text());

    const debit = await debitAiCredits(user.id, profile, "ats_analyze", creditGate.cost);
    if (debit.error) {
      return NextResponse.json({ error: debit.error }, { status: 500 });
    }

    return NextResponse.json({
      analysis,
      creditCost: creditGate.cost,
      creditsRemaining: debit.creditsRemaining,
      creditsLimit: creditGate.limit,
      disclaimer:
        "ATS scores are estimates of structure and keyword alignment. They do not guarantee ATS acceptance, interviews, or job offers.",
    });
  } catch (error: unknown) {
    console.error("ATS analyze error:", error);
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
