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
  {
    value: "rk_01",
    label: "Crimson Angle",
    description: "Slanted black header, circular objective & crimson footer band",
    image: "/templates/rk-set/rk_01.png",
    badge: "New",
  },
  {
    value: "rk_02",
    label: "Ochre Split",
    description: "Mustard-gold & charcoal sidebar with yellow skill bars",
    image: "/templates/rk-set/rk_02.png",
    badge: "New",
  },
  {
    value: "rk_03",
    label: "Midnight Gold",
    description: "Dark navy executive resume with bold gold frame & accents",
    image: "/templates/rk-set/rk_03.png",
    badge: "New",
  },
  {
    value: "rk_04",
    label: "Cobalt Timeline",
    description: "Cobalt profile panel paired with circle-check work timeline",
    image: "/templates/rk-set/rk_04.png",
    badge: "New",
  },
  {
    value: "rk_05",
    label: "Frost Ribbon",
    description: "Slanted ice-blue ribbons with crimson section rules",
    image: "/templates/rk-set/rk_05.png",
    badge: "New",
  },
  {
    value: "rk_06",
    label: "Sunset Gradient",
    description: "Dark hero, gradient contact banner & dot-rated skill meters",
    image: "/templates/rk-set/rk_06.png",
    badge: "New",
  },
  {
    value: "rk_07",
    label: "Sage Studio",
    description: "Clean white & light-gray split with sage segmented skill bars",
    image: "/templates/rk-set/rk_07.png",
    badge: "New",
  },
  {
    value: "rk_08",
    label: "Buttercup Timeline",
    description: "Warm cream sidebar with amber-gold timeline check nodes",
    image: "/templates/rk-set/rk_08.png",
    badge: "New",
  },
  {
    value: "rk_09",
    label: "Slate Banded",
    description: "Alternating horizontal bands with vertical timeline & icon badges",
    image: "/templates/rk-set/rk_09.png",
    badge: "New",
  },
  {
    value: "rk_10",
    label: "Prism Polygon",
    description: "Geometric low-poly banner, circular photo & olive skill meters",
    image: "/templates/rk-set/rk_10.png",
    badge: "New",
  },
  {
    value: "rk_11",
    label: "Charcoal Rail",
    description: "Minimal white 2-column layout with dark timeline rail & levels",
    image: "/templates/rk-set/rk_11.png",
    badge: "New",
  },
  {
    value: "rk_12",
    label: "Minimal Rail",
    description: "Sleek monochrome single-column resume with silver timeline rail",
    image: "/templates/rk-set/rk_12.png",
    badge: "New",
  },
  {
    value: "rk_13",
    label: "Framed Classic",
    description: "Executive framed name box with balanced 2-column hairline grid",
    image: "/templates/rk-set/rk_13.png",
    badge: "New",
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
  { value: "rk_01", name: "Crimson Angle", image: "/templates/rk-set/rk_01.png", style: "Creative", badge: "New" },
  { value: "rk_02", name: "Ochre Split", image: "/templates/rk-set/rk_02.png", style: "Two-Column", badge: "New" },
  { value: "rk_03", name: "Midnight Gold", image: "/templates/rk-set/rk_03.png", style: "Executive", badge: "New" },
  { value: "rk_04", name: "Cobalt Timeline", image: "/templates/rk-set/rk_04.png", style: "Modern", badge: "New" },
  { value: "rk_05", name: "Frost Ribbon", image: "/templates/rk-set/rk_05.png", style: "Modern", badge: "New" },
  { value: "rk_06", name: "Sunset Gradient", image: "/templates/rk-set/rk_06.png", style: "Creative", badge: "New" },
  { value: "rk_07", name: "Sage Studio", image: "/templates/rk-set/rk_07.png", style: "Modern", badge: "New" },
  { value: "rk_08", name: "Buttercup Timeline", image: "/templates/rk-set/rk_08.png", style: "Fresh", badge: "New" },
  { value: "rk_09", name: "Slate Banded", image: "/templates/rk-set/rk_09.png", style: "Corporate", badge: "New" },
  { value: "rk_10", name: "Prism Polygon", image: "/templates/rk-set/rk_10.png", style: "Creative", badge: "New" },
  { value: "rk_11", name: "Charcoal Rail", image: "/templates/rk-set/rk_11.png", style: "Professional", badge: "New" },
  { value: "rk_12", name: "Minimal Rail", image: "/templates/rk-set/rk_12.png", style: "Minimal", badge: "New" },
  { value: "rk_13", name: "Framed Classic", image: "/templates/rk-set/rk_13.png", style: "Classic", badge: "New" },
];
