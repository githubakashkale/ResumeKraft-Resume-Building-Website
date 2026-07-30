import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { escapeHtml, collectSkills } from "./_shared";

/**
 * Griffin Template
 * Off-white background (#F8F7F4), Deep Indigo (#2C2A4A), left-hand vertical bar accent, boxed contact section, 2-column skills grid.
 */
export function renderGriffin(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#2C2A4A";
  const bg = "#F8F7F4";
  const bodyColor = "#35325C";

  const skills = collectSkills(data);

  const contactItems = [
    data.personal_info?.email ? `✉ ${escapeHtml(data.personal_info.email)}` : "",
    data.personal_info?.phone ? `📞 ${escapeHtml(data.personal_info.phone)}` : "",
    data.personal_info?.address ? `📍 ${escapeHtml(data.personal_info.address)}` : "",
    ...(data.personal_info?.links ?? []).map((l) => `🔗 ${escapeHtml(l)}`),
  ].filter(Boolean);

  const section = (title: string, content: string) => `
    <section class="gr-section">
      <h2 class="gr-h2"><span class="gr-bar">|</span> ${escapeHtml(title)}</h2>
      <div class="gr-content">
        ${content}
      </div>
    </section>`;

  const summaryHtml = data.summary
    ? section("PROFESSIONAL SUMMARY", `<p class="gr-summary">${escapeHtml(data.summary)}</p>`)
    : "";

  const skillsHtml = skills.length
    ? section("AREAS OF EXPERTISE", `
        <div class="gr-skills-grid">
          ${skills.map((s) => `<div class="gr-skill-item">• ${escapeHtml(s)}</div>`).join("")}
        </div>
      `)
    : "";

  const expHtml = (data.experience ?? []).length
    ? section("PROFESSIONAL EXPERIENCE", (data.experience ?? []).map((item) => `
        <div class="gr-item">
          <div class="gr-item-head">
            <div>
              <div class="gr-item-title">${escapeHtml(item.title)}</div>
              <div class="gr-item-company">${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</div>
            </div>
            <div class="gr-item-date">${escapeHtml(item.duration)} —</div>
          </div>
          ${(item.bullets ?? []).length ? `<ul class="gr-bullets">${(item.bullets ?? []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
        </div>
      `).join(""))
    : "";

  const eduHtml = (data.education ?? []).length
    ? section("EDUCATIONAL BACKGROUND", (data.education ?? []).map((item) => `
        <div class="gr-item">
          <div class="gr-item-head">
            <div>
              <div class="gr-item-company">${escapeHtml(item.institution)}</div>
              <div class="gr-item-title">${escapeHtml(item.degree)}</div>
              ${item.grade ? `<div class="gr-item-sub">GPA: ${escapeHtml(item.grade)}</div>` : ""}
            </div>
            <div class="gr-item-date">${escapeHtml(item.year)} —</div>
          </div>
        </div>
      `).join(""))
    : "";

  const projHtml = (data.projects ?? []).length
    ? section("PROJECTS", (data.projects ?? []).map((item) => `
        <div class="gr-item">
          <div class="gr-item-head">
            <div>
              <div class="gr-item-title">${escapeHtml(item.name)}</div>
              ${item.link ? `<div class="gr-item-sub">🔗 ${escapeHtml(item.link)}</div>` : ""}
            </div>
          </div>
          <p class="gr-summary" style="margin-top:2px">${escapeHtml(item.description)}</p>
          ${item.technologies?.length ? `<div class="gr-item-sub"><strong>Tools:</strong> ${item.technologies.map(escapeHtml).join(", ")}</div>` : ""}
        </div>
      `).join(""))
    : "";

  const certHtml = (data.certifications ?? []).length
    ? section("TRAINING & CERTIFICATION", (data.certifications ?? []).map((c) => `
        <div class="gr-item">
          <div class="gr-item-title">${escapeHtml(c)}</div>
        </div>
      `).join(""))
    : "";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(data.personal_info?.name || "Resume")} – Griffin</title>
  <style>
    @page { size: A4 portrait; margin: 0; }
    html { width: 210mm; min-height: 297mm; background: ${bg}; }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Georgia", "Times New Roman", serif;
      background: ${bg};
      color: ${bodyColor};
      font-size: 11.5px;
      line-height: 1.5;
    }
    .gr-page {
      width: 210mm;
      min-height: 297mm;
      margin: 0 auto;
      padding: 36px 44px;
      background: ${bg};
    }
    .gr-header { text-align: center; margin-bottom: 16px; }
    .gr-name { font-size: 28px; font-weight: 700; color: ${accent}; }
    .gr-headline { font-size: 13px; color: ${bodyColor}; margin-top: 2px; font-style: italic; }
    .gr-contact-box {
      border: 1px solid #D1D5DB;
      border-radius: 4px;
      padding: 8px 16px;
      margin-top: 12px;
      display: flex;
      justify-content: space-around;
      flex-wrap: wrap;
      gap: 12px;
      font-size: 11px;
      color: ${bodyColor};
    }
    .gr-section { margin-bottom: 20px; }
    .gr-h2 {
      font-size: 13px;
      font-weight: 700;
      color: ${accent};
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin-bottom: 8px;
    }
    .gr-bar { font-weight: 900; color: ${accent}; margin-right: 4px; }
    .gr-content {
      border-left: 1.5px solid #D1D5DB;
      padding-left: 14px;
      margin-left: 4px;
    }
    .gr-summary { font-size: 11.5px; color: ${bodyColor}; }
    .gr-skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 16px; }
    .gr-skill-item { font-size: 11px; color: ${bodyColor}; }
    .gr-item { margin-bottom: 12px; }
    .gr-item-head { display: flex; justify-content: space-between; align-items: flex-start; }
    .gr-item-title { font-weight: 700; font-size: 12px; color: ${accent}; }
    .gr-item-company { font-weight: 600; font-size: 11px; color: ${bodyColor}; }
    .gr-item-date { font-size: 11px; color: ${bodyColor}; }
    .gr-item-sub { font-size: 10.5px; color: #4B5563; }
    .gr-bullets { list-style: disc; margin: 4px 0 0 16px; }
    .gr-bullets li { margin-bottom: 2px; font-size: 11px; }
  </style>
</head>
<body>
  <div class="gr-page">
    <header class="gr-header">
      <h1 class="gr-name">${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
      ${data.personal_info?.jobTitle ? `<div class="gr-headline">${escapeHtml(data.personal_info.jobTitle)}</div>` : ""}
      <div class="gr-contact-box">
        ${contactItems.map((c) => `<span>${c}</span>`).join("")}
      </div>
    </header>
    ${summaryHtml}
    ${skillsHtml}
    ${expHtml}
    ${eduHtml}
    ${projHtml}
    ${certHtml}
  </div>
</body>
</html>`;
}
