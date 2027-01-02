import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 39 — Silver Editorial
 * Ultra-minimalist Scandinavian white layout with delicate hairline rules,
 * circular portrait header, flat percentage-labeled skill bars, stacked gray icon
 * contact nodes, and generous editorial whitespace.
 */
export function renderPro39(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#9AA0A8";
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
    ? `<img class="p39-avatar-img" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p39-avatar-mono">${escapeHtml(initials)}</div>`;

  const expList = data.experience ?? [];
  const eduList = data.education ?? [];
  const projList = data.projects ?? [];
  const certList = data.certifications ?? [];
  const achList = data.achievements ?? [];
  const langList = data.languages ?? [];
  const links = info.links ?? [];

  const barSkills = skills.slice(0, 5).map((skill, idx) => {
    const pct = Math.max(55, 90 - idx * 7);
    return `<div class="p39-bar">
      <div class="p39-bar-head"><span>${escapeHtml(skill)}</span><span>${pct}%</span></div>
      <div class="p39-bar-track"><span style="width:${pct}%"></span></div>
    </div>`;
  }).join("");

  const eduHtml = eduList.slice(0, 2).map((item) => `
    <article class="p39-entry">
      <div class="p39-entry-row">
        <strong>${escapeHtml(item.institution)}</strong>
        <strong>${escapeHtml(item.degree)}</strong>
        <span class="p39-date">${escapeHtml(item.year)}</span>
      </div>
      ${item.grade ? `<p class="p39-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const expHtml = expList.slice(0, 3).map((item) => `
    <article class="p39-entry">
      <div class="p39-entry-row">
        <strong>${escapeHtml(item.company)}</strong>
        <strong>${escapeHtml(item.title)}</strong>
        <span class="p39-date">${escapeHtml(item.duration)}</span>
      </div>
      ${item.bullets?.length
        ? `<ul class="p39-list">${item.bullets.slice(0, 3).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
        : ""}
    </article>
  `).join("");

  const projHtml = projList.slice(0, 2).map((p) => `
    <article class="p39-entry">
      <div class="p39-entry-row"><strong>${escapeHtml(p.name)}</strong><span class="p39-date">${p.technologies?.length ? escapeHtml(p.technologies.slice(0, 3).join(", ")) : ""}</span></div>
      <p class="p39-desc">${escapeHtml(p.description)}</p>
    </article>
  `).join("");

  const certs = certList.concat(achList).slice(0, 4);

  const infoNodes = [
    info.phone ? { ico: "☎", val: info.phone } : null,
    info.email ? { ico: "✉", val: info.email } : null,
    info.address ? { ico: "⌖", val: info.address } : null,
    links[0] ? { ico: "↗", val: links[0] } : null,
  ].filter((item): item is { ico: string; val: string } => Boolean(item));

  const css = `
    body.tpl-pro39 .page {
      background: #ffffff;
      color: #4b5563;
      font-family: var(--rk-font);
      padding: 10mm 11mm 10mm;
      display: flex;
      flex-direction: column;
    }
    .p39-header {
      display: flex;
      align-items: center;
      gap: 9mm;
      padding: 0 6mm 6mm;
      border-bottom: 0.9pt solid #cbd5e1;
    }
    .p39-avatar-wrap {
      width: 28mm;
      height: 28mm;
      border-radius: 50%;
      overflow: hidden;
      flex-shrink: 0;
      background: #eceff2;
      border: 1pt solid #d1d5db;
    }
    .p39-avatar-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      filter: grayscale(100%);
    }
    .p39-avatar-mono {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16pt;
      font-weight: 700;
      color: ${accent};
      background: #f3f4f6;
    }
    .p39-name {
      font-size: 20pt;
      font-weight: 400;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #26292e;
      line-height: 1.15;
    }
    .p39-role {
      margin-top: 1.4mm;
      font-size: 8.6pt;
      color: #6b7280;
      letter-spacing: 0.04em;
    }
    .p39-grid {
      flex: 1;
      display: grid;
      grid-template-columns: 58mm 1fr;
    }
    .p39-left {
      padding: 6mm 6mm 2mm 2mm;
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .p39-right {
      padding: 6mm 2mm 2mm 7mm;
      border-left: 0.9pt solid #cbd5e1;
      display: flex;
      flex-direction: column;
      gap: 5.5mm;
    }
    .p39-h2 {
      text-align: center;
      font-size: 9.2pt;
      font-weight: 600;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #374151;
      margin-bottom: 3.2mm;
    }
    .p39-summary {
      font-size: 7.75pt;
      line-height: 1.55;
      color: #4b5563;
    }
    .p39-bar {
      margin-bottom: 3mm;
    }
    .p39-bar-head {
      display: flex;
      justify-content: space-between;
      font-size: 7.5pt;
      color: #4b5563;
      margin-bottom: 1.1mm;
    }
    .p39-bar-track {
      height: 2.3mm;
      background: #e5e7eb;
    }
    .p39-bar-track span {
      display: block;
      height: 100%;
      background: ${accent};
    }
    .p39-nodes {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 3mm;
    }
    .p39-node {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 1.1mm;
      font-size: 7.3pt;
      color: #4b5563;
      word-break: break-word;
    }
    .p39-node-ico {
      width: 6.4mm;
      height: 6.4mm;
      border-radius: 50%;
      background: ${accent};
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 7.8pt;
    }
    .p39-sec-r {
      padding-bottom: 4.5mm;
      border-bottom: 0.8pt solid #e2e8f0;
    }
    .p39-sec-r:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }
    .p39-entry {
      margin-bottom: 3.4mm;
    }
    .p39-entry:last-child { margin-bottom: 0; }
    .p39-entry-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 2mm 4mm;
      font-size: 8pt;
      color: #1f2937;
      margin-bottom: 1mm;
    }
    .p39-date {
      font-size: 7.4pt;
      color: #6b7280;
      font-weight: 500;
      white-space: nowrap;
    }
    .p39-desc {
      font-size: 7.6pt;
      line-height: 1.5;
      color: #4b5563;
    }
    .p39-list {
      margin: 0;
      padding-left: 4mm;
      font-size: 7.6pt;
      line-height: 1.5;
      color: #4b5563;
    }
    .p39-list li { margin-bottom: 1.2mm; }
    .p39-lang-text {
      text-align: center;
      font-size: 7.5pt;
      color: #4b5563;
      line-height: 1.5;
    }
  `;

  const content = `
    <header class="p39-header">
      <div class="p39-avatar-wrap">${avatarHtml}</div>
      <div>
        <h1 class="p39-name">${escapeHtml(nameText)}</h1>
        ${info.jobTitle ? `<div class="p39-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
    </header>
    <div class="p39-grid">
      <aside class="p39-left">
        ${data.summary ? `<section><h2 class="p39-h2">Profile</h2><p class="p39-summary">${escapeHtml(data.summary)}</p></section>` : ""}
        ${barSkills ? `<section><h2 class="p39-h2">Pro Skills</h2>${barSkills}</section>` : ""}
        ${langList.length ? `<section><h2 class="p39-h2">Languages</h2><div class="p39-lang-text">${langList.map(escapeHtml).join(" · ")}</div></section>` : ""}
        ${infoNodes.length ? `
          <section style="margin-top:auto;">
            <h2 class="p39-h2">Contact</h2>
            <div class="p39-nodes">
              ${infoNodes.map((n) => `<div class="p39-node"><span class="p39-node-ico">${n.ico}</span><span>${escapeHtml(n.val)}</span></div>`).join("")}
            </div>
          </section>` : ""}
      </aside>
      <main class="p39-right">
        ${eduHtml ? `<section class="p39-sec-r"><h2 class="p39-h2">Education</h2>${eduHtml}</section>` : ""}
        ${expHtml ? `<section class="p39-sec-r"><h2 class="p39-h2">Experience</h2>${expHtml}</section>` : ""}
        ${projHtml ? `<section class="p39-sec-r"><h2 class="p39-h2">Projects</h2>${projHtml}</section>` : ""}
        ${certs.length ? `
          <section class="p39-sec-r">
            <h2 class="p39-h2">${certList.length ? "Certificates" : "Achievements"}</h2>
            <ul class="p39-list">${certs.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>
          </section>` : ""}
      </main>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro39", css, content, options);
}
