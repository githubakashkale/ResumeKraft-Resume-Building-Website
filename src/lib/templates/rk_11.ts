import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * RK 11 — Charcoal Rail
 * Minimal crisp white 2-col layout with dark-charcoal circular icon badges
 * along a vertical timeline rail (left dates + dots) and clean skill/language bars.
 */
export function renderRk11(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#1F2937";
  const info = data.personal_info ?? {};
  const softOrAll = (data.skills?.soft?.length ? data.skills.soft : collectSkills(data)).slice(0, 8);
  const tools = (data.skills?.tools?.length ? data.skills.tools : data.skills?.technical ?? []).slice(0, 5);
  const levels = ["Excellent", "Very Good", "Very Good", "Proficient", "Good"];
  const langLevels = ["Native", "Fluent", "Intermediate", "Basic"];

  const initials = (info.name || "YN")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="rk11-photo-img" />`
    : `<div class="rk11-photo-placeholder">${escapeHtml(initials)}</div>`;

  const expRows = (data.experience ?? []).map((item) => `
    <article class="rk11-row">
      <div class="rk11-date">${escapeHtml(item.duration)}</div>
      <div class="rk11-rail-cell"><span class="rk11-dot"></span></div>
      <div class="rk11-entry">
        <h3>${escapeHtml(item.title)}</h3>
        <div class="rk11-sub">${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</div>
        ${item.bullets?.length ? `<ul class="rk11-bullets">${item.bullets.slice(0, 3).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
      </div>
    </article>
  `).join("");

  const eduRows = (data.education ?? []).map((item) => `
    <article class="rk11-row">
      <div class="rk11-date">${escapeHtml(item.year)}</div>
      <div class="rk11-rail-cell"><span class="rk11-dot"></span></div>
      <div class="rk11-entry">
        <h3>${escapeHtml(item.degree)}</h3>
        <div class="rk11-sub">${escapeHtml(item.institution)}</div>
        ${item.grade ? `<div class="rk11-note">Grade: ${escapeHtml(item.grade)}</div>` : ""}
      </div>
    </article>
  `).join("");

  const projRows = (data.projects ?? []).slice(0, 2).map((p) => `
    <article class="rk11-row">
      <div class="rk11-date">Project</div>
      <div class="rk11-rail-cell"><span class="rk11-dot"></span></div>
      <div class="rk11-entry">
        <h3>${escapeHtml(p.name)}</h3>
        <div class="rk11-note">${escapeHtml(p.description)}</div>
      </div>
    </article>
  `).join("");

  const css = `
    body.tpl-rk11 .page {
      display: grid;
      grid-template-columns: 65% 35%;
      gap: 7mm;
      padding: 10mm 10mm 10mm 9mm;
      min-height: 297mm;
      background: #fff;
      font-family: var(--rk-font);
      color: #27272a;
    }
    .rk11-hero {
      display: flex;
      align-items: center;
      gap: 5.5mm;
      margin-bottom: 6mm;
    }
    .rk11-photo {
      width: 30mm;
      height: 30mm;
      border-radius: 50%;
      background: #e5e7eb;
      overflow: hidden;
      flex-shrink: 0;
    }
    .rk11-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .rk11-photo-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18pt;
      font-weight: 700;
      color: #9ca3af;
    }
    .rk11-name { font-size: 20pt; font-weight: 600; color: #52525b; }
    .rk11-role { font-size: 11pt; color: #71717a; margin-top: 1mm; }
    .rk11-summary { font-size: 8.1pt; line-height: 1.48; color: #52525b; margin-bottom: 5mm; }
    .rk11-tl-wrap { position: relative; }
    .rk11-tl-wrap::before {
      content: "";
      position: absolute;
      left: 22.8mm;
      top: 4mm;
      bottom: 4mm;
      width: 0.3mm;
      background: #9ca3af;
    }
    .rk11-sec-head {
      display: grid;
      grid-template-columns: 18mm 10mm 1fr;
      align-items: center;
      gap: 2mm;
      margin: 4mm 0 3mm 0;
    }
    .rk11-sec-ico {
      grid-column: 2;
      width: 8.5mm;
      height: 8.5mm;
      border-radius: 50%;
      background: ${accent};
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 10pt;
      z-index: 1;
    }
    .rk11-sec-title {
      font-size: 11.5pt;
      font-weight: 500;
      color: #52525b;
    }
    .rk11-row {
      display: grid;
      grid-template-columns: 18mm 10mm 1fr;
      gap: 2mm;
      margin-bottom: 4mm;
      align-items: start;
    }
    .rk11-date {
      font-size: 7.8pt;
      font-weight: 700;
      color: #18181b;
      line-height: 1.3;
      padding-top: 0.5mm;
    }
    .rk11-rail-cell {
      display: flex;
      justify-content: center;
      padding-top: 1.2mm;
      z-index: 1;
    }
    .rk11-dot {
      width: 2.2mm;
      height: 2.2mm;
      border-radius: 50%;
      background: ${accent};
    }
    .rk11-entry h3 { font-size: 9pt; font-weight: 700; color: #18181b; }
    .rk11-sub { font-size: 8.2pt; font-style: italic; color: #71717a; margin: 0.6mm 0 1.2mm 0; }
    .rk11-bullets { margin: 0; padding-left: 4mm; font-size: 7.9pt; color: #52525b; line-height: 1.44; }
    .rk11-bullets li { margin-bottom: 0.8mm; }
    .rk11-note { font-size: 7.9pt; color: #52525b; line-height: 1.44; }
    .rk11-side { display: flex; flex-direction: column; gap: 6mm; padding-top: 1mm; }
    .rk11-side-head {
      display: flex;
      align-items: center;
      gap: 3mm;
      margin-bottom: 3mm;
    }
    .rk11-side-ico {
      width: 8.5mm;
      height: 8.5mm;
      border-radius: 50%;
      background: ${accent};
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 10pt;
      flex-shrink: 0;
    }
    .rk11-side-title { font-size: 11.5pt; font-weight: 500; color: #52525b; }
    .rk11-info-item { margin-bottom: 3mm; font-size: 8pt; word-break: break-word; }
    .rk11-info-label { font-weight: 700; color: #18181b; margin-bottom: 0.4mm; }
    .rk11-skill-list { list-style: none; padding: 0; margin: 0; font-size: 8.1pt; font-weight: 600; color: #27272a; }
    .rk11-skill-list li + li { margin-top: 1.9mm; }
    .rk11-bar-item { margin-bottom: 3.2mm; }
    .rk11-bar-name { font-size: 8.2pt; font-weight: 600; color: #27272a; margin-bottom: 1.2mm; }
    .rk11-track { height: 2mm; background: #d4d4d8; position: relative; }
    .rk11-track span { position: absolute; inset: 0 auto 0 0; background: #52525b; }
    .rk11-level { font-size: 7.4pt; font-style: italic; color: #3f3f46; text-align: right; margin-top: 0.6mm; }
  `;

  const content = `
    <main>
      <header class="rk11-hero">
        <div class="rk11-photo">${photoHtml}</div>
        <div>
          <h1 class="rk11-name">${escapeHtml(info.name || "Your Name")}</h1>
          ${info.jobTitle ? `<div class="rk11-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        </div>
      </header>
      ${data.summary ? `<p class="rk11-summary">${escapeHtml(data.summary)}</p>` : ""}
      <div class="rk11-tl-wrap">
        ${expRows ? `<section><div class="rk11-sec-head"><div class="rk11-sec-ico">■</div><h2 class="rk11-sec-title">Experience</h2></div>${expRows}</section>` : ""}
        ${eduRows ? `<section><div class="rk11-sec-head"><div class="rk11-sec-ico">▲</div><h2 class="rk11-sec-title">Education</h2></div>${eduRows}</section>` : ""}
        ${projRows ? `<section><div class="rk11-sec-head"><div class="rk11-sec-ico">◆</div><h2 class="rk11-sec-title">Projects</h2></div>${projRows}</section>` : ""}
      </div>
    </main>
    <aside class="rk11-side">
      <section>
        <div class="rk11-side-head"><div class="rk11-side-ico">●</div><h2 class="rk11-side-title">Personal Info</h2></div>
        ${info.address ? `<div class="rk11-info-item"><div class="rk11-info-label">Address</div><div>${escapeHtml(info.address)}</div></div>` : ""}
        ${info.phone ? `<div class="rk11-info-item"><div class="rk11-info-label">Phone</div><div>${escapeHtml(info.phone)}</div></div>` : ""}
        ${info.email ? `<div class="rk11-info-item"><div class="rk11-info-label">Email</div><div>${escapeHtml(info.email)}</div></div>` : ""}
        ${(info.links ?? []).slice(0, 2).map((l) => `<div class="rk11-info-item"><div class="rk11-info-label">Profile</div><div>${escapeHtml(l)}</div></div>`).join("")}
      </section>
      ${softOrAll.length ? `<section><div class="rk11-side-head"><div class="rk11-side-ico">✚</div><h2 class="rk11-side-title">Skills</h2></div><ul class="rk11-skill-list">${softOrAll.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul></section>` : ""}
      ${tools.length ? `<section><div class="rk11-side-head"><div class="rk11-side-ico">⚙</div><h2 class="rk11-side-title">Software</h2></div>${tools.map((t, idx) => `<div class="rk11-bar-item"><div class="rk11-bar-name">${escapeHtml(t)}</div><div class="rk11-track"><span style="width:${Math.max(58, 96 - idx * 9)}%"></span></div><div class="rk11-level">${levels[idx] ?? "Good"}</div></div>`).join("")}</section>` : ""}
      ${data.languages?.length ? `<section><div class="rk11-side-head"><div class="rk11-side-ico">文</div><h2 class="rk11-side-title">Language</h2></div>${data.languages.slice(0, 4).map((l, idx) => `<div class="rk11-bar-item"><div class="rk11-bar-name">${escapeHtml(l)}</div><div class="rk11-track"><span style="width:${Math.max(40, 96 - idx * 18)}%"></span></div><div class="rk11-level">${langLevels[idx] ?? "Conversational"}</div></div>`).join("")}</section>` : ""}
    </aside>
  `;

  return renderDocument(info.name || "Resume", "tpl-rk11", css, content, options);
}
