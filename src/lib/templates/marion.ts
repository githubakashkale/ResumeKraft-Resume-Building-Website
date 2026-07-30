import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { escapeHtml, collectSkills } from "./_shared";

/**
 * Marion Template
 * Top split header (Name/links left, Email/Phone right), Centered section headers with horizontal rules, hollow circle bullets.
 */
export function renderMarion(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#1D4ED8";
  const bodyColor = "#1F2937";

  const skills = collectSkills(data);

  const leftLinks = (data.personal_info?.links ?? []).map((l) => `<a href="${escapeHtml(l)}" style="color:${accent}">${escapeHtml(l)}</a>`).join(" | ");

  const section = (title: string, content: string) => `
    <section class="mr-section">
      <div class="mr-section-header">
        <div class="mr-line"></div>
        <h2 class="mr-h2">${escapeHtml(title)}</h2>
        <div class="mr-line"></div>
      </div>
      <div class="mr-content">
        ${content}
      </div>
    </section>`;

  const eduHtml = (data.education ?? []).length
    ? section("EDUCATION", (data.education ?? []).map((item) => `
        <div class="mr-item">
          <div class="mr-item-head">
            <div>
              <div class="mr-item-title">${escapeHtml(item.institution)}</div>
              <div class="mr-item-sub">${escapeHtml(item.degree)}${item.grade ? `; GPA: ${escapeHtml(item.grade)}` : ""}</div>
            </div>
            <div class="mr-item-date">${escapeHtml(item.year)}</div>
          </div>
        </div>
      `).join(""))
    : "";

  const skillsHtml = skills.length
    ? section("SKILLS SUMMARY", `
        <div class="mr-skills">
          ${(data.skills?.technical?.length ?? 0) > 0 ? `<div class="mr-skill-row">◦ <strong>Languages:</strong> ${data.skills?.technical.map(escapeHtml).join(", ")}</div>` : ""}
          ${(data.skills?.tools?.length ?? 0) > 0 ? `<div class="mr-skill-row">◦ <strong>Frameworks & Tools:</strong> ${data.skills?.tools.map(escapeHtml).join(", ")}</div>` : ""}
          ${(data.skills?.soft?.length ?? 0) > 0 ? `<div class="mr-skill-row">◦ <strong>Soft Skills:</strong> ${data.skills?.soft.map(escapeHtml).join(", ")}</div>` : ""}
          ${!data.skills?.technical?.length && !data.skills?.tools?.length && !data.skills?.soft?.length ? `<div class="mr-skill-row">◦ ${skills.map(escapeHtml).join(", ")}</div>` : ""}
        </div>
      `)
    : "";

  const expHtml = (data.experience ?? []).length
    ? section("WORK EXPERIENCE", (data.experience ?? []).map((item) => `
        <div class="mr-item">
          <div class="mr-item-head">
            <div>
              <span class="mr-item-title">${escapeHtml(item.title).toUpperCase()}</span>
              <span class="mr-item-sub"> | ${escapeHtml(item.company)}</span>
            </div>
            <div class="mr-item-date">${escapeHtml(item.duration)}</div>
          </div>
          ${(item.bullets ?? []).length ? `<ul class="mr-bullets">${(item.bullets ?? []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
        </div>
      `).join(""))
    : "";

  const projHtml = (data.projects ?? []).length
    ? section("PROJECTS", (data.projects ?? []).map((item) => `
        <div class="mr-item">
          <div class="mr-item-head">
            <div>
              <span class="mr-item-title">${escapeHtml(item.name)}</span>
              ${item.link ? `<span class="mr-link"> | <a href="${escapeHtml(item.link)}" style="color:${accent}">LINK</a></span>` : ""}
            </div>
            <div class="mr-item-date">${item.technologies?.length ? escapeHtml(item.technologies.join(", ")) : ""}</div>
          </div>
          <ul class="mr-bullets">
            <li>${escapeHtml(item.description)}</li>
          </ul>
        </div>
      `).join(""))
    : "";

  const summaryHtml = data.summary
    ? section("SUMMARY", `<p class="mr-summary">${escapeHtml(data.summary)}</p>`)
    : "";

  const certHtml = (data.certifications ?? []).length
    ? section("CERTIFICATES", (data.certifications ?? []).map((c) => `
        <div class="mr-item">
          <div class="mr-item-title">${escapeHtml(c)} <span class="mr-link">| CERTIFICATE</span></div>
        </div>
      `).join(""))
    : "";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(data.personal_info?.name || "Resume")} – Marion</title>
  <style>
    @page { size: A4 portrait; margin: 0; }
    html { width: 210mm; min-height: 297mm; background: #fff; }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Arial", "Helvetica", sans-serif;
      background: #fff;
      color: ${bodyColor};
      font-size: 11px;
      line-height: 1.45;
    }
    .mr-page {
      width: 210mm;
      min-height: 297mm;
      margin: 0 auto;
      padding: 36px 44px;
      background: #fff;
    }
    .mr-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 1px solid #9CA3AF;
      padding-bottom: 12px;
      margin-bottom: 16px;
    }
    .mr-name { font-size: 24px; font-weight: 800; text-transform: uppercase; color: #111827; }
    .mr-links { font-size: 10.5px; margin-top: 4px; color: #4B5563; }
    .mr-contact-right { text-align: right; font-size: 11px; color: #374151; }
    .mr-section { margin-bottom: 18px; }
    .mr-section-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 10px;
    }
    .mr-h2 {
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #111827;
      white-space: nowrap;
    }
    .mr-line { flex: 1; height: 1px; background: #6B7280; }
    .mr-content { padding: 0 4px; }
    .mr-summary { font-size: 11px; color: ${bodyColor}; }
    .mr-skills { font-size: 11px; }
    .mr-skill-row { margin-bottom: 4px; }
    .mr-item { margin-bottom: 12px; }
    .mr-item-head { display: flex; justify-content: space-between; align-items: flex-start; }
    .mr-item-title { font-weight: 700; font-size: 11.5px; color: #111827; }
    .mr-item-sub { font-size: 11px; color: #374151; }
    .mr-item-date { font-weight: 700; font-size: 11px; color: #111827; text-align: right; }
    .mr-bullets { list-style: circle; margin: 4px 0 0 18px; }
    .mr-bullets li { margin-bottom: 2px; font-size: 10.5px; }
    .mr-link { font-weight: 700; color: ${accent}; }
  </style>
</head>
<body>
  <div class="mr-page">
    <header class="mr-header">
      <div>
        <h1 class="mr-name">${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
        <div class="mr-links">${leftLinks}</div>
      </div>
      <div class="mr-contact-right">
        ${data.personal_info?.email ? `<div><strong>Email:</strong> ${escapeHtml(data.personal_info.email)}</div>` : ""}
        ${data.personal_info?.phone ? `<div><strong>Mobile:</strong> ${escapeHtml(data.personal_info.phone)}</div>` : ""}
      </div>
    </header>
    ${summaryHtml}
    ${eduHtml}
    ${skillsHtml}
    ${expHtml}
    ${projHtml}
    ${certHtml}
  </div>
</body>
</html>`;
}
