import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 40 — Obsidian Pill
 * Iconic rounded-arch charcoal sidebar framing portrait, centered uppercase profile & contact info,
 * paired with a clean white right column featuring thick horizontal rules and pure-CSS
 * donut percentage gauges at the bottom.
 */
export function renderPro40(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#1E2024";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const nameText = info.name || "Your Name";
  const initials = nameText
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("") || "YN";

  const avatarHtml = info.photoUrl
    ? `<img class="p40-avatar-img" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p40-avatar-mono">${escapeHtml(initials)}</div>`;

  const expList = data.experience ?? [];
  const eduList = data.education ?? [];
  const projList = data.projects ?? [];
  const certList = data.certifications ?? [];
  const langList = data.languages ?? [];
  const links = info.links ?? [];

  const eduHtml = eduList.slice(0, 2).map((item) => `
    <article class="p40-entry">
      <div class="p40-entry-head"><strong>${escapeHtml(item.institution)} | ${escapeHtml(item.degree)}</strong><span>${escapeHtml(item.year)}</span></div>
      ${item.grade ? `<p class="p40-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const expHtml = expList.slice(0, 3).map((item) => `
    <article class="p40-entry">
      <div class="p40-entry-head"><strong>${escapeHtml(item.company)} | ${escapeHtml(item.title)}</strong><span>${escapeHtml(item.duration)}</span></div>
      ${item.bullets?.length
        ? `<ul class="p40-list">${item.bullets.slice(0, 2).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
        : ""}
    </article>
  `).join("");

  const projHtml = projList.slice(0, 2).map((p) => `
    <article class="p40-entry">
      <div class="p40-entry-head"><strong>${escapeHtml(p.name)}</strong><span>${p.technologies?.length ? escapeHtml(p.technologies.slice(0, 2).join(", ")) : ""}</span></div>
      <p class="p40-desc">${escapeHtml(p.description)}</p>
    </article>
  `).join("");

  const gauges = skills.slice(0, 4).map((skill, idx) => {
    const pcts = [88, 75, 82, 68];
    const pct = pcts[idx % pcts.length];
    return `<div class="p40-gauge">
      <div class="p40-donut" style="background:conic-gradient(${accent} ${pct}%, #d6d9df 0);">
        <span class="p40-donut-inner">${pct}%</span>
      </div>
      <div class="p40-gauge-lbl">${escapeHtml(skill)}</div>
    </div>`;
  }).join("");

  const css = `
    body.tpl-pro40 .page {
      display: grid;
      grid-template-columns: 71mm 1fr;
      min-height: 297mm;
      background: #ffffff;
      font-family: var(--rk-font);
      color: #374151;
    }
    .p40-sidebar {
      background: ${accent};
      padding: 4.5mm 4.5mm 5mm;
      display: flex;
    }
    .p40-pill {
      flex: 1;
      border: 1.2pt solid rgba(255,255,255,0.28);
      border-radius: 36mm 36mm 3mm 3mm;
      padding: 3.5mm 5mm 7mm;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      color: #e5e7eb;
      gap: 5.5mm;
    }
    .p40-avatar-ring {
      width: 30mm;
      height: 30mm;
      border-radius: 50%;
      border: 2pt solid #ffffff;
      overflow: hidden;
      background: #2f333a;
      flex-shrink: 0;
    }
    .p40-avatar-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      filter: grayscale(100%);
    }
    .p40-avatar-mono {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18pt;
      font-weight: 800;
      color: #ffffff;
    }
    .p40-name {
      font-family: Georgia, "Times New Roman", serif;
      font-size: 16pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #ffffff;
      line-height: 1.15;
    }
    .p40-role {
      margin-top: 1.4mm;
      font-size: 7.7pt;
      color: rgba(255,255,255,0.82);
    }
    .p40-side-h2 {
      font-size: 10.5pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #ffffff;
      margin-bottom: 2.2mm;
    }
    .p40-summary {
      font-size: 7.6pt;
      line-height: 1.52;
      color: rgba(255,255,255,0.84);
    }
    .p40-info-item {
      margin-bottom: 2.8mm;
      word-break: break-word;
    }
    .p40-info-lbl {
      font-size: 7.6pt;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 0.6mm;
    }
    .p40-info-val {
      font-size: 7.4pt;
      color: rgba(255,255,255,0.84);
    }
    .p40-main {
      padding: 10mm 11mm 9mm 9mm;
      display: flex;
      flex-direction: column;
      gap: 5.5mm;
    }
    .p40-h2 {
      font-size: 11.5pt;
      font-weight: 800;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: ${accent};
      padding-bottom: 1.4mm;
      border-bottom: 1.6pt solid ${accent};
      margin-bottom: 3mm;
    }
    .p40-entry {
      margin-bottom: 3.4mm;
    }
    .p40-entry:last-child { margin-bottom: 0; }
    .p40-entry-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 3mm;
      font-size: 8.2pt;
      color: #111827;
      margin-bottom: 1mm;
    }
    .p40-entry-head span {
      font-size: 7.4pt;
      font-weight: 700;
      color: ${accent};
      white-space: nowrap;
    }
    .p40-desc {
      font-size: 7.65pt;
      line-height: 1.48;
      color: #4b5563;
    }
    .p40-list {
      margin: 0;
      padding-left: 4mm;
      font-size: 7.6pt;
      line-height: 1.48;
      color: #4b5563;
    }
    .p40-list li { margin-bottom: 1mm; }
    .p40-sub-label {
      font-size: 7.9pt;
      font-weight: 700;
      color: #1f2937;
      margin: 1.8mm 0 1mm;
    }
    .p40-gauges {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 4mm;
      padding-top: 2mm;
    }
    .p40-gauge {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2mm;
    }
    .p40-donut {
      width: 19mm;
      height: 19mm;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .p40-donut-inner {
      width: 14.5mm;
      height: 14.5mm;
      border-radius: 50%;
      background: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 7.8pt;
      font-weight: 800;
      color: ${accent};
    }
    .p40-gauge-lbl {
      font-size: 7.4pt;
      font-weight: 600;
      color: #374151;
      text-align: center;
      line-height: 1.25;
    }
  `;

  const content = `
    <aside class="p40-sidebar">
      <div class="p40-pill">
        <div class="p40-avatar-ring">${avatarHtml}</div>
        <div>
          <h1 class="p40-name">${escapeHtml(nameText)}</h1>
          ${info.jobTitle ? `<div class="p40-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        </div>
        ${data.summary ? `
          <section>
            <h2 class="p40-side-h2">Profile</h2>
            <p class="p40-summary">${escapeHtml(data.summary)}</p>
          </section>` : ""}
        <section>
          <h2 class="p40-side-h2">Information</h2>
          ${info.phone ? `<div class="p40-info-item"><div class="p40-info-lbl">Mobile:</div><div class="p40-info-val">${escapeHtml(info.phone)}</div></div>` : ""}
          ${info.email ? `<div class="p40-info-item"><div class="p40-info-lbl">E-mail:</div><div class="p40-info-val">${escapeHtml(info.email)}</div></div>` : ""}
          ${info.address ? `<div class="p40-info-item"><div class="p40-info-lbl">Location:</div><div class="p40-info-val">${escapeHtml(info.address)}</div></div>` : ""}
          ${links[0] ? `<div class="p40-info-item"><div class="p40-info-lbl">Website:</div><div class="p40-info-val">${escapeHtml(links[0])}</div></div>` : ""}
        </section>
      </div>
    </aside>
    <main class="p40-main">
      ${eduHtml ? `<section><h2 class="p40-h2">Education</h2>${eduHtml}</section>` : ""}
      ${expHtml ? `<section><h2 class="p40-h2">Experience</h2>${expHtml}</section>` : ""}
      ${projHtml ? `<section><h2 class="p40-h2">Projects</h2>${projHtml}</section>` : ""}
      ${(certList.length || langList.length) ? `
        <section>
          <h2 class="p40-h2">Qualifications</h2>
          ${certList.length ? `<div class="p40-sub-label">Certifications</div><ul class="p40-list">${certList.slice(0, 3).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>` : ""}
          ${langList.length ? `<div class="p40-sub-label">Language Proficiency</div><p class="p40-desc">${langList.map(escapeHtml).join(" · ")}</p>` : ""}
        </section>` : ""}
      ${gauges ? `
        <section style="margin-top:auto;">
          <h2 class="p40-h2">Software &amp; Skill Level</h2>
          <div class="p40-gauges">${gauges}</div>
        </section>` : ""}
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro40", css, content, options);
}
