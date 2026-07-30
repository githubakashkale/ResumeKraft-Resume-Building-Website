import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { escapeHtml, collectSkills } from "./_shared";

/**
 * Corporate Template
 * Boxed Name header frame, Thick Navy section header bar (#0F2537), chevron/tag icon before titles, split top row for Summary & Contact.
 */
export function renderCorporate(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#0F2537";
  const bodyColor = "#1F2937";

  const skills = collectSkills(data);

  const contactList = [
    data.personal_info?.phone ? `<div>📞 : ${escapeHtml(data.personal_info.phone)}</div>` : "",
    data.personal_info?.email ? `<div>✉ : ${escapeHtml(data.personal_info.email)}</div>` : "",
    data.personal_info?.address ? `<div>📍 : ${escapeHtml(data.personal_info.address)}</div>` : "",
    ...(data.personal_info?.links ?? []).map((l) => `<div>🔗 : ${escapeHtml(l)}</div>`),
  ].filter(Boolean);

  const sectionHeader = (title: string) => `
    <div class="cp-section-bar"></div>
    <h2 class="cp-h2"><span class="cp-tag">🏷</span> ${escapeHtml(title)}</h2>`;

  const summaryHtml = data.summary
    ? `<div class="cp-summary-col">
        ${sectionHeader("SUMMARY")}
        <p class="cp-summary-text">${escapeHtml(data.summary)}</p>
      </div>`
    : "";

  const contactColHtml = contactList.length
    ? `<div class="cp-contact-col">
        ${sectionHeader("CONTACT")}
        <div class="cp-contact-list">${contactList.join("")}</div>
      </div>`
    : "";

  const topRowHtml = (summaryHtml || contactColHtml)
    ? `<div class="cp-top-grid">
        ${summaryHtml}
        ${contactColHtml}
      </div>`
    : "";

  const expHtml = (data.experience ?? []).length
    ? `<section class="cp-section">
        ${sectionHeader("EMPLOYMENT HISTORY")}
        <div class="cp-section-body">
          ${(data.experience ?? []).map((item) => `
            <div class="cp-item">
              <div class="cp-item-title">${escapeHtml(item.title)} — ${escapeHtml(item.company)}</div>
              <div class="cp-item-sub">${item.location ? `${escapeHtml(item.location)} — ` : ""}${escapeHtml(item.duration)}</div>
              ${(item.bullets ?? []).length ? `<ul class="cp-bullets">${(item.bullets ?? []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
            </div>
          `).join("")}
        </div>
      </section>`
    : "";

  const eduHtml = (data.education ?? []).length
    ? `<section class="cp-section">
        ${sectionHeader("EDUCATION")}
        <div class="cp-section-body">
          ${(data.education ?? []).map((item) => `
            <div class="cp-item">
              <div class="cp-item-title">${escapeHtml(item.institution)} — ${escapeHtml(item.degree)}</div>
              <div class="cp-item-sub">${escapeHtml(item.year)}${item.grade ? ` | GPA: ${escapeHtml(item.grade)}` : ""}</div>
            </div>
          `).join("")}
        </div>
      </section>`
    : "";

  const skillsHtml = skills.length
    ? `<section class="cp-section">
        ${sectionHeader("SKILLS")}
        <div class="cp-section-body">
          <div class="cp-skills-grid">
            ${skills.map((s) => `<div class="cp-skill-tag">• ${escapeHtml(s)}</div>`).join("")}
          </div>
        </div>
      </section>`
    : "";

  const certHtml = (data.certifications ?? []).length
    ? `<section class="cp-section">
        ${sectionHeader("CERTIFICATE")}
        <div class="cp-section-body">
          ${(data.certifications ?? []).map((c) => `
            <div class="cp-item" style="display:flex;justify-content:space-between">
              <span class="cp-item-title">${escapeHtml(c)}</span>
            </div>
          `).join("")}
        </div>
      </section>`
    : "";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(data.personal_info?.name || "Resume")} – Corporate</title>
  <style>
    @page { size: A4 portrait; margin: 0; }
    html { width: 210mm; min-height: 297mm; background: #fff; }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Calibri", "Segoe UI", sans-serif;
      background: #fff;
      color: ${bodyColor};
      font-size: 11.5px;
      line-height: 1.5;
    }
    .cp-page {
      width: 210mm;
      min-height: 297mm;
      margin: 0 auto;
      padding: 36px 44px;
      background: #fff;
    }
    .cp-header { text-align: center; margin-bottom: 24px; }
    .cp-name-box {
      border: 1.5px solid ${accent};
      padding: 10px 24px;
      display: inline-block;
    }
    .cp-name { font-size: 24px; font-weight: 800; text-transform: uppercase; color: #111827; letter-spacing: 0.08em; }
    .cp-headline { font-size: 13px; color: #374151; margin-top: 8px; font-weight: 500; }
    .cp-top-grid { display: grid; grid-template-columns: 3fr 2fr; gap: 24px; margin-bottom: 20px; }
    .cp-section { margin-bottom: 22px; }
    .cp-section-bar { height: 4px; background: ${accent}; margin-bottom: 8px; }
    .cp-h2 { font-size: 13px; font-weight: 800; color: #111827; text-transform: uppercase; letter-spacing: 0.05em; display: flex; align-items: center; gap: 6px; }
    .cp-tag { color: ${accent}; font-size: 11px; }
    .cp-summary-text { font-size: 11px; color: ${bodyColor}; margin-top: 8px; }
    .cp-contact-list { font-size: 10.5px; color: #374151; margin-top: 8px; }
    .cp-contact-list div { margin-bottom: 3px; }
    .cp-section-body { margin-top: 10px; }
    .cp-item { margin-bottom: 12px; }
    .cp-item-title { font-weight: 700; font-size: 12px; color: #111827; }
    .cp-item-sub { font-size: 10.5px; color: #6B7280; font-style: italic; margin-top: 1px; }
    .cp-bullets { list-style: disc; margin: 4px 0 0 16px; }
    .cp-bullets li { margin-bottom: 2px; font-size: 11px; }
    .cp-skills-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 4px 12px; font-size: 11px; }
  </style>
</head>
<body>
  <div class="cp-page">
    <header class="cp-header">
      <div class="cp-name-box">
        <h1 class="cp-name">${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
      </div>
      ${data.personal_info?.jobTitle ? `<div class="cp-headline">${escapeHtml(data.personal_info.jobTitle)}</div>` : ""}
    </header>
    ${topRowHtml}
    ${expHtml}
    ${eduHtml}
    ${skillsHtml}
    ${certHtml}
  </div>
</body>
</html>`;
}
