import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { escapeHtml, collectSkills } from "./_shared";

/**
 * Lincoln Park Template
 * High-density tech engineering single-column format with arrow bullets (►), spaced section titles, underline rules.
 */
export function renderLincolnPark(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#0F2942";
  const bodyColor = "#1E293B";

  const skills = collectSkills(data);

  const subLineParts = [
    data.personal_info?.jobTitle,
    data.personal_info?.address,
  ].filter(Boolean).map(escapeHtml).join(" | ");

  const contactLineParts = [
    data.personal_info?.phone,
    data.personal_info?.email,
    ...(data.personal_info?.links ?? []),
  ].filter(Boolean).map(escapeHtml).join(" | ");

  const section = (title: string, content: string) => `
    <section class="lp-section">
      <h2 class="lp-h2">${escapeHtml(title).split("").join(" ")}</h2>
      <div class="lp-line"></div>
      <div class="lp-content">
        ${content}
      </div>
    </section>`;

  const summaryHtml = data.summary
    ? section("PROFESSIONAL SUMMARY", `<p class="lp-summary">${escapeHtml(data.summary)}</p>`)
    : "";

  const skillsHtml = skills.length
    ? section("CORE COMPETENCIES", `
        <div class="lp-skills">
          ${(data.skills?.technical?.length ?? 0) > 0 ? `<div class="lp-skill-row"><strong>Technical & Languages:</strong> ${data.skills?.technical.map(escapeHtml).join(", ")}</div>` : ""}
          ${(data.skills?.tools?.length ?? 0) > 0 ? `<div class="lp-skill-row"><strong>Frameworks & Tools:</strong> ${data.skills?.tools.map(escapeHtml).join(", ")}</div>` : ""}
          ${(data.skills?.soft?.length ?? 0) > 0 ? `<div class="lp-skill-row"><strong>Soft Skills:</strong> ${data.skills?.soft.map(escapeHtml).join(", ")}</div>` : ""}
          ${!data.skills?.technical?.length && !data.skills?.tools?.length && !data.skills?.soft?.length ? `<div class="lp-skill-row">${skills.map(escapeHtml).join(", ")}</div>` : ""}
        </div>
      `)
    : "";

  const expHtml = (data.experience ?? []).length
    ? section("WORK EXPERIENCE", (data.experience ?? []).map((item) => `
        <div class="lp-item">
          <div class="lp-item-head">
            <span class="lp-item-title">${escapeHtml(item.title)}</span>
            <span class="lp-item-date">${escapeHtml(item.duration)}</span>
          </div>
          <div class="lp-item-sub">${escapeHtml(item.company)}${item.location ? ` — <em>${escapeHtml(item.location)}</em>` : ""}</div>
          ${(item.bullets ?? []).length ? `<ul class="lp-bullets">${(item.bullets ?? []).map((b) => `<li><span class="lp-arrow">►</span> ${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
        </div>
      `).join(""))
    : "";

  const projHtml = (data.projects ?? []).length
    ? section("KEY PROJECTS", (data.projects ?? []).map((item) => `
        <div class="lp-item">
          <div class="lp-item-head">
            <span class="lp-item-title">${escapeHtml(item.name)}</span>
            ${item.technologies?.length ? `<span class="lp-item-tools"><em>Tools: ${item.technologies.map(escapeHtml).join(" | ")}</em></span>` : ""}
          </div>
          <ul class="lp-bullets">
            <li><span class="lp-arrow">►</span> ${escapeHtml(item.description)}</li>
            ${item.link ? `<li><span class="lp-arrow">►</span> Link: ${escapeHtml(item.link)}</li>` : ""}
          </ul>
        </div>
      `).join(""))
    : "";

  const eduHtml = (data.education ?? []).length
    ? section("EDUCATION", (data.education ?? []).map((item) => `
        <div class="lp-item">
          <div class="lp-item-head">
            <span class="lp-item-title">${escapeHtml(item.degree)} | ${escapeHtml(item.institution)}</span>
            <span class="lp-item-date">${escapeHtml(item.year)}</span>
          </div>
          ${item.grade ? `<div class="lp-item-sub">CGPA: ${escapeHtml(item.grade)}</div>` : ""}
        </div>
      `).join(""))
    : "";

  const certHtml = (data.certifications ?? []).length
    ? section("CERTIFICATIONS", (data.certifications ?? []).map((c) => `
        <div class="lp-item">
          <div class="lp-item-title">${escapeHtml(c)}</div>
        </div>
      `).join(""))
    : "";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(data.personal_info?.name || "Resume")} – Lincoln Park</title>
  <style>
    @page { size: A4 portrait; margin: 0; }
    html { width: 210mm; min-height: 297mm; background: #fff; }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Segoe UI", "Arial", sans-serif;
      background: #fff;
      color: ${bodyColor};
      font-size: 11px;
      line-height: 1.45;
    }
    .lp-page {
      width: 210mm;
      min-height: 297mm;
      margin: 0 auto;
      padding: 32px 40px;
      background: #fff;
    }
    .lp-header { text-align: center; margin-bottom: 14px; }
    .lp-name { font-size: 26px; font-weight: 800; color: ${accent}; letter-spacing: 0.08em; text-transform: uppercase; }
    .lp-subline { font-size: 11px; color: #475569; margin-top: 2px; }
    .lp-contact { font-size: 10.5px; color: #64748B; margin-top: 2px; }
    .lp-section { margin-bottom: 14px; }
    .lp-h2 { font-size: 12px; font-weight: 800; color: ${accent}; letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 2px; }
    .lp-line { height: 1.5px; background: ${accent}; margin-bottom: 8px; }
    .lp-summary { font-size: 11px; color: ${bodyColor}; text-align: justify; }
    .lp-skill-row { font-size: 10.5px; margin-bottom: 3px; }
    .lp-item { margin-bottom: 10px; }
    .lp-item-head { display: flex; justify-content: space-between; align-items: flex-start; }
    .lp-item-title { font-weight: 700; font-size: 11.5px; color: #0F172A; }
    .lp-item-tools { font-size: 10px; color: #475569; }
    .lp-item-sub { font-size: 10.5px; color: #475569; font-style: italic; }
    .lp-item-date { font-size: 10.5px; color: #475569; font-style: italic; text-align: right; }
    .lp-bullets { list-style: none; padding: 0; margin-top: 3px; }
    .lp-bullets li { font-size: 10.5px; margin-bottom: 2px; padding-left: 12px; position: relative; }
    .lp-arrow { position: absolute; left: 0; font-size: 8px; top: 2px; color: ${accent}; }
  </style>
</head>
<body>
  <div class="lp-page">
    <header class="lp-header">
      <h1 class="lp-name">${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
      ${subLineParts ? `<div class="lp-subline">${subLineParts}</div>` : ""}
      ${contactLineParts ? `<div class="lp-contact">${contactLineParts}</div>` : ""}
    </header>
    ${summaryHtml}
    ${skillsHtml}
    ${expHtml}
    ${projHtml}
    ${eduHtml}
    ${certHtml}
  </div>
</body>
</html>`;
}
