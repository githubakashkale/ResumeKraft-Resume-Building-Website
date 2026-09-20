export interface Application {
  id: string;
  user_id: string;
  tailored_resume_id: string | null;
  company_name: string;
  job_title: string;
  platform: "linkedin" | "indeed" | "glassdoor" | "naukri" | "company_portal" | "foundit" | "instahyre" | "other";
  status: ApplicationStatus;
  applied_at: string | null;
  follow_up_date: string | null;
  salary_range: string | null;
  job_url: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export type ApplicationStatus =
  | "interested"
  | "saved"
  | "applied"
  | "assessment"
  | "viewed"
  | "shortlisted"
  | "interview"
  | "offered"
  | "rejected"
  | "withdrawn";

export const APPLICATION_STATUSES: {
  value: ApplicationStatus;
  label: string;
  color: string;
  emoji: string;
}[] = [
  { value: "interested", label: "Interested", color: "bg-slate-500", emoji: "👀" },
  { value: "saved", label: "Saved", color: "bg-surface-600", emoji: "📌" },
  { value: "applied", label: "Applied", color: "bg-primary-600", emoji: "📤" },
  { value: "assessment", label: "Assessment", color: "bg-cyan-600", emoji: "📝" },
  { value: "viewed", label: "Viewed", color: "bg-blue-600", emoji: "👀" },
  { value: "shortlisted", label: "Shortlisted", color: "bg-amber-600", emoji: "⭐" },
  { value: "interview", label: "Interview", color: "bg-purple-600", emoji: "🎤" },
  { value: "offered", label: "Offer", color: "bg-green-600", emoji: "🎉" },
  { value: "rejected", label: "Rejected", color: "bg-red-600", emoji: "❌" },
  { value: "withdrawn", label: "Withdrawn", color: "bg-slate-400", emoji: "↩️" },
];
