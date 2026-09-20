import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAIFetchError } from "@google/generative-ai";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getGeminiModel } from "@/lib/ai/gemini";
import { runWithGeminiRetry } from "@/lib/ai/gemini-retry";
import { getStandaloneCoverLetterPrompt } from "@/lib/ai/prompts/career-tools";
import { assertAiCredits, debitAiCredits } from "@/lib/ai/debit-credits";
import { checkRateLimit, getClientIp, rateLimitResponse } from "@/lib/rate-limit";
import { profileHasFeature } from "@/lib/subscription";
import { getAiCreditCost } from "@/lib/ai/credit-costs";

export async function POST(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Please sign in to generate cover letters." }, { status: 401 });
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("plan, plan_expires_at, free_tailors_used, free_tailors_limit")
      .eq("id", user.id)
      .single();

    if (!profile) {
      return NextResponse.json({ error: "Profile not found." }, { status: 404 });
    }

    if (!profileHasFeature(profile, "coverLetters")) {
      return NextResponse.json(
        {
          error: "Cover letter generation requires Weekly Pro or Monthly Pro.",
          upgradeRequired: true,
          creditCost: getAiCreditCost("cover_letter"),
        },
        { status: 403 }
      );
    }

    const creditGate = assertAiCredits(profile, "cover_letter");
    if (!creditGate.ok) {
      return NextResponse.json(creditGate.body, { status: creditGate.status });
    }

    const body = (await request.json()) as {
      resumeText?: string;
      resumeId?: string;
      jobTitle?: string;
      companyName?: string;
      jobDescription?: string;
      extraNotes?: string;
      save?: boolean;
    };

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

    if (!resumeText || !body.jobDescription?.trim()) {
      return NextResponse.json(
        { error: "Resume content and job description are required." },
        { status: 400 }
      );
    }

    const limit = checkRateLimit(
      `cover:${user.id}:${getClientIp(request.headers)}`,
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
CANDIDATE RESUME:
${resumeText}

JOB TITLE: ${body.jobTitle || "Not specified"}
COMPANY: ${body.companyName || "Not specified"}
JOB DESCRIPTION:
${body.jobDescription}

${body.extraNotes ? `ADDITIONAL NOTES FROM CANDIDATE:\n${body.extraNotes}` : ""}

Write the cover letter.`;

    const result = await runWithGeminiRetry(() =>
      model.generateContent([getStandaloneCoverLetterPrompt(), userMessage])
    );
    const coverLetter = result.response.text().trim();

    const debit = await debitAiCredits(user.id, profile, "cover_letter", creditGate.cost);
    if (debit.error) {
      return NextResponse.json({ error: debit.error }, { status: 500 });
    }

    let savedId: string | null = null;
    if (body.save !== false) {
      const emptyResume = {
        summary: "",
        experience: [],
        skills: { technical: [], tools: [], soft: [] },
        education: [],
        certifications: [],
        projects: [],
      };
      const { data: saved } = await supabase
        .from("tailored_resumes")
        .insert({
          user_id: user.id,
          base_resume_id: body.resumeId || null,
          job_title: body.jobTitle?.trim() || "Cover Letter",
          company_name: body.companyName?.trim() || null,
          job_description: body.jobDescription,
          mode: "product",
          tailored_data: emptyResume,
          ats_score: null,
          ats_feedback: null,
          cover_letter: coverLetter,
        })
        .select("id")
        .single();
      savedId = saved?.id ?? null;
    }

    return NextResponse.json({
      id: savedId,
      coverLetter,
      creditCost: creditGate.cost,
      creditsRemaining: debit.creditsRemaining,
      creditsLimit: creditGate.limit,
    });
  } catch (error: unknown) {
    console.error("Cover letter error:", error);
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
