import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * RK 09 — Slate Banded
 * Top & bottom cobalt bars, light header with circular photo & 2-col contacts,
 * alternating horizontal bands with vertical timeline rail & icon labels.
 */
export function renderRk09(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#3B6EC2";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const leftChecks = (data.skills?.soft?.length ? data.skills.soft : skills.slice(0, 5)).slice(0, 5);
  const rightBars = (data.skills?.technical?.length || data.skills?.tools?.length
    ? [...(data.skills?.technical ?? []), ...(data.skills?.tools ?? [])]
    : skills
  ).slice(0, 5);

  const nameWords = (info.name || "Your Name").trim().split(/\s+/);
  const firstName = nameWords[0] ?? "";
  const restName = nameWords.slice(1).join(" ");

  const initials = nameWords
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="rk09-photo-img" />`
    : `<div class="rk09-photo-placeholder">${escapeHtml(initials)}</div>`;

  const meter = (filled: number) =>
    `<div class="rk09-meter">${Array.from({ length: 10 }, (_, i) => `<span class="rk09-seg${i < filled ? " is-on" : ""}"></span>`).join("")}</div>`;

  const expHtml = (data.experience ?? []).map((item) => `
    <article class="rk09-entry">
      <div class="rk09-entry-title">${escapeHtml(item.title.toUpperCase())}</div>
      <div class="rk09-entry-sub"><strong>${escapeHtml(item.company)}</strong> / <span>${escapeHtml(item.duration)}</span></div>
      ${item.bullets?.length ? `<p class="rk09-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>` : ""}
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).map((item) => `
    <article class="rk09-entry">
      <div class="rk09-entry-title">${escapeHtml(item.degree.toUpperCase())} <span>/ ${escapeHtml(item.year)}</span></div>
      <p class="rk09-desc">${escapeHtml(item.institution)}${item.grade ? ` — Grade: ${escapeHtml(item.grade)}` : ""}</p>
    </article>
  `).join("");

  const footerItems = (data.projects ?? []).length
    ? (data.projects ?? []).slice(0, 2).map((p) => `<div><strong class="rk09-blue">${escapeHtml(p.name)}</strong><div class="rk09-desc">${escapeHtml(p.description)}</div></div>`).join("")
    : (data.certifications?.length ? data.certifications : data.achievements ?? []).slice(0, 4).map((c) => `<div><strong class="rk09-blue">${escapeHtml(c)}</strong></div>`).join("");

  const footerTitle = data.projects?.length ? "Projects" : data.certifications?.length ? "Certifications" : "Achievements";

  const css = `
    body.tpl-rk09 .page {
      display: flex;
      flex-direction: column;
      min-height: 297mm;
      background: #f5f5f6;
      font-family: var(--rk-font);
      color: #3f3f46;
      border-top: 2.2mm solid ${accent};
      border-bottom: 2.2mm solid ${accent};
    }
    .rk09-header {
      background: #f8f9fa;
      padding: 8mm 10mm 7mm 8mm;
      display: grid;
      grid-template-columns: 24% 76%;
      gap: 6mm;
      align-items: center;
      position: relative;
    }
    .rk09-photo {
      width: 34mm;
      height: 34mm;
      border-radius: 50%;
      background: #e5e7eb;
      overflow: hidden;
      margin: 0 auto;
    }
    .rk09-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .rk09-photo-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20pt;
      font-weight: 700;
      color: #9ca3af;
    }
    .rk09-name {
      font-size: 21pt;
      font-weight: 500;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: #27272a;
      padding-bottom: 2mm;
      border-bottom: 0.3mm solid #d1d5db;
    }
    .rk09-name span { color: #8da9d8; }
    .rk09-role { font-size: 9.5pt; color: ${accent}; font-weight: 600; margin-top: 1.4mm; }
    .rk09-contact-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2mm 6mm;
      margin-top: 3mm;
      font-size: 8pt;
      color: #27272a;
    }
    .rk09-c-item { display: flex; align-items: center; gap: 2mm; word-break: break-word; }
    .rk09-summary {
      font-size: 8pt;
      line-height: 1.48;
      color: #52525b;
      margin-top: 3mm;
    }
    .rk09-band {
      display: grid;
      grid-template-columns: 24% 76%;
      padding: 6.5mm 10mm 6.5mm 8mm;
      position: relative;
      align-items: start;
    }
    .rk09-band--alt { background: #e8e9ec; }
    .rk09-band--light { background: #f3f4f6; }
    .rk09-band-label {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding-right: 4mm;
      padding-top: 4mm;
    }
    .rk09-band-ico {
      width: 9.5mm;
      height: 9.5mm;
      border-radius: 50%;
      background: #18181b;
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11pt;
      margin-bottom: 2mm;
    }
    .rk09-band-title {
      font-size: 9pt;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #18181b;
    }
    .rk09-band-body {
      border-left: 0.35mm solid #cbd5e1;
      padding-left: 7mm;
      position: relative;
    }
    .rk09-node {
      position: absolute;
      left: -2.2mm;
      top: 5mm;
      width: 4mm;
      height: 4mm;
      border-radius: 50%;
      background: #8ea9db;
    }
    .rk09-entry {
      padding-bottom: 3.4mm;
      margin-bottom: 3.4mm;
      border-bottom: 0.3mm solid #cbd5e1;
    }
    .rk09-entry:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
    .rk09-entry-title {
      font-size: 8.6pt;
      font-weight: 700;
      color: ${accent};
    }
    .rk09-entry-title span { color: #9ca3af; font-weight: 500; }
    .rk09-entry-sub { font-size: 8.2pt; color: #3f3f46; margin: 0.6mm 0; }
    .rk09-entry-sub span { color: #9ca3af; font-style: italic; }
    .rk09-desc { font-size: 7.9pt; line-height: 1.44; color: #52525b; }
    .rk09-comp-grid {
      display: grid;
      grid-template-columns: 42% 58%;
      gap: 6mm;
      align-items: start;
    }
    .rk09-check {
      display: flex;
      align-items: center;
      gap: 2.5mm;
      font-size: 8.6pt;
      font-weight: 600;
      color: #27272a;
      margin-bottom: 2.5mm;
    }
    .rk09-check span:first-child { color: #475569; font-weight: 800; }
    .rk09-bar-row {
      display: grid;
      grid-template-columns: 24mm 1fr;
      align-items: center;
      gap: 2mm;
      margin-bottom: 2.6mm;
      font-size: 7.8pt;
      color: #3f3f46;
    }
    .rk09-meter { display: grid; grid-template-columns: repeat(10, 1fr); gap: 0.7mm; }
    .rk09-seg { height: 2mm; background: #cbd5e1; }
    .rk09-seg.is-on { background: ${accent}; }
    .rk09-footer-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm 8mm; }
    .rk09-blue { color: ${accent}; font-size: 8.8pt; }
  `;

  const content = `
    <header class="rk09-header">
      <div class="rk09-photo">${photoHtml}</div>
      <div>
        <h1 class="rk09-name">${escapeHtml(firstName)} ${restName ? `<span>${escapeHtml(restName)}</span>` : ""}</h1>
        ${info.jobTitle ? `<div class="rk09-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        <div class="rk09-contact-grid">
          ${info.address ? `<div class="rk09-c-item"><span>⌂</span><span>${escapeHtml(info.address)}</span></div>` : ""}
          ${info.email ? `<div class="rk09-c-item"><span>✉</span><span>${escapeHtml(info.email)}</span></div>` : ""}
          ${info.phone ? `<div class="rk09-c-item"><span>☎</span><span>${escapeHtml(info.phone)}</span></div>` : ""}
          ${(info.links ?? []).slice(0, 1).map((l) => `<div class="rk09-c-item"><span>↗</span><span>${escapeHtml(l)}</span></div>`).join("")}
        </div>
        ${data.summary ? `<p class="rk09-summary">${escapeHtml(data.summary)}</p>` : ""}
      </div>
    </header>
    ${expHtml ? `<section class="rk09-band rk09-band--alt"><div class="rk09-band-label"><div class="rk09-band-ico">■</div><div class="rk09-band-title">Experience</div></div><div class="rk09-band-body"><span class="rk09-node"></span>${expHtml}</div></section>` : ""}
    ${eduHtml ? `<section class="rk09-band rk09-band--light"><div class="rk09-band-label"><div class="rk09-band-ico">▲</div><div class="rk09-band-title">Education</div></div><div class="rk09-band-body"><span class="rk09-node"></span>${eduHtml}</div></section>` : ""}
    ${skills.length ? `<section class="rk09-band rk09-band--alt"><div class="rk09-band-label"><div class="rk09-band-ico">⚙</div><div class="rk09-band-title">Competence</div></div><div class="rk09-band-body"><span class="rk09-node"></span><div class="rk09-comp-grid"><div>${leftChecks.map((s) => `<div class="rk09-check"><span>✓</span><span>${escapeHtml(s)}</span></div>`).join("")}</div><div>${rightBars.map((s, idx) => `<div class="rk09-bar-row"><span>${escapeHtml(s)}</span>${meter(Math.max(5, 9 - Math.floor(idx / 2)))}</div>`).join("")}</div></div></div></section>` : ""}
    ${footerItems ? `<section class="rk09-band rk09-band--light" style="flex:1"><div class="rk09-band-label"><div class="rk09-band-ico">★</div><div class="rk09-band-title">${escapeHtml(footerTitle)}</div></div><div class="rk09-band-body"><span class="rk09-node"></span><div class="rk09-footer-grid">${footerItems}</div></div></section>` : ""}
  `;

  return renderDocument(info.name || "Resume", "tpl-rk09", css, content, options);
}
