import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * RK 12 — Minimal Rail
 * Sleek monochrome single-column resume with a slim light-gray left margin
 * stripe, overlapping circular photo, 2x2 contact grid, and silver timeline rail.
 */
export function renderRk12(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#6B7280";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const tools = (data.skills?.tools?.length ? data.skills.tools : []).slice(0, 10);

  const initials = (info.name || "YN")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="rk12-photo-img" />`
    : `<div class="rk12-photo-placeholder">${escapeHtml(initials)}</div>`;

  const expRows = (data.experience ?? []).map((item) => `
    <article class="rk12-row">
      <div class="rk12-date">${escapeHtml(item.duration)}</div>
      <div class="rk12-rail-cell"><span class="rk12-dot"></span></div>
      <div class="rk12-entry">
        <h3>${escapeHtml(item.title)}</h3>
        <div class="rk12-sub">${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</div>
        ${item.bullets?.length ? `<ul class="rk12-bullets">${item.bullets.slice(0, 3).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
      </div>
    </article>
  `).join("");

  const eduRows = (data.education ?? []).map((item) => `
    <article class="rk12-row">
      <div class="rk12-date">${escapeHtml(item.year)}</div>
      <div class="rk12-rail-cell"><span class="rk12-dot"></span></div>
      <div class="rk12-entry">
        <h3>${escapeHtml(item.degree)}</h3>
        <div class="rk12-sub">${escapeHtml(item.institution)}</div>
        ${item.grade ? `<div class="rk12-note">Grade: ${escapeHtml(item.grade)}</div>` : ""}
      </div>
    </article>
  `).join("");

  const projRows = (data.projects ?? []).slice(0, 3).map((p) => `
    <article class="rk12-row">
      <div class="rk12-date">Project</div>
      <div class="rk12-rail-cell"><span class="rk12-dot"></span></div>
      <div class="rk12-entry">
        <h3>${escapeHtml(p.name)}</h3>
        <div class="rk12-note">${escapeHtml(p.description)}</div>
      </div>
    </article>
  `).join("");

  const css = `
    body.tpl-rk12 .page {
      position: relative;
      min-height: 297mm;
      background: #fff;
      font-family: var(--rk-font);
      color: #27272a;
      padding: 10mm 12mm 10mm 10mm;
    }
    body.tpl-rk12 .page::before {
      content: "";
      position: absolute;
      inset: 0 auto 0 0;
      width: 22mm;
      background: #F1F2F4;
      z-index: 0;
    }
    .rk12-content { position: relative; z-index: 1; }
    .rk12-header {
      display: grid;
      grid-template-columns: 30mm 1fr 94mm;
      gap: 4.5mm;
      align-items: center;
      margin-bottom: 6mm;
    }
    .rk12-photo {
      width: 32mm;
      height: 32mm;
      border-radius: 50%;
      background: #e5e7eb;
      overflow: hidden;
    }
    .rk12-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .rk12-photo-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 19pt;
      font-weight: 700;
      color: #9ca3af;
    }
    .rk12-name-col {
      padding-bottom: 3mm;
      border-bottom: 0.3mm solid #d1d5db;
    }
    .rk12-name { font-size: 20pt; font-weight: 600; color: #18181b; }
    .rk12-role { font-size: 10.5pt; color: ${accent}; margin-top: 1.5mm; }
    .rk12-contacts {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2.5mm 3mm;
      padding-bottom: 3mm;
      border-bottom: 0.3mm solid #d1d5db;
      font-size: 7.1pt;
      color: #3f3f46;
    }
    .rk12-c-row { display: flex; align-items: center; gap: 2mm; word-break: break-word; }
    .rk12-c-ico {
      width: 5.5mm;
      height: 5.5mm;
      border-radius: 50%;
      background: #a1a1aa;
      color: #fff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 6.8pt;
      flex-shrink: 0;
    }
    .rk12-tl-wrap { position: relative; }
    .rk12-tl-wrap::before {
      content: "";
      position: absolute;
      left: 26.8mm;
      top: 4mm;
      bottom: 4mm;
      width: 0.3mm;
      background: #d1d5db;
    }
    .rk12-sec-head {
      display: grid;
      grid-template-columns: 22mm 10mm 1fr;
      align-items: center;
      gap: 2mm;
      margin: 4.5mm 0 2.8mm 0;
    }
    .rk12-sec-ico {
      grid-column: 2;
      width: 8mm;
      height: 8mm;
      border-radius: 50%;
      background: #a8acb2;
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 9.5pt;
      z-index: 1;
    }
    .rk12-sec-title { font-size: 11.5pt; font-weight: 500; color: ${accent}; }
    .rk12-row {
      display: grid;
      grid-template-columns: 22mm 10mm 1fr;
      gap: 2mm;
      margin-bottom: 3.6mm;
      align-items: start;
    }
    .rk12-date {
      font-size: 8pt;
      font-weight: 700;
      color: #18181b;
      text-align: right;
      padding-right: 4mm;
      line-height: 1.3;
    }
    .rk12-rail-cell {
      display: flex;
      justify-content: center;
      padding-top: 1.2mm;
      z-index: 1;
    }
    .rk12-dot { width: 2.1mm; height: 2.1mm; border-radius: 50%; background: #18181b; }
    .rk12-entry h3 { font-size: 9pt; font-weight: 700; color: #18181b; }
    .rk12-sub { font-size: 8.2pt; font-style: italic; color: #71717a; margin: 0.4mm 0 1mm 0; }
    .rk12-bullets { margin: 0; padding-left: 4.5mm; font-size: 8pt; color: #3f3f46; line-height: 1.44; }
    .rk12-bullets li { margin-bottom: 0.7mm; }
    .rk12-note { font-size: 8pt; color: #3f3f46; line-height: 1.45; }
    .rk12-summary-block {
      margin: 0 0 4mm 34mm;
      font-size: 8.2pt;
      line-height: 1.5;
      color: #52525b;
    }
    .rk12-skill-row {
      margin-left: 34mm;
      font-size: 8.2pt;
      line-height: 1.5;
      color: #27272a;
    }
  `;

  const content = `
    <div class="rk12-content">
      <header class="rk12-header">
        <div class="rk12-photo">${photoHtml}</div>
        <div class="rk12-name-col">
          <h1 class="rk12-name">${escapeHtml(info.name || "Your Name")}</h1>
          ${info.jobTitle ? `<div class="rk12-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        </div>
        <div class="rk12-contacts">
          ${info.phone ? `<div class="rk12-c-row"><span class="rk12-c-ico">☎</span><span>${escapeHtml(info.phone)}</span></div>` : ""}
          ${(info.links ?? [])[0] ? `<div class="rk12-c-row"><span class="rk12-c-ico">↗</span><span>${escapeHtml(info.links![0])}</span></div>` : ""}
          ${info.email ? `<div class="rk12-c-row"><span class="rk12-c-ico">✉</span><span>${escapeHtml(info.email)}</span></div>` : ""}
          ${(info.links ?? [])[1] ? `<div class="rk12-c-row"><span class="rk12-c-ico">in</span><span>${escapeHtml(info.links![1])}</span></div>` : (info.address ? `<div class="rk12-c-row"><span class="rk12-c-ico">⌖</span><span>${escapeHtml(info.address)}</span></div>` : "")}
        </div>
      </header>
      ${data.summary ? `<p class="rk12-summary-block">${escapeHtml(data.summary)}</p>` : ""}
      <div class="rk12-tl-wrap">
        ${expRows ? `<section><div class="rk12-sec-head"><div class="rk12-sec-ico">■</div><h2 class="rk12-sec-title">Experience</h2></div>${expRows}</section>` : ""}
        ${eduRows ? `<section><div class="rk12-sec-head"><div class="rk12-sec-ico">▲</div><h2 class="rk12-sec-title">Education</h2></div>${eduRows}</section>` : ""}
        ${projRows ? `<section><div class="rk12-sec-head"><div class="rk12-sec-ico">◆</div><h2 class="rk12-sec-title">Projects</h2></div>${projRows}</section>` : ""}
        ${skills.length ? `<section><div class="rk12-sec-head"><div class="rk12-sec-ico">✚</div><h2 class="rk12-sec-title">Skills</h2></div><div class="rk12-skill-row">${skills.map(escapeHtml).join(" · ")}</div></section>` : ""}
        ${tools.length ? `<section><div class="rk12-sec-head"><div class="rk12-sec-ico">⚙</div><h2 class="rk12-sec-title">Software</h2></div><div class="rk12-skill-row">${tools.map(escapeHtml).join(", ")}</div></section>` : ""}
        ${data.languages?.length ? `<section><div class="rk12-sec-head"><div class="rk12-sec-ico">●</div><h2 class="rk12-sec-title">Languages</h2></div><div class="rk12-skill-row">${data.languages.map(escapeHtml).join(" · ")}</div></section>` : ""}
      </div>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-rk12", css, content, options);
}
