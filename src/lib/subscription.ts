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

export type DownloadFormat = "pdf" | "docx";

export type DownloadDenyReason =
  | "no_active_plan"
  | "limit_reached"
  | "docx_requires_plan"
  | "pdf_not_allowed";

export interface DownloadEntitlement {
  allowed: boolean;
  /** True when the export must include the ResumeKraft footer. */
  watermark: boolean;
  /** True when this export increments downloads_used. */
  countsTowardQuota: boolean;
  used: number;
  limit: number;
  remaining: number;
  reason?: DownloadDenyReason;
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
 * Central download entitlement resolver.
 * Backend is the authority — never trust a client watermark/paid flag.
 */
export function resolveDownloadEntitlement(
  profile: ProfileLike,
  format: DownloadFormat
): DownloadEntitlement {
  const benefits = getProfileBenefits(profile);
  const used = profile.downloads_used ?? 0;
  const paid = hasActivePaidPlan(profile);

  if (format === "docx") {
    if (!paid || !benefits.docxExport) {
      return {
        allowed: false,
        watermark: false,
        countsTowardQuota: false,
        used,
        limit: paid ? (profile.downloads_limit ?? benefits.downloadsLimit) : 0,
        remaining: 0,
        reason: "docx_requires_plan",
      };
    }

    const quota = checkDownloadLimit(profile);
    return {
      allowed: quota.allowed,
      watermark: false,
      countsTowardQuota: true,
      used: quota.used,
      limit: quota.limit,
      remaining: quota.remaining,
      reason: quota.reason,
    };
  }

  // PDF — paid clean export under quota
  if (paid && benefits.watermarkFree) {
    const quota = checkDownloadLimit(profile);
    if (quota.allowed) {
      return {
        allowed: true,
        watermark: false,
        countsTowardQuota: true,
        used: quota.used,
        limit: quota.limit,
        remaining: quota.remaining,
      };
    }

    // Clean quota exhausted — still allow a usable watermarked PDF (no quota burn).
    return {
      allowed: true,
      watermark: true,
      countsTowardQuota: false,
      used: quota.used,
      limit: quota.limit,
      remaining: 0,
    };
  }

  // Free / expired — unlimited watermarked PDF
  if (benefits.watermarkedPdf || benefits.downloads) {
    return {
      allowed: true,
      watermark: true,
      countsTowardQuota: false,
      used,
      limit: 0,
      remaining: -1,
    };
  }

  return {
    allowed: false,
    watermark: false,
    countsTowardQuota: false,
    used,
    limit: 0,
    remaining: 0,
    reason: "pdf_not_allowed",
  };
}

/**
 * Check download quota for paid clean exports.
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
  // Effective plan benefits are authoritative (free = 3, paid = plan map).
  // Do not trust a stale free_tailors_limit from an expired paid plan.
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

/** Whether site ads may be shown for this profile (anonymous = show if enabled). */
export function shouldShowAds(profile: ProfileLike | null | undefined): boolean {
  if (!profile) return true;
  if (hasActivePaidPlan(profile) && getProfileBenefits(profile).adFree) {
    return false;
  }
  return true;
}
