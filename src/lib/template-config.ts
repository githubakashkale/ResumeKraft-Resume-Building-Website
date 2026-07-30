import type { ResumeTemplate } from "@/types/resume";

export interface TemplateConfig {
  value: ResumeTemplate;
  label: string;
  description: string;
  image: string;
  badge?: string;
}

export interface ShowcaseTemplate {
  value: ResumeTemplate;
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
  {
    value: "chicago",
    label: "Chicago",
    description: "Clean modern design with blue icon badges and section lines",
    image: "/templates/new-template/chicago.jpg",
    badge: "New",
  },
  {
    value: "griffin",
    label: "Griffin",
    description: "Cream background with left accent bar and 2-column skills",
    image: "/templates/new-template/griffin.jpg",
  },
  {
    value: "lincoln_park",
    label: "Lincoln Park",
    description: "High-density tech engineer format with arrow bullet points",
    image: "/templates/new-template/lincoln_park.jpg",
    badge: "Popular",
  },
  {
    value: "marion",
    label: "Marion",
    description: "Split header with centered section dividers & circle bullets",
    image: "/templates/new-template/marion.jpg",
  },
  {
    value: "passaic",
    label: "Passaic",
    description: "Vibrant cyan-teal ATS format with icon contact row",
    image: "/templates/new-template/passaic.jpg",
  },
  {
    value: "cleanblue",
    label: "Clean Blue",
    description: "Two-column sidebar layout with sky blue accents",
    image: "/templates/new-template/cleanblue.png",
    badge: "Popular",
  },
  {
    value: "corporate",
    label: "Corporate",
    description: "Framed header box with navy section bars and tag badges",
    image: "/templates/new-template/corporate.jpg",
  },
  {
    value: "general_ats",
    label: "General ATS",
    description: "Terracotta header bar with skill progress ratings",
    image: "/templates/new-template/general_ats.png",
  },
  {
    value: "professional_man",
    label: "Professional Man",
    description: "Gradient top banner card layout with photo frame & sidebar",
    image: "/templates/new-template/professional_man.png",
  },
  {
    value: "taxes",
    label: "Taxes",
    description: "Classic serif executive format with double line header",
    image: "/templates/new-template/taxes.jpg",
  },
  {
    value: "tokio",
    label: "Tokio",
    description: "Modern portfolio layout with photo frame & section icons",
    image: "/templates/new-template/tokio.jpg",
  },
];

/** All templates for the landing page showcase gallery */
export const SHOWCASE_TEMPLATES: ShowcaseTemplate[] = [
  { value: "athens", name: "Athens", image: "/templates/athens-resume-templates.jpg", style: "Modern", badge: "Popular" },
  { value: "paris", name: "Paris", image: "/templates/paris-resume-templates.jpg", style: "Classic" },
  { value: "amsterdam", name: "Amsterdam", image: "/templates/amsterdam-4d95083c.jpg", style: "Minimal" },
  { value: "stockholm", name: "Stockholm", image: "/templates/stockholm-resume-templates.jpg", style: "Professional", badge: "Popular" },
  { value: "berlin", name: "Berlin", image: "/templates/berlin-37dd67af.jpg", style: "Creative" },
  { value: "new_york", name: "New York", image: "/templates/new_york-afac6df9.jpg", style: "Corporate", badge: "New" },
  { value: "london", name: "London", image: "/templates/london-bd8262b0.jpg", style: "Executive" },
  { value: "helsinki", name: "Helsinki", image: "/templates/helsinki-ca1d2b7f.jpg", style: "Technical" },
  { value: "prague", name: "Prague", image: "/templates/prague-resume-templates.jpg", style: "Elegant" },
  { value: "shanghai", name: "Shanghai", image: "/templates/shanghai-resume-templates.jpg", style: "Compact" },
  { value: "brussels", name: "Brussels", image: "/templates/brussels-resume-templates.jpg", style: "Two-Column" },
  { value: "vienna", name: "Vienna", image: "/templates/vienna-resume-templates.jpg", style: "Traditional" },
  { value: "sydney", name: "Sydney", image: "/templates/sydney-resume-templates.jpg", style: "Bold" },
  { value: "santiago", name: "Santiago", image: "/templates/santiago-e9da5710.jpg", style: "Fresh" },
  { value: "tokyo", name: "Tokyo", image: "/templates/specialist_traditional1-b43cbc80.jpg", style: "Specialist" },
  { value: "chicago", name: "Chicago", image: "/templates/new-template/chicago.jpg", style: "Modern", badge: "New" },
  { value: "griffin", name: "Griffin", image: "/templates/new-template/griffin.jpg", style: "Elegant" },
  { value: "lincoln_park", name: "Lincoln Park", image: "/templates/new-template/lincoln_park.jpg", style: "Technical", badge: "Popular" },
  { value: "marion", name: "Marion", image: "/templates/new-template/marion.jpg", style: "Classic" },
  { value: "passaic", name: "Passaic", image: "/templates/new-template/passaic.jpg", style: "ATS" },
  { value: "cleanblue", name: "Clean Blue", image: "/templates/new-template/cleanblue.png", style: "Two-Column", badge: "Popular" },
  { value: "corporate", name: "Corporate", image: "/templates/new-template/corporate.jpg", style: "Corporate" },
  { value: "general_ats", name: "General ATS", image: "/templates/new-template/general_ats.png", style: "ATS" },
  { value: "professional_man", name: "Professional Man", image: "/templates/new-template/professional_man.png", style: "Modern" },
  { value: "taxes", name: "Taxes", image: "/templates/new-template/taxes.jpg", style: "Executive" },
  { value: "tokio", name: "Tokio", image: "/templates/new-template/tokio.jpg", style: "Creative" },
];
