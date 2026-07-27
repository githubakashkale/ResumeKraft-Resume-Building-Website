/**
 * Server-side subscription helpers for API routes.
 * Uses the central PLAN_BENEFITS map to enforce per-plan limits.
 */

import {
  type PlanId,
  type PlanBenefits,
  PLAN_BENEFITS,
  getEffectiveBenefits,
} from "@/types/subscription";

interface ProfileLike {
  plan: PlanId | string | null;
  plan_expires_at: string | null;
  free_tailors_used: number;
  free_tailors_limit: number;
}

/**
 * Get the effective benefits for the given profile.
 */
export function getProfileBenefits(profile: ProfileLike): PlanBenefits {
  return getEffectiveBenefits(
    profile.plan as PlanId,
    profile.plan_expires_at
  );
}

/**
 * Check if the user still has AI generation credits remaining.
 * Returns { allowed, remaining, limit }.
 */
export function checkAiCredits(profile: ProfileLike): {
  allowed: boolean;
  remaining: number;
  limit: number;
} {
  const benefits = getProfileBenefits(profile);
  const limit = benefits.aiCredits;
  const used = profile.free_tailors_used ?? 0;
  const remaining = Math.max(0, limit - used);

  return {
    allowed: used < limit,
    remaining,
    limit,
  };
}

/**
 * Check if the user has access to a specific feature.
 */
export function profileHasFeature(
  profile: ProfileLike,
  feature: keyof PlanBenefits
): boolean {
  const benefits = getProfileBenefits(profile);
  const value = benefits[feature];
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value !== 0;
  return false;
}

/**
 * Check if the user has an active (non-expired) paid plan.
 */
export function hasActivePaidPlan(profile: ProfileLike): boolean {
  if (!profile.plan || profile.plan === "free") return false;
  if (!profile.plan_expires_at) return false;
  return new Date(profile.plan_expires_at) > new Date();
}

/**
 * Get the AI credits limit for a plan (used during payment verification).
 */
export function getPlanAiCredits(planId: PlanId): number {
  return (PLAN_BENEFITS[planId] ?? PLAN_BENEFITS.free).aiCredits;
}
