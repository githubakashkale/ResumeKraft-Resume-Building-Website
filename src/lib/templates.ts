import type { ResumeSection, ResumeTemplate } from "@/types/resume";
import { DEFAULT_SECTION_ORDER, type ResumeRenderOptions, type ResumeSectionKey } from "@/types/resume-editor";
import { FONT_OPTIONS } from "@/types/resume-editor";

export function escapeHtml(value: unknown) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getCommonElements(data: ResumeSection) {
  const skills = [
    ...(data.skills?.technical ?? []),
    ...(data.skills?.tools ?? []),
    ...(data.skills?.soft ?? []),
  ];
  return { skills };
}

function orderedSections(sections: Record<ResumeSectionKey, string>, order?: ResumeRenderOptions["sectionOrder"]) {
  const keys = order && order.length ? order : DEFAULT_SECTION_ORDER;
  return keys.map((key) => sections[key]).filter(Boolean).join("");
}

function wrapBody(content: string) {
  return `<div class="rk-grid">${content}</div>`;
}

function renderClassic(data: ResumeSection, options?: ResumeRenderOptions) {
  const { skills } = getCommonElements(data);

  const header = `<h1>${escapeHtml(data.personal_info?.name || "Resume")}</h1>
  <div class="contact">
    ${[
      data.personal_info?.email,
      data.personal_info?.phone,
      data.personal_info?.address,
      ...(data.personal_info?.links || []),
    ]
      .filter(Boolean)
      .map(escapeHtml)
      .join(" | ")}
  </div>`;

  const sections = {
    summary: data.summary
      ? `<section class="rk-section rk-section--full"><h2>Professional Summary</h2><p style="margin: 5px 0;">${escapeHtml(data.summary)}</p></section>`
      : "",
    experience: data.experience?.length
      ? `<section class="rk-section"><h2>Experience</h2>${data.experience
          .map(
            (exp) => `<div class="item"><div class="item-header"><h3>${escapeHtml(exp.title)} - ${escapeHtml(exp.company)}</h3><div class="muted">${escapeHtml(exp.duration)}${exp.location ? ` | ${escapeHtml(exp.location)}` : ""}</div></div><ul>${(exp.bullets ?? []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul></div>`
          )
          .join("")}</section>`
      : "",
    education: data.education?.length
      ? `<section class="rk-section"><h2>Education</h2>${data.education
          .map(
            (edu) => `<div class="item"><div class="item-header"><h3>${escapeHtml(edu.degree)}</h3><div class="muted">${escapeHtml(edu.year)}</div></div><div>${escapeHtml(edu.institution)}${edu.grade ? `, ${escapeHtml(edu.grade)}` : ""}</div></div>`
          )
          .join("")}</section>`
      : "",
    projects: data.projects?.length
      ? `<section class="rk-section"><h2>Projects</h2>${data.projects
          .map(
            (proj) => `<div class="item"><h3>${escapeHtml(proj.name)}</h3><p style="margin: 4px 0;">${escapeHtml(proj.description)}</p></div>`
          )
          .join("")}</section>`
      : "",
    skills: skills.length
      ? `<section class="rk-section"><h2>Skills</h2><p style="margin: 5px 0;">${skills.map(escapeHtml).join(", ")}</p></section>`
      : "",
    certifications: data.certifications?.length
      ? `<section class="rk-section"><h2>Certifications</h2><ul>${data.certifications.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul></section>`
      : "",
    languages: data.languages?.length
      ? `<section class="rk-section"><h2>Languages</h2><ul>${data.languages.map((lang) => `<li>${escapeHtml(lang)}</li>`).join("")}</ul></section>`
      : "",
    achievements: data.achievements?.length
      ? `<section class="rk-section"><h2>Achievements</h2><ul>${data.achievements.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul></section>`
      : "",
  };

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Classic Resume</title>
  <style>
    @page { margin: 18mm; }
    body { color: #000; font-family: "Times New Roman", Times, serif; font-size: 11pt; line-height: 1.3; background: white; margin: 0; padding: 20px; }
    h1 { font-size: 24pt; margin: 0 0 10px; text-align: center; text-transform: uppercase; font-weight: bold; }
    .contact { text-align: center; font-size: 10pt; margin-bottom: 20px; border-bottom: 1px solid #000; padding-bottom: 10px; }
    h2 { border-bottom: 1px solid #000; font-size: 12pt; text-transform: uppercase; margin: 15px 0 8px; padding-bottom: 2px; }
    h3 { font-size: 11pt; margin: 0; font-weight: bold; }
    .item { margin-bottom: 12px; page-break-inside: avoid; }
    .item-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 2px; }
    .muted { font-style: italic; }
    ul { margin: 4px 0 0 20px; padding: 0; }
    li { margin: 2px 0; }
    .rk-grid { display: grid; gap: 1.25rem; }
    .rk-section { page-break-inside: avoid; }
    .rk-section--full { grid-column: 1 / -1; }
  </style>
</head>
<body${options?.layout === "two-column" ? " class=\"rk-layout-two-column\"" : ""}>
  ${header}
  ${wrapBody(orderedSections(sections, options?.sectionOrder))}
</body>
</html>`;
}

function renderModern(data: ResumeSection, options?: ResumeRenderOptions) {
  const { skills } = getCommonElements(data);

  const header = `<h1>${escapeHtml(data.personal_info?.name || "Tailored Resume")}</h1>
  <div class="contact">
    ${[
      data.personal_info?.email,
      data.personal_info?.phone,
      data.personal_info?.address,
      ...(data.personal_info?.links || []),
    ]
      .filter(Boolean)
      .map(escapeHtml)
      .join(" • ")}
  </div>`;

  const sections = {
    summary: data.summary
      ? `<section class="rk-section rk-section--full"><h2>Summary</h2><p style="margin: 0; color: #374151;">${escapeHtml(data.summary)}</p></section>`
      : "",
    experience: data.experience?.length
      ? `<section class="rk-section"><h2>Experience</h2>${data.experience
          .map(
            (exp) => `<div class="item"><div class="item-header"><h3>${escapeHtml(exp.title)}</h3><div class="muted">${escapeHtml(exp.company)} • ${escapeHtml(exp.duration)}${exp.location ? ` • ${escapeHtml(exp.location)}` : ""}</div></div><ul>${(exp.bullets ?? []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul></div>`
          )
          .join("")}</section>`
      : "",
    education: data.education?.length
      ? `<section class="rk-section"><h2>Education</h2>${data.education
          .map(
            (edu) => `<div class="item"><div class="item-header"><h3>${escapeHtml(edu.degree)}</h3><div class="muted">${escapeHtml(edu.institution)} • ${escapeHtml(edu.year)}</div></div>${edu.grade ? `<div style="font-size: 10pt; color: #374151; margin-top: 2px;">Grade: ${escapeHtml(edu.grade)}</div>` : ""}</div>`
          )
          .join("")}</section>`
      : "",
    projects: data.projects?.length
      ? `<section class="rk-section"><h2>Projects</h2>${data.projects
          .map(
            (proj) => `<div class="item"><h3>${escapeHtml(proj.name)}</h3><p style="margin: 4px 0 0; color: #374151;">${escapeHtml(proj.description)}</p></div>`
          )
          .join("")}</section>`
      : "",
    skills: skills.length
      ? `<section class="rk-section"><h2>Skills</h2><div class="chips">${skills.map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join("")}</div></section>`
      : "",
    certifications: data.certifications?.length
      ? `<section class="rk-section"><h2>Certifications</h2><div class="chips">${data.certifications.map((c) => `<span class="chip">${escapeHtml(c)}</span>`).join("")}</div></section>`
      : "",
    languages: data.languages?.length
      ? `<section class="rk-section"><h2>Languages</h2><ul>${data.languages.map((lang) => `<li>${escapeHtml(lang)}</li>`).join("")}</ul></section>`
      : "",
    achievements: data.achievements?.length
      ? `<section class="rk-section"><h2>Achievements</h2><ul>${data.achievements.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul></section>`
      : "",
  };

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Modern Resume</title>
  <style>
    @page { margin: 18mm; }
    body { color: #111827; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 11pt; line-height: 1.45; background: white; margin: 0; padding: 20px; }
    h1 { font-size: 26pt; margin: 0 0 8px; font-weight: 700; color: #1f2937; }
    .contact { color: #4b5563; font-size: 10pt; margin-bottom: 24px; }
    h2 { border-bottom: 2px solid #e5e7eb; font-size: 12pt; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; margin: 20px 0 10px; padding-bottom: 4px; color: #374151; }
    h3 { font-size: 11.5pt; margin: 0; font-weight: 600; color: #111827; }
    .item { margin-bottom: 16px; page-break-inside: avoid; }
    .item-header { margin-bottom: 4px; }
    .muted { color: #6b7280; font-size: 10pt; margin-top: 2px; }
    ul { margin: 6px 0 0 18px; padding: 0; }
    li { margin: 4px 0; color: #374151; }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
    .chip { background: #f3f4f6; color: #374151; border-radius: 4px; padding: 4px 10px; font-size: 9.5pt; font-weight: 500; }
    .rk-grid { display: grid; gap: 1.25rem; }
    .rk-section { page-break-inside: avoid; }
    .rk-section--full { grid-column: 1 / -1; }
  </style>
</head>
<body${options?.layout === "two-column" ? " class=\"rk-layout-two-column\"" : ""}>
  ${header}
  ${wrapBody(orderedSections(sections, options?.sectionOrder))}
</body>
</html>`;
}

function renderMinimalist(data: ResumeSection, options?: ResumeRenderOptions) {
  const { skills } = getCommonElements(data);

  const header = `<h1>${escapeHtml(data.personal_info?.name || "Tailored Resume")}</h1>
  <div class="contact">
    ${[
      data.personal_info?.email,
      data.personal_info?.phone,
      data.personal_info?.address,
      ...(data.personal_info?.links || []),
    ]
      .filter(Boolean)
      .map(escapeHtml)
      .join("  /  ")}
  </div>`;

  const sections = {
    summary: data.summary
      ? `<section class="rk-section rk-section--full"><h2>Summary</h2><p style="margin: 0; color: #444;">${escapeHtml(data.summary)}</p></section>`
      : "",
    experience: data.experience?.length
      ? `<section class="rk-section"><h2>Experience</h2>${data.experience
          .map(
            (exp) => `<div class="item"><div class="flex-header"><div><h3>${escapeHtml(exp.title)}</h3><div class="muted">${escapeHtml(exp.company)}${exp.location ? `, ${escapeHtml(exp.location)}` : ""}</div></div><div class="muted">${escapeHtml(exp.duration)}</div></div><ul>${(exp.bullets ?? []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul></div>`
          )
          .join("")}</section>`
      : "",
    education: data.education?.length
      ? `<section class="rk-section"><h2>Education</h2>${data.education
          .map(
            (edu) => `<div class="item"><div class="flex-header"><div><h3>${escapeHtml(edu.degree)}</h3><div class="muted">${escapeHtml(edu.institution)}</div></div><div class="muted">${escapeHtml(edu.year)}</div></div>${edu.grade ? `<div class="muted" style="margin-top: 2px;">Grade: ${escapeHtml(edu.grade)}</div>` : ""}</div>`
          )
          .join("")}</section>`
      : "",
    projects: data.projects?.length
      ? `<section class="rk-section"><h2>Projects</h2>${data.projects
          .map(
            (proj) => `<div class="item"><h3>${escapeHtml(proj.name)}</h3><p style="margin: 4px 0 0; color: #444;">${escapeHtml(proj.description)}</p></div>`
          )
          .join("")}</section>`
      : "",
    skills: skills.length
      ? `<section class="rk-section"><h2>Skills</h2><p style="margin: 0; color: #444; line-height: 1.6;">${skills.map(escapeHtml).join("  •  ")}</p></section>`
      : "",
    certifications: data.certifications?.length
      ? `<section class="rk-section"><h2>Certifications</h2><ul style="list-style-type: circle;">${data.certifications.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul></section>`
      : "",
    languages: data.languages?.length
      ? `<section class="rk-section"><h2>Languages</h2><ul>${data.languages.map((lang) => `<li>${escapeHtml(lang)}</li>`).join("")}</ul></section>`
      : "",
    achievements: data.achievements?.length
      ? `<section class="rk-section"><h2>Achievements</h2><ul>${data.achievements.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul></section>`
      : "",
  };

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Minimalist Resume</title>
  <style>
    @page { margin: 20mm; }
    body { color: #222; font-family: "Inter", -apple-system, sans-serif; font-size: 10.5pt; line-height: 1.5; background: white; margin: 0; padding: 10px; }
    h1 { font-size: 20pt; margin: 0 0 4px; font-weight: 500; letter-spacing: -0.02em; }
    .contact { color: #666; font-size: 9pt; margin-bottom: 30px; letter-spacing: 0.02em; }
    h2 { font-size: 10pt; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; margin: 24px 0 12px; color: #000; }
    h3 { font-size: 10.5pt; margin: 0; font-weight: 600; }
    .item { margin-bottom: 16px; page-break-inside: avoid; }
    .flex-header { display: flex; justify-content: space-between; margin-bottom: 4px; }
    .muted { color: #666; font-size: 9.5pt; }
    ul { margin: 8px 0 0 16px; padding: 0; list-style-type: circle; }
    li { margin: 4px 0; color: #444; }
    .rk-grid { display: grid; gap: 1.25rem; }
    .rk-section { page-break-inside: avoid; }
    .rk-section--full { grid-column: 1 / -1; }
  </style>
</head>
<body${options?.layout === "two-column" ? " class=\"rk-layout-two-column\"" : ""}>
  ${header}
  ${wrapBody(orderedSections(sections, options?.sectionOrder))}
</body>
</html>`;
}

function renderProfessional(data: ResumeSection, options?: ResumeRenderOptions) {
  const { skills } = getCommonElements(data);

  const sections = {
    summary: data.summary
      ? `<section class="rk-section rk-section--full"><h2>Professional Summary</h2><p style="margin: 0;">${escapeHtml(data.summary)}</p></section>`
      : "",
    experience: data.experience?.length
      ? `<section class="rk-section"><h2>Professional Experience</h2>${data.experience
          .map(
            (exp) => `<div class="item"><div class="flex-header"><h3>${escapeHtml(exp.title)}</h3><span class="date">${escapeHtml(exp.duration)}</span></div><div class="company">${escapeHtml(exp.company)}${exp.location ? ` | ${escapeHtml(exp.location)}` : ""}</div><ul>${(exp.bullets ?? []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul></div>`
          )
          .join("")}</section>`
      : "",
    education: data.education?.length
      ? `<section class="rk-section"><h2>Education</h2>${data.education
          .map(
            (edu) => `<div class="item"><div class="flex-header"><h3>${escapeHtml(edu.degree)}</h3><span class="date">${escapeHtml(edu.year)}</span></div><div class="company">${escapeHtml(edu.institution)}</div>${edu.grade ? `<div style="font-size: 9.5pt; margin-top: 2px;">Grade: ${escapeHtml(edu.grade)}</div>` : ""}</div>`
          )
          .join("")}</section>`
      : "",
    projects: data.projects?.length
      ? `<section class="rk-section"><h2>Key Projects</h2>${data.projects
          .map(
            (proj) => `<div class="item"><h3>${escapeHtml(proj.name)}</h3><p style="margin: 4px 0 0;">${escapeHtml(proj.description)}</p></div>`
          )
          .join("")}</section>`
      : "",
    skills: skills.length
      ? `<section class="rk-section"><h2>Core Competencies</h2><p style="margin: 0; line-height: 1.6;">${skills.map(escapeHtml).join(" • ")}</p></section>`
      : "",
    certifications: data.certifications?.length
      ? `<section class="rk-section"><h2>Certifications</h2><ul>${data.certifications.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul></section>`
      : "",
    languages: data.languages?.length
      ? `<section class="rk-section"><h2>Languages</h2><ul>${data.languages.map((lang) => `<li>${escapeHtml(lang)}</li>`).join("")}</ul></section>`
      : "",
    achievements: data.achievements?.length
      ? `<section class="rk-section"><h2>Achievements</h2><ul>${data.achievements.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul></section>`
      : "",
  };

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Professional Resume</title>
  <style>
    @page { margin: 15mm; }
    body { color: #333; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; font-size: 10.5pt; line-height: 1.4; background: white; margin: 0; padding: 20px; }
    header { border-bottom: 3px solid #1e3a8a; padding-bottom: 12px; margin-bottom: 20px; }
    h1 { font-size: 26pt; margin: 0 0 6px; color: #1e3a8a; text-transform: uppercase; }
    .contact { font-size: 9.5pt; color: #4b5563; }
    h2 { background-color: #f3f4f6; color: #1e3a8a; font-size: 12pt; padding: 4px 8px; margin: 16px 0 10px; text-transform: uppercase; border-left: 4px solid #1e3a8a; }
    h3 { font-size: 11pt; margin: 0; color: #1f2937; }
    .item { margin-bottom: 14px; page-break-inside: avoid; }
    .flex-header { display: flex; justify-content: space-between; align-items: baseline; }
    .company { font-weight: bold; color: #4b5563; }
    .date { font-size: 9.5pt; color: #6b7280; font-weight: bold; }
    ul { margin: 6px 0 0 20px; padding: 0; }
    li { margin: 3px 0; }
    .rk-grid { display: grid; gap: 1.25rem; }
    .rk-section { page-break-inside: avoid; }
    .rk-section--full { grid-column: 1 / -1; }
  </style>
</head>
<body${options?.layout === "two-column" ? " class=\"rk-layout-two-column\"" : ""}>
  <header>
    <h1>${escapeHtml(data.personal_info?.name || "Professional Resume")}</h1>
    <div class="contact">
      ${[
        data.personal_info?.email,
        data.personal_info?.phone,
        data.personal_info?.address,
        ...(data.personal_info?.links || []),
      ]
        .filter(Boolean)
        .map(escapeHtml)
        .join(" | ")}
    </div>
  </header>
  ${wrapBody(orderedSections(sections, options?.sectionOrder))}
</body>
</html>`;
}

function renderCreative(data: ResumeSection, options?: ResumeRenderOptions) {
  const { skills } = getCommonElements(data);

  const sidebar = `<div class="sidebar"><div class="name-container"><h1>${escapeHtml(data.personal_info?.name || "Tailored Resume")}</h1></div>
    <h2 class="side-header">Contact</h2>
    ${data.personal_info?.email ? `<div class="contact-item">${escapeHtml(data.personal_info.email)}</div>` : ""}
    ${data.personal_info?.phone ? `<div class="contact-item">${escapeHtml(data.personal_info.phone)}</div>` : ""}
    ${data.personal_info?.address ? `<div class="contact-item">${escapeHtml(data.personal_info.address)}</div>` : ""}
    ${(data.personal_info?.links || []).filter(Boolean).map((link) => `<div class="contact-item">${escapeHtml(link)}</div>`).join("")}
    ${skills.length ? `<h2 class="side-header">Skills</h2><div>${skills.map((s) => `<span class="skill-tag">${escapeHtml(s)}</span>`).join("")}</div>` : ""}
    ${data.languages?.length ? `<h2 class="side-header">Languages</h2>${data.languages.map((l) => `<div class="contact-item">${escapeHtml(l)}</div>`).join("")}` : ""}
  </div>`;

  const sections = {
    summary: data.summary
      ? `<section class="rk-section rk-section--full"><h2 class="main-header">Profile</h2><p style="margin: 0;">${escapeHtml(data.summary)}</p></section>`
      : "",
    experience: data.experience?.length
      ? `<section class="rk-section"><h2 class="main-header">Experience</h2>${data.experience
          .map(
            (exp) => `<div class="item"><h3>${escapeHtml(exp.title)}</h3><div class="muted">${escapeHtml(exp.company)} | ${escapeHtml(exp.duration)}</div><ul>${(exp.bullets ?? []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul></div>`
          )
          .join("")}</section>`
      : "",
    education: data.education?.length
      ? `<section class="rk-section"><h2 class="main-header">Education</h2>${data.education
          .map(
            (edu) => `<div class="item"><h3>${escapeHtml(edu.degree)}</h3><div class="muted">${escapeHtml(edu.institution)} | ${escapeHtml(edu.year)}</div>${edu.grade ? `<div style="font-size: 9pt;">Grade: ${escapeHtml(edu.grade)}</div>` : ""}</div>`
          )
          .join("")}</section>`
      : "",
    projects: data.projects?.length
      ? `<section class="rk-section"><h2 class="main-header">Projects</h2>${data.projects
          .map(
            (proj) => `<div class="item"><h3>${escapeHtml(proj.name)}</h3><p style="margin: 4px 0 0;">${escapeHtml(proj.description)}</p></div>`
          )
          .join("")}</section>`
      : "",
    skills: skills.length
      ? `<section class="rk-section"><h2 class="main-header">Core Competencies</h2><p style="margin: 0; line-height: 1.6;">${skills.map(escapeHtml).join(" • ")}</p></section>`
      : "",
    certifications: data.certifications?.length
      ? `<section class="rk-section"><h2 class="main-header">Certifications</h2><ul>${data.certifications.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul></section>`
      : "",
    languages: data.languages?.length
      ? `<section class="rk-section"><h2 class="main-header">Languages</h2><ul>${data.languages.map((lang) => `<li>${escapeHtml(lang)}</li>`).join("")}</ul></section>`
      : "",
    achievements: data.achievements?.length
      ? `<section class="rk-section"><h2 class="main-header">Achievements</h2><ul>${data.achievements.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul></section>`
      : "",
  };

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Creative Resume</title>
  <style>
    @page { margin: 0; }
    body { font-family: 'Open Sans', Arial, sans-serif; font-size: 10pt; line-height: 1.4; color: #333; margin: 0; display: flex; background: white; min-height: 11in; }
    .sidebar { width: 30%; background-color: #0f172a; color: #f8fafc; padding: 30px 20px; box-sizing: border-box; }
    .main { width: 70%; padding: 30px 40px; box-sizing: border-box; }
    h1 { font-size: 28pt; margin: 0 0 10px; color: #0ea5e9; line-height: 1.1; }
    .name-container { border-bottom: 2px solid #334155; padding-bottom: 20px; margin-bottom: 20px; }
    h2.side-header { font-size: 12pt; color: #0ea5e9; text-transform: uppercase; margin: 20px 0 10px; letter-spacing: 1px; border-bottom: 1px solid #334155; padding-bottom: 4px; }
    h2.main-header { font-size: 14pt; color: #0f172a; text-transform: uppercase; margin: 24px 0 12px; letter-spacing: 1px; position: relative; }
    h2.main-header::after { content: ''; display: block; width: 40px; height: 3px; background: #0ea5e9; margin-top: 4px; }
    h3 { font-size: 11.5pt; margin: 0 0 4px; color: #0f172a; }
    .contact-item { margin-bottom: 10px; font-size: 9pt; color: #cbd5e1; word-break: break-all; }
    .item { margin-bottom: 18px; page-break-inside: avoid; }
    .muted { color: #64748b; font-size: 9pt; font-weight: bold; margin-bottom: 6px; }
    ul { margin: 0 0 0 16px; padding: 0; }
    li { margin: 4px 0; }
    .skill-tag { display: inline-block; background: #1e293b; color: #cbd5e1; padding: 4px 8px; border-radius: 4px; margin: 0 4px 6px 0; font-size: 8.5pt; }
    .rk-grid { display: grid; gap: 1.25rem; }
    .rk-section { page-break-inside: avoid; }
    .rk-section--full { grid-column: 1 / -1; }
  </style>
</head>
<body${options?.layout === "two-column" ? " class=\"rk-layout-two-column\"" : ""}>
  ${sidebar}
  <div class="main">
    ${wrapBody(orderedSections(sections, options?.sectionOrder))}
  </div>
</body>
</html>`;
}

function spacingScale(spacing: ResumeRenderOptions["spacing"]): number {
  switch (spacing) {
    case "compact":
      return 0.88;
    case "relaxed":
      return 1.12;
    default:
      return 1;
  }
}

/** Injects theme variables, photo, and job title without changing template HTML structure. */
export function applyResumeTheme(html: string, data: ResumeSection, options?: ResumeRenderOptions): string {
  const accent = options?.accentColor ?? "#1e4d3e";
  const font = FONT_OPTIONS.find((f) => f.id === options?.fontFamily)?.css ?? FONT_OPTIONS[1].css;
  const scale = spacingScale(options?.spacing);
  const photo = data.personal_info?.photoUrl?.trim();
  const jobTitle = data.personal_info?.jobTitle?.trim();

  const themeCss = `
    :root { --rk-accent: ${accent}; --rk-font: ${font}; --rk-scale: ${scale}; }
    body { font-family: var(--rk-font) !important; font-size: calc(11pt * var(--rk-scale)) !important; line-height: calc(1.45 * var(--rk-scale)) !important; }
    h1, h2, h2.side-header, h2.main-header, header { color: var(--rk-accent) !important; }
    h2 { border-color: var(--rk-accent) !important; }
    h2.main-header::after { background: var(--rk-accent) !important; }
    .sidebar { background-color: var(--rk-accent) !important; }
    header { border-bottom-color: var(--rk-accent) !important; }
    h2[style*="border-left"], h2[class*="main-header"] { border-left-color: var(--rk-accent) !important; }
    .chip, .skill-tag { border: 1px solid color-mix(in srgb, var(--rk-accent) 35%, transparent); }
    .rk-photo { width: 96px; height: 96px; border-radius: 8px; object-fit: cover; display: block; margin-bottom: 12px; border: 2px solid rgba(255,255,255,0.25); }
    .rk-job-title { font-size: 11pt; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; margin: 4px 0 0; opacity: 0.9; }
  `;

  let out = html.replace(/<\/head>/i, `<style id="rk-theme">${themeCss}</style></head>`);

  if (jobTitle) {
    const jobHtml = `<p class="rk-job-title">${escapeHtml(jobTitle)}</p>`;
    out = out.replace(/(<h1[^>]*>[\s\S]*?<\/h1>)/i, `$1${jobHtml}`);
  }

  if (photo) {
    const img = `<img class="rk-photo" src="${escapeHtml(photo)}" alt="Profile" />`;
    if (out.includes('class="name-container"')) {
      out = out.replace(/(<div class="name-container">)/i, `$1${img}`);
    } else if (out.includes("<header>")) {
      out = out.replace(/<header>/i, `<header>${img}`);
    } else {
      out = out.replace(/<body[^>]*>/i, (m) => `${m}${img}`);
    }
  }

  return out;
}

export function renderResumeTemplate(
  data: ResumeSection,
  template: ResumeTemplate = "modern",
  options?: ResumeRenderOptions
) {
  let html: string;
  switch (template) {
    case "paris":
    case "tokyo":
    case "classic":
      html = renderClassic(data);
      break;
    case "amsterdam":
    case "minimal":
      html = renderMinimalist(data);
      break;
    case "stockholm":
    case "new_york":
    case "london":
    case "prague":
    case "vienna":
    case "professional":
      html = renderProfessional(data, options);
      break;
    case "berlin":
    case "brussels":
    case "sydney":
    case "creative":
      html = renderCreative(data, options);
      break;
    case "athens":
    case "helsinki":
    case "shanghai":
    case "santiago":
    case "modern":
    default:
      html = renderModern(data);
  }
  return applyResumeTheme(html, data, options);
}
