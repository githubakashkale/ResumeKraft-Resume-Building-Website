import type { ResumeSection } from "@/types/resume";
import {
  isContactOnlyLine,
  sanitizeParsedResume,
  stripContactArtifacts,
} from "@/lib/sanitize-parsed-resume";

/**
 * Rule-based resume text parser.
 * Extracts structured resume data from raw text using regex and heuristics.
 * No AI dependency — works instantly and offline.
 */

/* ── Helpers ──────────────────────────────────────── */

const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
const phoneRegex = /(?:\+?\d{1,3}[\s.-]?)?\(?\d{2,4}\)?[\s.-]?\d{3,4}[\s.-]?\d{3,4}/;
const urlRegex = /(?:https?:\/\/)?(?:www\.)?(?:linkedin\.com\/in\/|github\.com\/|[\w.-]+\.(?:com|io|dev|org|net)\/?)[\w./-]*/gi;
const linkedinRegex = /(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[\w-]+\/?/i;
const githubRegex = /(?:https?:\/\/)?(?:www\.)?github\.com\/[\w-]+\/?/i;

/** Word-bounded title keywords — short tokens like `ai`/`it` must not match inside "email"/"linkedin". */
const TITLE_PATTERNS =
  /\b(?:software|senior|junior|lead|principal|staff|full[\s-]?stack|front[\s-]?end|back[\s-]?end|data(?:\s*(?:scientist|engineer|analyst|science))?|machine\s*learning|ml|ai|devops|cloud|mobile|web|ui\/ux|product|project|qa|test(?:ing)?|systems?|network|security|database|it|business|marketing|sales|hr|finance|operations?|management|analyst|engineer(?:ing)?|developer|designer|architect|manager|consultant|administrator|coordinator|specialist|intern|trainee|associate|executive|director|vp|head|chief|ceo|cto|cfo|coo|sde|swe)\b/i;

function clean(s: string): string {
  return s.replace(/\s+/g, " ").trim();
}

function splitLines(text: string): string[] {
  return text.split(/\n/).map((l) => l.trim()).filter(Boolean);
}

/* ── Section Detection ────────────────────────────── */

const SECTION_PATTERNS: Record<string, RegExp> = {
  summary: /^(?:summary|profile|objective|about\s*me|professional\s*summary|career\s*summary|career\s*objective)/i,
  experience: /^(?:experience|work\s*experience|professional\s*experience|employment|work\s*history|career\s*history)/i,
  education: /^(?:education|academic|qualifications?|educational\s*background|academic\s*background)/i,
  skills: /^(?:skills?|technical\s*skills?|core\s*competenc|key\s*skills?|areas?\s*of\s*expertise|technologies|tech\s*stack)/i,
  projects: /^(?:projects?|personal\s*projects?|key\s*projects?|notable\s*projects?|academic\s*projects?)/i,
  certifications: /^(?:certifications?|certificates?|licenses?|professional\s*certifications?|credentials?)/i,
  languages: /^(?:languages?|language\s*proficiency|language\s*skills?)/i,
  hobbies: /^(?:hobbies|interests?|hobbies?\s*(?:&|and)\s*interests?)/i,
  achievements: /^(?:achievements?|awards?|honors?|accomplishments?|recognitions?)/i,
};

function detectSection(line: string): string | null {
  const stripped = line.replace(/[:\-–—|•*#_]/g, "").trim();
  if (!stripped || stripped.length > 50) return null;
  for (const [key, regex] of Object.entries(SECTION_PATTERNS)) {
    if (regex.test(stripped)) return key;
  }
  return null;
}

/* ── Personal Info Extraction ─────────────────────── */

function extractPersonalInfo(
  lines: string[],
  headerLines: string[]
): NonNullable<ResumeSection["personal_info"]> {
  const allText = headerLines.join(" ") + " " + lines.slice(0, 10).join(" ");

  const emailMatch = allText.match(emailRegex);
  const phoneMatch = allText.match(phoneRegex);

  // Extract URLs
  const urls = allText.match(urlRegex) || [];
  const linkedin = urls.find((u) => linkedinRegex.test(u)) || "";
  const github = urls.find((u) => githubRegex.test(u) && !linkedinRegex.test(u)) || "";
  const otherLink = urls.find((u) => !linkedinRegex.test(u) && !githubRegex.test(u)) || "";

  // Name: typically the first non-empty line, or the longest line in the header
  let name = "";
  for (const line of headerLines) {
    if (isContactOnlyLine(line)) continue;
    const stripped = stripContactArtifacts(line.replace(/[|•·,]/g, " "));
    // Skip lines that are just email/phone/url
    if (!stripped) continue;
    if (/^https?:\/\//.test(stripped)) continue;
    // Name is usually short, title-cased, and doesn't contain common section headers
    if (stripped.length > 2 && stripped.length < 60) {
      const words = stripped.split(/\s+/);
      const looksLikeName = words.length <= 5 && words.every((w) => /^[A-Z]/.test(w) || w.length <= 2);
      if (looksLikeName || !name) {
        name = stripped;
        if (looksLikeName) break;
      }
    }
  }

  // Job title: look for common title patterns near the top.
  // Skip contact-only lines and strip email/phone/URLs from mixed lines
  // (e.g. "Software Engineer | jane@gmail.com | +91…").
  let jobTitle = "";
  for (const line of headerLines.slice(1, 6)) {
    if (isContactOnlyLine(line)) continue;
    const stripped = stripContactArtifacts(line.replace(/[|•·,]/g, " "));
    if (!stripped || stripped.length >= 80) continue;
    if (TITLE_PATTERNS.test(stripped)) {
      jobTitle = stripped;
      break;
    }
  }

  // Address: look for city/state patterns
  let address = "";
  const addressPatterns = /(?:\b(?:bangalore|bengaluru|mumbai|delhi|hyderabad|chennai|pune|kolkata|noida|gurgaon|gurugram|ahmedabad|jaipur|lucknow|kochi|chandigarh|indore|bhopal|nagpur|coimbatore|thiruvananthapuram|visakhapatnam|new\s*york|san\s*francisco|london|remote)\b)/i;
  for (const line of [...headerLines, ...lines.slice(0, 8)]) {
    if (addressPatterns.test(line)) {
      address = clean(line.replace(emailRegex, "").replace(phoneRegex, "")).replace(/[|•·]/g, ",").trim();
      break;
    }
  }

  return {
    name: clean(name),
    email: emailMatch?.[0] || "",
    phone: phoneMatch?.[0]?.trim() || "",
    address,
    jobTitle,
    links: [linkedin, github || otherLink].map((l) => l.trim()),
  };
}

/* ── Experience Extraction ────────────────────────── */

const datePattern = /(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*[\s.,'-]*\d{2,4}|(?:19|20)\d{2}|present|current|till\s*date|ongoing/gi;

function extractExperience(lines: string[]): NonNullable<ResumeSection["experience"]> {
  const entries: NonNullable<ResumeSection["experience"]> = [];
  let current: { title: string; company: string; location?: string; duration: string; bullets: string[] } | null = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const dates = line.match(datePattern);
    const hasDates = dates && dates.length >= 1;
    const isBullet = /^[•\-–—*▪▸►◆○●]/.test(line.trim()) || /^\d+[.)]\s/.test(line.trim());

    if (hasDates && !isBullet) {
      // This line likely starts a new entry
      if (current && (current.title || current.company)) {
        entries.push(current);
      }

      const duration = dates.join(" – ");
      const withoutDates = line.replace(datePattern, "").replace(/[\-–—|]/g, " ").trim();
      const parts = withoutDates.split(/[,|]/).map((p) => p.trim()).filter(Boolean);

      current = {
        title: parts[0] || "",
        company: parts[1] || "",
        location: parts[2] || undefined,
        duration,
        bullets: [],
      };
    } else if (isBullet && current) {
      current.bullets.push(line.replace(/^[•\-–—*▪▸►◆○●]\s*/, "").replace(/^\d+[.)]\s*/, "").trim());
    } else if (current && line.length > 10 && !hasDates) {
      // Continuation line — might be a bullet without marker or company info
      if (!current.company && line.length < 80) {
        current.company = line;
      } else {
        current.bullets.push(line);
      }
    }
  }

  if (current && (current.title || current.company)) {
    entries.push(current);
  }

  return entries;
}

/* ── Education Extraction ─────────────────────────── */

function extractEducation(lines: string[]): NonNullable<ResumeSection["education"]> {
  const entries: { degree: string; institution: string; year: string; grade?: string }[] = [];
  const degreePattern = /\b(?:b\.?(?:tech|e|sc|com|a|ba|ca)|m\.?(?:tech|e|sc|com|a|ba|ca|s)|ph\.?d|mba|bba|diploma|xii?|x|12th|10th|hsc|ssc|intermediate|bachelor|master|doctor|associate|post[\s-]?graduate|under[\s-]?graduate)\b/i;
  const gradePattern = /(?:cgpa|gpa|percentage|%|grade|marks?)[\s:]*[\d.]+/i;

  let current: { degree: string; institution: string; year: string; grade?: string } | null = null;

  for (const line of lines) {
    const hasDegree = degreePattern.test(line);
    const dates = line.match(datePattern);
    const gradeMatch = line.match(gradePattern);

    if (hasDegree || (dates && dates.length >= 1 && line.length < 120)) {
      if (current && (current.degree || current.institution)) {
        entries.push(current);
      }

      const year = dates ? dates.join(" – ") : "";
      const cleaned = line
        .replace(datePattern, "")
        .replace(gradePattern, "")
        .replace(/[\-–—|]/g, " ")
        .trim();

      const parts = cleaned.split(/[,|]/).map((p) => p.trim()).filter(Boolean);

      current = {
        degree: parts.find((p) => degreePattern.test(p)) || parts[0] || "",
        institution: parts.find((p) => !degreePattern.test(p)) || parts[1] || "",
        year,
        grade: gradeMatch?.[0]?.trim(),
      };
    } else if (current) {
      // Additional info for current entry
      if (!current.institution && line.length < 100) {
        current.institution = line;
      } else if (!current.grade && gradePattern.test(line)) {
        current.grade = line.match(gradePattern)?.[0]?.trim();
      }
    }
  }

  if (current && (current.degree || current.institution)) {
    entries.push(current);
  }

  return entries.length > 0 ? entries : [{ degree: "", institution: "", year: "", grade: "" }];
}

/* ── Skills Extraction ────────────────────────────── */

const toolKeywords = /\b(?:git|docker|kubernetes|aws|azure|gcp|jenkins|jira|confluence|slack|figma|sketch|photoshop|illustrator|vs\s*code|intellij|eclipse|postman|swagger|grafana|prometheus|terraform|ansible|circleci|travis|gitlab|bitbucket|vercel|netlify|heroku|firebase|supabase|mongodb|postgresql|mysql|redis|elasticsearch|kafka|rabbitmq|nginx|apache|linux|windows|macos)\b/i;
const softKeywords = /\b(?:leadership|communication|teamwork|problem[\s-]?solving|critical\s*thinking|time\s*management|adaptability|creativity|collaboration|presentation|mentoring|coaching|negotiation|conflict\s*resolution|decision[\s-]?making|analytical|organizational|interpersonal|self[\s-]?motivated|detail[\s-]?oriented|multi[\s-]?tasking|agile|scrum)\b/i;

function extractSkills(lines: string[]): NonNullable<ResumeSection["skills"]> {
  const technical: string[] = [];
  const tools: string[] = [];
  const soft: string[] = [];

  // Try to extract skills from comma/pipe-separated lists or bullet points
  for (const line of lines) {
    const cleaned = line.replace(/^[•\-–—*▪▸►◆○●]\s*/, "").trim();
    // Check if line has a label like "Technical Skills:" or "Tools:"
    const labelMatch = cleaned.match(/^([\w\s]+):\s*(.+)/);
    const skillText = labelMatch ? labelMatch[2] : cleaned;
    const label = labelMatch ? labelMatch[1].toLowerCase() : "";

    // Split by comma, pipe, or bullet
    const items = skillText
      .split(/[,|•·;]/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && s.length < 50);

    for (const item of items) {
      if (label.includes("tool") || label.includes("platform") || label.includes("framework")) {
        tools.push(item);
      } else if (label.includes("soft") || label.includes("interpersonal")) {
        soft.push(item);
      } else if (label.includes("technical") || label.includes("programming") || label.includes("language")) {
        technical.push(item);
      } else if (toolKeywords.test(item)) {
        tools.push(item);
      } else if (softKeywords.test(item)) {
        soft.push(item);
      } else {
        technical.push(item);
      }
    }
  }

  return {
    technical: Array.from(new Set(technical)).slice(0, 30),
    tools: Array.from(new Set(tools)).slice(0, 20),
    soft: Array.from(new Set(soft)).slice(0, 15),
  };
}

/* ── Projects Extraction ──────────────────────────── */

function extractProjects(lines: string[]): NonNullable<ResumeSection["projects"]> {
  const entries: { name: string; description: string; technologies: string[]; link?: string }[] = [];
  let current: { name: string; description: string; technologies: string[]; link?: string } | null = null;

  for (const line of lines) {
    const isBullet = /^[•\-–—*▪▸►◆○●]/.test(line.trim());
    const urlMatch = line.match(urlRegex);

    if (!isBullet && line.length < 80 && line.length > 2) {
      // Likely a project name
      if (current && current.name) entries.push(current);
      const cleaned = line.replace(/[|–—\-]/g, " ").trim();
      current = {
        name: cleaned,
        description: "",
        technologies: [],
        link: urlMatch?.[0],
      };
    } else if (current) {
      const cleaned = line.replace(/^[•\-–—*▪▸►◆○●]\s*/, "").trim();
      if (/^(?:tech|stack|built\s*with|technologies)/i.test(cleaned)) {
        current.technologies = cleaned
          .replace(/^[\w\s]+:\s*/, "")
          .split(/[,|;]/)
          .map((s) => s.trim())
          .filter(Boolean);
      } else if (urlMatch && !current.link) {
        current.link = urlMatch[0];
      } else {
        current.description += (current.description ? " " : "") + cleaned;
      }
    }
  }

  if (current && current.name) entries.push(current);
  return entries;
}

/* ── Simple List Extraction ───────────────────────── */

function extractList(lines: string[]): string[] {
  const items: string[] = [];
  for (const line of lines) {
    const cleaned = line.replace(/^[•\-–—*▪▸►◆○●]\s*/, "").replace(/^\d+[.)]\s*/, "").trim();
    if (cleaned) {
      // Split comma-separated items
      const subItems = cleaned.split(/[,;]/).map((s) => s.trim()).filter((s) => s.length > 1);
      items.push(...subItems);
    }
  }
  return Array.from(new Set(items));
}

/* ── Main Parser ──────────────────────────────────── */

export function parseResumeText(rawText: string): ResumeSection {
  const lines = splitLines(rawText);

  // Detect sections and split the text
  const sections: Record<string, string[]> = {};
  let currentSection = "header";
  sections["header"] = [];

  for (const line of lines) {
    const section = detectSection(line);
    if (section) {
      currentSection = section;
      if (!sections[currentSection]) sections[currentSection] = [];
    } else {
      if (!sections[currentSection]) sections[currentSection] = [];
      sections[currentSection].push(line);
    }
  }

  // Extract personal info from header lines
  const headerLines = sections["header"] || [];
  const personalInfo = extractPersonalInfo(lines, headerLines);

  // Extract summary
  const summaryLines = sections["summary"] || [];
  const summary = summaryLines.join(" ").trim();

  // Extract structured sections
  const experience = extractExperience(sections["experience"] || []);
  const education = extractEducation(sections["education"] || []);
  const skills = extractSkills(sections["skills"] || []);
  const projects = extractProjects(sections["projects"] || []);
  const certifications = extractList(sections["certifications"] || []);
  const languages = extractList(sections["languages"] || []);
  const hobbies = extractList(sections["hobbies"] || []);
  const achievements = extractList(sections["achievements"] || []);

  // If header had no title, fall back to the most recent experience role
  if (!personalInfo.jobTitle && experience[0]?.title) {
    const fallback = stripContactArtifacts(experience[0].title);
    if (fallback && TITLE_PATTERNS.test(fallback) && fallback.length < 80) {
      personalInfo.jobTitle = fallback;
    }
  }

  return sanitizeParsedResume({
    personal_info: personalInfo,
    summary,
    experience,
    education,
    skills,
    projects,
    certifications,
    languages,
    hobbies,
    achievements,
  });
}
