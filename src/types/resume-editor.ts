import type { ResumeSection, ResumeTemplate } from "@/types/resume";

export type EditorTab = "edit" | "customize";

export type ResumeFontFamily =
  | "inter"
  | "helvetica"
  | "georgia"
  | "times"
  | "system";

export type ResumeSpacing = "compact" | "normal" | "relaxed";

export type ResumeLayoutMode = "single" | "two-column";

export interface ResumeCustomization {
  accentColor: string;
  fontFamily: ResumeFontFamily;
  spacing: ResumeSpacing;
  layout: ResumeLayoutMode;
  sectionOrder: ResumeSectionKey[];
}

export type ResumeSectionKey =
  | "summary"
  | "experience"
  | "education"
  | "skills"
  | "projects"
  | "certifications"
  | "languages"
  | "achievements";

export interface ResumeRenderOptions {
  accentColor?: string;
  fontFamily?: ResumeFontFamily;
  spacing?: ResumeSpacing;
  layout?: ResumeLayoutMode;
  sectionOrder?: ResumeSectionKey[];
  /** Export-only: small footer mark. Never persist into saved resume JSON. */
  showWatermark?: boolean;
}

export interface ResumeEditorDraft {
  title: string;
  template: ResumeTemplate;
  data: ResumeSection;
  customization: ResumeCustomization;
  rawResumeText?: string;
  resumeSource?: "manual" | "upload_pdf" | "upload_docx" | "ai";
  updatedAt: string;
}

export const DEFAULT_ACCENT = "#1e4d3e";

export const THEME_COLORS = [
  { id: "forest", value: "#1e4d3e", label: "Forest" },
  { id: "navy", value: "#1e3a8a", label: "Navy" },
  { id: "burgundy", value: "#7f1d1d", label: "Burgundy" },
  { id: "purple", value: "#5b21b6", label: "Purple" },
  { id: "slate", value: "#334155", label: "Slate" },
  { id: "teal", value: "#0f766e", label: "Teal" },
] as const;

export const FONT_OPTIONS: { id: ResumeFontFamily; label: string; css: string }[] = [
  { id: "inter", label: "Inter", css: "'Inter', system-ui, sans-serif" },
  { id: "helvetica", label: "Helvetica", css: "'Helvetica Neue', Helvetica, Arial, sans-serif" },
  { id: "georgia", label: "Georgia", css: "Georgia, 'Times New Roman', serif" },
  { id: "times", label: "Times", css: "'Times New Roman', Times, serif" },
  { id: "system", label: "System", css: "system-ui, -apple-system, sans-serif" },
];

export const DEFAULT_SECTION_ORDER: ResumeSectionKey[] = [
  "summary",
  "experience",
  "education",
  "skills",
  "projects",
  "certifications",
  "languages",
  "achievements",
];

export const DEFAULT_CUSTOMIZATION: ResumeCustomization = {
  accentColor: DEFAULT_ACCENT,
  fontFamily: "helvetica",
  spacing: "normal",
  layout: "single",
  sectionOrder: [...DEFAULT_SECTION_ORDER],
};
