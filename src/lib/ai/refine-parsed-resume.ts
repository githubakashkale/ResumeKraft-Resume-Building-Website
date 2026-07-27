import { GoogleGenerativeAI } from "@google/generative-ai";
import { GEMINI_MODEL } from "@/lib/ai/gemini";
import { runWithGeminiRetry } from "@/lib/ai/gemini-retry";
import { getRefineResumePrompt } from "@/lib/ai/prompts/refine-resume";
import {
  looksLikeEmail,
  looksLikePhone,
  sanitizeParsedResume,
} from "@/lib/sanitize-parsed-resume";
import type { ResumeSection } from "@/types/resume";

function getRefinementModel(systemInstruction: string) {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
  return genAI.getGenerativeModel({
    model: GEMINI_MODEL,
    systemInstruction: { role: "system", parts: [{ text: systemInstruction }] },
    generationConfig: {
      temperature: 0.1,
      topP: 0.8,
      maxOutputTokens: 8192,
      responseMimeType: "application/json",
    },
  });
}

function extractJson(text: string): Record<string, unknown> {
  const cleaned = text.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim();

  try {
    return JSON.parse(cleaned) as Record<string, unknown>;
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("No valid JSON found in AI response");
    return JSON.parse(match[0]) as Record<string, unknown>;
  }
}

function safeRoleOrName(aiValue: unknown, fallback: string, maxLength: number): string {
  const ai = typeof aiValue === "string" ? aiValue.trim() : "";
  if (ai) {
    if (looksLikeEmail(ai) || looksLikePhone(ai)) return "";
    return ai.slice(0, maxLength);
  }
  // Never restore regex mistakes like email-in-jobTitle
  if (!fallback || looksLikeEmail(fallback) || looksLikePhone(fallback)) return "";
  return fallback.slice(0, maxLength);
}

/**
 * Validates and normalises the AI response into a proper ResumeSection.
 * Prefer AI values for field placement; regex parse is only a weak fallback.
 */
function validateRefinedData(
  raw: Record<string, unknown>,
  original: ResumeSection
): ResumeSection {
  const pi = (raw.personal_info ?? {}) as Record<string, unknown>;
  const skills = (raw.skills ?? {}) as Record<string, unknown>;
  const text = (value: unknown, fallback = "", maxLength = 2_000) =>
    typeof value === "string" && value.trim()
      ? value.trim().slice(0, maxLength)
      : fallback;
  const optionalText = (value: unknown, fallback?: string, maxLength = 2_000) => {
    const result = text(value, "", maxLength);
    return result || fallback;
  };
  const strings = (value: unknown, fallback: string[], maxItems: number, maxLength = 500) => {
    if (!Array.isArray(value) || !value.every((item) => typeof item === "string")) return fallback;
    return Array.from(new Set(value.map((item) => item.trim()).filter(Boolean)))
      .slice(0, maxItems)
      .map((item) => item.slice(0, maxLength));
  };

  const refined: ResumeSection = {
    personal_info: {
      name: safeRoleOrName(pi.name, original.personal_info?.name ?? "", 120),
      jobTitle: safeRoleOrName(pi.jobTitle, original.personal_info?.jobTitle ?? "", 160),
      email: text(pi.email, original.personal_info?.email ?? "", 254),
      phone: text(pi.phone, original.personal_info?.phone ?? "", 80),
      address: text(pi.address, original.personal_info?.address ?? "", 300),
      photoUrl: text(pi.photoUrl, original.personal_info?.photoUrl ?? "", 2_000),
      links: strings(pi.links, original.personal_info?.links ?? [], 5, 2_000),
    },
    summary: text(raw.summary, original.summary, 4_000),
    experience: Array.isArray(raw.experience)
      ? raw.experience
          .filter((e): e is Record<string, unknown> => !!e && typeof e === "object" && !Array.isArray(e))
          .slice(0, 15)
          .map((e) => ({
            title: text(e.title, "", 200),
            company: text(e.company, "", 200),
            location: optionalText(e.location, undefined, 200),
            duration: text(e.duration, "", 120),
            bullets: strings(e.bullets, [], 12, 1_000),
          }))
          .filter((e) => e.title || e.company)
      : original.experience,
    education: Array.isArray(raw.education)
      ? raw.education
          .filter((e): e is Record<string, unknown> => !!e && typeof e === "object" && !Array.isArray(e))
          .slice(0, 10)
          .map((e) => ({
            degree: text(e.degree, "", 300),
            institution: text(e.institution, "", 300),
            year: text(e.year, "", 120),
            grade: optionalText(e.grade, undefined, 120),
          }))
          .filter((e) => e.degree || e.institution)
      : original.education,
    skills: {
      technical: strings(skills.technical, original.skills.technical, 40),
      tools: strings(skills.tools, original.skills.tools, 30),
      soft: strings(skills.soft, original.skills.soft, 30),
    },
    projects: Array.isArray(raw.projects)
      ? raw.projects
          .filter((p): p is Record<string, unknown> => !!p && typeof p === "object" && !Array.isArray(p))
          .slice(0, 12)
          .map((p) => ({
            name: text(p.name, "", 300),
            description: text(p.description, "", 4_000),
            technologies: strings(p.technologies, [], 20),
            link: optionalText(p.link, undefined, 2_000),
          }))
          .filter((p) => p.name || p.description)
      : original.projects,
    certifications: strings(raw.certifications, original.certifications, 30),
    languages: strings(raw.languages, original.languages ?? [], 30),
    hobbies: strings(raw.hobbies, original.hobbies ?? [], 30),
    achievements: strings(raw.achievements, original.achievements ?? [], 30, 1_000),
  };

  return sanitizeParsedResume(refined);
}

/**
 * Uses Gemini to arrange resume fields correctly from raw extracted text.
 * Regex-parsed data is only a weak hint — raw text is the source of truth.
 */
export async function refineResumeWithAI(
  rawText: string,
  parsed: ResumeSection
): Promise<ResumeSection | null> {
  if (!process.env.GEMINI_API_KEY) {
    console.warn("[refine] No GEMINI_API_KEY — skipping AI refinement");
    return null;
  }

  try {
    const systemPrompt = getRefineResumePrompt();
    const model = getRefinementModel(systemPrompt);

    const truncatedText =
      rawText.length > 14_000
        ? `${rawText.slice(0, 9_000)}\n\n[...middle omitted...]\n\n${rawText.slice(-5_000)}`
        : rawText;

    const sanitizedParsed = sanitizeParsedResume(parsed);

    const userMessage = `## raw_text
${truncatedText}

## parsed_data (UNTRUSTED — often has wrong field placements; fix everything using raw_text)
${JSON.stringify(sanitizedParsed, null, 2)}

Build the complete corrected ResumeSection JSON from raw_text.
Double-check personal_info: name, jobTitle, email, phone, address, links must each contain the right kind of value.
jobTitle must be a job role — never an email or phone.`;

    const result = await runWithGeminiRetry(
      () => model.generateContent(userMessage),
      { maxAttempts: 3, maxDelayMs: 15_000 }
    );

    const responseText = result.response.text();
    if (!responseText.trim()) {
      console.warn("[refine] Empty AI response");
      return null;
    }

    const rawJson = extractJson(responseText);
    const refined = validateRefinedData(rawJson, sanitizedParsed);
    console.log("[refine] AI structuring succeeded", {
      name: refined.personal_info?.name,
      jobTitle: refined.personal_info?.jobTitle,
      email: refined.personal_info?.email,
      experienceCount: refined.experience?.length ?? 0,
    });
    return refined;
  } catch (error) {
    console.error("[refine] AI refinement failed:", error instanceof Error ? error.message : error);
    return null;
  }
}
