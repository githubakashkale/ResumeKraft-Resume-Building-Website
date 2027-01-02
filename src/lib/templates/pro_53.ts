import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 53 — Mint Confetti
 * Crisp airy white resume framed by geometric mint-teal & amber corner
 * triangles, gold-framed right photo, and clean hairline single-column sections.
 */
export function renderPro53(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#4AC3B4";
  const gold = "#F4BE41";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const initials = (info.name || "YN").split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="p53-photo-img" />`
    : `<div class="p53-photo-ph">${escapeHtml(initials)}</div>`;

  const expHtml = (data.experience ?? []).map((item) => `
    <article class="p53-item">
      <div class="p53-head-row"><strong>${escapeHtml(item.title)} — ${escapeHtml(item.company)}</strong><span>${escapeHtml(item.duration)}</span></div>
      ${item.bullets?.length ? `<ul class="p53-bullets">${item.bullets.slice(0, 3).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).map((item) => `
    <article class="p53-item">
      <div class="p53-head-row"><strong>${escapeHtml(item.degree)}</strong><span>${escapeHtml(item.year)}</span></div>
      <div class="p53-sub">${escapeHtml(item.institution)}${item.grade ? ` · Grade: ${escapeHtml(item.grade)}` : ""}</div>
    </article>
  `).join("");

  const css = `
    body.tpl-pro53 .page { position: relative; min-height: 297mm; background: #fff; font-family: var(--rk-font); color: #374151; padding: 13mm 14mm 15mm 14mm; overflow: hidden; }
    .p53-tri-tl1 { position: absolute; top: 0; left: 0; width: 42mm; height: 24mm; background: rgba(74,195,180,0.68); clip-path: polygon(0 0, 100% 0, 0 100%); }
    .p53-tri-tl2 { position: absolute; top: 0; left: 26mm; width: 22mm; height: 14mm; background: rgba(244,190,65,0.8); clip-path: polygon(0 0, 100% 0, 50% 100%); }
    .p53-tri-br1 { position: absolute; bottom: 0; right: 0; width: 38mm; height: 26mm; background: rgba(74,195,180,0.68); clip-path: polygon(100% 0, 100% 100%, 0 100%); }
    .p53-tri-br2 { position: absolute; bottom: 0; right: 16mm; width: 24mm; height: 16mm; background: rgba(244,190,65,0.85); clip-path: polygon(0 0, 100% 0, 82% 100%, 0 100%); }
    .p53-inner { position: relative; z-index: 1; }
    .p53-header { display: grid; grid-template-columns: 1fr 30mm; gap: 8mm; align-items: start; margin-bottom: 6mm; }
    .p53-name { font-size: 24pt; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: #111827; padding-left: 16mm; }
    .p53-role { font-size: 10pt; font-weight: 600; color: ${accent}; padding-left: 16mm; margin-top: 1mm; }
    .p53-contact { padding-left: 16mm; margin-top: 5mm; font-size: 8.6pt; line-height: 1.7; color: ${accent}; font-weight: 500; }
    .p53-photo { width: 30mm; height: 36mm; border: 1.2mm solid ${gold}; background: #e5e7eb; overflow: hidden; }
    .p53-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .p53-photo-ph { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 20pt; font-weight: 700; color: #9ca3af; }
    .p53-divider { height: 0.8mm; background: ${gold}; margin-bottom: 2.5mm; }
    .p53-subdivider { height: 0.35mm; background: ${gold}; width: 38%; margin-bottom: 6mm; }
    .p53-sec { margin-bottom: 6mm; }
    .p53-h2 { font-size: 10.5pt; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: ${accent}; border-bottom: 0.45mm solid ${gold}; padding-bottom: 1.2mm; margin-bottom: 3mm; }
    .p53-summary { font-size: 8.3pt; line-height: 1.54; color: #4b5563; }
    .p53-item { margin-bottom: 3.8mm; }
    .p53-head-row { display: flex; justify-content: space-between; align-items: baseline; gap: 3mm; font-size: 9pt; color: #111827; margin-bottom: 1mm; }
    .p53-head-row span { font-size: 7.9pt; font-weight: 600; color: ${accent}; }
    .p53-sub { font-size: 8.1pt; color: #6b7280; }
    .p53-bullets { margin: 0; padding-left: 4.5mm; font-size: 8pt; line-height: 1.48; color: #4b5563; }
    .p53-tags { display: flex; flex-wrap: wrap; gap: 2mm; }
    .p53-tag { padding: 1.3mm 3.2mm; border-radius: 999px; background: rgba(74,195,180,0.12); border: 0.35mm solid ${accent}; font-size: 7.8pt; font-weight: 600; color: #0f766e; }
    .p53-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; }
  `;

  const content = `
    <div class="p53-tri-tl1"></div><div class="p53-tri-tl2"></div>
    <div class="p53-tri-br1"></div><div class="p53-tri-br2"></div>
    <div class="p53-inner">
      <header class="p53-header">
        <div>
          <h1 class="p53-name">${escapeHtml(info.name || "Your Name")}</h1>
          ${info.jobTitle ? `<div class="p53-role">${escapeHtml(info.jobTitle)}</div>` : ""}
          <div class="p53-contact">
            ${info.phone ? `<div>Mobile : ${escapeHtml(info.phone)}</div>` : ""}
            ${info.address ? `<div>Address : ${escapeHtml(info.address)}</div>` : ""}
            ${info.email ? `<div>E-mail : ${escapeHtml(info.email)}</div>` : ""}
            ${(info.links ?? []).slice(0, 1).map((l) => `<div>Profile : ${escapeHtml(l)}</div>`).join("")}
          </div>
        </div>
        <div class="p53-photo">${photoHtml}</div>
      </header>
      <div class="p53-divider"></div>
      <div class="p53-subdivider"></div>
      ${data.summary ? `<section class="p53-sec"><h2 class="p53-h2">Profile Summary</h2><p class="p53-summary">${escapeHtml(data.summary)}</p></section>` : ""}
      ${expHtml ? `<section class="p53-sec"><h2 class="p53-h2">Experience</h2>${expHtml}</section>` : ""}
      ${eduHtml ? `<section class="p53-sec"><h2 class="p53-h2">Education</h2>${eduHtml}</section>` : ""}
      <div class="p53-grid2">
        ${skills.length ? `<section><h2 class="p53-h2">Skills</h2><div class="p53-tags">${skills.slice(0, 10).map((s) => `<span class="p53-tag">${escapeHtml(s)}</span>`).join("")}</div></section>` : ""}
        ${(data.projects ?? []).length ? `<section><h2 class="p53-h2">Projects</h2>${(data.projects ?? []).slice(0, 2).map((p) => `<div class="p53-item"><strong style="font-size:8.6pt;color:#111827">${escapeHtml(p.name)}</strong><div class="p53-sub">${escapeHtml(p.description)}</div></div>`).join("")}</section>` : ""}
      </div>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro53", css, content, options);
}
