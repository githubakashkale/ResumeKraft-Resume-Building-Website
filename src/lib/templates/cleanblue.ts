import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { escapeHtml, collectSkills } from "./_shared";

/**
 * Clean Blue Template
 * 2-Column Sidebar Layout with Sky Blue (#0284C7 / #0369A1) header & accents.
 */
export function renderCleanBlue(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#0284C7";
  const bodyColor = "#334155";

  const skills = collectSkills(data);

  const contactItems = [
    data.personal_info?.email ? `<div>✉ ${escapeHtml(data.personal_info.email)}</div>` : "",
    data.personal_info?.phone ? `<div>📞 ${escapeHtml(data.personal_info.phone)}</div>` : "",
    data.personal_info?.address ? `<div>📍 ${escapeHtml(data.personal_info.address)}</div>` : "",
    ...(data.personal_info?.links ?? []).map((l) => `<div>🔗 ${escapeHtml(l)}</div>`),
  ].filter(Boolean);

  const sidebarSection = (title: string, content: string) => `
    <div class="cb-side-section">
      <h3 class="cb-side-h3">${escapeHtml(title)}</h3>
      <div class="cb-side-content">${content}</div>
    </div>`;

  const mainSection = (title: string, content: string) => `
    <div class="cb-main-section">
      <h2 class="cb-main-h2">${escapeHtml(title)}</h2>
      <div class="cb-main-line"></div>
      <div class="cb-main-content">${content}</div>
    </div>`;

  const nameSpaced = (data.personal_info?.name || "YOUR NAME")
    .toUpperCase()
    .split(" ")
    .map((w) => w.split("").join("&nbsp;"))
    .join("&nbsp;&nbsp;&nbsp;");

  const summaryHtml = data.summary
    ? mainSection("RESUME OBJECTIVE", `<p class="cb-summary">${escapeHtml(data.summary)}</p>`)
    : "";

  const expHtml = (data.experience ?? []).length
    ? mainSection("EXPERIENCE", (data.experience ?? []).map((item) => `
        <div class="cb-item">
          <div class="cb-item-head">
            <span class="cb-item-title">${escapeHtml(item.title).toUpperCase()}</span>
          </div>
          <div class="cb-item-sub"><em>${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""} / ${escapeHtml(item.duration)}</em></div>
          ${(item.bullets ?? []).length ? `<ul class="cb-bullets">${(item.bullets ?? []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
        </div>
      `).join(""))
    : "";

  const projHtml = (data.projects ?? []).length
    ? mainSection("PROJECTS", (data.projects ?? []).map((item) => `
        <div class="cb-item">
          <div class="cb-item-title">${escapeHtml(item.name)}</div>
          <p class="cb-summary" style="margin:2px 0">${escapeHtml(item.description)}</p>
          ${item.link ? `<div class="cb-item-sub">🔗 ${escapeHtml(item.link)}</div>` : ""}
        </div>
      `).join(""))
    : "";

  const sideSkillsHtml = skills.length
    ? sidebarSection("SKILLS", `<ul class="cb-side-list">${skills.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>`)
    : "";

  const sideEduHtml = (data.education ?? []).length
    ? sidebarSection("EDUCATION", (data.education ?? []).map((item) => `
        <div class="cb-side-item">
          <strong>${escapeHtml(item.degree)}</strong>
          <div>${escapeHtml(item.institution)} ${escapeHtml(item.year)}</div>
        </div>
      `).join(""))
    : "";

  const sideCertHtml = (data.certifications ?? []).length
    ? sidebarSection("AWARDS & CERTS", `<ul class="cb-side-list">${(data.certifications ?? []).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>`)
    : "";

  const sideContactHtml = contactItems.length
    ? sidebarSection("CONTACT", contactItems.join(""))
    : "";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(data.personal_info?.name || "Resume")} – Clean Blue</title>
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
    .cb-page {
      width: 210mm;
      min-height: 297mm;
      margin: 0 auto;
      background: #fff;
      display: flex;
      flex-direction: column;
    }
    .cb-header {
      background: ${accent};
      color: #fff;
      padding: 32px 44px;
      text-align: center;
    }
    .cb-name { font-size: 22px; font-weight: 700; letter-spacing: 0.25em; text-transform: uppercase; }
    .cb-headline { font-size: 12px; letter-spacing: 0.15em; text-transform: uppercase; margin-top: 6px; opacity: 0.9; }
    .cb-body {
      display: flex;
      flex: 1;
    }
    .cb-sidebar {
      width: 32%;
      background: #F8FAFC;
      border-right: 1px solid #E2E8F0;
      padding: 28px 20px;
    }
    .cb-side-section { margin-bottom: 22px; }
    .cb-side-h3 { font-size: 11.5px; font-weight: 800; color: ${accent}; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 8px; border-bottom: 1.5px solid ${accent}; padding-bottom: 2px; }
    .cb-side-content { font-size: 10.5px; color: #475569; }
    .cb-side-list { list-style: disc; margin-left: 14px; }
    .cb-side-list li { margin-bottom: 3px; }
    .cb-side-item { margin-bottom: 8px; }
    .cb-main {
      width: 68%;
      padding: 28px 32px;
    }
    .cb-main-section { margin-bottom: 22px; }
    .cb-main-h2 { font-size: 13px; font-weight: 800; color: ${accent}; letter-spacing: 0.12em; text-transform: uppercase; margin-bottom: 2px; }
    .cb-main-line { height: 1.5px; background: ${accent}; margin-bottom: 10px; }
    .cb-summary { font-size: 11px; color: ${bodyColor}; }
    .cb-item { margin-bottom: 14px; }
    .cb-item-title { font-weight: 800; font-size: 11.5px; color: #0F172A; }
    .cb-item-sub { font-size: 10.5px; color: #64748B; margin-top: 1px; }
    .cb-bullets { list-style: disc; margin: 4px 0 0 16px; }
    .cb-bullets li { margin-bottom: 3px; font-size: 10.5px; }
  </style>
</head>
<body>
  <div class="cb-page">
    <header class="cb-header">
      <h1 class="cb-name">${nameSpaced}</h1>
      ${data.personal_info?.jobTitle ? `<div class="cb-headline">${escapeHtml(data.personal_info.jobTitle)}</div>` : ""}
    </header>
    <div class="cb-body">
      <aside class="cb-sidebar">
        ${sideContactHtml}
        ${sideSkillsHtml}
        ${sideEduHtml}
        ${sideCertHtml}
      </aside>
      <main class="cb-main">
        ${summaryHtml}
        ${expHtml}
        ${projHtml}
      </main>
    </div>
  </div>
</body>
</html>`;
}
