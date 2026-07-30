import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { escapeHtml, collectSkills } from "./_shared";

/**
 * Chicago Template
 * Navy Blue Accent (#0B2545 / #1E3A8A), Centered Header, Section Heading Badges with horizontal lines
 */
export function renderChicago(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#0B2545";
  const bodyColor = "#2D3748";

  const skills = collectSkills(data);

  const contactList = [
    data.personal_info?.email ? `<span>✉ ${escapeHtml(data.personal_info.email)}</span>` : "",
    data.personal_info?.phone ? `<span>📞 ${escapeHtml(data.personal_info.phone)}</span>` : "",
    data.personal_info?.address ? `<span>📍 ${escapeHtml(data.personal_info.address)}</span>` : "",
    ...(data.personal_info?.links ?? []).map((l) => `<span>🔗 ${escapeHtml(l)}</span>`),
  ].filter(Boolean).join(" • ");

  const section = (title: string, iconSymbol: string, content: string) => `
    <section class="ch-section">
      <div class="ch-section-header">
        <span class="ch-icon-badge">${iconSymbol}</span>
        <h2 class="ch-h2">${escapeHtml(title)}</h2>
      </div>
      <div class="ch-section-line"></div>
      <div class="ch-section-content">
        ${content}
      </div>
    </section>`;

  const summaryHtml = data.summary
    ? section("SUMMARY", "👤", `<p class="ch-summary">${escapeHtml(data.summary)}</p>`)
    : "";

  const skillsHtml = skills.length
    ? section("SKILLS", "🔧", `
        <div class="ch-skills-grid">
          ${(data.skills?.technical?.length ?? 0) > 0 ? `<div class="ch-skill-row"><strong>Technical:</strong> ${data.skills?.technical.map(escapeHtml).join(", ")}</div>` : ""}
          ${(data.skills?.tools?.length ?? 0) > 0 ? `<div class="ch-skill-row"><strong>Tools:</strong> ${data.skills?.tools.map(escapeHtml).join(", ")}</div>` : ""}
          ${(data.skills?.soft?.length ?? 0) > 0 ? `<div class="ch-skill-row"><strong>Soft Skills:</strong> ${data.skills?.soft.map(escapeHtml).join(", ")}</div>` : ""}
          ${!data.skills?.technical?.length && !data.skills?.tools?.length && !data.skills?.soft?.length ? `<div class="ch-skill-row">${skills.map(escapeHtml).join(", ")}</div>` : ""}
        </div>
      `)
    : "";

  const expHtml = (data.experience ?? []).length
    ? section("EXPERIENCE", "💼", (data.experience ?? []).map((item) => `
        <div class="ch-item">
          <div class="ch-item-head">
            <div>
              <span class="ch-item-title">${escapeHtml(item.title)}</span>
              <span class="ch-item-sub">${escapeHtml(item.company)}${item.location ? ` — <em>${escapeHtml(item.location)}</em>` : ""}</span>
            </div>
            <span class="ch-item-date">${escapeHtml(item.duration)}</span>
          </div>
          ${(item.bullets ?? []).length ? `<ul class="ch-bullets">${(item.bullets ?? []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
        </div>
      `).join(""))
    : "";

  const projHtml = (data.projects ?? []).length
    ? section("PROJECTS", "📁", (data.projects ?? []).map((item) => `
        <div class="ch-item">
          <div class="ch-item-head">
            <div>
              <span class="ch-item-title">${escapeHtml(item.name)}</span>
              ${item.link ? `<span class="ch-item-sub">🔗 ${escapeHtml(item.link)}</span>` : ""}
            </div>
          </div>
          <p class="ch-proj-desc">${escapeHtml(item.description)}</p>
          ${item.technologies?.length ? `<div class="ch-item-sub"><strong>Tools:</strong> ${item.technologies.map(escapeHtml).join(", ")}</div>` : ""}
        </div>
      `).join(""))
    : "";

  const eduHtml = (data.education ?? []).length
    ? section("EDUCATION", "🎓", (data.education ?? []).map((item) => `
        <div class="ch-item">
          <div class="ch-item-head">
            <div>
              <span class="ch-item-title">${escapeHtml(item.degree)}</span>
              <span class="ch-item-sub">${escapeHtml(item.institution)}</span>
            </div>
            <div>
              <span class="ch-item-date">${escapeHtml(item.year)}</span>
              ${item.grade ? `<br/><span class="ch-item-date">CGPA: ${escapeHtml(item.grade)}</span>` : ""}
            </div>
          </div>
        </div>
      `).join(""))
    : "";

  const certHtml = (data.certifications ?? []).length
    ? section("CERTIFICATIONS", "🏅", `<ul class="ch-bullets">${(data.certifications ?? []).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>`)
    : "";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(data.personal_info?.name || "Resume")} – Chicago</title>
  <style>
    @page { size: A4 portrait; margin: 0; }
    html { width: 210mm; min-height: 297mm; background: #fff; }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Inter", "Segoe UI", sans-serif;
      background: #fff;
      color: ${bodyColor};
      font-size: 11.5px;
      line-height: 1.5;
    }
    .ch-page {
      width: 210mm;
      min-height: 297mm;
      margin: 0 auto;
      padding: 36px 44px;
      background: #fff;
    }
    .ch-header {
      text-align: center;
      margin-bottom: 20px;
    }
    .ch-name {
      font-size: 26px;
      font-weight: 800;
      color: ${accent};
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }
    .ch-headline {
      font-size: 13px;
      font-style: italic;
      color: #64748B;
      margin-top: 4px;
    }
    .ch-contact {
      margin-top: 10px;
      font-size: 11px;
      color: #475569;
    }
    .ch-section {
      margin-bottom: 18px;
    }
    .ch-section-header {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .ch-icon-badge {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: ${accent};
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      flex-shrink: 0;
    }
    .ch-h2 {
      font-size: 14px;
      font-weight: 700;
      color: ${accent};
      letter-spacing: 0.05em;
    }
    .ch-section-line {
      height: 1.5px;
      background: ${accent};
      margin: 4px 0 10px 0;
    }
    .ch-section-content { padding-left: 2px; }
    .ch-summary { color: ${bodyColor}; font-size: 11.5px; }
    .ch-item { margin-bottom: 12px; }
    .ch-item-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }
    .ch-item-title { font-weight: 700; color: #1E293B; font-size: 12px; }
    .ch-item-sub { display: block; font-size: 11px; color: #475569; }
    .ch-item-date { font-size: 11px; color: #64748B; font-weight: 500; text-align: right; }
    .ch-bullets { list-style: disc; margin: 4px 0 0 18px; }
    .ch-bullets li { margin-bottom: 2px; }
    .ch-skill-row { margin-bottom: 4px; font-size: 11px; }
    .ch-proj-desc { font-size: 11px; margin: 2px 0; }
  </style>
</head>
<body>
  <div class="ch-page">
    <header class="ch-header">
      <h1 class="ch-name">${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
      ${data.personal_info?.jobTitle ? `<div class="ch-headline">${escapeHtml(data.personal_info.jobTitle)}</div>` : ""}
      <div class="ch-contact">${contactList}</div>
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
