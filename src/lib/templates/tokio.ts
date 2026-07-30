import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { escapeHtml, collectSkills } from "./_shared";

/**
 * Tokio Template
 * Photo header top-left next to Name & Title, Full-width contact bar, left icon section headings with thick underline bar.
 */
export function renderTokio(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#111827";
  const bodyColor = "#1F2937";

  const skills = collectSkills(data);

  const photoUrl = data.personal_info?.photoUrl;
  const initial = (data.personal_info?.name || "U")[0].toUpperCase();

  const photoHtml = photoUrl
    ? `<img src="${escapeHtml(photoUrl)}" alt="Profile" class="tk-photo" />`
    : `<div class="tk-avatar">${initial}</div>`;

  const contactList = [
    data.personal_info?.phone ? `<span>📞 : ${escapeHtml(data.personal_info.phone)}</span>` : "",
    data.personal_info?.email ? `<span>✉ : ${escapeHtml(data.personal_info.email)}</span>` : "",
    data.personal_info?.address ? `<span>📍 : ${escapeHtml(data.personal_info.address)}</span>` : "",
    ...(data.personal_info?.links ?? []).map((l) => `<span>🔗 : ${escapeHtml(l)}</span>`),
  ].filter(Boolean).join("&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;");

  const section = (title: string, iconSymbol: string, content: string) => `
    <section class="tk-section">
      <div class="tk-h2"><span class="tk-icon">${iconSymbol}</span> ${escapeHtml(title)}</div>
      <div class="tk-grey-bar"></div>
      <div class="tk-content">
        ${content}
      </div>
    </section>`;

  const summaryHtml = data.summary
    ? section("PERSONAL PROFILE", "👤", `<p class="tk-summary">${escapeHtml(data.summary)}</p>`)
    : "";

  const expHtml = (data.experience ?? []).length
    ? section("PROFESSIONAL EXPERIENCE", "💼", (data.experience ?? []).map((item) => `
        <div class="tk-item">
          <div class="tk-item-title">${escapeHtml(item.title)} — ${escapeHtml(item.company)}</div>
          <div class="tk-item-head">
            <span class="tk-item-sub">${item.location ? escapeHtml(item.location) : ""}</span>
            <span class="tk-item-date">${escapeHtml(item.duration)}</span>
          </div>
          ${(item.bullets ?? []).length ? `<ul class="tk-bullets">${(item.bullets ?? []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
        </div>
      `).join(""))
    : "";

  const eduHtml = (data.education ?? []).length
    ? section("EDUCATION", "🎓", (data.education ?? []).map((item) => `
        <div class="tk-item">
          <div class="tk-item-title">${escapeHtml(item.institution)} — ${escapeHtml(item.degree)}</div>
          <div class="tk-item-head">
            <span class="tk-item-sub"></span>
            <span class="tk-item-date">${escapeHtml(item.year)}</span>
          </div>
        </div>
      `).join(""))
    : "";

  const skillsHtml = skills.length
    ? section("SKILLS & EXPERTISE", "⚡", `
        <div class="tk-skills-grid">
          ${skills.map((s) => `<div class="tk-skill-tag">• ${escapeHtml(s)}</div>`).join("")}
        </div>
      `)
    : "";

  const certHtml = (data.certifications ?? []).length
    ? section("CERTIFICATE", "🌟", (data.certifications ?? []).map((c) => `
        <div class="tk-item" style="display:flex;justify-content:space-between">
          <span class="tk-item-title">${escapeHtml(c)}</span>
        </div>
      `).join(""))
    : "";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(data.personal_info?.name || "Resume")} – Tokio</title>
  <style>
    @page { size: A4 portrait; margin: 0; }
    html { width: 210mm; min-height: 297mm; background: #fff; }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Arial", sans-serif;
      background: #fff;
      color: ${bodyColor};
      font-size: 11.5px;
      line-height: 1.5;
    }
    .tk-page {
      width: 210mm;
      min-height: 297mm;
      margin: 0 auto;
      padding: 36px 44px;
      background: #fff;
    }
    .tk-header-top {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: 16px;
    }
    .tk-photo { width: 90px; height: 90px; object-fit: cover; border-radius: 4px; }
    .tk-avatar {
      width: 90px;
      height: 90px;
      background: #111827;
      color: #fff;
      font-size: 36px;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 4px;
    }
    .tk-header-text { flex: 1; }
    .tk-name { font-size: 26px; font-weight: 800; text-transform: uppercase; color: ${accent}; letter-spacing: 0.05em; }
    .tk-headline { font-size: 14px; color: #4B5563; margin-top: 4px; }
    .tk-contact-bar {
      border-top: 1px solid #D1D5DB;
      border-bottom: 1px solid #D1D5DB;
      padding: 6px 0;
      margin-bottom: 20px;
      font-size: 10.5px;
      color: #374151;
    }
    .tk-section { margin-bottom: 20px; }
    .tk-h2 { font-size: 12px; font-weight: 800; color: #111827; text-transform: uppercase; letter-spacing: 0.08em; display: flex; align-items: center; gap: 6px; }
    .tk-icon { font-size: 12px; }
    .tk-grey-bar { height: 4px; background: #E5E7EB; margin: 4px 0 12px 0; }
    .tk-summary { font-size: 11px; color: ${bodyColor}; }
    .tk-item { margin-bottom: 12px; }
    .tk-item-title { font-weight: 700; font-size: 12px; color: #111827; }
    .tk-item-head { display: flex; justify-content: space-between; align-items: flex-start; margin-top: 2px; }
    .tk-item-sub { font-size: 10.5px; color: #4B5563; }
    .tk-item-date { font-size: 10.5px; color: #4B5563; }
    .tk-bullets { list-style: disc; margin: 4px 0 0 16px; }
    .tk-bullets li { margin-bottom: 2px; font-size: 11px; }
    .tk-skills-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 4px 12px; font-size: 11px; }
  </style>
</head>
<body>
  <div class="tk-page">
    <div class="tk-header-top">
      ${photoHtml}
      <div class="tk-header-text">
        <h1 class="tk-name">${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
        ${data.personal_info?.jobTitle ? `<div class="tk-headline">${escapeHtml(data.personal_info.jobTitle)}</div>` : ""}
      </div>
    </div>
    <div class="tk-contact-bar">${contactList}</div>
    ${summaryHtml}
    ${expHtml}
    ${eduHtml}
    ${skillsHtml}
    ${certHtml}
  </div>
</body>
</html>`;
}
