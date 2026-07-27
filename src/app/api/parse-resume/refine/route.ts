import { NextRequest, NextResponse } from "next/server";
import { refineResumeWithAI } from "@/lib/ai/refine-parsed-resume";
import { checkRateLimit, getClientIp, rateLimitResponse } from "@/lib/rate-limit";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { ResumeSection } from "@/types/resume";

const MAX_RAW_TEXT_CHARS = 50_000;
const MAX_PARSED_DATA_BYTES = 200_000;

/**
 * POST /api/parse-resume/refine
 *
 * Background AI refinement of regex-parsed resume data.
 * Called *after* the fast regex parse to silently improve accuracy.
 *
 * Body: { rawText: string, parsedData: ResumeSection }
 * Returns: { refined: true, structuredData: ResumeSection }
 *       or { refined: false } if AI refinement was skipped/failed
 */
export async function POST(request: NextRequest) {
  try {
    // Auth is optional — guests can refine too
    let userId: string | null = null;
    try {
      const supabase = createServerSupabaseClient();
      const { data: { user } } = await supabase.auth.getUser();
      userId = user?.id ?? null;
    } catch {
      // No session — continue as guest
    }

    // Rate limit: tighter than parse because this uses AI credits
    const ip = getClientIp(request.headers);
    const rateLimitKey = userId
      ? `refine-resume:${userId}:${ip}`
      : `refine-resume:guest:${ip}`;
    const maxRequests = userId ? 10 : 3; // Lower limit since this uses Gemini
    const limit = checkRateLimit(rateLimitKey, maxRequests, 60 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(rateLimitResponse(limit.retryAfter), {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfter) },
      });
    }

    const body = await request.json();
    const { rawText, parsedData } = body as {
      rawText: string;
      parsedData: ResumeSection;
    };

    if (
      typeof rawText !== "string" ||
      !rawText.trim() ||
      !parsedData ||
      typeof parsedData !== "object" ||
      Array.isArray(parsedData)
    ) {
      return NextResponse.json(
        { error: "Missing rawText or parsedData" },
        { status: 400 }
      );
    }

    if (rawText.length > MAX_RAW_TEXT_CHARS) {
      return NextResponse.json(
        { error: "Resume text is too large to refine" },
        { status: 413 }
      );
    }

    if (JSON.stringify(parsedData).length > MAX_PARSED_DATA_BYTES) {
      return NextResponse.json(
        { error: "Parsed resume data is too large to refine" },
        { status: 413 }
      );
    }

    // Run AI refinement (will return null on failure)
    const refined = await refineResumeWithAI(rawText, parsedData);

    if (!refined) {
      // AI refinement failed or was skipped — signal the client
      return NextResponse.json({ refined: false });
    }

    return NextResponse.json({
      refined: true,
      structuredData: refined,
    });
  } catch (error: unknown) {
    console.error("Refine resume error:", error);
    // Never block the user — just report that refinement wasn't possible
    return NextResponse.json({ refined: false });
  }
}
