import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAIFetchError } from "@google/generative-ai";
import { createServerSupabaseClient, createServiceRoleSupabaseClient } from "@/lib/supabase/server";
import { getGeminiModel, GEMINI_MODEL } from "@/lib/ai/gemini";
import { runWithGeminiRetry } from "@/lib/ai/gemini-retry";
import {
  getTailorWithAtsPrompt,
  getCoverLetterPrompt,
} from "@/lib/ai/prompts/tailor-resume";
import type { ResumeMode } from "@/types/resume";
import { checkRateLimit, getClientIp, rateLimitResponse } from "@/lib/rate-limit";
import { checkAiCredits, profileHasFeature } from "@/lib/subscription";

const defaultAtsFeedback = () => ({
  overall_score: 75,
  keyword_match: {
    matched: [] as string[],
    missing_critical: [] as string[],
    missing_nice_to_have: [] as string[],
  },
  format_issues: [] as string[],
  section_scores: { summary: 75, experience: 75, skills: 75, education: 75 },
  suggestions: ["Could not generate detailed ATS feedback"],
  naukri_optimization: [] as string[],
});

function parseCombinedTailorAndAts(text: string): {
  tailoredResume: Record<string, unknown>;
  atsFeedback: ReturnType<typeof defaultAtsFeedback>;
} {
  const cleaned = text.replace(/```json|```/g, "").trim();
  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(cleaned) as Record<string, unknown>;
  } catch {
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Failed to parse AI response");
    }
    parsed = JSON.parse(jsonMatch[0]) as Record<string, unknown>;
  }

  let tailoredResume: unknown = parsed.tailored_resume;
  let atsFeedback: unknown = parsed.ats_feedback;

  if (!tailoredResume && typeof parsed.summary === "string") {
    tailoredResume = parsed;
  }

  if (!tailoredResume || typeof tailoredResume !== "object") {
    throw new Error("Failed to parse AI response");
  }

  if (!atsFeedback || typeof atsFeedback !== "object") {
    atsFeedback = defaultAtsFeedback();
  }

  return {
    tailoredResume: tailoredResume as Record<string, unknown>,
    atsFeedback: atsFeedback as ReturnType<typeof defaultAtsFeedback>,
  };
}

export async function POST(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Please sign in to tailor resumes." }, { status: 401 });
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("plan, plan_expires_at, free_tailors_used, free_tailors_limit")
      .eq("id", user.id)
      .single();

    if (profileError || !profile) {
      return NextResponse.json({ error: "Could not load your AI credit balance." }, { status: 500 });
    }

    /* ─── Enforce per-plan AI credit limit ─────────── */
    const credits = checkAiCredits(profile);
    if (!credits.allowed) {
      return NextResponse.json(
        {
          error: `You've used all ${credits.limit} AI generations for your plan. Upgrade to get more credits.`,
          creditsUsed: profile.free_tailors_used,
          creditsLimit: credits.limit,
        },
        { status: 403 }
      );
    }

    const body = await request.json();
    const {
      resumeText,
      jobDescription,
      mode,
      jobTitle,
      companyName,
      baseResumeId,
      noticePeriod,
      hasCareerGap,
      gapDetails,
    } = body as {
      resumeText: string;
      jobDescription: string;
      mode: ResumeMode;
      jobTitle?: string;
      companyName?: string;
      baseResumeId?: string;
      noticePeriod?: string;
      hasCareerGap?: boolean;
      gapDetails?: string;
    };

    if (!resumeText || !jobDescription || !mode) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const limit = checkRateLimit(
      `tailor:${user.id}:${getClientIp(request.headers)}`,
      30,
      60 * 60 * 1000
    );
    if (!limit.allowed) {
      return NextResponse.json(rateLimitResponse(limit.retryAfter), {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfter) },
      });
    }

    const model = getGeminiModel();

    const tailorPrompt = getTailorWithAtsPrompt(mode);
    const userMessage = `
CANDIDATE'S CURRENT RESUME:
${resumeText}

TARGET JOB DESCRIPTION:
${jobDescription}

${noticePeriod ? `NOTICE PERIOD: ${noticePeriod}` : ""}
${hasCareerGap ? `CAREER GAP DETAILS: ${gapDetails}` : ""}

Please analyze the resume and job description, then return the combined JSON (tailored_resume + ats_feedback) as instructed.`;

    const tailorResult = await runWithGeminiRetry(() =>
      model.generateContent([tailorPrompt, userMessage])
    );
    const combinedText = tailorResult.response.text();
    const { tailoredResume, atsFeedback } = parseCombinedTailorAndAts(combinedText);

    /* ─── Cover letter: only for plans that include it ─── */
    const canGenerateCoverLetter = profileHasFeature(profile, "coverLetters");
    let coverLetter = "";

    if (canGenerateCoverLetter) {
      const coverPrompt = getCoverLetterPrompt();
      const coverMessage = `
CANDIDATE'S TAILORED RESUME:
${JSON.stringify(tailoredResume, null, 2)}

JOB DESCRIPTION:
${jobDescription}

${noticePeriod ? `Notice Period: ${noticePeriod}` : ""}

Write a professional cover letter for this role.`;

      const coverModel = new (await import("@google/generative-ai")).GoogleGenerativeAI(
        process.env.GEMINI_API_KEY || ""
      ).getGenerativeModel({
        model: GEMINI_MODEL,
        generationConfig: { temperature: 0.8, maxOutputTokens: 2048 },
      });

      const coverResult = await runWithGeminiRetry(() =>
        coverModel.generateContent([coverPrompt, coverMessage])
      );
      coverLetter = coverResult.response.text();
    }

    /* ─── ATS feedback: strip details for plans without full feedback ─── */
    const hasFullAts = profileHasFeature(profile, "fullAtsFeedback");
    const returnedAtsFeedback = hasFullAts
      ? atsFeedback
      : {
          overall_score: atsFeedback.overall_score,
          keyword_match: { matched: [], missing_critical: [], missing_nice_to_have: [] },
          format_issues: [],
          section_scores: atsFeedback.section_scores,
          suggestions: ["Upgrade to a paid plan to see detailed ATS feedback and keyword analysis."],
          naukri_optimization: [],
        };

    // Build improvements list
    const improvements = [
      `Tailored for ${mode.replace("_", " ")} mode`,
      `Added ${atsFeedback.keyword_match?.matched?.length || 0} matching keywords`,
      ...(hasCareerGap ? ["Career gap professionally reframed"] : []),
      ...(noticePeriod ? [`Notice period (${noticePeriod}) integrated`] : []),
      "Bullet points rewritten with impact metrics",
      "Professional summary customized for role",
    ];

    const resolvedJobTitle =
      jobTitle?.trim() ||
      (Array.isArray(tailoredResume.experience) && tailoredResume.experience[0] &&
        typeof (tailoredResume.experience[0] as { title?: string }).title === "string"
        ? (tailoredResume.experience[0] as { title: string }).title
        : null) ||
      "Tailored Resume";
    const resolvedCompanyName = companyName?.trim() || null;

    const { data: savedResume, error: saveError } = await supabase
      .from("tailored_resumes")
      .insert({
        user_id: user.id,
        base_resume_id: baseResumeId || null,
        job_title: resolvedJobTitle,
        company_name: resolvedCompanyName,
        job_description: jobDescription,
        mode,
        tailored_data: tailoredResume,
        ats_score: atsFeedback.overall_score || 75,
        ats_feedback: atsFeedback,
        cover_letter: coverLetter || null,
      })
      .select("id")
      .single();

    if (saveError) {
      console.error("Tailored resume save error:", saveError);
      return NextResponse.json(
        { error: "Resume was generated but could not be saved." },
        { status: 500 }
      );
    }

    const adminSupabase = createServiceRoleSupabaseClient();
    const { error: creditUpdateError } = await adminSupabase
      .from("profiles")
      .update({ free_tailors_used: profile.free_tailors_used + 1, updated_at: new Date().toISOString() })
      .eq("id", user.id);
    if (creditUpdateError) {
      console.error("AI credit update error:", creditUpdateError);
      return NextResponse.json({ error: "Resume saved but AI credit usage could not be recorded." }, { status: 500 });
    }

    return NextResponse.json({
      id: savedResume.id,
      tailoredResume,
      atsScore: atsFeedback.overall_score || 75,
      atsFeedback: returnedAtsFeedback,
      coverLetter: canGenerateCoverLetter ? coverLetter : "",
      coverLetterLocked: !canGenerateCoverLetter,
      improvements,
      creditsRemaining: credits.remaining - 1,
      creditsLimit: credits.limit,
    });
  } catch (error: unknown) {
    console.error("Tailor API error:", error);
    if (error instanceof GoogleGenerativeAIFetchError && error.status === 429) {
      return NextResponse.json(
        {
          error:
            "Google Gemini rate limit or free-tier quota reached. Wait a minute and try again, or enable billing in Google AI Studio for higher limits.",
        },
        { status: 429 }
      );
    }
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}
