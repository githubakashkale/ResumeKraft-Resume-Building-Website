import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { escapeHtml, collectSkills } from "./_shared";

/**
 * Passaic Template
 * Vibrant Cyan/Teal ATS Modern (#00B4D8 / #4895EF), centered contact row with colored icons, clean section underline rule.
 */
export function renderPassaic(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#00B4D8";
  const bodyColor = "#2B2D42";

  const skills = collectSkills(data);

  const contactList = [
    data.personal_info?.email ? `<span>✉ ${escapeHtml(data.personal_info.email)}</span>` : "",
    data.personal_info?.phone ? `<span>📞 ${escapeHtml(data.personal_info.phone)}</span>` : "",
    data.personal_info?.address ? `<span>📍 ${escapeHtml(data.personal_info.address)}</span>` : "",
    ...(data.personal_info?.links ?? []).map((l) => `<span>🔗 ${escapeHtml(l)}</span>`),
  ].filter(Boolean).join("&nbsp;&nbsp;&nbsp;&nbsp;");

  const section = (title: string, content: string) => `
    <section class="ps-section">
      <h2 class="ps-h2">${escapeHtml(title)}</h2>
      <div class="ps-line"></div>
      <div class="ps-content">
        ${content}
      </div>
    </section>`;

  const expHtml = (data.experience ?? []).length
    ? section("WORK EXPERIENCE", (data.experience ?? []).map((item) => `
        <div class="ps-item">
          <div class="ps-company">${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</div>
          <div class="ps-item-head">
            <span class="ps-item-title">${escapeHtml(item.title)}</span>
            <span class="ps-item-date">${escapeHtml(item.duration)}</span>
          </div>
          ${(item.bullets ?? []).length ? `<ul class="ps-bullets">${(item.bullets ?? []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
        </div>
      `).join(""))
    : "";

  const eduHtml = (data.education ?? []).length
    ? section("EDUCATION", (data.education ?? []).map((item) => `
        <div class="ps-item">
          <div class="ps-company">${escapeHtml(item.institution)}</div>
          <div class="ps-item-head">
            <span class="ps-item-title">${escapeHtml(item.degree)}${item.grade ? ` — ${escapeHtml(item.grade)}` : ""}</span>
            <span class="ps-item-date">${escapeHtml(item.year)}</span>
          </div>
        </div>
      `).join(""))
    : "";

  const projHtml = (data.projects ?? []).length
    ? section("PROJECT", (data.projects ?? []).map((item) => `
        <div class="ps-item">
          <div class="ps-company">${escapeHtml(item.name)} ${item.link ? `(${escapeHtml(item.link)})` : ""}</div>
          <ul class="ps-bullets">
            <li>${escapeHtml(item.description)}</li>
            ${item.technologies?.length ? `<li><strong>Tools:</strong> ${item.technologies.map(escapeHtml).join(", ")}</li>` : ""}
          </ul>
        </div>
      `).join(""))
    : "";

  const skillsHtml = skills.length
    ? section("SKILLS", `
        <div class="ps-skills">
          ${(data.skills?.technical?.length ?? 0) > 0 ? `<div class="ps-skill-row">• <strong>Front-end / Tech:</strong> ${data.skills?.technical.map(escapeHtml).join(", ")}</div>` : ""}
          ${(data.skills?.tools?.length ?? 0) > 0 ? `<div class="ps-skill-row">• <strong>Back-end / Tools:</strong> ${data.skills?.tools.map(escapeHtml).join(", ")}</div>` : ""}
          ${(data.skills?.soft?.length ?? 0) > 0 ? `<div class="ps-skill-row">• <strong>Soft Skills:</strong> ${data.skills?.soft.map(escapeHtml).join(", ")}</div>` : ""}
          ${!data.skills?.technical?.length && !data.skills?.tools?.length && !data.skills?.soft?.length ? `<div class="ps-skill-row">• ${skills.map(escapeHtml).join(", ")}</div>` : ""}
        </div>
      `)
    : "";

  const summaryHtml = data.summary
    ? section("SUMMARY", `<p class="ps-summary">${escapeHtml(data.summary)}</p>`)
    : "";

  const certHtml = (data.certifications ?? []).length
    ? section("CERTIFICATIONS", `<ul class="ps-bullets">${(data.certifications ?? []).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>`)
    : "";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(data.personal_info?.name || "Resume")} – Passaic</title>
  <style>
    @page { size: A4 portrait; margin: 0; }
    html { width: 210mm; min-height: 297mm; background: #fff; }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Inter", "Segoe UI", sans-serif;
      background: #fff;
      color: ${bodyColor};
      font-size: 11px;
      line-height: 1.45;
    }
    .ps-page {
      width: 210mm;
      min-height: 297mm;
      margin: 0 auto;
      padding: 36px 44px;
      background: #fff;
    }
    .ps-header { text-align: center; margin-bottom: 20px; }
    .ps-name { font-size: 26px; font-weight: 800; color: #111827; }
    .ps-contact { font-size: 11px; color: ${accent}; margin-top: 8px; font-weight: 500; }
    .ps-section { margin-bottom: 18px; }
    .ps-h2 { font-size: 13px; font-weight: 700; color: ${accent}; letter-spacing: 0.05em; text-transform: uppercase; margin-bottom: 4px; }
    .ps-line { height: 1.5px; background: #374151; margin-bottom: 10px; }
    .ps-company { font-weight: 800; font-size: 12px; color: #111827; }
    .ps-item { margin-bottom: 12px; }
    .ps-item-head { display: flex; justify-content: space-between; align-items: flex-start; margin-top: 1px; }
    .ps-item-title { font-weight: 500; font-size: 11.5px; color: #374151; }
    .ps-item-date { font-size: 10.5px; color: #6B7280; font-weight: 500; }
    .ps-bullets { list-style: disc; margin: 4px 0 0 16px; }
    .ps-bullets li { margin-bottom: 2px; font-size: 11px; color: ${bodyColor}; }
    .ps-summary { font-size: 11px; color: ${bodyColor}; }
    .ps-skill-row { margin-bottom: 3px; font-size: 11px; }
  </style>
</head>
<body>
  <div class="ps-page">
    <header class="ps-header">
      <h1 class="ps-name">${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
      <div class="ps-contact">${contactList}</div>
    </header>
    ${summaryHtml}
    ${expHtml}
    ${eduHtml}
    ${projHtml}
    ${skillsHtml}
    ${certHtml}
  </div>
</body>
</html>`;
}
