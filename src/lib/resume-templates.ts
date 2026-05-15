// filepath: src/lib/resume-templates.ts
import { ResumeSection } from "@/types/resume";

export type ResumeTemplate = 
  | "classic"
  | "modern"
  | "compact"
  | "executive"
  | "minimal"
  | "product";

export interface TemplateConfig {
  id: ResumeTemplate;
  name: string;
  description: string;
  layout: "single-column" | "two-column" | "header-focused";
  accentColor: string;
}

export const templates: TemplateConfig[] = [
  {
    id: "classic",
    name: "Classic",
    description: "Traditional clean layout with clear section headers",
    layout: "single-column",
    accentColor: "#1e293b",
  },
  {
    id: "modern",
    name: "Modern",
    description: "Contemporary design with subtle styling and good spacing",
    layout: "single-column",
    accentColor: "#3b82f6",
  },
  {
    id: "compact",
    name: "Compact",
    description: "Space-efficient layout for longer resumes",
    layout: "two-column",
    accentColor: "#059669",
  },
  {
    id: "executive",
    name: "Executive",
    description: "Professional layout for senior roles",
    layout: "header-focused",
    accentColor: "#7c3aed",
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Clean and simple with maximum readability",
    layout: "single-column",
    accentColor: "#475569",
  },
  {
    id: "product",
    name: "Product",
    description: "Designed for product roles with metrics focus",
    layout: "two-column",
    accentColor: "#f59e0b",
  },
];

export function getTemplate(id: ResumeTemplate): TemplateConfig {
  return templates.find((t) => t.id === id) ?? templates[0];
}

// Template-specific formatting functions
export function formatResumeForTemplate(
  data: ResumeSection,
  templateId: ResumeTemplate
): string {
  switch (templateId) {
    case "classic":
      return formatClassic(data);
    case "modern":
      return formatModern(data);
    case "compact":
      return formatCompact(data);
    case "executive":
      return formatExecutive(data);
    case "minimal":
      return formatMinimal(data);
    case "product":
      return formatProduct(data);
    default:
      return formatClassic(data);
  }
}

function formatClassic(data: ResumeSection): string {
  const lines: string[] = [];
  
  // Header
  if (data.personal_info) {
    lines.push(data.personal_info.name ?? "");
    lines.push([data.personal_info.email, data.personal_info.phone].filter(Boolean).join(" | "));
    if (data.personal_info.links?.length) {
      lines.push(data.personal_info.links.join(" | "));
    }
    lines.push("");
  }

  // Summary
  lines.push("PROFESSIONAL SUMMARY");
  lines.push(data.summary);
  lines.push("");

  // Experience
  lines.push("PROFESSIONAL EXPERIENCE");
  for (const exp of data.experience) {
    lines.push(`${exp.title} | ${exp.company}`);
    if (exp.location) lines.push(exp.location);
    lines.push(exp.duration);
    for (const bullet of exp.bullets) {
      lines.push(`• ${bullet}`);
    }
    lines.push("");
  }

  // Skills
  lines.push("SKILLS");
  lines.push(`Technical: ${data.skills.technical.join(", ")}`);
  lines.push(`Tools: ${data.skills.tools.join(", ")}`);
  lines.push(`Soft: ${data.skills.soft.join(", ")}`);
  lines.push("");

  // Education
  lines.push("EDUCATION");
  for (const edu of data.education) {
    lines.push(`${edu.degree} | ${edu.institution} | ${edu.year}`);
    if (edu.grade) lines.push(`Grade: ${edu.grade}`);
  }

  return lines.join("\n");
}

function formatModern(data: ResumeSection): string {
  const lines: string[] = [];
  
  // Header with accent
  if (data.personal_info) {
    lines.push(`━━ ${data.personal_info.name ?? ""} ━━`);
    lines.push([data.personal_info.email, data.personal_info.phone].filter(Boolean).join("  •  "));
    if (data.personal_info.links?.length) {
      lines.push(data.personal_info.links.join("  •  "));
    }
    lines.push("");
  }

  // Summary
  lines.push(">> SUMMARY");
  lines.push(data.summary);
  lines.push("");

  // Experience with modern styling
  lines.push(">> EXPERIENCE");
  for (const exp of data.experience) {
    lines.push(`◇ ${exp.title} @ ${exp.company}`);
    lines.push(`  ${exp.duration}${exp.location ? ` | ${exp.location}` : ""}`);
    for (const bullet of exp.bullets) {
      lines.push(`  → ${bullet}`);
    }
    lines.push("");
  }

  // Skills
  lines.push(">> SKILLS");
  lines.push(`Tech: [${data.skills.technical.join(", ")}]`);
  lines.push(`Tools: {${data.skills.tools.join(", ")}}`);
  lines.push("");

  // Education
  lines.push(">> EDUCATION");
  for (const edu of data.education) {
    lines.push(`○ ${edu.degree} — ${edu.institution} (${edu.year})`);
  }

  return lines.join("\n");
}

function formatCompact(data: ResumeSection): string {
  const lines: string[] = [];
  
  // Compact header
  if (data.personal_info) {
    lines.push(`${data.personal_info.name} | ${data.personal_info.email} | ${data.personal_info.phone}`);
    if (data.personal_info.links?.length) {
      lines.push(data.personal_info.links.join(" | "));
    }
  }

  lines.push(`SUMMARY: ${data.summary}`);
  lines.push("");

  // Experience in compact table-like format
  lines.push("EXP:");
  for (const exp of data.experience) {
    lines.push(`${exp.title} | ${exp.company} | ${exp.duration}`);
    lines.push(`  ${exp.bullets.join("; ")}`);
  }
  lines.push("");

  // Skills compact
  lines.push(`SKILLS: ${[...data.skills.technical, ...data.skills.tools].join(", ")}`);
  lines.push("");

  // Education compact
  lines.push("EDU:");
  for (const edu of data.education) {
    lines.push(`${edu.degree} | ${edu.institution} | ${edu.year}`);
  }

  return lines.join("\n");
}

function formatExecutive(data: ResumeSection): string {
  const lines: string[] = [];
  
  // Executive header - prominent
  if (data.personal_info) {
    lines.push("═══════════════════════════════════════");
    lines.push(`     ${data.personal_info.name?.toUpperCase()}`);
    lines.push("═══════════════════════════════════════");
    lines.push("");
    lines.push(`     📧 ${data.personal_info.email}`);
    lines.push(`     📞 ${data.personal_info.phone}`);
    if (data.personal_info.links?.length) {
      for (const link of data.personal_info.links) {
        lines.push(`     🔗 ${link}`);
      }
    }
    lines.push("");
  }

  // Executive summary
  lines.push("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  lines.push("EXECUTIVE SUMMARY");
  lines.push("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  lines.push(data.summary);
  lines.push("");

  // Experience with leadership focus
  lines.push("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  lines.push("PROFESSIONAL EXPERIENCE");
  lines.push("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  for (const exp of data.experience) {
    lines.push(`▸ ${exp.title}`);
    lines.push(`  ${exp.company} | ${exp.duration}`);
    for (const bullet of exp.bullets) {
      lines.push(`  ▶ ${bullet}`);
    }
    lines.push("");
  }

  // Core competencies
  lines.push("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  lines.push("CORE COMPETENCIES");
  lines.push("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  lines.push(data.skills.technical.join("  •  "));
  lines.push("");

  // Education
  lines.push("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  lines.push("EDUCATION");
  lines.push("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  for (const edu of data.education) {
    lines.push(`◆ ${edu.degree}`);
    lines.push(`  ${edu.institution} | ${edu.year}`);
  }

  return lines.join("\n");
}

function formatMinimal(data: ResumeSection): string {
  const lines: string[] = [];
  
  // Minimal header
  if (data.personal_info) {
    lines.push(data.personal_info.name ?? "");
    lines.push(`${data.personal_info.email} · ${data.personal_info.phone}`);
    if (data.personal_info.links?.length) {
      lines.push(data.personal_info.links.join(" · "));
    }
    lines.push("");
  }

  // Summary
  lines.push(data.summary);
  lines.push("");

  // Experience - just the facts
  for (const exp of data.experience) {
    lines.push(`${exp.title}, ${exp.company}`);
    lines.push(exp.duration);
    for (const bullet of exp.bullets) {
      lines.push(`- ${bullet}`);
    }
    lines.push("");
  }

  // Skills
  lines.push([...data.skills.technical, ...data.skills.tools].join(", "));
  lines.push("");

  // Education
  for (const edu of data.education) {
    lines.push(`${edu.degree}, ${edu.institution}, ${edu.year}`);
  }

  return lines.join("\n");
}

function formatProduct(data: ResumeSection): string {
  const lines: string[] = [];
  
  // Product-focused header
  if (data.personal_info) {
    lines.push(`★ ${data.personal_info.name} ★`);
    lines.push(`${data.personal_info.email} · ${data.personal_info.phone}`);
    if (data.personal_info.links?.length) {
      lines.push(...data.personal_info.links);
    }
    lines.push("");
  }

  // Impact summary
  lines.push("IMPACT SUMMARY");
  lines.push(data.summary);
  lines.push("");

  // Experience with metrics focus
  lines.push("PRODUCT IMPACT");
  for (const exp of data.experience) {
    lines.push(`▌ ${exp.title} @ ${exp.company}`);
    lines.push(`  ${exp.duration}`);
    for (const bullet of exp.bullets) {
      // Highlight metrics
      const hasMetrics = /\d+%|\$\d+|\d+x|\d+ users|\d+%/i.test(bullet);
      lines.push(hasMetrics ? `  ✓ ${bullet}` : `  • ${bullet}`);
    }
    lines.push("");
  }

  // Skills by category
  lines.push("TECH STACK");
  lines.push(`Tools: ${data.skills.tools.join(", ")}`);
  lines.push(`Tech: ${data.skills.technical.join(", ")}`);
  lines.push("");

  // Education
  lines.push("ACADEMICS");
  for (const edu of data.education) {
    lines.push(`● ${edu.degree} — ${edu.institution} (${edu.year})`);
    if (edu.grade) lines.push(`  GPA: ${edu.grade}`);
  }

  return lines.join("\n");
}