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
  plan: "free" | "basic" | "premium";
  plan_expires_at: string | null;
  free_tailors_used: number;
  free_tailors_limit: number;
  created_at: string;
  updated_at: string;
}

export interface SubscriptionPlan {
  id: string;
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
      "Unlimited AI tailoring",
      "Unlimited ATS scores",
      "1 PDF template",
      "5 application tracking",
    ],
  },
  {
    id: "basic",
    name: "Job Seeker",
    price: 299,
    duration_days: 30,
    highlighted: true,
    features: [
      "Unlimited AI tailoring",
      "Unlimited ATS scoring",
      "All 3 PDF templates",
      "Cover letter generation",
      "Career gap reframing",
      "Unlimited application tracking",
      "10 resume versions",
    ],
  },
  {
    id: "premium",
    name: "Career Pro",
    price: 599,
    duration_days: 60,
    features: [
      "Everything in Job Seeker",
      "60 days access",
      "Unlimited resume versions",
      "Payment receipt emails",
      "Follow-up email templates",
      "Priority AI processing",
      "Naukri profile optimization",
      "LinkedIn summary generator",
    ],
  },
];
