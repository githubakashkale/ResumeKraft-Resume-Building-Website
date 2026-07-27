import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { checkRateLimit, getClientIp, rateLimitResponse } from "@/lib/rate-limit";
import { parseResumeText } from "@/lib/resume-parser";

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
      if (typeof globalThis.DOMMatrix === "undefined") {
        class DOMMatrixPolyfill {
          a = 1; b = 0; c = 0; d = 1; e = 0; f = 0;
          m11 = 1; m12 = 0; m13 = 0; m14 = 0;
          m21 = 0; m22 = 1; m23 = 0; m24 = 0;
          m31 = 0; m32 = 0; m33 = 1; m34 = 0;
          m41 = 0; m42 = 0; m43 = 0; m44 = 1;

          constructor(init?: number[] | Float32Array | Float64Array) {
            if (Array.isArray(init) || (typeof Float32Array !== "undefined" && init instanceof Float32Array) || (typeof Float64Array !== "undefined" && init instanceof Float64Array)) {
              if (init.length === 6) {
                this.a = this.m11 = init[0];
                this.b = this.m12 = init[1];
                this.c = this.m21 = init[2];
                this.d = this.m22 = init[3];
                this.e = this.m41 = init[4];
                this.f = this.m42 = init[5];
              } else if (init.length === 16) {
                this.m11 = this.a = init[0];
                this.m12 = this.b = init[1];
                this.m13 = init[2];
                this.m14 = init[3];
                this.m21 = this.c = init[4];
                this.m22 = this.d = init[5];
                this.m23 = init[6];
                this.m24 = init[7];
                this.m31 = init[8];
                this.m32 = init[9];
                this.m33 = init[10];
                this.m34 = init[11];
                this.m41 = this.e = init[12];
                this.m42 = this.f = init[13];
                this.m43 = init[14];
                this.m44 = init[15];
              }
            }
          }

          multiply() { return this; }
          translate() { return this; }
          scale() { return this; }
          rotate() { return this; }
          inverse() { return this; }
          transformPoint(p?: unknown) { return p; }
        }

        (globalThis as unknown as { DOMMatrix: typeof DOMMatrixPolyfill }).DOMMatrix = DOMMatrixPolyfill;
      }

      const { PDFParse } = await import("pdf-parse");
      const parser = new PDFParse({ data: buffer });
      try {
        const result = await parser.getText();
        text = result.text;
      } finally {
        await parser.destroy();
      }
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

    // Use fast rule-based parser (no AI needed)
    const structuredData = parseResumeText(text);

    // Check if we got meaningful data
    const hasData = !!(structuredData.personal_info?.name ||
      structuredData.summary ||
      (structuredData.experience && structuredData.experience.length > 0) ||
      (structuredData.education && structuredData.education.length > 0) ||
      (structuredData.skills?.technical && structuredData.skills.technical.length > 0));

    return NextResponse.json({ text, structuredData, hasData });
  } catch (error: unknown) {
    console.error("Parse resume error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to parse file" },
      { status: 500 }
    );
  }
}
