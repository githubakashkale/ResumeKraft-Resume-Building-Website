import type { ResumeSection } from "@/types/resume";

/**
 * Deterministic field-placement fixes for regex + AI parsed resumes.
 * Catches common misplacements (email/phone in jobTitle, etc.) without
 * depending on Gemini succeeding.
 */

const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
const phoneRegex =
  /(?:\+?\d{1,3}[\s.-]?)?\(?\d{2,4}\)?[\s.-]?\d{3,4}[\s.-]?\d{3,4}/;
const urlLikeRegex =
  /(?:https?:\/\/|www\.|linkedin\.com\/|github\.com\/)/i;

function clean(s: string): string {
  return s.replace(/\s+/g, " ").trim();
}

function firstEmail(value: string | undefined): string {
  if (!value) return "";
  return value.match(emailRegex)?.[0] ?? "";
}

function firstPhone(value: string | undefined): string {
  if (!value) return "";
  const match = value.match(phoneRegex)?.[0]?.trim() ?? "";
  if (!match) return "";
  const digits = match.replace(/\D/g, "");
  // Avoid matching years / short numbers as phones
  if (digits.length < 10 || digits.length > 15) return "";
  return match;
}

export function looksLikeEmail(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || !emailRegex.test(trimmed)) return false;
  const remainder = trimmed
    .replace(emailRegex, "")
    .replace(/[\s|•·,/\-–—()]/g, "");
  return remainder.length < 3;
}

export function looksLikePhone(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) return false;
  // Mostly digits / phone punctuation, little real text
  const letters = trimmed.replace(/[^a-zA-Z]/g, "");
  return letters.length < 4;
}

export function looksLikeUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (urlLikeRegex.test(trimmed)) return true;
  if (/^[\w.-]+\.(com|io|dev|org|net|in|co)(\/|$)/i.test(trimmed)) return true;
  return false;
}

/** True when the line is essentially only contact info (email/phone/url). */
export function isContactOnlyLine(value: string): boolean {
  const stripped = stripContactArtifacts(value);
  return !stripped || stripped.length < 2;
}

/** Remove emails, phones, and profile URLs from a free-text field. */
export function stripContactArtifacts(value: string): string {
  return clean(
    value
      .replace(emailRegex, " ")
      .replace(phoneRegex, " ")
      .replace(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[\w-]+\/?/gi, " ")
      .replace(/(?:https?:\/\/)?(?:www\.)?github\.com\/[\w-]+\/?/gi, " ")
      .replace(/(?:https?:\/\/|www\.)[\w./#?&=%-]+/gi, " ")
      .replace(/[|•·]+/g, " ")
      .replace(/^[,\-–—/\s]+|[,\-–—/\s]+$/g, "")
  );
}

function isInvalidPersonName(value: string): boolean {
  if (!value.trim()) return true;
  if (looksLikeEmail(value) || looksLikePhone(value) || looksLikeUrl(value)) return true;
  if (isContactOnlyLine(value)) return true;
  return false;
}

function isInvalidJobTitle(value: string): boolean {
  if (!value.trim()) return true;
  if (looksLikeEmail(value) || looksLikePhone(value) || looksLikeUrl(value)) return true;
  if (isContactOnlyLine(value)) return true;
  // Pure location-ish lines shouldn't be job titles
  if (/^(remote|work\s*from\s*home|wfh)$/i.test(value.trim())) return true;
  return false;
}

function salvageJobTitle(value: string): string {
  if (!value.trim()) return "";
  const cleaned = stripContactArtifacts(value);
  if (isInvalidJobTitle(cleaned)) return "";
  // Job titles are short; if still huge after stripping, likely garbage
  if (cleaned.length > 80) return cleaned.slice(0, 80).trim();
  return cleaned;
}

function salvageName(value: string): string {
  if (!value.trim()) return "";
  const cleaned = stripContactArtifacts(value);
  if (isInvalidPersonName(cleaned)) return "";
  if (cleaned.length > 60) return "";
  return cleaned;
}

/**
 * Correct misplaced contact / role fields across a ResumeSection.
 * Safe to run on regex output and on AI-refined output.
 */
export function sanitizeParsedResume(data: ResumeSection): ResumeSection {
  const pi = data.personal_info ?? {};
  const candidates = [
    pi.jobTitle,
    pi.name,
    pi.address,
    pi.email,
    pi.phone,
    ...(pi.links ?? []),
    data.summary,
    ...(data.experience ?? []).flatMap((e) => [e.title, e.company, e.location]),
  ];

  let email = (pi.email || "").trim();
  if (!email || !emailRegex.test(email)) {
    for (const c of candidates) {
      const found = firstEmail(c);
      if (found) {
        email = found;
        break;
      }
    }
  } else {
    email = firstEmail(email) || email;
  }

  let phone = (pi.phone || "").trim();
  if (!phone || looksLikeEmail(phone) || !firstPhone(phone)) {
    phone = "";
    for (const c of candidates) {
      const found = firstPhone(c);
      if (found) {
        phone = found;
        break;
      }
    }
  } else {
    phone = firstPhone(phone) || phone;
  }

  const name = salvageName(pi.name ?? "");
  let jobTitle = salvageJobTitle(pi.jobTitle ?? "");

  // If job title was an email/phone blob, try the first experience title
  if (!jobTitle) {
    const expTitle = data.experience?.[0]?.title?.trim() ?? "";
    const salvaged = salvageJobTitle(expTitle);
    if (salvaged) jobTitle = salvaged;
  }

  let address = (pi.address ?? "").trim();
  if (looksLikeEmail(address) || looksLikePhone(address) || looksLikeUrl(address)) {
    address = "";
  } else {
    address = stripContactArtifacts(address);
  }

  const links = (pi.links ?? [])
    .map((l) => l.trim())
    .filter((l) => l && !looksLikeEmail(l) && !looksLikePhone(l));

  const experience = (data.experience ?? []).map((entry) => {
    let title = entry.title?.trim() ?? "";
    let company = entry.company?.trim() ?? "";
    let location = entry.location?.trim();

    if (looksLikeEmail(title) || looksLikePhone(title)) {
      title = salvageJobTitle(title);
    } else {
      title = stripContactArtifacts(title) || title;
    }

    if (looksLikeEmail(company) || looksLikePhone(company)) {
      company = stripContactArtifacts(company);
    }

    if (location && (looksLikeEmail(location) || looksLikePhone(location))) {
      location = undefined;
    } else if (location) {
      location = stripContactArtifacts(location) || undefined;
    }

    // Heuristic: if title looks like an org and company looks like a role, swap
    const titleLooksLikeCompany =
      /\b(?:inc|llc|ltd|corp|technologies|solutions|systems|labs|pvt|private|limited)\b/i.test(
        title
      ) && !/\b(?:engineer|developer|manager|analyst|designer|intern|lead)\b/i.test(title);
    const companyLooksLikeTitle =
      /\b(?:engineer|developer|manager|analyst|designer|intern|lead|architect|consultant)\b/i.test(
        company
      );

    if (titleLooksLikeCompany && companyLooksLikeTitle) {
      const tmp = title;
      title = company;
      company = tmp;
    }

    return {
      ...entry,
      title,
      company,
      location,
    };
  });

  const education = (data.education ?? []).map((entry) => {
    let degree = entry.degree?.trim() ?? "";
    let institution = entry.institution?.trim() ?? "";

    if (looksLikeEmail(degree) || looksLikePhone(degree)) degree = "";
    if (looksLikeEmail(institution) || looksLikePhone(institution)) institution = "";

    // Heuristic swap: institution looks like a degree and degree looks like a school
    const degreeLooksLikeSchool =
      /\b(?:university|college|institute|school|academy)\b/i.test(degree) &&
      !/\b(?:b\.?tech|m\.?tech|bachelor|master|mba|bsc|msc|phd|diploma)\b/i.test(degree);
    const institutionLooksLikeDegree =
      /\b(?:b\.?tech|m\.?tech|bachelor|master|mba|bsc|msc|phd|diploma)\b/i.test(institution);

    if (degreeLooksLikeSchool && institutionLooksLikeDegree) {
      const tmp = degree;
      degree = institution;
      institution = tmp;
    }

    return { ...entry, degree, institution };
  });

  // Drop skills that are clearly contact info
  const filterSkills = (items: string[]) =>
    items.filter(
      (s) => s.trim() && !looksLikeEmail(s) && !looksLikePhone(s) && !looksLikeUrl(s)
    );

  return {
    ...data,
    personal_info: {
      ...pi,
      name,
      jobTitle,
      email,
      phone,
      address,
      links,
    },
    experience,
    education,
    skills: {
      technical: filterSkills(data.skills?.technical ?? []),
      tools: filterSkills(data.skills?.tools ?? []),
      soft: filterSkills(data.skills?.soft ?? []),
    },
  };
}
