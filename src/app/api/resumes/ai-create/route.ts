import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAIFetchError } from "@google/generative-ai";
import { createServerSupabaseClient, createServiceRoleSupabaseClient } from "@/lib/supabase/server";
import { getGeminiModel } from "@/lib/ai/gemini";
import { runWithGeminiRetry } from "@/lib/ai/gemini-retry";
import {
  type AiResumeAction,
  getAiResumeBuilderPrompt,
} from "@/lib/ai/prompts/create-resume";
import { normalizePrefilledResume } from "@/lib/resume-defaults";
import { checkRateLimit, getClientIp, rateLimitResponse } from "@/lib/rate-limit";
import { checkAiCreationLimit, checkAiCredits } from "@/lib/subscription";
import type { ResumeMode, ResumeSection } from "@/types/resume";

const actions = new Set<AiResumeAction>(["create", "rewrite", "skills"]);
const modes = new Set<ResumeMode>([
  "it_services",
  "product",
  "government",
  "fresher",
  "startup",
]);

const MAX_JOB_DESCRIPTION_CHARS = 60_000;
const MAX_CANDIDATE_NOTES_CHARS = 30_000;
const MAX_RESUME_BYTES = 200_000;

type KeywordUpdates = {
  added: string[];
  matched: string[];
  missing: string[];
};

function defaultKeywordUpdates(): KeywordUpdates {
  return { added: [], matched: [], missing: [] };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value.trim() : fallback;
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 40);
}

function parseAiJson(text: string): Record<string, unknown> {
  const cleaned = text.replace(/```json|```/g, "").trim();
  try {
    const parsed = JSON.parse(cleaned) as unknown;
    if (isRecord(parsed)) return parsed;
  } catch {
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]) as unknown;
      if (isRecord(parsed)) return parsed;
    }
  }

  throw new Error("Failed to parse AI response");
}

function parseAiResumeResponse(text: string) {
  const parsed = parseAiJson(text);
  const rawResume = parsed.resume;

  if (!isRecord(rawResume)) {
    throw new Error("AI response did not include a resume object");
  }

  const rawKeywords = isRecord(parsed.keyword_updates)
    ? parsed.keyword_updates
    : defaultKeywordUpdates();

  return {
    title: asString(parsed.title, "AI Resume Draft").slice(0, 120),
    resume: normalizePrefilledResume(rawResume as Partial<ResumeSection>),
    changeSummary: asStringArray(parsed.change_summary).slice(0, 8),
    keywordUpdates: {
      added: asStringArray(rawKeywords.added),
      matched: asStringArray(rawKeywords.matched),
      missing: asStringArray(rawKeywords.missing),
    },
  };
}

function hasResumeContent(resume: ResumeSection | undefined): resume is ResumeSection {
  if (!resume) return false;
  const personal = resume.personal_info;
  const skillCount =
    (resume.skills?.technical?.length ?? 0) +
    (resume.skills?.tools?.length ?? 0) +
    (resume.skills?.soft?.length ?? 0);

  return Boolean(
    personal?.name?.trim() ||
      personal?.email?.trim() ||
      personal?.phone?.trim() ||
      resume.summary?.trim() ||
      resume.experience?.some(
        (entry) =>
          entry.title?.trim() ||
          entry.company?.trim() ||
          entry.bullets?.some((bullet) => bullet.trim())
      ) ||
      resume.education?.some((entry) => entry.degree?.trim() || entry.institution?.trim()) ||
      resume.projects?.some((project) => project.name?.trim() || project.description?.trim()) ||
      skillCount > 0
  );
}

function mergeSkillsOnly(currentResume: ResumeSection, aiResume: ResumeSection): ResumeSection {
  const normalizedCurrent = normalizePrefilledResume(currentResume);
  return normalizePrefilledResume({
    ...normalizedCurrent,
    skills: aiResume.skills,
    personal_info: {
      ...normalizedCurrent.personal_info,
      jobTitle:
        aiResume.personal_info?.jobTitle?.trim() ||
        normalizedCurrent.personal_info?.jobTitle ||
        "",
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Please sign in to use AI resume creation." }, { status: 401 });
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("plan, plan_expires_at, ai_creations_used, ai_creations_limit, free_tailors_used, free_tailors_limit")
      .eq("id", user.id)
      .single();

    if (profileError || !profile) {
      return NextResponse.json({ error: "Could not load your AI creation balance." }, { status: 500 });
    }

    const aiCreationCheck = checkAiCreationLimit(profile);
    if (!aiCreationCheck.allowed) {
      const errorMsg =
        aiCreationCheck.reason === "no_active_plan"
          ? "You need an active subscription plan to create resumes with AI. Please upgrade your plan."
          : `You have reached your AI resume creation limit (${aiCreationCheck.used}/${aiCreationCheck.limit}). Please upgrade your plan to create more resumes with AI.`;

      return NextResponse.json(
        {
          error: errorMsg,
          reason: aiCreationCheck.reason,
          creationsUsed: aiCreationCheck.used,
          creationsLimit: aiCreationCheck.limit,
        },
        { status: 403 }
      );
    }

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

    const body = (await request.json()) as {
      action?: AiResumeAction;
      mode?: ResumeMode;
      jobDescription?: string;
      currentResume?: ResumeSection;
      candidateNotes?: string;
    };

    const action = actions.has(body.action as AiResumeAction)
      ? (body.action as AiResumeAction)
      : "create";
    const mode = modes.has(body.mode as ResumeMode) ? (body.mode as ResumeMode) : "product";
    const jobDescription = body.jobDescription?.trim() ?? "";
    const candidateNotes = body.candidateNotes?.trim() ?? "";
    const currentResume = body.currentResume
      ? normalizePrefilledResume(body.currentResume)
      : undefined;

    if (!jobDescription) {
      return NextResponse.json({ error: "Paste a job description first." }, { status: 400 });
    }

    if (jobDescription.length > MAX_JOB_DESCRIPTION_CHARS) {
      return NextResponse.json({ error: "Job description is too large." }, { status: 413 });
    }

    if (candidateNotes.length > MAX_CANDIDATE_NOTES_CHARS) {
      return NextResponse.json({ error: "Candidate notes are too large." }, { status: 413 });
    }

    if (currentResume && JSON.stringify(currentResume).length > MAX_RESUME_BYTES) {
      return NextResponse.json({ error: "Current resume is too large." }, { status: 413 });
    }

    if ((action === "rewrite" || action === "skills") && !hasResumeContent(currentResume)) {
      return NextResponse.json(
        { error: "Add or import a current resume before using this update mode." },
        { status: 400 }
      );
    }

    const limit = checkRateLimit(
      `ai-create-resume:${user.id}:${getClientIp(request.headers)}`,
      30,
      60 * 60 * 1000
    );
    if (!limit.allowed) {
      return NextResponse.json(rateLimitResponse(limit.retryAfter), {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfter) },
      });
    }

    const prompt = getAiResumeBuilderPrompt(action, mode);
    const userMessage = `
TARGET JOB DESCRIPTION:
${jobDescription}

CURRENT RESUME JSON:
${currentResume ? JSON.stringify(currentResume, null, 2) : "No current resume provided."}

CANDIDATE BACKGROUND NOTES:
${candidateNotes || "No additional candidate notes provided."}

Return the JSON object exactly as instructed.`;

    const model = getGeminiModel();
    const result = await runWithGeminiRetry(() => model.generateContent([prompt, userMessage]));
    const parsed = parseAiResumeResponse(result.response.text());

    const resume =
      action === "skills" && currentResume
        ? mergeSkillsOnly(currentResume, parsed.resume)
        : parsed.resume;

    const adminSupabase = createServiceRoleSupabaseClient();
    const { error: creditUpdateError } = await adminSupabase
      .from("profiles")
      .update({
        ai_creations_used: (profile.ai_creations_used ?? 0) + 1,
        free_tailors_used: (profile.free_tailors_used ?? 0) + 1,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    if (creditUpdateError) {
      console.error("AI resume credit update error:", creditUpdateError);
      return NextResponse.json(
        { error: "Resume was generated but AI credit usage could not be recorded." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      title: parsed.title,
      resume,
      changeSummary: parsed.changeSummary,
      keywordUpdates: parsed.keywordUpdates,
      creditsRemaining: credits.remaining - 1,
      creditsLimit: credits.limit,
    });
  } catch (error: unknown) {
    console.error("AI resume create error:", error);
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
