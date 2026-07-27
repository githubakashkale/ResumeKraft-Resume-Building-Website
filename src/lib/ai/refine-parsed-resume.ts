import { GoogleGenerativeAI } from "@google/generative-ai";
import { GEMINI_MODEL } from "@/lib/ai/gemini";
import { runWithGeminiRetry } from "@/lib/ai/gemini-retry";
import { getRefineResumePrompt } from "@/lib/ai/prompts/refine-resume";
import { sanitizeParsedResume } from "@/lib/sanitize-parsed-resume";
import type { ResumeSection } from "@/types/resume";

/**
 * Use a lighter Gemini config for refinement: lower temperature (we want
 * deterministic corrections, not creative writing) and fewer output tokens
 * (the payload is a small JSON fix-up, not a full generation).
 */
function getRefinementModel(systemInstruction: string) {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
  return genAI.getGenerativeModel({
    model: GEMINI_MODEL,
    systemInstruction: { role: "system", parts: [{ text: systemInstruction }] },
    generationConfig: {
      temperature: 0.2,
      topP: 0.8,
      maxOutputTokens: 4096,
      responseMimeType: "application/json",
    },
  });
}

/**
 * Safely extract a JSON object from the AI response text.
 * Handles markdown fences, leading/trailing whitespace, and partial responses.
 */
function extractJson(text: string): Record<string, unknown> {
  // Strip markdown code fences if present
  const cleaned = text.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim();

  try {
    return JSON.parse(cleaned) as Record<string, unknown>;
  } catch {
    // Try to find the outermost JSON object
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("No valid JSON found in AI response");
    return JSON.parse(match[0]) as Record<string, unknown>;
  }
}

/**
 * Validates and normalises the AI response into a proper ResumeSection.
 * Missing fields are filled from the original parsed data as fallback.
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
      name: text(pi.name, original.personal_info?.name ?? "", 120),
      jobTitle: text(pi.jobTitle, original.personal_info?.jobTitle ?? "", 160),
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

  // Deterministic pass: never trust AI to leave email/phone in jobTitle, etc.
  return sanitizeParsedResume(refined);
}

/**
 * Refines regex-parsed resume data using Gemini AI.
 *
 * @param rawText  - The original plain text extracted from the uploaded file.
 * @param parsed   - The structured data produced by the rule-based parser.
 * @returns The corrected ResumeSection, or `null` if AI refinement fails
 *          (caller should fall back to the original parsed data).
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

    // Keep both the header and trailing sections. Resumes frequently put skills,
    // projects, and education near the end, so a prefix-only slice loses context.
    const truncatedText = rawText.length > 12_000
      ? `${rawText.slice(0, 8_000)}\n\n[...middle omitted...]\n\n${rawText.slice(-4_000)}`
      : rawText;

    // Sanitize before sending so the model starts from cleaner field placements.
    const sanitizedParsed = sanitizeParsedResume(parsed);

    const userMessage = `## raw_text
${truncatedText}

## parsed_data
${JSON.stringify(sanitizedParsed, null, 2)}

Please analyze the raw_text, compare it with parsed_data, verify EVERY field (name, jobTitle, email, phone, address, links, experience, education, skills, projects, etc.), and return the corrected JSON. Never put an email or phone number in jobTitle or name.`;

    const result = await runWithGeminiRetry(
      () => model.generateContent(userMessage),
      // Billing is enabled; allow one quick retry for transient failures.
      { maxAttempts: 2, maxDelayMs: 2_000 }
    );

    const responseText = result.response.text();
    if (!responseText.trim()) {
      console.warn("[refine] Empty AI response");
      return null;
    }

    const rawJson = extractJson(responseText);
    // Fall back to sanitized parse (not the raw regex output) if AI omits fields.
    return validateRefinedData(rawJson, sanitizedParsed);
  } catch (error) {
    // Graceful failure — the caller will use the original parsed data
    console.error("[refine] AI refinement failed:", error instanceof Error ? error.message : error);
    return null;
  }
}
