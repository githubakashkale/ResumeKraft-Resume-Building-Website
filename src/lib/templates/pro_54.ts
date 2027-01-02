import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 54 — Seafoam Wave
 * Vibrant teal curved SVG wave header with tilted framed photo, clean main
 * column with rounded aqua headings, and tinted mint Skills sidebar card.
 */
export function renderPro54(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#36BEB3";
  const info = data.personal_info ?? {};
  const prof = (data.skills?.soft?.length ? data.skills.soft : collectSkills(data).slice(0, 4)).slice(0, 4);
  const tech = (data.skills?.technical?.length ? data.skills.technical : collectSkills(data).slice(2)).slice(0, 4);
  const tools = (data.skills?.tools?.length ? data.skills.tools : data.languages ?? []).slice(0, 4);
  const initials = (info.name || "YN").split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="p54-photo-img" />`
    : `<div class="p54-photo-ph">${escapeHtml(initials)}</div>`;

  const blocks = (n: number) => `<div class="p54-blocks">${Array.from({ length: 6 }, (_, i) => `<span class="p54-blk${i < n ? " on" : ""}"></span>`).join("")}</div>`;

  const expHtml = (data.experience ?? []).map((item) => `
    <article class="p54-item">
      <div class="p54-item-title">${escapeHtml(item.title)}</div>
      <div class="p54-item-sub"><span>${escapeHtml(item.company)}</span><span>${escapeHtml(item.duration)}</span></div>
      ${item.bullets?.length ? `<ul class="p54-bullets">${item.bullets.slice(0, 3).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).map((item) => `
    <div class="p54-edu-row">
      <strong>${escapeHtml(item.degree)}</strong>
      <span>${escapeHtml(item.institution)}</span>
      <span class="p54-edu-yr">${escapeHtml(item.year)}</span>
    </div>
  `).join("");

  const css = `
    body.tpl-pro54 .page { min-height: 297mm; background: #fff; font-family: var(--rk-font); color: #27272a; display: flex; flex-direction: column; }
    .p54-hero { position: relative; height: 58mm; overflow: visible; }
    .p54-wave { width: 100%; height: 100%; display: block; }
    .p54-hero-text { position: absolute; top: 10mm; left: 10mm; right: 56mm; color: #fff; }
    .p54-name { font-size: 25pt; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; line-height: 1.08; font-family: Georgia, serif; }
    .p54-role { font-size: 12pt; font-family: Georgia, serif; margin-top: 1.5mm; opacity: 0.95; }
    .p54-contact { margin-top: 4mm; font-size: 8.2pt; line-height: 1.55; opacity: 0.95; }
    .p54-photo-card { position: absolute; top: 14mm; right: 11mm; width: 38mm; height: 40mm; background: #fff; padding: 1.6mm; box-shadow: 0 3mm 8mm rgba(0,0,0,0.16); transform: rotate(-4deg); overflow: hidden; }
    .p54-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .p54-photo-ph { width: 100%; height: 100%; background: #e5e7eb; display: flex; align-items: center; justify-content: center; font-size: 22pt; font-weight: 700; color: #9ca3af; }
    .p54-body { flex: 1; display: grid; grid-template-columns: 64% 36%; gap: 7mm; padding: 8mm 10mm 8mm 10mm; align-items: start; }
    .p54-h2 { font-size: 13pt; font-weight: 800; color: ${accent}; margin-bottom: 3mm; letter-spacing: 0.02em; }
    .p54-summary { font-size: 8pt; line-height: 1.5; color: #3f3f46; margin-bottom: 4.5mm; }
    .p54-item { margin-bottom: 4.5mm; }
    .p54-item-title { font-size: 9.8pt; font-weight: 700; color: #18181b; }
    .p54-item-sub { display: flex; justify-content: space-between; font-size: 8.4pt; color: #3f3f46; margin: 0.8mm 0 1.4mm 0; font-family: Georgia, serif; }
    .p54-bullets { margin: 0; padding-left: 4.5mm; font-size: 8pt; line-height: 1.48; color: #3f3f46; }
    .p54-bullets li { margin-bottom: 0.9mm; }
    .p54-skills-card { background: rgba(54,190,179,0.12); border: 0.4mm solid ${accent}; padding: 5mm 4.5mm; }
    .p54-sc-title { font-size: 13pt; font-weight: 800; color: #0f172a; margin-bottom: 3.5mm; }
    .p54-sc-cat { font-size: 9pt; font-weight: 700; color: #0f172a; margin: 3mm 0 2mm 0; }
    .p54-sc-row { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 2mm; font-size: 7.9pt; margin-bottom: 1.8mm; color: #1f2937; }
    .p54-blocks { display: flex; gap: 0.8mm; }
    .p54-blk { width: 2.3mm; height: 2.3mm; background: #cbd5e1; }
    .p54-blk.on { background: ${accent}; }
    .p54-footer { padding: 0 10mm 9mm 10mm; }
    .p54-edu-row { display: grid; grid-template-columns: 36% 44% 20%; gap: 3mm; font-size: 8.4pt; padding: 1.4mm 0; border-bottom: 0.3mm solid #e5e7eb; }
    .p54-edu-yr { text-align: right; color: #52525b; font-weight: 600; }
  `;

  const content = `
    <header class="p54-hero">
      <svg viewBox="0 0 800 220" preserveAspectRatio="none" class="p54-wave" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="p54g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1E8B8A"/><stop offset="100%" stop-color="${accent}"/></linearGradient></defs>
        <path d="M0,0 L800,0 L800,150 Q550,225 260,210 Q110,205 0,165 Z" fill="url(#p54g)"/>
        <path d="M0,180 Q320,235 800,120 L800,140 Q320,248 0,192 Z" fill="rgba(165,243,252,0.45)"/>
      </svg>
      <div class="p54-hero-text">
        <h1 class="p54-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p54-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        <div class="p54-contact">
          ${info.phone ? `<div>Tel : ${escapeHtml(info.phone)}</div>` : ""}
          ${info.email ? `<div>E-mail : ${escapeHtml(info.email)}</div>` : ""}
          ${info.address ? `<div>Address : ${escapeHtml(info.address)}</div>` : ""}
        </div>
      </div>
      <div class="p54-photo-card">${photoHtml}</div>
    </header>
    <div class="p54-body">
      <main>
        ${data.summary ? `<p class="p54-summary">${escapeHtml(data.summary)}</p>` : ""}
        ${expHtml ? `<section><h2 class="p54-h2">Experience</h2>${expHtml}</section>` : ""}
        ${(data.projects ?? []).length ? `<section><h2 class="p54-h2" style="margin-top:4mm">Projects</h2>${(data.projects ?? []).slice(0, 2).map((p) => `<div class="p54-item"><div class="p54-item-title">${escapeHtml(p.name)}</div><div class="p54-summary" style="margin:0">${escapeHtml(p.description)}</div></div>`).join("")}</section>` : ""}
      </main>
      <aside class="p54-skills-card">
        <div class="p54-sc-title">Skills</div>
        ${prof.length ? `<div class="p54-sc-cat">Professional</div>${prof.map((s, i) => `<div class="p54-sc-row"><span>${escapeHtml(s)}</span>${blocks(Math.max(4, 6 - Math.floor(i / 2)))}</div>`).join("")}` : ""}
        ${tech.length ? `<div class="p54-sc-cat">Technical</div>${tech.map((s, i) => `<div class="p54-sc-row"><span>${escapeHtml(s)}</span>${blocks(Math.max(4, 6 - Math.floor(i / 2)))}</div>`).join("")}` : ""}
        ${tools.length ? `<div class="p54-sc-cat">${data.skills?.tools?.length ? "Tools" : "Languages"}</div>${tools.map((s, i) => `<div class="p54-sc-row"><span>${escapeHtml(s)}</span>${blocks(Math.max(4, 6 - Math.floor(i / 2)))}</div>`).join("")}` : ""}
      </aside>
    </div>
    ${eduHtml ? `<footer class="p54-footer"><h2 class="p54-h2">Education</h2>${eduHtml}</footer>` : ""}
  `;

  return renderDocument(info.name || "Resume", "tpl-pro54", css, content, options);
}
