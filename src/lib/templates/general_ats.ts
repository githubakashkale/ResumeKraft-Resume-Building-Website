import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { escapeHtml, collectSkills } from "./_shared";

/**
 * General ATS Template
 * Terracotta / Rust Red top bar (#8B2613 / #9A3412), spaced uppercase section titles, skill progress bars.
 */
export function renderGeneralAts(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#8B2613";
  const bodyColor = "#1F2937";

  const skills = collectSkills(data);

  const contactList = [
    data.personal_info?.phone ? `<span>📞 : ${escapeHtml(data.personal_info.phone)}</span>` : "",
    data.personal_info?.email ? `<span>✉ : ${escapeHtml(data.personal_info.email)}</span>` : "",
    data.personal_info?.address ? `<span>📍 : ${escapeHtml(data.personal_info.address)}</span>` : "",
    ...(data.personal_info?.links ?? []).map((l) => `<span>🔗 : ${escapeHtml(l)}</span>`),
  ].filter(Boolean).join("&nbsp;&nbsp;,&nbsp;&nbsp;");

  const section = (title: string, content: string) => `
    <section class="ga-section">
      <h2 class="ga-h2">${escapeHtml(title).split("").join(" ")}</h2>
      <div class="ga-line"></div>
      <div class="ga-content">
        ${content}
      </div>
    </section>`;

  const summaryHtml = data.summary
    ? section("SUMMARY", `<p class="ga-summary">${escapeHtml(data.summary)}</p>`)
    : "";

  const expHtml = (data.experience ?? []).length
    ? section("EMPLOYMENT HISTORY", (data.experience ?? []).map((item) => `
        <div class="ga-item">
          <div class="ga-item-title">${escapeHtml(item.title)}, &nbsp;${escapeHtml(item.company)}</div>
          <div class="ga-item-sub">${escapeHtml(item.duration).toUpperCase()}${item.location ? `, ${escapeHtml(item.location).toUpperCase()}` : ""}</div>
          ${(item.bullets ?? []).length ? `<ul class="ga-bullets">${(item.bullets ?? []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
        </div>
      `).join(""))
    : "";

  const eduHtml = (data.education ?? []).length
    ? section("EDUCATION", (data.education ?? []).map((item) => `
        <div class="ga-item">
          <div class="ga-item-title">${escapeHtml(item.institution)}, &nbsp;${escapeHtml(item.degree)}</div>
          <div class="ga-item-sub">- ${escapeHtml(item.year).toUpperCase()}</div>
        </div>
      `).join(""))
    : "";

  const skillsHtml = skills.length
    ? section("SKILLS", `
        <div class="ga-skills-list">
          ${skills.map((s, idx) => {
            const pct = Math.max(45, 95 - idx * 8);
            return `
              <div class="ga-skill-item">
                <div class="ga-skill-label">${escapeHtml(s)}</div>
                <div class="ga-skill-bar-track">
                  <div class="ga-skill-bar-fill" style="width:${pct}%"></div>
                </div>
              </div>`;
          }).join("")}
        </div>
      `)
    : "";

  const certHtml = (data.certifications ?? []).length
    ? section("CERTIFICATIONS", `<ul class="ga-bullets">${(data.certifications ?? []).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>`)
    : "";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(data.personal_info?.name || "Resume")} – General ATS</title>
  <style>
    @page { size: A4 portrait; margin: 0; }
    html { width: 210mm; min-height: 297mm; background: #fff; }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Arial", sans-serif;
      background: #fff;
      color: ${bodyColor};
      font-size: 11px;
      line-height: 1.45;
    }
    .ga-page {
      width: 210mm;
      min-height: 297mm;
      margin: 0 auto;
      background: #fff;
      padding: 0 0 36px 0;
    }
    .ga-top-bar { height: 6px; background: ${accent}; width: 100%; }
    .ga-container { padding: 32px 44px; }
    .ga-header { margin-bottom: 18px; }
    .ga-name { font-size: 28px; font-weight: 900; text-transform: uppercase; color: #111827; letter-spacing: 0.04em; }
    .ga-headline { font-size: 14px; font-weight: 700; color: #111827; margin-top: 2px; }
    .ga-contact { font-size: 10.5px; color: #374151; margin-top: 6px; }
    .ga-section { margin-bottom: 20px; }
    .ga-h2 { font-size: 11.5px; font-weight: 800; color: #111827; letter-spacing: 0.18em; text-transform: uppercase; margin-bottom: 2px; }
    .ga-line { height: 1px; background: #E5E7EB; margin-bottom: 10px; }
    .ga-summary { font-size: 11px; color: ${bodyColor}; text-align: justify; }
    .ga-item { margin-bottom: 14px; }
    .ga-item-title { font-weight: 800; font-size: 12px; color: #111827; }
    .ga-item-sub { font-size: 10px; font-weight: 700; color: #4B5563; margin-top: 2px; letter-spacing: 0.05em; }
    .ga-bullets { list-style: disc; margin: 4px 0 0 16px; }
    .ga-bullets li { margin-bottom: 3px; font-size: 11px; }
    .ga-skills-list { display: flex; flex-direction: column; gap: 8px; max-width: 90%; }
    .ga-skill-item { display: flex; flex-direction: column; gap: 3px; }
    .ga-skill-label { font-size: 11px; font-weight: 500; color: #111827; }
    .ga-skill-bar-track { height: 6px; background: #F3F4F6; border-radius: 3px; overflow: hidden; }
    .ga-skill-bar-fill { height: 100%; background: ${accent}; border-radius: 3px; }
  </style>
</head>
<body>
  <div class="ga-page">
    <div class="ga-top-bar"></div>
    <div class="ga-container">
      <header class="ga-header">
        <h1 class="ga-name">${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
        ${data.personal_info?.jobTitle ? `<div class="ga-headline">${escapeHtml(data.personal_info.jobTitle)}</div>` : ""}
        <div class="ga-contact">${contactList}</div>
      </header>
      ${summaryHtml}
      ${expHtml}
      ${eduHtml}
      ${skillsHtml}
      ${certHtml}
    </div>
  </div>
</body>
</html>`;
}
