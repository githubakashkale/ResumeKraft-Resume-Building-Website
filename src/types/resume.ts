export type ResumeMode = "it_services" | "product" | "government" | "fresher" | "startup";
export type ResumeTemplate =
  | "athens"
  | "paris"
  | "amsterdam"
  | "stockholm"
  | "berlin"
  | "new_york"
  | "london"
  | "helsinki"
  | "prague"
  | "shanghai"
  | "brussels"
  | "vienna"
  | "sydney"
  | "santiago"
  | "tokyo"
  | "chicago"
  | "griffin"
  | "lincoln_park"
  | "marion"
  | "passaic"
  | "cleanblue"
  | "corporate"
  | "general_ats"
  | "professional_man"
  | "taxes"
  | "tokio"
  | "rk_01"
  | "rk_02"
  | "rk_03"
  | "rk_04"
  | "rk_05"
  | "rk_06"
  | "rk_07"
  | "rk_08"
  | "rk_09"
  | "rk_10"
  | "rk_11"
  | "rk_12"
  | "rk_13"
  | "modern"
  | "classic"
  | "minimal"
  | "professional"
  | "creative";

export interface ResumeSection {
  personal_info?: {
    name?: string;
    jobTitle?: string;
    email?: string;
    phone?: string;
    address?: string;
    photoUrl?: string;
    links?: string[];
  };
  summary: string;
  experience: ExperienceEntry[];
  skills: {
    technical: string[];
    tools: string[];
    soft: string[];
  };
  education: EducationEntry[];
  certifications: string[];
  projects: ProjectEntry[];
  languages?: string[];
  hobbies?: string[];
  achievements?: string[];
}

export interface ExperienceEntry {
  title: string;
  company: string;
  location?: string;
  duration: string;
  bullets: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  year: string;
  grade?: string;
}

export interface ProjectEntry {
  name: string;
  description: string;
  technologies: string[];
  link?: string;
}

export interface Resume {
  id: string;
  user_id: string;
  title: string;
  raw_text: string | null;
  structured_data: ResumeSection | null;
  source: "upload_pdf" | "upload_docx" | "manual" | "linkedin";
  is_master: boolean;
  created_at: string;
  updated_at: string;
}

export interface TailoredResume {
  id: string;
  user_id: string;
  base_resume_id: string | null;
  job_title: string;
  company_name: string | null;
  job_description: string;
  mode: ResumeMode;
  tailored_data: ResumeSection;
  ats_score: number | null;
  ats_feedback: ATSFeedback | null;
  cover_letter: string | null;
  template: ResumeTemplate;
  download_count: number;
  created_at: string;
}

export interface ATSFeedback {
  overall_score: number;
  keyword_match: {
    matched: string[];
    missing_critical: string[];
    missing_nice_to_have: string[];
  };
  format_issues: string[];
  section_scores: {
    summary: number;
    experience: number;
    skills: number;
    education: number;
  };
  suggestions: string[];
  naukri_optimization: string[];
}

export interface TailorRequest {
  resumeText: string;
  jobDescription: string;
  mode: ResumeMode;
  noticePeriod?: string;
  hasCareerGap?: boolean;
  gapDetails?: string;
}

export interface TailorResponse {
  tailoredResume: ResumeSection;
  atsScore: number;
  atsFeedback: ATSFeedback;
  coverLetter: string;
  improvements: string[];
}
