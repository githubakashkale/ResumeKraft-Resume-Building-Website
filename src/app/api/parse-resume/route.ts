import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { checkRateLimit, getClientIp, rateLimitResponse } from "@/lib/rate-limit";
import { getGeminiModel } from "@/lib/ai/gemini";
import { runWithGeminiRetry } from "@/lib/ai/gemini-retry";
import type { ResumeSection } from "@/types/resume";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

const emptyResumeData = (): ResumeSection => ({
  personal_info: {
    name: "",
    email: "",
    phone: "",
    address: "",
    links: ["", ""],
  },
  summary: "",
  experience: [],
  education: [],
  skills: {
    technical: [],
    tools: [],
    soft: [],
  },
  projects: [],
  certifications: [],
  languages: [],
  hobbies: [],
  achievements: [],
});

const toStringArray = (value: unknown): string[] => {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => String(item ?? "").trim())
    .filter(Boolean);
};

const cleanJson = (value: string) => value.replace(/```json|```/g, "").trim();

const normalizeResumeData = (value: unknown): ResumeSection => {
  const source = typeof value === "object" && value !== null ? value as Record<string, unknown> : {};
  const base = emptyResumeData();
  const personalInfo = typeof source.personal_info === "object" && source.personal_info !== null
    ? source.personal_info as Record<string, unknown>
    : {};
  const skills = typeof source.skills === "object" && source.skills !== null
    ? source.skills as Record<string, unknown>
    : {};

  return {
    personal_info: {
      name: String(personalInfo.name ?? "").trim(),
      email: String(personalInfo.email ?? "").trim(),
      phone: String(personalInfo.phone ?? "").trim(),
      address: String(personalInfo.address ?? "").trim(),
      links: [
        ...toStringArray(personalInfo.links),
        "",
        "",
      ].slice(0, 2),
    },
    summary: String(source.summary ?? "").trim(),
    experience: Array.isArray(source.experience)
      ? source.experience.map((item) => {
          const entry = typeof item === "object" && item !== null ? item as Record<string, unknown> : {};
          return {
            title: String(entry.title ?? "").trim(),
            company: String(entry.company ?? "").trim(),
            location: String(entry.location ?? "").trim() || undefined,
            duration: String(entry.duration ?? "").trim(),
            bullets: toStringArray(entry.bullets),
          };
        }).filter((item) => item.title || item.company || item.duration || item.bullets.length)
      : base.experience,
    education: Array.isArray(source.education)
      ? source.education.map((item) => {
          const entry = typeof item === "object" && item !== null ? item as Record<string, unknown> : {};
          return {
            degree: String(entry.degree ?? "").trim(),
            institution: String(entry.institution ?? "").trim(),
            year: String(entry.year ?? "").trim(),
            grade: String(entry.grade ?? "").trim() || undefined,
          };
        }).filter((item) => item.degree || item.institution || item.year || item.grade)
      : base.education,
    skills: {
      technical: toStringArray(skills.technical),
      tools: toStringArray(skills.tools),
      soft: toStringArray(skills.soft),
    },
    projects: Array.isArray(source.projects)
      ? source.projects.map((item) => {
          const entry = typeof item === "object" && item !== null ? item as Record<string, unknown> : {};
          return {
            name: String(entry.name ?? "").trim(),
            description: String(entry.description ?? "").trim(),
            technologies: toStringArray(entry.technologies),
            link: String(entry.link ?? "").trim() || undefined,
          };
        }).filter((item) => item.name || item.description || item.technologies.length || item.link)
      : base.projects,
    certifications: toStringArray(source.certifications),
    languages: toStringArray(source.languages),
    hobbies: toStringArray(source.hobbies),
    achievements: toStringArray(source.achievements),
  };
};

const extractStructuredResume = async (text: string): Promise<ResumeSection> => {
  if (!process.env.GEMINI_API_KEY || !text.trim()) {
    return emptyResumeData();
  }

  const model = getGeminiModel();
  const result = await runWithGeminiRetry(() =>
    model.generateContent(`Extract this resume into strict JSON matching this TypeScript shape:
{
  "personal_info": { "name": "", "email": "", "phone": "", "address": "", "links": ["", ""] },
  "summary": "",
  "experience": [{ "title": "", "company": "", "location": "", "duration": "", "bullets": [] }],
  "education": [{ "degree": "", "institution": "", "year": "", "grade": "" }],
  "skills": { "technical": [], "tools": [], "soft": [] },
  "projects": [{ "name": "", "description": "", "technologies": [], "link": "" }],
  "certifications": [],
  "languages": [],
  "hobbies": [],
  "achievements": []
}

Rules:
- Return JSON only. No markdown.
- Keep original facts. Do not invent details.
- Put each work entry, education entry, and project into its own object.
- Put profile links in personal_info.links, with LinkedIn first and GitHub/portfolio second when possible.
- If a field is missing, use an empty string or empty array.

Resume text:
${text.slice(0, 30000)}`)
  );
  const response = await result.response;
  return normalizeResumeData(JSON.parse(cleanJson(response.text())));
};

export async function POST(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const ip = getClientIp(request.headers);
    const limit = checkRateLimit(`parse-resume:${user.id}:${ip}`, 12, 60 * 60 * 1000);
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
      // pdf-parse v2+ exports PDFParse class (v1 used a default function(buffer) API).
      const { PDFParse } = await import("pdf-parse");
      const parser = new PDFParse({ data: buffer });
      try {
        const result = await parser.getText();
        text = result.text;
      } finally {
        await parser.destroy();
      }
    } else if (isDocx) {
      // Parse DOCX
      const mammoth = await import("mammoth");
      const result = await mammoth.extractRawText({ buffer });
      text = result.value;
    }

    // Clean up the extracted text
    text = text
      .replace(/\r\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    let structuredData = emptyResumeData();
    try {
      structuredData = await extractStructuredResume(text);
    } catch (error) {
      console.error("Structured resume extraction error:", error);
    }

    return NextResponse.json({ text, structuredData });
  } catch (error: unknown) {
    console.error("Parse resume error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to parse file" },
      { status: 500 }
    );
  }
}
