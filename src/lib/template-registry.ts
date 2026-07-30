import { TEMPLATE_OPTIONS, type TemplateConfig } from "@/lib/template-config";
import type { ResumeTemplate } from "@/types/resume";

export type TemplateFilter = "all" | "ats" | "two_column" | "with_photo" | "free";

export interface TemplateRegistryEntry extends TemplateConfig {
  /** Maps to renderResumeTemplate() — one of the 15 city templates */
  supportsAts: boolean;
  supportsPdf: boolean;
  supportsDocx: boolean;
  twoColumn: boolean;
  supportsPhoto: boolean;
  isFree: boolean;
  defaultAccent: string;
}

const ATS_TEMPLATES = new Set<ResumeTemplate>([
  "paris",
  "tokyo",
  "stockholm",
  "new_york",
  "prague",
  "helsinki",
  "shanghai",
  "lincoln_park",
  "marion",
  "passaic",
  "general_ats",
  "taxes",
]);

const TWO_COLUMN_TEMPLATES = new Set<ResumeTemplate>([
  "stockholm",
  "berlin",
  "brussels",
  "sydney",
  "london",
  "cleanblue",
  "professional_man",
  "griffin",
]);

const PHOTO_TEMPLATES = new Set<ResumeTemplate>([
  "stockholm",
  "berlin",
  "brussels",
  "sydney",
  "london",
  "new_york",
  "professional_man",
  "tokio",
]);

function enrich(config: TemplateConfig): TemplateRegistryEntry {
  const value = config.value;
  return {
    ...config,
    supportsAts: ATS_TEMPLATES.has(value),
    supportsPdf: true,
    supportsDocx: true,
    twoColumn: TWO_COLUMN_TEMPLATES.has(value),
    supportsPhoto: PHOTO_TEMPLATES.has(value),
    isFree: true,
    defaultAccent:
      value === "berlin" || value === "sydney"
        ? "#0ea5e9"
        : value === "paris" || value === "tokyo"
          ? "#1e3a8a"
          : "#1e4d3e",
  };
}

/** All 15 templates from public/templates — sourced from template-config (folder assets). */
export const TEMPLATE_REGISTRY: TemplateRegistryEntry[] = TEMPLATE_OPTIONS.map(enrich);

export function getTemplateEntry(id: ResumeTemplate): TemplateRegistryEntry {
  return TEMPLATE_REGISTRY.find((t) => t.value === id) ?? TEMPLATE_REGISTRY[0];
}

export function filterTemplates(
  filter: TemplateFilter,
  entries: TemplateRegistryEntry[] = TEMPLATE_REGISTRY
): TemplateRegistryEntry[] {
  switch (filter) {
    case "ats":
      return entries.filter((t) => t.supportsAts);
    case "two_column":
      return entries.filter((t) => t.twoColumn);
    case "with_photo":
      return entries.filter((t) => t.supportsPhoto);
    case "free":
      return entries.filter((t) => t.isFree);
    default:
      return entries;
  }
}
