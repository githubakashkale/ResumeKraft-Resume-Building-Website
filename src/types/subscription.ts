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
  free_tailors_used: number;
  free_tailors_limit: number;
  created_at: string;
  updated_at: string;
}

/* ─── Plan IDs ─────────────────────────────────────── */

export type PlanId =
  | "free"
  | "two_day"
  | "seven_day"
  | "monthly"
  | "ninety_day"
  | "annual"
  | "basic"    // legacy
  | "premium"; // legacy

/* ─── Plan Benefits ────────────────────────────────── */

export interface PlanBenefits {
  aiCredits: number;
  downloads: boolean;
  coverLetters: boolean;
  fullAtsFeedback: boolean;
  premiumTemplates: boolean;
  aiSuggestions: boolean;
  maxResumes: number; // -1 = unlimited
}

/**
 * Central source of truth for what each plan unlocks.
 * When a user purchases a plan, ONLY these benefits are granted.
 */
export const PLAN_BENEFITS: Record<PlanId, PlanBenefits> = {
  free: {
    aiCredits: 3,
    downloads: false,
    coverLetters: false,
    fullAtsFeedback: false,
    premiumTemplates: false,
    aiSuggestions: false,
    maxResumes: 1,
  },
  two_day: {
    aiCredits: 20,
    downloads: true,
    coverLetters: false,
    fullAtsFeedback: true,
    premiumTemplates: true,
    aiSuggestions: true,
    maxResumes: 5,
  },
  seven_day: {
    aiCredits: 50,
    downloads: true,
    coverLetters: true,
    fullAtsFeedback: true,
    premiumTemplates: true,
    aiSuggestions: true,
    maxResumes: 10,
  },
  monthly: {
    aiCredits: 100,
    downloads: true,
    coverLetters: true,
    fullAtsFeedback: true,
    premiumTemplates: true,
    aiSuggestions: true,
    maxResumes: -1,
  },
  ninety_day: {
    aiCredits: 300,
    downloads: true,
    coverLetters: true,
    fullAtsFeedback: true,
    premiumTemplates: true,
    aiSuggestions: true,
    maxResumes: -1,
  },
  annual: {
    aiCredits: 1200,
    downloads: true,
    coverLetters: true,
    fullAtsFeedback: true,
    premiumTemplates: true,
    aiSuggestions: true,
    maxResumes: -1,
  },
  // Legacy plan IDs mapped to reasonable defaults
  basic: {
    aiCredits: 50,
    downloads: true,
    coverLetters: false,
    fullAtsFeedback: true,
    premiumTemplates: true,
    aiSuggestions: true,
    maxResumes: 10,
  },
  premium: {
    aiCredits: 300,
    downloads: true,
    coverLetters: true,
    fullAtsFeedback: true,
    premiumTemplates: true,
    aiSuggestions: true,
    maxResumes: -1,
  },
};

/* ─── Plan Definitions (for pricing UI & payment) ── */

export interface SubscriptionPlan {
  id: PlanId;
  name: string;
  price: number;
  duration_days: number;
  features: string[];
  highlighted?: boolean;
}

export const PLANS: SubscriptionPlan[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    duration_days: 0,
    features: [
      "1 resume",
      "Athens template only",
      "3 AI generations",
      "Basic ATS score",
    ],
  },
  {
    id: "two_day",
    name: "2-Day Pass",
    price: 20,
    duration_days: 2,
    features: [
      "Unlimited PDF & DOCX downloads",
      "All premium templates",
      "Full ATS feedback & AI suggestions",
      "20 AI generations • 5 resumes",
    ],
  },
  {
    id: "seven_day",
    name: "7-Day Pass",
    price: 49,
    duration_days: 7,
    features: [
      "Unlimited PDF & DOCX downloads",
      "All premium templates",
      "Cover letters & full ATS matching",
      "50 AI generations • 10 resumes",
    ],
  },
  {
    id: "monthly",
    name: "30-Day Premium",
    price: 99,
    duration_days: 30,
    highlighted: true,
    features: [
      "Unlimited downloads & resumes",
      "All premium templates",
      "Cover letters & full ATS matching",
      "100 AI generations",
    ],
  },
  {
    id: "ninety_day",
    name: "90-Day Premium",
    price: 199,
    duration_days: 90,
    features: [
      "Everything in 30-Day Premium",
      "Campus placement ready",
      "300 AI generations",
      "Priority support",
    ],
  },
  {
    id: "annual",
    name: "1-Year Premium",
    price: 499,
    duration_days: 365,
    features: [
      "Everything in Premium",
      "1 year of access",
      "1,200 AI generations",
      "Best value for heavy users",
    ],
  },
];

/* ─── Helpers ──────────────────────────────────────── */

/**
 * Returns the effective benefits for a user profile.
 * If the paid plan has expired, falls back to free-tier benefits.
 */
export function getEffectiveBenefits(
  plan: PlanId | undefined | null,
  planExpiresAt: string | null | undefined
): PlanBenefits {
  const planId = plan ?? "free";

  if (planId === "free") {
    return PLAN_BENEFITS.free;
  }

  // Paid plan — check expiry
  if (planExpiresAt && new Date(planExpiresAt) > new Date()) {
    return PLAN_BENEFITS[planId] ?? PLAN_BENEFITS.free;
  }

  // Expired paid plan → free benefits
  return PLAN_BENEFITS.free;
}

/**
 * Check if a specific feature is available for the user.
 */
export function hasFeature(
  plan: PlanId | undefined | null,
  planExpiresAt: string | null | undefined,
  feature: keyof PlanBenefits
): boolean {
  const benefits = getEffectiveBenefits(plan, planExpiresAt);
  const value = benefits[feature];
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value !== 0;
  return false;
}
