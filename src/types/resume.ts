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
  | "pro_01"
  | "pro_02"
  | "pro_03"
  | "pro_04"
  | "pro_05"
  | "pro_06"
  | "pro_07"
  | "pro_08"
  | "pro_09"
  | "pro_10"
  | "pro_11"
  | "pro_12"
  | "pro_13"
  | "pro_14"
  | "pro_15"
  | "pro_16"
  | "pro_17"
  | "pro_18"
  | "pro_19"
  | "pro_20"
  | "pro_21"
  | "pro_22"
  | "pro_23"
  | "pro_24"
  | "pro_25"
  | "pro_26"
  | "pro_27"
  | "pro_28"
  | "pro_29"
  | "pro_30"
  | "pro_31"
  | "pro_32"
  | "pro_33"
  | "pro_34"
  | "pro_35"
  | "pro_36"
  | "pro_37"
  | "pro_38"
  | "pro_39"
  | "pro_40"
  | "pro_41"
  | "pro_42"
  | "pro_43"
  | "pro_44"
  | "pro_45"
  | "pro_46"
  | "pro_47"
  | "pro_48"
  | "pro_49"
  | "pro_50"
  | "pro_51"
  | "pro_52"
  | "pro_53"
  | "pro_54"
  | "pro_55"
  | "pro_56"
  | "pro_57"
  | "pro_58"
  | "pro_59"
  | "pro_60"
  | "pro_61"
  | "pro_62"
  | "pro_63"
  | "pro_64"
  | "pro_65"
  | "pro_66"
  | "pro_67"
  | "pro_68"
  | "pro_69"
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
