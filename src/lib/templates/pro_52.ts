import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 52 — Pewter Editorial
 * Vintage editorial layout with muted pewter-gray sidebar, ornamental double
 * frame for summary/skills, centered ribbon experience headings, and serif polish.
 */
export function renderPro52(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#8B8C8A";
  const info = data.personal_info ?? {};
  const tech = (data.skills?.technical?.length || data.skills?.tools?.length
    ? [...(data.skills?.technical ?? []), ...(data.skills?.tools ?? [])]
    : collectSkills(data)
  ).slice(0, 5);
  const soft = (data.skills?.soft?.length ? data.skills.soft : collectSkills(data).slice(2)).slice(0, 5);
  const initials = (info.name || "YN").split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="p52-photo-img" />`
    : `<div class="p52-photo-ph">${escapeHtml(initials)}</div>`;

  const slider = (label: string, pct: number) => `
    <div class="p52-slider">
      <span class="p52-s-lbl">${escapeHtml(label)}</span>
      <div class="p52-s-track"><span class="p52-s-knob" style="left:${pct}%"></span></div>
    </div>`;

  const expHtml = (data.experience ?? []).map((item) => `
    <article class="p52-exp">
      <div class="p52-ribbon-row">
        <span class="p52-yr">${escapeHtml(item.duration)}</span>
        <div class="p52-ribbon">
          <strong>${escapeHtml(item.title)}</strong>
          <span>${escapeHtml(item.company.toUpperCase())}</span>
        </div>
      </div>
      ${item.bullets?.length ? `<p class="p52-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>` : ""}
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).map((item) => `
    <div class="p52-edu-row">
      <div><strong>${escapeHtml(item.degree.toUpperCase())}</strong><span>${escapeHtml(item.institution)}${item.grade ? ` · ${escapeHtml(item.grade)}` : ""}</span></div>
      <span class="p52-edu-yr">${escapeHtml(item.year)}</span>
    </div>
  `).join("");

  const css = `
    body.tpl-pro52 .page { display: grid; grid-template-columns: 38% 62%; min-height: 297mm; background: #fff; font-family: Georgia, "Times New Roman", serif; color: #374151; }
    .p52-side { background: ${accent}; color: #fff; padding: 9mm 7mm; text-align: center; display: flex; flex-direction: column; gap: 5.5mm; }
    .p52-photo-frame { width: 32mm; height: 32mm; border-radius: 50%; border: 1.2mm double rgba(255,255,255,0.85); padding: 1mm; margin: 0 auto; overflow: hidden; background: rgba(255,255,255,0.2); }
    .p52-photo-img { width: 100%; height: 100%; object-fit: cover; border-radius: 50%; display: block; }
    .p52-photo-ph { width: 100%; height: 100%; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 18pt; font-weight: 700; color: #fff; }
    .p52-kicker { font-size: 7.5pt; letter-spacing: 0.25em; text-transform: uppercase; opacity: 0.85; }
    .p52-name { font-size: 19pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #fff; }
    .p52-role { font-size: 8.5pt; font-style: italic; opacity: 0.9; }
    .p52-frame { flex: 1; border: 0.8mm double rgba(255,255,255,0.82); border-radius: 4mm; padding: 6mm 4.5mm; display: flex; flex-direction: column; gap: 5mm; }
    .p52-side-h2 { font-size: 11pt; letter-spacing: 0.14em; text-transform: uppercase; border-bottom: 0.3mm solid rgba(255,255,255,0.5); padding-bottom: 1.6mm; margin-bottom: 2.5mm; }
    .p52-bio { font-size: 7.6pt; line-height: 1.5; color: #f3f4f6; text-align: left; }
    .p52-slider-head { display: flex; justify-content: flex-end; gap: 3mm; font-size: 6.2pt; opacity: 0.85; margin-bottom: 1.5mm; }
    .p52-slider { display: grid; grid-template-columns: 20mm 1fr; align-items: center; gap: 2mm; margin-bottom: 2.4mm; text-align: left; }
    .p52-s-lbl { font-size: 7.2pt; color: #fff; }
    .p52-s-track { height: 0.6mm; background: rgba(255,255,255,0.55); position: relative; }
    .p52-s-knob { position: absolute; top: 50%; transform: translate(-50%, -50%); width: 2.8mm; height: 2.8mm; border-radius: 50%; background: #fff; border: 0.4mm solid #52525b; }
    .p52-main { padding: 7mm 7mm; background: #fff; }
    .p52-outer { border: 0.8mm double #a1a1aa; padding: 6mm 7mm; min-height: 283mm; display: flex; flex-direction: column; gap: 5mm; }
    .p52-h2-wrap { text-align: center; margin-bottom: 2mm; }
    .p52-h2 { display: inline-block; font-size: 13pt; letter-spacing: 0.12em; text-transform: uppercase; color: #27272a; padding: 1.4mm 6mm; border-top: 0.4mm solid #71717a; border-bottom: 0.4mm solid #71717a; }
    .p52-exp { text-align: center; margin-bottom: 4.5mm; }
    .p52-ribbon-row { display: inline-flex; align-items: center; gap: 2.5mm; margin-bottom: 1.6mm; }
    .p52-yr { font-size: 7.2pt; font-weight: 700; color: #52525b; }
    .p52-ribbon { background: #3f3f46; color: #fff; padding: 1.2mm 5mm; border-radius: 0.8mm; }
    .p52-ribbon strong { display: block; font-size: 8.6pt; }
    .p52-ribbon span { font-size: 6.8pt; letter-spacing: 0.08em; opacity: 0.9; }
    .p52-desc { font-size: 7.6pt; line-height: 1.48; color: #52525b; max-width: 100mm; margin: 0 auto; }
    .p52-edu-row { display: flex; justify-content: space-between; align-items: baseline; padding: 2mm 0; border-bottom: 0.3mm dashed #d4d4d8; font-size: 7.9pt; }
    .p52-edu-row strong { display: block; color: #3f3f46; }
    .p52-edu-row span { color: #71717a; font-size: 7.4pt; }
    .p52-edu-yr { font-weight: 700; color: #52525b; }
    .p52-contact { margin-top: auto; border-top: 0.4mm solid #a1a1aa; padding-top: 4mm; display: grid; grid-template-columns: 1fr 1fr; gap: 2.5mm 6mm; font-size: 7.6pt; color: #374151; }
    .p52-ci strong { display: block; font-size: 7.2pt; text-transform: uppercase; letter-spacing: 0.06em; color: #52525b; }
  `;

  const content = `
    <aside class="p52-side">
      <div class="p52-photo-frame">${photoHtml}</div>
      <div>
        <div class="p52-kicker">Resume</div>
        <h1 class="p52-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p52-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      <div class="p52-frame">
        ${data.summary ? `<section><h2 class="p52-side-h2">Objective</h2><p class="p52-bio">${escapeHtml(data.summary)}</p></section>` : ""}
        ${tech.length ? `<section><h2 class="p52-side-h2">Professional Skills</h2><div class="p52-slider-head"><span>Good</span><span>Average</span><span>Skilled</span></div>${tech.map((s, idx) => slider(s, Math.max(48, 88 - idx * 9))).join("")}</section>` : ""}
        ${soft.length ? `<section><h2 class="p52-side-h2">Personal Skills</h2><div class="p52-slider-head"><span>Good</span><span>Average</span><span>Skilled</span></div>${soft.map((s, idx) => slider(s, Math.max(52, 86 - idx * 8))).join("")}</section>` : ""}
      </div>
    </aside>
    <main class="p52-main">
      <div class="p52-outer">
        ${expHtml ? `<section><div class="p52-h2-wrap"><h2 class="p52-h2">Experience</h2></div>${expHtml}</section>` : ""}
        ${eduHtml ? `<section><div class="p52-h2-wrap"><h2 class="p52-h2">Education</h2></div>${eduHtml}</section>` : ""}
        ${(data.projects ?? []).length ? `<section><div class="p52-h2-wrap"><h2 class="p52-h2">Projects</h2></div>${(data.projects ?? []).slice(0, 2).map((p) => `<div class="p52-edu-row"><div><strong>${escapeHtml(p.name)}</strong><span>${escapeHtml(p.description)}</span></div></div>`).join("")}</section>` : ""}
        <section class="p52-contact">
          ${info.address ? `<div class="p52-ci"><strong>Address</strong>${escapeHtml(info.address)}</div>` : ""}
          ${info.email ? `<div class="p52-ci"><strong>Email</strong>${escapeHtml(info.email)}</div>` : ""}
          ${info.phone ? `<div class="p52-ci"><strong>Phone</strong>${escapeHtml(info.phone)}</div>` : ""}
          ${(info.links ?? []).slice(0, 1).map((l) => `<div class="p52-ci"><strong>Website</strong>${escapeHtml(l)}</div>`).join("")}
        </section>
      </div>
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro52", css, content, options);
}
