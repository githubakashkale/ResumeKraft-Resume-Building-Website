import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 22 — Cyan Timeline
 * Bright sky-cyan header band with vertical contact rail, circular right photo,
 * cyan pill-tagged experience timeline, dot-rated skills, and certificates.
 */
export function renderPro22(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#00B8F0";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data).slice(0, 6);
  const initials = (info.name || "YN").split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="p22-photo-img" />`
    : `<div class="p22-photo-ph">${escapeHtml(initials)}</div>`;

  const dots = (n: number) => Array.from({ length: 8 }, (_, i) => `<span class="p22-dot${i < n ? " on" : ""}"></span>`).join("");

  const expHtml = (data.experience ?? []).map((item) => `
    <article class="p22-exp-row">
      <div class="p22-date">${escapeHtml(item.duration)}</div>
      <div class="p22-rail"><span class="p22-node"></span></div>
      <div class="p22-exp-body">
        <div class="p22-ribbon">
          <span class="p22-r-left">${escapeHtml(item.title)}</span>
          <span class="p22-r-right">${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</span>
        </div>
        ${item.bullets?.length ? `<ul class="p22-bullets">${item.bullets.slice(0, 3).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
      </div>
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).map((item) => `
    <div class="p22-edu-item">
      <div class="p22-edu-yr">${escapeHtml(item.year)}</div>
      <div class="p22-edu-school">${escapeHtml(item.institution)}</div>
      <div class="p22-edu-deg">${escapeHtml(item.degree)}${item.grade ? ` · ${escapeHtml(item.grade)}` : ""}</div>
    </div>
  `).join("");

  const css = `
    body.tpl-pro22 .page { min-height: 297mm; background: #fff; font-family: var(--rk-font); color: #374151; display: flex; flex-direction: column; }
    .p22-head { background: ${accent}; color: #fff; padding: 9mm 10mm 10mm 10mm; display: grid; grid-template-columns: 62% 38%; gap: 6mm; align-items: center; }
    .p22-name { font-size: 24pt; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; line-height: 1.05; }
    .p22-role { font-size: 9.5pt; letter-spacing: 0.08em; text-transform: uppercase; margin-top: 1.5mm; opacity: 0.94; }
    .p22-quote { font-size: 8.2pt; margin-top: 4mm; opacity: 0.92; max-width: 105mm; line-height: 1.45; }
    .p22-hcontact { border-left: 0.5mm solid rgba(255,255,255,0.65); padding-left: 5mm; display: grid; gap: 2.8mm; font-size: 8pt; }
    .p22-hc-row { position: relative; padding-left: 1mm; word-break: break-word; }
    .p22-hc-row::before { content: ""; position: absolute; left: -6.4mm; top: 1.4mm; width: 2.6mm; height: 2.6mm; border-radius: 50%; border: 0.5mm solid #fff; background: ${accent}; }
    .p22-hc-lbl { font-weight: 700; font-size: 7.4pt; opacity: 0.9; display: block; }
    .p22-body { flex: 1; display: grid; grid-template-columns: 65% 35%; gap: 7mm; padding: 8mm 10mm; }
    .p22-summary { font-size: 8.2pt; line-height: 1.52; color: #4b5563; margin-bottom: 5mm; }
    .p22-pill-h2 { display: inline-block; background: ${accent}; color: #fff; font-size: 9pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 1.6mm 6mm; border-radius: 1.2mm; margin-bottom: 4mm; }
    .p22-exp-wrap { position: relative; }
    .p22-exp-wrap::before { content: ""; position: absolute; left: 22.8mm; top: 3mm; bottom: 3mm; width: 0.4mm; background: ${accent}; }
    .p22-exp-row { display: grid; grid-template-columns: 20mm 6mm 1fr; gap: 1.5mm; margin-bottom: 4.5mm; align-items: start; }
    .p22-date { font-size: 7.5pt; font-weight: 700; color: #1f2937; text-align: right; padding-top: 1mm; }
    .p22-rail { display: flex; justify-content: center; padding-top: 1.6mm; z-index: 1; }
    .p22-node { width: 3mm; height: 3mm; border-radius: 50%; border: 0.55mm solid ${accent}; background: #fff; }
    .p22-ribbon { display: inline-flex; border-radius: 1mm; overflow: hidden; margin-bottom: 1.6mm; font-size: 8pt; font-weight: 700; }
    .p22-r-left { background: ${accent}; color: #fff; padding: 1mm 3.5mm; }
    .p22-r-right { background: #e5e7eb; color: #1f2937; padding: 1mm 3.5mm; }
    .p22-bullets { margin: 0; padding-left: 4mm; font-size: 7.9pt; line-height: 1.44; color: #4b5563; }
    .p22-bullets li { margin-bottom: 0.8mm; }
    .p22-proj-item { margin-bottom: 2.8mm; font-size: 7.9pt; color: #4b5563; }
    .p22-proj-item strong { color: #111827; font-size: 8.4pt; }
    .p22-side { display: flex; flex-direction: column; gap: 5.5mm; }
    .p22-photo { width: 38mm; height: 38mm; border-radius: 50%; border: 1.2mm solid #fff; box-shadow: 0 2mm 6mm rgba(0,0,0,0.12); background: #e5e7eb; overflow: hidden; margin: 0 auto; }
    .p22-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .p22-photo-ph { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 22pt; font-weight: 700; color: #9ca3af; }
    .p22-side-bar { background: ${accent}; color: #fff; font-size: 8.8pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 1.4mm 4mm; border-radius: 1.2mm; margin-bottom: 3mm; }
    .p22-edu-item { margin-bottom: 3mm; }
    .p22-edu-yr { font-size: 7.6pt; font-weight: 700; color: #111827; }
    .p22-edu-school { font-size: 8.2pt; font-weight: 600; color: #1f2937; }
    .p22-edu-deg { font-size: 7.7pt; color: #6b7280; }
    .p22-skill-row { margin-bottom: 2.5mm; }
    .p22-skill-lbl { font-size: 7.9pt; font-weight: 600; color: #1f2937; margin-bottom: 1mm; }
    .p22-dots { display: flex; gap: 1.4mm; }
    .p22-dot { width: 2.6mm; height: 2.6mm; border-radius: 50%; border: 0.35mm solid ${accent}; background: #fff; }
    .p22-dot.on { background: ${accent}; }
    .p22-cert-list { margin: 0; padding-left: 4mm; font-size: 7.7pt; color: #4b5563; line-height: 1.48; }
  `;

  const content = `
    <header class="p22-head">
      <div>
        <h1 class="p22-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p22-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        ${data.summary ? `<p class="p22-quote">${escapeHtml(data.summary.slice(0, 120))}${data.summary.length > 120 ? "…" : ""}</p>` : ""}
      </div>
      <div class="p22-hcontact">
        ${info.phone ? `<div class="p22-hc-row"><span class="p22-hc-lbl">Mobile</span>${escapeHtml(info.phone)}</div>` : ""}
        ${info.email ? `<div class="p22-hc-row"><span class="p22-hc-lbl">Email</span>${escapeHtml(info.email)}</div>` : ""}
        ${info.address ? `<div class="p22-hc-row"><span class="p22-hc-lbl">Location</span>${escapeHtml(info.address)}</div>` : ""}
        ${(info.links ?? []).slice(0, 1).map((l) => `<div class="p22-hc-row"><span class="p22-hc-lbl">Web</span>${escapeHtml(l)}</div>`).join("")}
      </div>
    </header>
    <div class="p22-body">
      <main>
        ${data.summary ? `<p class="p22-summary">${escapeHtml(data.summary)}</p>` : ""}
        ${expHtml ? `<section style="margin-bottom:5mm"><h2 class="p22-pill-h2">Experiences</h2><div class="p22-exp-wrap">${expHtml}</div></section>` : ""}
        ${(data.projects ?? []).length ? `<section><h2 class="p22-pill-h2">Projects</h2>${(data.projects ?? []).slice(0, 3).map((p) => `<div class="p22-proj-item"><strong>${escapeHtml(p.name)}</strong> — ${escapeHtml(p.description)}</div>`).join("")}</section>` : ""}
      </main>
      <aside class="p22-side">
        <div class="p22-photo">${photoHtml}</div>
        ${eduHtml ? `<section><h2 class="p22-side-bar">Education</h2>${eduHtml}</section>` : ""}
        ${skills.length ? `<section><h2 class="p22-side-bar">Skills</h2>${skills.map((s, idx) => `<div class="p22-skill-row"><div class="p22-skill-lbl">${escapeHtml(s)}</div><div class="p22-dots">${dots(Math.max(4, 7 - Math.floor(idx / 2)))}</div></div>`).join("")}</section>` : ""}
        ${(data.certifications ?? []).length ? `<section><h2 class="p22-side-bar">Certificates</h2><ul class="p22-cert-list">${(data.certifications ?? []).slice(0, 4).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul></section>` : ""}
      </aside>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro22", css, content, options);
}
