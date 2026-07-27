import { sanitizeParsedResume } from "@/lib/sanitize-parsed-resume";
import type { ResumeSection } from "@/types/resume";

export function createEmptyResumeData(): ResumeSection {
  return {
    personal_info: {
      name: "",
      email: "",
      phone: "",
      address: "",
      jobTitle: "",
      photoUrl: "",
      links: ["", ""],
    },
    summary: "",
    experience: [],
    education: [{ degree: "", institution: "", year: "", grade: "" }],
    skills: {
      technical: [],
      tools: [],
      soft: [],
    },
    projects: [],
    certifications: [],
    languages: [],
    hobbies: [],
    achievements: [],
  };
}

export function normalizePrefilledResume(
  data: Partial<ResumeSection> | null | undefined
): ResumeSection {
  const base = createEmptyResumeData();
  if (!data) return base;

  const normalized: ResumeSection = {
    personal_info: {
      name: data.personal_info?.name ?? base.personal_info?.name ?? "",
      email: data.personal_info?.email ?? "",
      phone: data.personal_info?.phone ?? "",
      address: data.personal_info?.address ?? "",
      jobTitle: data.personal_info?.jobTitle ?? "",
      photoUrl: data.personal_info?.photoUrl ?? "",
      links: [...(data.personal_info?.links ?? []), "", ""].slice(0, 2),
    },
    summary: data.summary ?? "",
    experience: data.experience?.length ? data.experience : [],
    education: data.education?.length ? data.education : base.education,
    skills: {
      technical: data.skills?.technical ?? [],
      tools: data.skills?.tools ?? [],
      soft: data.skills?.soft ?? [],
    },
    projects: data.projects ?? [],
    certifications: data.certifications ?? [],
    languages: data.languages ?? [],
    hobbies: data.hobbies ?? [],
    achievements: data.achievements ?? [],
  };

  // Fix email/phone-in-jobTitle and similar misplacements before the form loads.
  const sanitized = sanitizeParsedResume(normalized);
  return {
    ...sanitized,
    personal_info: {
      ...sanitized.personal_info,
      // Keep two link slots for the editor UI
      links: [...(sanitized.personal_info?.links ?? []), "", ""].slice(0, 2),
    },
    education: sanitized.education?.length ? sanitized.education : base.education,
  };
}
