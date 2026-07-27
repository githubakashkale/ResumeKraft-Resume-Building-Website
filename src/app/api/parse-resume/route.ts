import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { checkRateLimit, getClientIp, rateLimitResponse } from "@/lib/rate-limit";
import { parseResumeText } from "@/lib/resume-parser";
import { refineResumeWithAI } from "@/lib/ai/refine-parsed-resume";
import { sanitizeParsedResume } from "@/lib/sanitize-parsed-resume";

export const maxDuration = 60;

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

export async function POST(request: NextRequest) {
  try {
    // Auth is optional — guests can parse resumes too
    let userId: string | null = null;
    try {
      const supabase = createServerSupabaseClient();
      const { data: { user } } = await supabase.auth.getUser();
      userId = user?.id ?? null;
    } catch {
      // Supabase not configured or no session — continue as guest
    }

    const ip = getClientIp(request.headers);
    // Logged-in users get 12 uploads/hour; guests get 5/hour (by IP)
    const rateLimitKey = userId
      ? `parse-resume:${userId}:${ip}`
      : `parse-resume:guest:${ip}`;
    const maxUploads = userId ? 12 : 5;
    const limit = checkRateLimit(rateLimitKey, maxUploads, 60 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(rateLimitResponse(limit.retryAfter), {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfter) },
      });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const fileName = file.name.toLowerCase();
    const isPdf = fileName.endsWith(".pdf") || file.type === "application/pdf";
    const isDocx =
      fileName.endsWith(".docx") ||
      file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

    if (!isPdf && !isDocx) {
      return NextResponse.json(
        { error: "Unsupported file type. Please upload PDF or DOCX." },
        { status: 400 }
      );
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        { error: "File is too large. Please upload a PDF or DOCX under 5MB." },
        { status: 413 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    let text = "";

    if (isPdf) {
      // Import pdf-parse directly from lib to prevent worker and bundle issues on Vercel
      // @ts-expect-error pdf-parse/lib/pdf-parse has untyped subpath export
      const pdfParseModule = await import("pdf-parse/lib/pdf-parse.js");
      const pdfParse = pdfParseModule.default || pdfParseModule;
      const data = await pdfParse(buffer);
      text = data.text;
    } else if (isDocx) {
      const mammoth = await import("mammoth");
      const result = await mammoth.extractRawText({ buffer });
      text = result.value;
    }

    // Clean up the extracted text
    text = text
      .replace(/\r\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    if (!text) {
      return NextResponse.json(
        { error: "No readable text found in the file. The file may be a scanned image — please upload a text-based PDF or DOCX." },
        { status: 422 }
      );
    }

    // 1) Fast regex parse (rough seed only — field placement is often wrong)
    const regexParsed = sanitizeParsedResume(parseResumeText(text));

    // 2) Gemini arranges every field using raw text as source of truth
    let structuredData = regexParsed;
    let aiRefined = false;
    try {
      const refined = await refineResumeWithAI(text, regexParsed);
      if (refined) {
        structuredData = refined;
        aiRefined = true;
      } else {
        console.warn("[parse-resume] AI structuring returned null — using sanitized regex parse");
      }
    } catch (aiError) {
      console.error(
        "[parse-resume] AI structuring threw:",
        aiError instanceof Error ? aiError.message : aiError
      );
    }

    const hasData = !!(
      structuredData.personal_info?.name ||
      structuredData.summary ||
      (structuredData.experience && structuredData.experience.length > 0) ||
      (structuredData.education && structuredData.education.length > 0) ||
      (structuredData.skills?.technical && structuredData.skills.technical.length > 0)
    );

    return NextResponse.json({
      text,
      structuredData,
      hasData,
      aiRefined,
    });
  } catch (error: unknown) {
    console.error("Parse resume error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to parse file" },
      { status: 500 }
    );
  }
}
