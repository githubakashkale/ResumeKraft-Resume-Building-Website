export interface UserProfile {
  id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  current_designation: string | null;
  experience_years: number | null;
  target_role: string | null;
  notice_period: string | null;
  current_ctc: string | null;
  expected_ctc: string | null;
  plan: PlanId;
  plan_expires_at: string | null;
  downloads_used: number;
  downloads_limit: number;
  ai_creations_used: number;
  ai_creations_limit: number;
  free_tailors_used: number;
  free_tailors_limit: number;
  created_at: string;
  updated_at: string;
}

/* ─── Plan IDs ─────────────────────────────────────── */

export type PlanId =
  | "free"
  | "starter"
  | "weekly_pro"
  | "monthly_pro"
  // Legacy plan IDs mapped for backwards compatibility
  | "two_day"
  | "seven_day"
  | "monthly"
  | "ninety_day"
  | "annual"
  | "basic"
  | "premium";

/* ─── Plan Benefits ────────────────────────────────── */

export interface PlanBenefits {
  downloadsLimit: number;
  aiCreationsLimit: number;
  aiCredits: number;
  /** Can export a PDF (watermarked or clean, depending on watermarkFree). */
  downloads: boolean;
  /** Paid clean PDF — no ResumeKraft footer. */
  watermarkFree: boolean;
  /** Free/expired users may download PDF with a small footer mark. */
  watermarkedPdf: boolean;
  /** DOCX export (paid plans only). */
  docxExport: boolean;
  /** Hide site ads while the plan is active. */
  adFree: boolean;
  coverLetters: boolean;
  fullAtsFeedback: boolean;
  premiumTemplates: boolean;
  aiSuggestions: boolean;
  maxResumes: number; // -1 = unlimited
}

const PAID_CLEAN_EXPORT = {
  downloads: true,
  watermarkFree: true,
  watermarkedPdf: false,
  docxExport: true,
  adFree: true,
} as const;

export const PLAN_BENEFITS: Record<PlanId, PlanBenefits> = {
  free: {
    downloadsLimit: 0,
    aiCreationsLimit: 0,
    aiCredits: 3,
    downloads: true,
    watermarkFree: false,
    watermarkedPdf: true,
    docxExport: false,
    adFree: false,
    coverLetters: false,
    fullAtsFeedback: false,
    premiumTemplates: false,
    aiSuggestions: false,
    maxResumes: 1,
  },
  starter: {
    downloadsLimit: 2,
    aiCreationsLimit: 1,
    aiCredits: 5,
    ...PAID_CLEAN_EXPORT,
    coverLetters: false,
    fullAtsFeedback: true,
    premiumTemplates: true,
    aiSuggestions: true,
    maxResumes: 3,
  },
  weekly_pro: {
    downloadsLimit: 10,
    aiCreationsLimit: 5,
    aiCredits: 50,
    ...PAID_CLEAN_EXPORT,
    coverLetters: true,
    fullAtsFeedback: true,
    premiumTemplates: true,
    aiSuggestions: true,
    maxResumes: 10,
  },
  monthly_pro: {
    downloadsLimit: 30,
    aiCreationsLimit: 20,
    aiCredits: 200,
    ...PAID_CLEAN_EXPORT,
    coverLetters: true,
    fullAtsFeedback: true,
    premiumTemplates: true,
    aiSuggestions: true,
    maxResumes: -1,
  },
  // Legacy plan mappings
  two_day: {
    downloadsLimit: 5,
    aiCreationsLimit: 2,
    aiCredits: 20,
    ...PAID_CLEAN_EXPORT,
    coverLetters: false,
    fullAtsFeedback: true,
    premiumTemplates: true,
    aiSuggestions: true,
    maxResumes: 5,
  },
  seven_day: {
    downloadsLimit: 10,
    aiCreationsLimit: 5,
    aiCredits: 50,
    ...PAID_CLEAN_EXPORT,
    coverLetters: true,
    fullAtsFeedback: true,
    premiumTemplates: true,
    aiSuggestions: true,
    maxResumes: 10,
  },
  monthly: {
    downloadsLimit: 30,
    aiCreationsLimit: 20,
    aiCredits: 100,
    ...PAID_CLEAN_EXPORT,
    coverLetters: true,
    fullAtsFeedback: true,
    premiumTemplates: true,
    aiSuggestions: true,
    maxResumes: -1,
  },
  ninety_day: {
    downloadsLimit: 90,
    aiCreationsLimit: 50,
    aiCredits: 300,
    ...PAID_CLEAN_EXPORT,
    coverLetters: true,
    fullAtsFeedback: true,
    premiumTemplates: true,
    aiSuggestions: true,
    maxResumes: -1,
  },
  annual: {
    downloadsLimit: 365,
    aiCreationsLimit: 200,
    aiCredits: 1200,
    ...PAID_CLEAN_EXPORT,
    coverLetters: true,
    fullAtsFeedback: true,
    premiumTemplates: true,
    aiSuggestions: true,
    maxResumes: -1,
  },
  basic: {
    downloadsLimit: 10,
    aiCreationsLimit: 5,
    aiCredits: 50,
    ...PAID_CLEAN_EXPORT,
    coverLetters: false,
    fullAtsFeedback: true,
    premiumTemplates: true,
    aiSuggestions: true,
    maxResumes: 10,
  },
  premium: {
    downloadsLimit: 30,
    aiCreationsLimit: 20,
    aiCredits: 300,
    ...PAID_CLEAN_EXPORT,
    coverLetters: true,
    fullAtsFeedback: true,
    premiumTemplates: true,
    aiSuggestions: true,
    maxResumes: -1,
  },
};

/* ─── Plan Definitions (for UI & payment) ───────────── */

export interface SubscriptionPlan {
  id: PlanId;
  name: string;
  price: number;
  originalPrice?: number;
  duration_days: number;
  downloadsLimit: number;
  aiCreationsLimit: number;
  features: string[];
  highlighted?: boolean;
}

export const PLANS: SubscriptionPlan[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    duration_days: 0,
    downloadsLimit: 0,
    aiCreationsLimit: 0,
    features: [
      "Resume creation & upload",
      "All templates to preview & edit",
      "Watermarked PDF downloads",
      "3 AI credits (resume tailoring)",
      "Job application tracker",
    ],
  },
  {
    id: "starter",
    name: "Starter Plan",
    price: 39,
    duration_days: 1,
    downloadsLimit: 2,
    aiCreationsLimit: 1,
    features: [
      "1 Day Access",
      "2 Clean PDF / DOCX Downloads",
      "1 AI Resume Creation",
      "All Premium Templates",
      "Full ATS Feedback",
    ],
  },
  {
    id: "weekly_pro",
    name: "Weekly Pro Plan",
    price: 199,
    originalPrice: 273,
    duration_days: 7,
    downloadsLimit: 10,
    aiCreationsLimit: 5,
    highlighted: true,
    features: [
      "7 Days Access",
      "10 Clean PDF / DOCX Downloads",
      "5 AI Resume Creations",
      "Cover Letter Generator",
      "All Premium Templates",
      "Full ATS Matching",
    ],
  },
  {
    id: "monthly_pro",
    name: "Monthly Pro Plan",
    price: 999,
    originalPrice: 1092,
    duration_days: 30,
    downloadsLimit: 30,
    aiCreationsLimit: 20,
    features: [
      "30 Days Access",
      "30 Clean PDF / DOCX Downloads",
      "20 AI Resume Creations",
      "Cover Letter Generator",
      "All Premium Templates",
      "Priority Support",
    ],
  },
];

/* ─── Helpers ──────────────────────────────────────── */

export function isPlanExpired(planExpiresAt: string | null | undefined): boolean {
  if (!planExpiresAt) return true;
  return new Date(planExpiresAt) <= new Date();
}

export function getEffectiveBenefits(
  plan: PlanId | undefined | null,
  planExpiresAt: string | null | undefined
): PlanBenefits {
  const planId = plan ?? "free";

  if (planId === "free") {
    return PLAN_BENEFITS.free;
  }

  // Check expiry for paid plan
  if (planExpiresAt && new Date(planExpiresAt) > new Date()) {
    return PLAN_BENEFITS[planId] ?? PLAN_BENEFITS.free;
  }

  return PLAN_BENEFITS.free;
}

export function hasFeature(
  plan: PlanId | undefined | null,
  planExpiresAt: string | null | undefined,
  feature: keyof PlanBenefits
): boolean {
  const benefits = getEffectiveBenefits(plan, planExpiresAt);
  const value = benefits[feature];
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value > 0;
  return false;
}

/**
 * Checks if a user on `currentPlanId` can upgrade to `targetPlanId`.
 * Users can only upgrade to a plan priced HIGHER than their currently active plan.
 */
export function canUpgradePlan(
  currentPlanId: PlanId | undefined | null,
  planExpiresAt: string | null | undefined,
  targetPlanId: PlanId
): boolean {
  const targetPlan = PLANS.find((p) => p.id === targetPlanId);
  if (!targetPlan || targetPlan.price === 0) return false;

  // If no active plan or plan is expired or free, user can buy any paid plan
  if (!currentPlanId || currentPlanId === "free" || isPlanExpired(planExpiresAt)) {
    return true;
  }

  const currentPlan = PLANS.find((p) => p.id === currentPlanId) ?? { price: 0 };
  
  // Can ONLY upgrade to a strictly higher-priced plan
  return targetPlan.price > currentPlan.price;
}
