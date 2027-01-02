import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 28 — Steel Editorial
 * Clean profile summary top left, square top-right photo overlapping a steel-blue
 * name bar, framed left Education/Experience card and right Information/Skills card.
 */
export function renderPro28(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#5B8DB3";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data).slice(0, 6);
  const initials = (info.name || "YN").split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="p28-photo-img" />`
    : `<div class="p28-photo-ph">${escapeHtml(initials)}</div>`;

  const eduHtml = (data.education ?? []).map((item) => `
    <article class="p28-item">
      <div class="p28-item-head"><span class="p28-blue">${escapeHtml(item.institution)}</span><span class="p28-date">${escapeHtml(item.year)}</span></div>
      <div class="p28-sub">${escapeHtml(item.degree)}</div>
      ${item.grade ? `<p class="p28-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const expHtml = (data.experience ?? []).map((item) => `
    <article class="p28-item">
      <div class="p28-item-head"><span class="p28-blue">${escapeHtml(item.company)}</span><span class="p28-date">${escapeHtml(item.duration)}</span></div>
      <div class="p28-sub">${escapeHtml(item.title)}</div>
      ${item.bullets?.length ? `<p class="p28-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>` : ""}
    </article>
  `).join("");

  const css = `
    body.tpl-pro28 .page { min-height: 297mm; background: #fff; font-family: var(--rk-font); color: #374151; display: flex; flex-direction: column; padding-bottom: 10mm; }
    .p28-top { position: relative; padding: 9mm 10mm 0 10mm; display: grid; grid-template-columns: 1fr 38mm; gap: 7mm; align-items: start; }
    .p28-prof-h { font-size: 11pt; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${accent}; margin-bottom: 2.5mm; }
    .p28-summary { font-size: 8.1pt; line-height: 1.54; color: #4b5563; }
    .p28-photo { width: 38mm; height: 38mm; background: #e5e7eb; overflow: hidden; }
    .p28-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .p28-photo-ph { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 22pt; font-weight: 700; color: #9ca3af; }
    .p28-bar { background: ${accent}; color: #fff; margin: 2mm 0 7mm 32%; padding: 3mm 10mm; display: flex; align-items: baseline; justify-content: flex-end; gap: 5mm; }
    .p28-name { font-size: 16pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; }
    .p28-role { font-size: 8.8pt; opacity: 0.92; }
    .p28-grid { flex: 1; display: grid; grid-template-columns: 60% 40%; gap: 7mm; padding: 0 10mm; align-items: start; }
    .p28-card { border-left: 0.6mm solid #d1d5db; border-right: 0.6mm solid #d1d5db; padding: 5mm 6mm; display: flex; flex-direction: column; gap: 6mm; }
    .p28-h2 { font-size: 10.5pt; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: #1f2937; border-bottom: 0.45mm solid #d1d5db; padding-bottom: 1.6mm; margin-bottom: 3.5mm; }
    .p28-h2--center { text-align: center; }
    .p28-item { margin-bottom: 4mm; }
    .p28-item-head { display: flex; justify-content: space-between; align-items: baseline; gap: 3mm; margin-bottom: 1mm; }
    .p28-blue { font-size: 8.8pt; font-weight: 700; color: ${accent}; }
    .p28-date { font-size: 7.5pt; color: #6b7280; font-weight: 600; white-space: nowrap; }
    .p28-sub { font-size: 8.3pt; font-weight: 700; color: #1f2937; margin-bottom: 1mm; }
    .p28-desc { font-size: 7.9pt; line-height: 1.48; color: #6b7280; }
    .p28-info-block { text-align: center; margin-bottom: 3.6mm; font-size: 8pt; word-break: break-word; }
    .p28-info-lbl { font-weight: 700; color: #1f2937; margin-bottom: 0.8mm; }
    .p28-info-val { color: #6b7280; }
    .p28-bar-row { display: grid; grid-template-columns: 20mm 1fr; align-items: center; gap: 2mm; margin-bottom: 2.8mm; font-size: 7.6pt; color: #4b5563; }
    .p28-track { height: 2mm; background: #e5e7eb; }
    .p28-track span { display: block; height: 100%; background: ${accent}; }
  `;

  const content = `
    <div class="p28-top">
      <div>
        <h2 class="p28-prof-h">Profile</h2>
        ${data.summary ? `<p class="p28-summary">${escapeHtml(data.summary)}</p>` : ""}
      </div>
      <div class="p28-photo">${photoHtml}</div>
    </div>
    <div class="p28-bar">
      <h1 class="p28-name">${escapeHtml(info.name || "Your Name")}</h1>
      ${info.jobTitle ? `<span class="p28-role">${escapeHtml(info.jobTitle)}</span>` : ""}
    </div>
    <div class="p28-grid">
      <main class="p28-card">
        ${eduHtml ? `<section><h2 class="p28-h2">Education</h2>${eduHtml}</section>` : ""}
        ${expHtml ? `<section><h2 class="p28-h2">Experience</h2>${expHtml}</section>` : ""}
        ${(data.projects ?? []).length ? `<section><h2 class="p28-h2">Projects</h2>${(data.projects ?? []).slice(0, 2).map((p) => `<div class="p28-item"><div class="p28-blue">${escapeHtml(p.name)}</div><p class="p28-desc">${escapeHtml(p.description)}</p></div>`).join("")}</section>` : ""}
      </main>
      <aside class="p28-card">
        <section>
          <h2 class="p28-h2 p28-h2--center">Information</h2>
          ${info.phone ? `<div class="p28-info-block"><div class="p28-info-lbl">Mobile:</div><div class="p28-info-val">${escapeHtml(info.phone)}</div></div>` : ""}
          ${info.email ? `<div class="p28-info-block"><div class="p28-info-lbl">Email:</div><div class="p28-info-val">${escapeHtml(info.email)}</div></div>` : ""}
          ${info.address ? `<div class="p28-info-block"><div class="p28-info-lbl">Location:</div><div class="p28-info-val">${escapeHtml(info.address)}</div></div>` : ""}
          ${data.languages?.length ? `<div class="p28-info-block"><div class="p28-info-lbl">Languages:</div><div class="p28-info-val">${data.languages.map(escapeHtml).join(", ")}</div></div>` : ""}
        </section>
        ${skills.length ? `<section><h2 class="p28-h2 p28-h2--center">Skills</h2>${skills.map((s, idx) => `<div class="p28-bar-row"><span>${escapeHtml(s)}</span><div class="p28-track"><span style="width:${Math.max(52, 92 - idx * 8)}%"></span></div></div>`).join("")}</section>` : ""}
      </aside>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro28", css, content, options);
}
