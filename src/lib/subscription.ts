/**
 * Server-side subscription helpers for API routes.
 * Uses the central PLAN_BENEFITS map to enforce per-plan limits.
 */

import {
  type PlanId,
  type PlanBenefits,
  PLAN_BENEFITS,
  getEffectiveBenefits,
  isPlanExpired,
} from "@/types/subscription";

export interface ProfileLike {
  plan?: PlanId | string | null;
  plan_expires_at?: string | null;
  downloads_used?: number | null;
  downloads_limit?: number | null;
  ai_creations_used?: number | null;
  ai_creations_limit?: number | null;
  free_tailors_used?: number | null;
  free_tailors_limit?: number | null;
}

export function getProfileBenefits(profile: ProfileLike): PlanBenefits {
  return getEffectiveBenefits(
    profile.plan as PlanId,
    profile.plan_expires_at
  );
}

export function hasActivePaidPlan(profile: ProfileLike): boolean {
  if (!profile.plan || profile.plan === "free") return false;
  return !isPlanExpired(profile.plan_expires_at);
}

/**
 * Check download quota for user profile.
 */
export function checkDownloadLimit(profile: ProfileLike): {
  allowed: boolean;
  used: number;
  limit: number;
  remaining: number;
  reason?: "no_active_plan" | "limit_reached";
} {
  if (!hasActivePaidPlan(profile)) {
    return {
      allowed: false,
      used: profile.downloads_used ?? 0,
      limit: 0,
      remaining: 0,
      reason: "no_active_plan",
    };
  }

  const benefits = getProfileBenefits(profile);
  const limit = profile.downloads_limit ?? benefits.downloadsLimit;
  const used = profile.downloads_used ?? 0;
  const remaining = Math.max(0, limit - used);

  if (used >= limit) {
    return {
      allowed: false,
      used,
      limit,
      remaining: 0,
      reason: "limit_reached",
    };
  }

  return {
    allowed: true,
    used,
    limit,
    remaining,
  };
}

/**
 * Check AI Resume Creation quota for user profile.
 */
export function checkAiCreationLimit(profile: ProfileLike): {
  allowed: boolean;
  used: number;
  limit: number;
  remaining: number;
  reason?: "no_active_plan" | "limit_reached";
} {
  if (!hasActivePaidPlan(profile)) {
    return {
      allowed: false,
      used: profile.ai_creations_used ?? 0,
      limit: 0,
      remaining: 0,
      reason: "no_active_plan",
    };
  }

  const benefits = getProfileBenefits(profile);
  const limit = profile.ai_creations_limit ?? benefits.aiCreationsLimit;
  const used = profile.ai_creations_used ?? 0;
  const remaining = Math.max(0, limit - used);

  if (used >= limit) {
    return {
      allowed: false,
      used,
      limit,
      remaining: 0,
      reason: "limit_reached",
    };
  }

  return {
    allowed: true,
    used,
    limit,
    remaining,
  };
}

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

export function getPlanAiCredits(planId: PlanId): number {
  return (PLAN_BENEFITS[planId] ?? PLAN_BENEFITS.free).aiCredits;
}
