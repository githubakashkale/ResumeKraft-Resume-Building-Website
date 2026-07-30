import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { escapeHtml, collectSkills } from "./_shared";

/**
 * Taxes Template
 * Classic Serif Executive format (Georgia / Times New Roman), Steel Blue (#2C5E8A), double line header frame, side-line section titles.
 */
export function renderTaxes(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#2C5E8A";
  const bodyColor = "#1F2937";

  const skills = collectSkills(data);

  const contactList = [
    data.personal_info?.links?.[0] ? `GitHub: ${escapeHtml(data.personal_info.links[0])}` : "",
    data.personal_info?.links?.[1] ? `LinkedIn: ${escapeHtml(data.personal_info.links[1])}` : "",
    data.personal_info?.phone ? `${escapeHtml(data.personal_info.phone)}` : "",
    data.personal_info?.email ? `${escapeHtml(data.personal_info.email)}` : "",
  ].filter(Boolean).join(" ◆ ");

  const section = (title: string, content: string) => `
    <section class="tx-section">
      <div class="tx-section-header">
        <div class="tx-line"></div>
        <h2 class="tx-h2">${escapeHtml(title)}</h2>
        <div class="tx-line"></div>
      </div>
      <div class="tx-content">
        ${content}
      </div>
    </section>`;

  const summaryHtml = data.summary
    ? section("PROFESSIONAL SUMMARY", `<p class="tx-summary">${escapeHtml(data.summary)}</p>`)
    : "";

  const skillsHtml = skills.length
    ? section("SKILLS", `
        <div class="tx-skills-grid">
          ${skills.map((s) => `<div class="tx-skill-item">• ${escapeHtml(s)}</div>`).join("")}
        </div>
      `)
    : "";

  const expHtml = (data.experience ?? []).length
    ? section("WORK HISTORY", (data.experience ?? []).map((item) => `
        <div class="tx-item">
          <div class="tx-item-head">
            <span class="tx-item-title">${escapeHtml(item.title)}, ${escapeHtml(item.duration)}</span>
          </div>
          <div class="tx-item-company">${escapeHtml(item.company)}${item.location ? ` — <em>${escapeHtml(item.location)}</em>` : ""}</div>
          ${(item.bullets ?? []).length ? `<ul class="tx-bullets">${(item.bullets ?? []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
        </div>
      `).join(""))
    : "";

  const eduHtml = (data.education ?? []).length
    ? section("EDUCATION", (data.education ?? []).map((item) => `
        <div class="tx-item">
          <div class="tx-item-head">
            <span class="tx-item-title">${escapeHtml(item.degree)} — ${escapeHtml(item.institution)}</span>
            <span class="tx-item-date">${escapeHtml(item.year)}</span>
          </div>
        </div>
      `).join(""))
    : "";

  const projHtml = (data.projects ?? []).length
    ? section("PROJECTS", (data.projects ?? []).map((item) => `
        <div class="tx-item">
          <div class="tx-item-title">${escapeHtml(item.name)}</div>
          <p class="tx-summary" style="margin-top:2px">${escapeHtml(item.description)}</p>
        </div>
      `).join(""))
    : "";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(data.personal_info?.name || "Resume")} – Taxes</title>
  <style>
    @page { size: A4 portrait; margin: 0; }
    html { width: 210mm; min-height: 297mm; background: #fff; }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Georgia", "Times New Roman", serif;
      background: #fff;
      color: ${bodyColor};
      font-size: 11.5px;
      line-height: 1.5;
    }
    .tx-page {
      width: 210mm;
      min-height: 297mm;
      margin: 0 auto;
      padding: 36px 44px;
      background: #fff;
    }
    .tx-header { text-align: center; margin-bottom: 20px; }
    .tx-top-line { height: 1.5px; background: ${accent}; margin-bottom: 12px; }
    .tx-name { font-size: 26px; font-weight: 700; color: ${accent}; letter-spacing: 0.06em; text-transform: uppercase; }
    .tx-double-line { border-top: 3px double ${accent}; margin: 12px 0 10px 0; }
    .tx-contact { font-size: 10.5px; color: #374151; font-style: italic; }
    .tx-section { margin-bottom: 20px; }
    .tx-section-header { display: flex; align-items: center; gap: 14px; margin-bottom: 10px; }
    .tx-h2 { font-size: 12px; font-weight: 700; color: ${accent}; letter-spacing: 0.1em; text-transform: uppercase; white-space: nowrap; }
    .tx-line { flex: 1; height: 1px; background: ${accent}; }
    .tx-summary { font-size: 11.5px; color: ${bodyColor}; text-align: justify; }
    .tx-skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 20px; font-size: 11px; }
    .tx-item { margin-bottom: 12px; }
    .tx-item-head { display: flex; justify-content: space-between; align-items: flex-start; }
    .tx-item-title { font-weight: 700; font-size: 12px; color: #111827; }
    .tx-item-company { font-weight: 700; font-size: 11px; color: ${accent}; margin-top: 1px; }
    .tx-item-date { font-size: 11px; color: #4B5563; }
    .tx-bullets { list-style: disc; margin: 4px 0 0 18px; }
    .tx-bullets li { margin-bottom: 3px; font-size: 11px; }
  </style>
</head>
<body>
  <div class="tx-page">
    <header class="tx-header">
      <div class="tx-top-line"></div>
      <h1 class="tx-name">${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
      <div class="tx-double-line"></div>
      <div class="tx-contact">${contactList}</div>
    </header>
    ${summaryHtml}
    ${skillsHtml}
    ${expHtml}
    ${eduHtml}
    ${projHtml}
  </div>
</body>
</html>`;
}
