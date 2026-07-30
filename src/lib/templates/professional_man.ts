import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { escapeHtml, collectSkills } from "./_shared";

/**
 * Professional Man Template
 * Gradient banner top card (#0F4C5C to #1D2D44), photo frame support, rounded card container sections, 2-column sidebar layout.
 */
export function renderProfessionalMan(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#0F4C5C";
  const bodyColor = "#2B2D42";

  const skills = collectSkills(data);

  const photoUrl = data.personal_info?.photoUrl;
  const initial = (data.personal_info?.name || "U")[0].toUpperCase();

  const photoHtml = photoUrl
    ? `<img src="${escapeHtml(photoUrl)}" alt="Profile" class="pm-photo" />`
    : `<div class="pm-avatar">${initial}</div>`;

  const contactList = [
    data.personal_info?.phone ? `<span>📞 : ${escapeHtml(data.personal_info.phone)}</span>` : "",
    data.personal_info?.email ? `<span>✉ : ${escapeHtml(data.personal_info.email)}</span>` : "",
    data.personal_info?.address ? `<span>📍 : ${escapeHtml(data.personal_info.address)}</span>` : "",
  ].filter(Boolean).join("&nbsp;&nbsp;,&nbsp;&nbsp;");

  const mainSection = (title: string, content: string) => `
    <div class="pm-card">
      <h2 class="pm-h2">${escapeHtml(title).split("").join(" ")}</h2>
      <div class="pm-teal-bar"></div>
      <div class="pm-card-body">${content}</div>
    </div>`;

  const sideSection = (title: string, content: string) => `
    <div class="pm-side-block">
      <h3 class="pm-side-h3">${escapeHtml(title).split("").join(" ")}</h3>
      <div class="pm-teal-bar"></div>
      <div class="pm-side-body">${content}</div>
    </div>`;

  const summaryHtml = data.summary
    ? mainSection("SUMMARY", `<p class="pm-summary">${escapeHtml(data.summary)}</p>`)
    : "";

  const expHtml = (data.experience ?? []).length
    ? mainSection("EMPLOYMENT HISTORY", (data.experience ?? []).map((item) => `
        <div class="pm-item">
          <div class="pm-item-title">${escapeHtml(item.title)}, &nbsp;${escapeHtml(item.company)}</div>
          <div class="pm-item-sub">${escapeHtml(item.duration).toUpperCase()}${item.location ? `, ${escapeHtml(item.location).toUpperCase()}` : ""}</div>
          ${(item.bullets ?? []).length ? `<ul class="pm-bullets">${(item.bullets ?? []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
        </div>
      `).join(""))
    : "";

  const eduHtml = (data.education ?? []).length
    ? mainSection("EDUCATION", (data.education ?? []).map((item) => `
        <div class="pm-item">
          <div class="pm-item-title">${escapeHtml(item.institution)}, &nbsp;${escapeHtml(item.degree)}</div>
          <div class="pm-item-sub">- ${escapeHtml(item.year).toUpperCase()}</div>
        </div>
      `).join(""))
    : "";

  const sideSkillsHtml = skills.length
    ? sideSection("SKILLS", `
        <div class="pm-skills-list">
          ${skills.map((s, idx) => {
            const pct = Math.max(40, 95 - idx * 10);
            return `
              <div class="pm-skill-item">
                <div class="pm-skill-label">${escapeHtml(s)}</div>
                <div class="pm-skill-bar-track">
                  <div class="pm-skill-bar-fill" style="width:${pct}%"></div>
                </div>
              </div>`;
          }).join("")}
        </div>
      `)
    : "";

  const sideHobbiesHtml = (data.hobbies ?? []).length
    ? sideSection("HOBBIES", `<ul class="pm-plain-list">${(data.hobbies ?? []).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>`)
    : "";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(data.personal_info?.name || "Resume")} – Professional Man</title>
  <style>
    @page { size: A4 portrait; margin: 0; }
    html { width: 210mm; min-height: 297mm; background: #F8FAFC; }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Arial", sans-serif;
      background: #F8FAFC;
      color: ${bodyColor};
      font-size: 11px;
      line-height: 1.45;
    }
    .pm-page {
      width: 210mm;
      min-height: 297mm;
      margin: 0 auto;
      background: #F8FAFC;
      padding: 0 0 32px 0;
    }
    .pm-top-banner {
      background: linear-gradient(135deg, ${accent} 0%, #1D2D44 100%);
      height: 60px;
      width: 100%;
    }
    .pm-header-card {
      background: #fff;
      margin: -36px 36px 20px 36px;
      border-radius: 12px;
      padding: 20px 24px;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .pm-photo { width: 72px; height: 72px; border-radius: 50%; object-fit: cover; border: 2px solid ${accent}; }
    .pm-avatar {
      width: 72px;
      height: 72px;
      border-radius: 50%;
      background: ${accent};
      color: #fff;
      font-size: 28px;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .pm-header-info { flex: 1; }
    .pm-name { font-size: 24px; font-weight: 900; text-transform: uppercase; color: #0F172A; }
    .pm-headline { font-size: 13px; font-weight: 700; color: #334155; margin-top: 2px; }
    .pm-contact { font-size: 10.5px; color: #475569; margin-top: 4px; }
    .pm-body-grid {
      display: grid;
      grid-template-columns: 3fr 7fr;
      gap: 16px;
      padding: 0 36px;
    }
    .pm-sidebar { display: flex; flex-direction: column; gap: 16px; }
    .pm-side-block {
      background: #fff;
      border-radius: 10px;
      padding: 16px;
      border: 1px solid #E2E8F0;
    }
    .pm-side-h3 { font-size: 11px; font-weight: 800; color: #0F172A; letter-spacing: 0.15em; text-transform: uppercase; }
    .pm-teal-bar { height: 3px; width: 32px; background: ${accent}; margin: 4px 0 10px 0; border-radius: 2px; }
    .pm-main { display: flex; flex-direction: column; gap: 16px; }
    .pm-card {
      background: #fff;
      border-radius: 10px;
      padding: 18px 20px;
      border: 1px solid #E2E8F0;
    }
    .pm-h2 { font-size: 11.5px; font-weight: 800; color: #0F172A; letter-spacing: 0.15em; text-transform: uppercase; }
    .pm-summary { font-size: 11px; color: ${bodyColor}; }
    .pm-item { margin-bottom: 12px; }
    .pm-item-title { font-weight: 800; font-size: 12px; color: #0F172A; }
    .pm-item-sub { font-size: 10px; font-weight: 700; color: #64748B; margin-top: 2px; }
    .pm-bullets { list-style: disc; margin: 4px 0 0 16px; }
    .pm-bullets li { margin-bottom: 2px; font-size: 10.5px; }
    .pm-skills-list { display: flex; flex-direction: column; gap: 6px; }
    .pm-skill-item { display: flex; flex-direction: column; gap: 2px; }
    .pm-skill-label { font-size: 10.5px; font-weight: 600; color: #334155; }
    .pm-skill-bar-track { height: 5px; background: #E2E8F0; border-radius: 3px; overflow: hidden; }
    .pm-skill-bar-fill { height: 100%; background: ${accent}; border-radius: 3px; }
    .pm-plain-list { list-style: none; padding: 0; font-size: 10.5px; color: #334155; }
    .pm-plain-list li { margin-bottom: 2px; }
  </style>
</head>
<body>
  <div class="pm-page">
    <div class="pm-top-banner"></div>
    <div class="pm-header-card">
      ${photoHtml}
      <div class="pm-header-info">
        <h1 class="pm-name">${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
        ${data.personal_info?.jobTitle ? `<div class="pm-headline">${escapeHtml(data.personal_info.jobTitle)}</div>` : ""}
        <div class="pm-contact">${contactList}</div>
      </div>
    </div>
    <div class="pm-body-grid">
      <aside class="pm-sidebar">
        ${sideSkillsHtml}
        ${sideHobbiesHtml}
      </aside>
      <main class="pm-main">
        ${summaryHtml}
        ${expHtml}
        ${eduHtml}
      </main>
    </div>
  </div>
</body>
</html>`;
}
