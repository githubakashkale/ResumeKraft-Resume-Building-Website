import type { ResumeTemplate } from "@/types/resume";

export interface TemplateConfig {
  value: ResumeTemplate;
  label: string;
  description: string;
  image: string;
  badge?: string;
}

export interface ShowcaseTemplate {
  name: string;
  image: string;
  style: string;
  badge?: string;
}

/** Active export templates with preview images from public/templates. */
export const TEMPLATE_OPTIONS: TemplateConfig[] = [
  {
    value: "athens",
    label: "Athens",
    description: "Clean, balanced layout with blue accents",
    image: "/templates/athens-resume-templates.jpg",
    badge: "Popular",
  },
  {
    value: "paris",
    label: "Paris",
    description: "Formal ATS-friendly serif style",
    image: "/templates/paris-resume-templates.jpg",
  },
  {
    value: "amsterdam",
    label: "Amsterdam",
    description: "Compact, text-first minimalist format",
    image: "/templates/amsterdam-4d95083c.jpg",
  },
  {
    value: "stockholm",
    label: "Stockholm",
    description: "Structured corporate look with sidebar",
    image: "/templates/stockholm-resume-templates.jpg",
    badge: "Popular",
  },
  {
    value: "berlin",
    label: "Berlin",
    description: "Bold typography with visual hierarchy",
    image: "/templates/berlin-37dd67af.jpg",
  },
  {
    value: "new_york",
    label: "New York",
    description: "Corporate format with strong section structure",
    image: "/templates/new_york-afac6df9.jpg",
    badge: "New",
  },
  {
    value: "london",
    label: "London",
    description: "Executive layout for senior roles",
    image: "/templates/london-bd8262b0.jpg",
  },
  {
    value: "helsinki",
    label: "Helsinki",
    description: "Technical layout with compact details",
    image: "/templates/helsinki-ca1d2b7f.jpg",
  },
  {
    value: "prague",
    label: "Prague",
    description: "Elegant single-column resume style",
    image: "/templates/prague-resume-templates.jpg",
  },
  {
    value: "shanghai",
    label: "Shanghai",
    description: "Space-efficient compact resume style",
    image: "/templates/shanghai-resume-templates.jpg",
  },
  {
    value: "brussels",
    label: "Brussels",
    description: "Two-column professional layout",
    image: "/templates/brussels-resume-templates.jpg",
  },
  {
    value: "vienna",
    label: "Vienna",
    description: "Traditional resume with refined typography",
    image: "/templates/vienna-resume-templates.jpg",
  },
  {
    value: "sydney",
    label: "Sydney",
    description: "Bold heading-led resume template",
    image: "/templates/sydney-resume-templates.jpg",
  },
  {
    value: "santiago",
    label: "Santiago",
    description: "Fresh modern layout with clear hierarchy",
    image: "/templates/santiago-e9da5710.jpg",
  },
  {
    value: "tokyo",
    label: "Tokyo",
    description: "Specialist traditional resume template",
    image: "/templates/specialist_traditional1-b43cbc80.jpg",
  },
];

/** All 15 templates for the landing page showcase gallery */
export const SHOWCASE_TEMPLATES: ShowcaseTemplate[] = [
  { name: "Athens", image: "/templates/athens-resume-templates.jpg", style: "Modern", badge: "Popular" },
  { name: "Paris", image: "/templates/paris-resume-templates.jpg", style: "Classic" },
  { name: "Amsterdam", image: "/templates/amsterdam-4d95083c.jpg", style: "Minimal" },
  { name: "Stockholm", image: "/templates/stockholm-resume-templates.jpg", style: "Professional", badge: "Popular" },
  { name: "Berlin", image: "/templates/berlin-37dd67af.jpg", style: "Creative" },
  { name: "New York", image: "/templates/new_york-afac6df9.jpg", style: "Corporate", badge: "New" },
  { name: "London", image: "/templates/london-bd8262b0.jpg", style: "Executive" },
  { name: "Helsinki", image: "/templates/helsinki-ca1d2b7f.jpg", style: "Technical" },
  { name: "Prague", image: "/templates/prague-resume-templates.jpg", style: "Elegant" },
  { name: "Shanghai", image: "/templates/shanghai-resume-templates.jpg", style: "Compact" },
  { name: "Brussels", image: "/templates/brussels-resume-templates.jpg", style: "Two-Column" },
  { name: "Vienna", image: "/templates/vienna-resume-templates.jpg", style: "Traditional" },
  { name: "Sydney", image: "/templates/sydney-resume-templates.jpg", style: "Bold" },
  { name: "Santiago", image: "/templates/santiago-e9da5710.jpg", style: "Fresh" },
  { name: "Tokyo", image: "/templates/specialist_traditional1-b43cbc80.jpg", style: "Specialist" },
];
