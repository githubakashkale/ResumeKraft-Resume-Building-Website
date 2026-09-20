/**
 * Central AI feature credit costs.
 * Deduction happens only after successful Gemini processing (see API routes).
 */

export type AiFeatureId =
  | "tailor"
  | "ats_analyze"
  | "cover_letter"
  | "interview_prep"
  | "ai_create"
  | "resume_suggestions";

export const AI_CREDIT_COSTS: Record<AiFeatureId, number> = {
  tailor: 1,
  ats_analyze: 1,
  cover_letter: 1,
  interview_prep: 1,
  ai_create: 1,
  /** Editor suggestions are gated by feature flag only (no credit debit today). */
  resume_suggestions: 0,
};

export function getAiCreditCost(feature: AiFeatureId): number {
  return AI_CREDIT_COSTS[feature] ?? 1;
}
