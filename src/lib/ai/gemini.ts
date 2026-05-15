import { GoogleGenerativeAI } from "@google/generative-ai";

/** Override with `GEMINI_MODEL` in env if a model has available quota (see Google AI Studio). */
export const GEMINI_MODEL = process.env.GEMINI_MODEL?.trim() || "gemini-2.0-flash";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export function getGeminiModel() {
  // Use default apiVersion (v1beta). The v1 API rejects generationConfig.responseMimeType.
  return genAI.getGenerativeModel({
    model: GEMINI_MODEL,
    generationConfig: {
      temperature: 0.7,
      topP: 0.9,
      maxOutputTokens: 8192,
      responseMimeType: "application/json",
    },
  });
}
