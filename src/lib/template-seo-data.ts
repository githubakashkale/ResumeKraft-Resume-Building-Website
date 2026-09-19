/**
 * Extended SEO data for individual template pages.
 * Each template gets its own crawlable URL: /templates/[slug]
 */

export interface TemplateSEOData {
  slug: string;
  templateValue: string;
  name: string;
  image: string;
  style: string;
  badge?: string;
  shortDescription: string;
  longDescription: string;
  bestFor: string[];
  keyFeatures: string[];
  atsScore: string;
  industryFit: string[];
  formatType: "single-column" | "two-column" | "sidebar";
}

export const TEMPLATE_SEO_DATA: TemplateSEOData[] = [
  {
    slug: "athens",
    templateValue: "athens",
    name: "Athens",
    image: "/templates/athens-resume-templates.jpg",
    style: "Modern",
    badge: "Popular",
    shortDescription: "Clean, balanced layout with blue accents",
    longDescription:
      "The Athens resume template features a clean, well-balanced single-column layout with professional blue accent headers. It's designed for maximum ATS readability while maintaining a modern aesthetic that stands out to human reviewers. The structured sections ensure every piece of your career story is presented clearly.",
    bestFor: ["Software Engineers", "IT Professionals", "Mid-Level Managers", "Business Analysts"],
    keyFeatures: ["Blue accent headers", "Clean section dividers", "Optimal whitespace", "ATS-safe fonts"],
    atsScore: "98%",
    industryFit: ["IT Services", "Product Companies", "Consulting", "Banking & Finance"],
    formatType: "single-column",
  },
  {
    slug: "paris",
    templateValue: "paris",
    name: "Paris",
    image: "/templates/paris-resume-templates.jpg",
    style: "Classic",
    shortDescription: "Formal ATS-friendly serif style",
    longDescription:
      "The Paris template brings timeless elegance to your resume with a formal serif typography design. This classic layout is specifically optimized for traditional ATS systems used by enterprise companies and organizations worldwide. Its structured format ensures clear parsing across job boards and company portals.",
    bestFor: ["Senior Professionals", "Government Jobs", "Banking Sector", "Legal & Compliance"],
    keyFeatures: ["Serif typography", "Formal header layout", "Traditional sections", "Print-optimized"],
    atsScore: "99%",
    industryFit: ["Government", "Banking", "Legal", "Traditional Corporates"],
    formatType: "single-column",
  },
  {
    slug: "amsterdam",
    templateValue: "amsterdam",
    name: "Amsterdam",
    image: "/templates/amsterdam-4d95083c.jpg",
    style: "Minimal",
    shortDescription: "Compact, text-first minimalist format",
    longDescription:
      "Amsterdam is a minimalist resume template that puts your content front and center. With zero decorative elements, this text-first design ensures the resume stays simple to parse and easy to review. Ideal for freshers and experienced professionals who want to maximize content density without visual clutter.",
    bestFor: ["Freshers", "Academics", "Research Professionals", "Content Writers"],
    keyFeatures: ["Maximum content density", "Zero decorative elements", "Compact layout", "Universal ATS compatibility"],
    atsScore: "100%",
    industryFit: ["Academia", "Research", "Startups", "NGOs"],
    formatType: "single-column",
  },
  {
    slug: "stockholm",
    templateValue: "stockholm",
    name: "Stockholm",
    image: "/templates/stockholm-resume-templates.jpg",
    style: "Professional",
    badge: "Popular",
    shortDescription: "Structured corporate look with sidebar",
    longDescription:
      "The Stockholm template features a sophisticated two-column layout with a sidebar for skills, certifications, and contact details. The main column showcases your experience and education. This professional design is widely used by candidates applying to top IT companies, tech consultancies, and global enterprises.",
    bestFor: ["IT Professionals", "Project Managers", "Team Leads", "DevOps Engineers"],
    keyFeatures: ["Sidebar for skills", "Professional typography", "Structured sections", "Corporate-ready"],
    atsScore: "95%",
    industryFit: ["IT Services", "Telecom", "Manufacturing", "BFSI"],
    formatType: "two-column",
  },
  {
    slug: "berlin",
    templateValue: "berlin",
    name: "Berlin",
    image: "/templates/berlin-37dd67af.jpg",
    style: "Creative",
    shortDescription: "Bold typography with visual hierarchy",
    longDescription:
      "Berlin combines bold typography with a strong visual hierarchy to make your resume stand out. The design uses font weight and size variations to guide the reader's eye through your professional journey. Perfect for creative and tech professionals who want a modern look without sacrificing ATS compatibility.",
    bestFor: ["UI/UX Designers", "Product Managers", "Marketing Professionals", "Creative Directors"],
    keyFeatures: ["Bold headings", "Strong visual hierarchy", "Modern typography", "Clean structure"],
    atsScore: "96%",
    industryFit: ["Tech Startups", "Digital Marketing", "Design Agencies", "Product Companies"],
    formatType: "single-column",
  },
  {
    slug: "new-york",
    templateValue: "new_york",
    name: "New York",
    image: "/templates/new_york-afac6df9.jpg",
    style: "Corporate",
    badge: "New",
    shortDescription: "Corporate format with strong section structure",
    longDescription:
      "The New York template delivers a powerful corporate resume format with clearly defined sections and strong visual separation. Designed for professionals targeting Fortune 500 companies, MNCs, and senior leadership roles globally. The layout communicates authority and professionalism at first glance.",
    bestFor: ["Senior Engineers", "Directors", "VP-Level Executives", "Management Consultants"],
    keyFeatures: ["Strong section borders", "Corporate aesthetics", "Executive summary area", "Achievement-focused"],
    atsScore: "97%",
    industryFit: ["MNCs", "Consulting Firms", "Fortune 500", "Corporate Leadership"],
    formatType: "single-column",
  },
  {
    slug: "london",
    templateValue: "london",
    name: "London",
    image: "/templates/london-bd8262b0.jpg",
    style: "Executive",
    shortDescription: "Executive layout for senior roles",
    longDescription:
      "London is an executive-grade resume template crafted for C-suite, VP, and director-level professionals. With generous spacing, refined typography, and a distinguished layout, it conveys leadership and gravitas. Optimized for ATS systems used by executive recruitment firms and global headhunters.",
    bestFor: ["CXO Level", "Vice Presidents", "General Managers", "Board Members"],
    keyFeatures: ["Executive spacing", "Distinguished typography", "Leadership-focused layout", "Refined aesthetics"],
    atsScore: "97%",
    industryFit: ["Executive Recruitment", "Board Positions", "MNC Leadership", "PE/VC Firms"],
    formatType: "single-column",
  },
  {
    slug: "helsinki",
    templateValue: "helsinki",
    name: "Helsinki",
    image: "/templates/helsinki-ca1d2b7f.jpg",
    style: "Technical",
    shortDescription: "Technical layout with compact details",
    longDescription:
      "Helsinki is built for tech professionals who need to showcase dense technical information. With compact formatting and optimized section spacing, it fits certifications, tech stacks, project details, and contributions into a clean, scannable format. Ideal for software developers applying to top product and engineering companies.",
    bestFor: ["Software Developers", "Data Scientists", "Cloud Engineers", "Full Stack Developers"],
    keyFeatures: ["Compact tech sections", "Skill matrix friendly", "Project highlights area", "Dense but readable"],
    atsScore: "98%",
    industryFit: ["Product Companies", "SaaS Startups", "AI/ML Firms", "Cloud Services"],
    formatType: "single-column",
  },
  {
    slug: "prague",
    templateValue: "prague",
    name: "Prague",
    image: "/templates/prague-resume-templates.jpg",
    style: "Elegant",
    shortDescription: "Elegant single-column resume style",
    longDescription:
      "Prague offers an elegant single-column resume design with sophisticated typography and subtle styling. The template balances visual appeal with readable resume structure, making it suitable for professionals in both traditional and modern industries worldwide.",
    bestFor: ["HR Professionals", "Operations Managers", "Quality Analysts", "Supply Chain Managers"],
    keyFeatures: ["Elegant typography", "Subtle styling", "Single-column clarity", "Universal compatibility"],
    atsScore: "98%",
    industryFit: ["HR & Recruitment", "Operations", "Supply Chain", "Quality Management"],
    formatType: "single-column",
  },
  {
    slug: "shanghai",
    templateValue: "shanghai",
    name: "Shanghai",
    image: "/templates/shanghai-resume-templates.jpg",
    style: "Compact",
    shortDescription: "Space-efficient compact resume style",
    longDescription:
      "Shanghai maximizes every inch of page space with a compact, information-dense layout. Perfect for experienced professionals with extensive work history who need to fit 10+ years of experience into 1-2 pages. The space-efficient design maintains readability while packing in more content.",
    bestFor: ["Experienced Professionals (10+ years)", "Technical Architects", "Program Managers", "Senior Consultants"],
    keyFeatures: ["Maximum content density", "Space-efficient", "Multi-page support", "Concise formatting"],
    atsScore: "97%",
    industryFit: ["Enterprise IT", "System Integration", "Consulting", "Infrastructure"],
    formatType: "single-column",
  },
  {
    slug: "brussels",
    templateValue: "brussels",
    name: "Brussels",
    image: "/templates/brussels-resume-templates.jpg",
    style: "Two-Column",
    shortDescription: "Two-column professional layout",
    longDescription:
      "Brussels features a professional two-column layout that efficiently organizes your resume content. The left column handles contact information and skills while the right column showcases your experience and achievements. A balanced design that works well for mid to senior-level professionals.",
    bestFor: ["Project Managers", "Business Developers", "Account Managers", "Sales Professionals"],
    keyFeatures: ["Balanced two-column", "Skills sidebar", "Achievement highlights", "Professional tone"],
    atsScore: "94%",
    industryFit: ["Sales & Marketing", "Business Development", "Account Management", "Client Services"],
    formatType: "two-column",
  },
  {
    slug: "vienna",
    templateValue: "vienna",
    name: "Vienna",
    image: "/templates/vienna-resume-templates.jpg",
    style: "Traditional",
    shortDescription: "Traditional resume with refined typography",
    longDescription:
      "Vienna brings a refined traditional resume design with carefully chosen typography and classic section ordering. This template is trusted by professionals applying to conservative industries where traditional formatting is preferred, including banking, insurance, and public sectors.",
    bestFor: ["Banking Professionals", "Insurance Sector", "Administrative Roles", "Teaching Professionals"],
    keyFeatures: ["Traditional formatting", "Refined typography", "Conservative styling", "Industry-standard sections"],
    atsScore: "99%",
    industryFit: ["Banking", "Insurance", "Government", "Education"],
    formatType: "single-column",
  },
  {
    slug: "sydney",
    templateValue: "sydney",
    name: "Sydney",
    image: "/templates/sydney-resume-templates.jpg",
    style: "Bold",
    shortDescription: "Bold heading-led resume template",
    longDescription:
      "Sydney uses bold, impactful headings to create a resume that demands attention. The heading-led design ensures recruiters immediately identify key sections, while the clean body text maintains readability. Great for professionals who want to make a strong first impression in competitive job markets.",
    bestFor: ["Marketing Managers", "Brand Strategists", "Growth Hackers", "Startup Founders"],
    keyFeatures: ["Bold section headings", "High-impact layout", "Clean body text", "Attention-grabbing"],
    atsScore: "96%",
    industryFit: ["Marketing", "Advertising", "E-commerce", "D2C Brands"],
    formatType: "single-column",
  },
  {
    slug: "santiago",
    templateValue: "santiago",
    name: "Santiago",
    image: "/templates/santiago-e9da5710.jpg",
    style: "Fresh",
    shortDescription: "Fresh modern layout with clear hierarchy",
    longDescription:
      "Santiago provides a fresh, modern resume layout with crystal-clear visual hierarchy. The contemporary design uses subtle color accents and modern spacing to create a resume that feels current and professional. Ideal for freshers and early-career professionals entering the competitive job market.",
    bestFor: ["Freshers", "Campus Recruits", "Entry-Level Engineers", "MBA Graduates"],
    keyFeatures: ["Fresh modern design", "Clear hierarchy", "Subtle color accents", "Fresher-friendly"],
    atsScore: "97%",
    industryFit: ["Campus Placement", "Entry-Level IT", "MBA Programs", "Graduate Roles"],
    formatType: "single-column",
  },
  {
    slug: "tokyo",
    templateValue: "tokyo",
    name: "Tokyo",
    image: "/templates/specialist_traditional1-b43cbc80.jpg",
    style: "Specialist",
    shortDescription: "Specialist traditional resume template",
    longDescription:
      "Tokyo is a specialist resume template that blends traditional formatting with modern readability. Designed for domain experts and specialists who need to highlight deep expertise in specific areas. The structured layout accommodates certifications, publications, and specialized skills prominently.",
    bestFor: ["Domain Experts", "Certified Professionals", "Technical Specialists", "Research Scientists"],
    keyFeatures: ["Specialist sections", "Certification highlights", "Publication-friendly", "Domain expertise focus"],
    atsScore: "98%",
    industryFit: ["Pharma & Healthcare", "Engineering", "Research & Development", "Specialized Consulting"],
    formatType: "single-column",
  },
  {
    slug: "chicago",
    templateValue: "chicago",
    name: "Chicago",
    image: "/templates/new-template/chicago.jpg",
    style: "Modern",
    badge: "New",
    shortDescription: "Clean modern design with blue icon badges and section lines",
    longDescription:
      "Chicago brings a clean modern aesthetic with distinctive blue icon badges for each section and elegant divider lines. The icon-enhanced sections help recruiters quickly navigate your resume while maintaining full ATS compatibility. A fresh take on the modern professional resume.",
    bestFor: ["Frontend Developers", "UX Researchers", "Technical Writers", "Product Designers"],
    keyFeatures: ["Icon section badges", "Section divider lines", "Modern clean layout", "Blue accent theme"],
    atsScore: "96%",
    industryFit: ["Tech Companies", "Design Studios", "SaaS Products", "Digital Agencies"],
    formatType: "single-column",
  },
  {
    slug: "griffin",
    templateValue: "griffin",
    name: "Griffin",
    image: "/templates/new-template/griffin.jpg",
    style: "Elegant",
    shortDescription: "Cream background with left accent bar and 2-column skills",
    longDescription:
      "Griffin features a warm cream background with an elegant left accent bar that adds visual distinction without compromising ATS readability. The two-column skills section efficiently displays your technical competencies and soft skills side by side.",
    bestFor: ["Architects", "Civil Engineers", "Interior Designers", "Chartered Accountants"],
    keyFeatures: ["Cream background", "Left accent bar", "Two-column skills", "Warm elegant design"],
    atsScore: "95%",
    industryFit: ["Architecture", "Engineering Firms", "Design", "Finance & Accounting"],
    formatType: "sidebar",
  },
  {
    slug: "lincoln-park",
    templateValue: "lincoln_park",
    name: "Lincoln Park",
    image: "/templates/new-template/lincoln_park.jpg",
    style: "Technical",
    badge: "Popular",
    shortDescription: "High-density tech engineer format with arrow bullet points",
    longDescription:
      "Lincoln Park is the go-to template for tech engineers who need to showcase extensive project work, tech stacks, and contributions. With distinctive arrow bullet points and high-density formatting, it fits maximum technical detail into a clean, scannable format. One of our most popular templates for software engineers.",
    bestFor: ["Software Engineers", "Backend Developers", "System Architects", "DevOps Engineers"],
    keyFeatures: ["Arrow bullet points", "High-density tech format", "Tech stack sections", "Project-focused"],
    atsScore: "97%",
    industryFit: ["Product Companies", "IT Services", "Cloud/DevOps", "System Integration"],
    formatType: "single-column",
  },
  {
    slug: "marion",
    templateValue: "marion",
    name: "Marion",
    image: "/templates/new-template/marion.jpg",
    style: "Classic",
    shortDescription: "Split header with centered section dividers & circle bullets",
    longDescription:
      "Marion combines a distinctive split header with beautifully centered section dividers and circle bullet points. The balanced design creates a resume that's both visually appealing and highly organized. Perfect for professionals who want a polished, classic look.",
    bestFor: ["HR Managers", "Training & Development", "Customer Success", "Office Administration"],
    keyFeatures: ["Split header design", "Centered dividers", "Circle bullets", "Classic balanced layout"],
    atsScore: "97%",
    industryFit: ["Human Resources", "Administration", "Customer Service", "Training"],
    formatType: "single-column",
  },
  {
    slug: "passaic",
    templateValue: "passaic",
    name: "Passaic",
    image: "/templates/new-template/passaic.jpg",
    style: "ATS",
    shortDescription: "Vibrant cyan-teal ATS format with icon contact row",
    longDescription:
      "Passaic features a vibrant cyan-teal color scheme with an innovative icon-based contact information row. Built from the ground up for maximum ATS compatibility while maintaining visual distinction. The color scheme adds personality without triggering ATS parsing issues.",
    bestFor: ["Digital Marketers", "Social Media Managers", "SEO Specialists", "Content Strategists"],
    keyFeatures: ["Cyan-teal color scheme", "Icon contact row", "ATS-first design", "Vibrant yet professional"],
    atsScore: "98%",
    industryFit: ["Digital Marketing", "Social Media", "Content", "E-commerce"],
    formatType: "single-column",
  },
  {
    slug: "clean-blue",
    templateValue: "cleanblue",
    name: "Clean Blue",
    image: "/templates/new-template/cleanblue.png",
    style: "Two-Column",
    badge: "Popular",
    shortDescription: "Two-column sidebar layout with sky blue accents",
    longDescription:
      "Clean Blue is one of the most popular templates on ResumeKraft, featuring a two-column sidebar layout with calming sky blue accents. The sidebar efficiently displays skills, certifications, and languages while the main column showcases your career progression. Designed for professionals who prefer a calm two-column format.",
    bestFor: ["Full Stack Developers", "Data Analysts", "Business Analysts", "QA Engineers"],
    keyFeatures: ["Sky blue accents", "Sidebar layout", "Skills visualization", "Popular among users"],
    atsScore: "94%",
    industryFit: ["IT Companies", "Analytics Firms", "QA/Testing", "Startups"],
    formatType: "two-column",
  },
  {
    slug: "corporate",
    templateValue: "corporate",
    name: "Corporate",
    image: "/templates/new-template/corporate.jpg",
    style: "Corporate",
    shortDescription: "Framed header box with navy section bars and tag badges",
    longDescription:
      "The Corporate template features a distinguished framed header box with navy section bars and skill tag badges. This premium design communicates corporate readiness and professionalism. Perfect for candidates applying to top corporates, financial institutions, and MNCs.",
    bestFor: ["Corporate Strategists", "Management Trainees", "Financial Analysts", "Operations Directors"],
    keyFeatures: ["Framed header", "Navy section bars", "Skill tag badges", "Premium corporate feel"],
    atsScore: "96%",
    industryFit: ["Corporate Strategy", "Finance", "Operations", "MNC Management"],
    formatType: "single-column",
  },
  {
    slug: "general-ats",
    templateValue: "general_ats",
    name: "General ATS",
    image: "/templates/new-template/general_ats.png",
    style: "ATS",
    shortDescription: "Terracotta header bar with skill progress ratings",
    longDescription:
      "General ATS is purpose-built for maximum ATS compatibility with a distinctive terracotta header bar and visual skill progress ratings. Every element is designed to parse perfectly in enterprise ATS systems including Greenhouse, Lever, Workday, and Taleo. The gold standard for ATS-first resumes.",
    bestFor: ["Anyone Applying via ATS", "Mass Applicants", "IT Services Candidates", "Government Job Seekers"],
    keyFeatures: ["Maximum ATS score", "Skill progress bars", "Terracotta accents", "Enterprise ATS tested"],
    atsScore: "100%",
    industryFit: ["All Industries", "Government", "IT Services", "Mass Recruitment"],
    formatType: "single-column",
  },
  {
    slug: "professional-man",
    templateValue: "professional_man",
    name: "Professional Man",
    image: "/templates/new-template/professional_man.png",
    style: "Modern",
    shortDescription: "Gradient top banner card layout with photo frame & sidebar",
    longDescription:
      "Professional Man features a striking gradient top banner with an optional photo frame and sidebar layout. This modern card-style design creates a memorable first impression while keeping content well-organized. Ideal for professionals in client-facing roles where personal branding matters.",
    bestFor: ["Sales Directors", "Relationship Managers", "Consultants", "Freelancers"],
    keyFeatures: ["Gradient banner", "Photo frame option", "Card-style layout", "Personal branding focus"],
    atsScore: "92%",
    industryFit: ["Sales", "Consulting", "Freelancing", "Client-Facing Roles"],
    formatType: "sidebar",
  },
  {
    slug: "taxes",
    templateValue: "taxes",
    name: "Taxes",
    image: "/templates/new-template/taxes.jpg",
    style: "Executive",
    shortDescription: "Classic serif executive format with double line header",
    longDescription:
      "Taxes delivers a classic serif executive format with an elegant double line header separator. This traditional design is the preferred choice for senior professionals in finance, tax, and legal industries. The conservative yet refined aesthetic communicates expertise and trustworthiness.",
    bestFor: ["Chartered Accountants", "Tax Consultants", "CFOs", "Legal Advisors"],
    keyFeatures: ["Serif executive fonts", "Double line header", "Conservative design", "Trust-focused"],
    atsScore: "99%",
    industryFit: ["Finance", "Tax & Audit", "Legal", "Compliance"],
    formatType: "single-column",
  },
  {
    slug: "tokio",
    templateValue: "tokio",
    name: "Tokio",
    image: "/templates/new-template/tokio.jpg",
    style: "Creative",
    shortDescription: "Modern portfolio layout with photo frame & section icons",
    longDescription:
      "Tokio is a creative modern portfolio-style resume with an optional photo frame and distinctive section icons. The design bridges the gap between a traditional resume and a portfolio page, making it ideal for creative professionals who want to showcase their personality alongside their achievements.",
    bestFor: ["Graphic Designers", "Video Editors", "Creative Directors", "Art Directors"],
    keyFeatures: ["Portfolio-style layout", "Section icons", "Photo frame", "Creative expression"],
    atsScore: "93%",
    industryFit: ["Creative Agencies", "Media & Entertainment", "Gaming", "Fashion"],
    formatType: "two-column",
  },
];

/** Get all template slugs for static generation */
export function getAllTemplateSlugs(): string[] {
  return TEMPLATE_SEO_DATA.map((t) => t.slug);
}

/** Get template data by slug */
export function getTemplateBySlug(slug: string): TemplateSEOData | undefined {
  return TEMPLATE_SEO_DATA.find((t) => t.slug === slug);
}
