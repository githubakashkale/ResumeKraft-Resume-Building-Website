import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 25 — Amber Executive
 * Crisp white single-column executive layout with top contact strip, circular
 * photo, bold charcoal divider bar, burnt-orange company labels & skill bars.
 */
export function renderPro25(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#D95D1E";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data).slice(0, 5);
  const initials = (info.name || "YN").split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="p25-photo-img" />`
    : `<div class="p25-photo-ph">${escapeHtml(initials)}</div>`;

  const expHtml = (data.experience ?? []).map((item) => `
    <article class="p25-row">
      <div class="p25-row-company">${escapeHtml(item.company)}</div>
      <div>
        <div class="p25-row-head">
          <strong>${escapeHtml(item.title)}</strong>
          <span class="p25-dots-line"></span>
          <span class="p25-row-date">${escapeHtml(item.duration)}</span>
        </div>
        ${item.bullets?.length ? `<p class="p25-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>` : ""}
      </div>
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).map((item) => `
    <article class="p25-row">
      <div class="p25-row-company">${escapeHtml(item.institution)}</div>
      <div>
        <div class="p25-row-head">
          <strong>${escapeHtml(item.degree)}</strong>
          <span class="p25-dots-line"></span>
          <span class="p25-row-date">${escapeHtml(item.year)}</span>
        </div>
        ${item.grade ? `<p class="p25-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
      </div>
    </article>
  `).join("");

  const css = `
    body.tpl-pro25 .page { min-height: 297mm; background: #fff; font-family: var(--rk-font); color: #374151; padding: 9mm 12mm 10mm 12mm; }
    .p25-topbar { display: flex; flex-wrap: wrap; align-items: center; gap: 3mm 6mm; padding-bottom: 3.5mm; border-bottom: 0.3mm solid #e5e7eb; font-size: 7.9pt; color: #374151; margin-bottom: 6mm; }
    .p25-topbar strong { font-size: 8.8pt; letter-spacing: 0.06em; text-transform: uppercase; color: #111827; margin-right: 2mm; }
    .p25-tc { display: inline-flex; align-items: center; gap: 1.5mm; }
    .p25-hero { display: grid; grid-template-columns: 32mm 1fr; gap: 7mm; align-items: center; padding-bottom: 5mm; border-bottom: 1.8mm solid #0a0a0c; margin-bottom: 7mm; }
    .p25-photo { width: 32mm; height: 32mm; border-radius: 50%; background: #e5e7eb; overflow: hidden; }
    .p25-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .p25-photo-ph { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 20pt; font-weight: 700; color: #9ca3af; }
    .p25-name { font-size: 18pt; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: #111827; }
    .p25-role { font-size: 8.8pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: ${accent}; margin-top: 1mm; }
    .p25-summary { font-size: 8.1pt; line-height: 1.5; color: #4b5563; margin-top: 2.5mm; }
    .p25-h2 { font-size: 10pt; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: #111827; padding-bottom: 1.6mm; border-bottom: 0.45mm solid #111827; margin-bottom: 4mm; }
    .p25-sec { margin-bottom: 7mm; }
    .p25-row { display: grid; grid-template-columns: 38mm 1fr; gap: 5mm; margin-bottom: 4.5mm; align-items: start; }
    .p25-row-company { font-size: 8.6pt; font-weight: 700; color: ${accent}; padding-top: 0.3mm; }
    .p25-row-head { display: flex; align-items: baseline; gap: 2.5mm; font-size: 8.8pt; color: #111827; margin-bottom: 1.2mm; }
    .p25-dots-line { flex: 1; border-bottom: 0.3mm dotted #9ca3af; transform: translateY(-0.8mm); }
    .p25-row-date { font-size: 8.2pt; font-weight: 700; color: ${accent}; white-space: nowrap; }
    .p25-desc { font-size: 8pt; line-height: 1.5; color: #4b5563; }
    .p25-bottom-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10mm; }
    .p25-h-item { margin-bottom: 3mm; font-size: 8pt; color: #4b5563; line-height: 1.48; }
    .p25-h-item strong { display: block; color: #111827; margin-bottom: 0.6mm; }
    .p25-bar-row { display: grid; grid-template-columns: 28mm 1fr; align-items: center; gap: 3mm; margin-bottom: 3mm; font-size: 7.8pt; font-weight: 600; color: #374151; }
    .p25-track { height: 2.4mm; background: #e5e7eb; }
    .p25-track span { display: block; height: 100%; background: ${accent}; }
  `;

  const content = `
    <div class="p25-topbar">
      <strong>Get In Touch</strong>
      ${info.phone ? `<span class="p25-tc">☎ ${escapeHtml(info.phone)}</span>` : ""}
      ${info.email ? `<span class="p25-tc">✉ ${escapeHtml(info.email)}</span>` : ""}
      ${info.address ? `<span class="p25-tc">⌖ ${escapeHtml(info.address)}</span>` : ""}
    </div>
    <header class="p25-hero">
      <div class="p25-photo">${photoHtml}</div>
      <div>
        <h1 class="p25-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p25-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        ${data.summary ? `<p class="p25-summary">${escapeHtml(data.summary)}</p>` : ""}
      </div>
    </header>
    ${expHtml ? `<section class="p25-sec"><h2 class="p25-h2">Experience</h2>${expHtml}</section>` : ""}
    ${eduHtml ? `<section class="p25-sec"><h2 class="p25-h2">Education</h2>${eduHtml}</section>` : ""}
    <div class="p25-bottom-grid">
      <section>
        <h2 class="p25-h2">Honors &amp; Projects</h2>
        ${(data.achievements ?? []).length ? `<div class="p25-h-item"><strong>Awards:</strong>${(data.achievements ?? []).slice(0, 2).map(escapeHtml).join(" · ")}</div>` : ""}
        ${(data.certifications ?? []).length ? `<div class="p25-h-item"><strong>Certificates:</strong>${(data.certifications ?? []).slice(0, 3).map(escapeHtml).join(", ")}</div>` : ""}
        ${(data.projects ?? []).slice(0, 2).map((p) => `<div class="p25-h-item"><strong>${escapeHtml(p.name)}</strong>${escapeHtml(p.description)}</div>`).join("")}
      </section>
      <section>
        <h2 class="p25-h2">Skills</h2>
        ${skills.map((s, idx) => `<div class="p25-bar-row"><span>${escapeHtml(s)}</span><div class="p25-track"><span style="width:${Math.max(54, 94 - idx * 8)}%"></span></div></div>`).join("")}
        ${data.languages?.length ? `<div class="p25-h-item" style="margin-top:4mm"><strong>Languages:</strong>${data.languages.map(escapeHtml).join(", ")}</div>` : ""}
      </section>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro25", css, content, options);
}
