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
  "rk_11",
  "rk_12",
  "rk_13",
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
  "rk_01",
  "rk_02",
  "rk_03",
  "rk_04",
  "rk_05",
  "rk_06",
  "rk_07",
  "rk_08",
  "rk_09",
  "rk_10",
  "rk_11",
  "rk_13",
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
  "rk_02",
  "rk_03",
  "rk_04",
  "rk_05",
  "rk_06",
  "rk_07",
  "rk_08",
  "rk_09",
  "rk_10",
  "rk_11",
  "rk_12",
  "rk_13",
]);

const DEFAULT_ACCENTS: Partial<Record<ResumeTemplate, string>> = {
  berlin: "#0ea5e9",
  sydney: "#0ea5e9",
  paris: "#1e3a8a",
  tokyo: "#1e3a8a",
  rk_01: "#E62A5D",
  rk_02: "#D8BD30",
  rk_03: "#D4A50B",
  rk_04: "#1B6CA8",
  rk_05: "#BA4044",
  rk_06: "#D93870",
  rk_07: "#6E9B47",
  rk_08: "#F5B800",
  rk_09: "#3B6EC2",
  rk_10: "#7BA348",
  rk_11: "#1F2937",
  rk_12: "#6B7280",
  rk_13: "#111827",
};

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
    defaultAccent: DEFAULT_ACCENTS[value] ?? "#1e4d3e",
  };
}

/** All templates from public/templates — sourced from template-config. */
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
