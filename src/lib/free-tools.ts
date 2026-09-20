import {
  BarChart3,
  FileSearch,
  Gauge,
  MessageSquareText,
  UserRound,
  type LucideIcon,
} from "lucide-react";

export type FreeToolSlug =
  | "ats-resume-checker"
  | "resume-score-calculator"
  | "resume-keyword-analyzer"
  | "linkedin-profile-reviewer"
  | "interview-question-generator";

export type FreeTool = {
  slug: FreeToolSlug;
  title: string;
  shortTitle: string;
  description: string;
  metaDescription: string;
  primaryInputLabel: string;
  secondaryInputLabel?: string;
  primaryPlaceholder: string;
  secondaryPlaceholder?: string;
  icon: LucideIcon;
  accent: string;
};

/** Serializable tool fields safe to pass from Server → Client Components. */
export type FreeToolClientData = Omit<FreeTool, "icon">;

export const FREE_TOOL_ICONS: Record<FreeToolSlug, LucideIcon> = {
  "ats-resume-checker": FileSearch,
  "resume-score-calculator": Gauge,
  "resume-keyword-analyzer": BarChart3,
  "linkedin-profile-reviewer": UserRound,
  "interview-question-generator": MessageSquareText,
};

export const FREE_TOOLS: FreeTool[] = [
  {
    slug: "ats-resume-checker",
    title: "ATS Resume Checker",
    shortTitle: "ATS Checker",
    description:
      "Check whether your resume uses clear sections, readable formatting, and role-relevant keywords before you apply.",
    metaDescription:
      "Free ATS resume checker by ResumeKraft. Paste your resume and job description to review structure, keywords, readability, and missing sections.",
    primaryInputLabel: "Resume text",
    secondaryInputLabel: "Target job description",
    primaryPlaceholder:
      "Paste your resume text here. Include summary, experience, skills, education, and projects for the most useful score.",
    secondaryPlaceholder:
      "Paste the job description here to compare your resume against required skills, tools, and responsibilities.",
    icon: FileSearch,
    accent: "text-blue-600 bg-blue-50 border-blue-100",
  },
  {
    slug: "resume-score-calculator",
    title: "Resume Score Calculator",
    shortTitle: "Resume Score",
    description:
      "Get a practical resume score based on completeness, action verbs, metrics, length, and section clarity.",
    metaDescription:
      "Calculate your resume score for free. Review completeness, measurable impact, section quality, and role readiness with ResumeKraft.",
    primaryInputLabel: "Resume text",
    primaryPlaceholder:
      "Paste your resume text here to calculate a practical quality score and improvement checklist.",
    icon: Gauge,
    accent: "text-emerald-600 bg-emerald-50 border-emerald-100",
  },
  {
    slug: "resume-keyword-analyzer",
    title: "Resume Keyword Analyzer",
    shortTitle: "Keyword Analyzer",
    description:
      "Compare your resume with a job description and identify missing technical, domain, and responsibility keywords.",
    metaDescription:
      "Free resume keyword analyzer. Compare a resume to a job description and find missing keywords, repeated terms, and match gaps.",
    primaryInputLabel: "Resume text",
    secondaryInputLabel: "Target job description",
    primaryPlaceholder:
      "Paste your resume text here. The analyzer will extract prominent keywords and compare them with the job description.",
    secondaryPlaceholder:
      "Paste the job description here. Include responsibilities and requirements for a sharper keyword gap report.",
    icon: BarChart3,
    accent: "text-amber-600 bg-amber-50 border-amber-100",
  },
  {
    slug: "linkedin-profile-reviewer",
    title: "LinkedIn Profile Reviewer",
    shortTitle: "LinkedIn Review",
    description:
      "Review your LinkedIn headline, about section, experience, and skills for clarity and recruiter scan value.",
    metaDescription:
      "Free LinkedIn profile reviewer. Paste your LinkedIn headline, about section, and experience to get practical improvement suggestions.",
    primaryInputLabel: "LinkedIn profile text",
    primaryPlaceholder:
      "Paste your LinkedIn headline, about section, experience summary, and skills. Do not include private messages or sensitive data.",
    icon: UserRound,
    accent: "text-sky-600 bg-sky-50 border-sky-100",
  },
  {
    slug: "interview-question-generator",
    title: "Interview Question Generator",
    shortTitle: "Interview Questions",
    description:
      "Generate focused interview questions from a job description, resume, or target role.",
    metaDescription:
      "Free interview question generator. Create role-specific technical, behavioral, and project questions from a resume or job description.",
    primaryInputLabel: "Role, resume, or job description",
    primaryPlaceholder:
      "Paste a job description, resume summary, or target role. Example: React developer with 3 years of experience applying to SaaS startups.",
    icon: MessageSquareText,
    accent: "text-purple-600 bg-purple-50 border-purple-100",
  },
];

export function getFreeTool(slug: string) {
  return FREE_TOOLS.find((tool) => tool.slug === slug);
}

export function toClientTool(tool: FreeTool): FreeToolClientData {
  return {
    slug: tool.slug,
    title: tool.title,
    shortTitle: tool.shortTitle,
    description: tool.description,
    metaDescription: tool.metaDescription,
    primaryInputLabel: tool.primaryInputLabel,
    secondaryInputLabel: tool.secondaryInputLabel,
    primaryPlaceholder: tool.primaryPlaceholder,
    secondaryPlaceholder: tool.secondaryPlaceholder,
    accent: tool.accent,
  };
}
