import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 33 — Canary Grid
 * Bold poster-style creative layout with a bright canary-yellow header band,
 * circular ringed portrait, vertical yellow date ribbons on experience cards,
 * black pill section tabs, and segmented skill bars.
 */
export function renderPro33(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#F7DC00";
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
    ? `<img class="p33-avatar-img" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p33-avatar-mono">${escapeHtml(initials)}</div>`;

  const expList = data.experience ?? [];
  const eduList = data.education ?? [];
  const projList = data.projects ?? [];
  const langList = data.languages ?? [];
  const hobbyList = data.hobbies ?? [];
  const certList = data.certifications ?? [];
  const links = info.links ?? [];

  const eduCards = eduList.slice(0, 3).map((item, idx) => {
    const glyphs = ["▤", "⌂", "▲"];
    return `<div class="p33-edu-card">
      <div class="p33-edu-glyph">${glyphs[idx % glyphs.length]}</div>
      <div class="p33-edu-inst">${escapeHtml(item.institution)}</div>
      <div class="p33-edu-yr">${escapeHtml(item.year)}</div>
      <div class="p33-edu-deg">${escapeHtml(item.degree)}${item.grade ? ` (${escapeHtml(item.grade)})` : ""}</div>
    </div>`;
  }).join("");

  const expCards = expList.slice(0, 4).map((item, idx) => {
    const glyphs = ["●", "◆", "■", "▲"];
    return `<article class="p33-exp-card">
      <div class="p33-date-rail"><span>${escapeHtml(item.duration)}</span></div>
      <div class="p33-exp-body">
        <div class="p33-exp-glyph">${glyphs[idx % glyphs.length]}</div>
        <div class="p33-exp-role">${escapeHtml(item.title)}</div>
        <div class="p33-exp-co">${escapeHtml(item.company)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</div>
        ${item.bullets?.length
          ? `<p class="p33-exp-desc">${item.bullets.slice(0, 2).map(escapeHtml).join(" ")}</p>`
          : ""}
      </div>
    </article>`;
  }).join("");

  const skillBars = skills.slice(0, 8).map((skill, idx) => {
    const filled = Math.max(2, 5 - Math.floor(idx / 2));
    const segs = [0, 1, 2, 3, 4].map((s) => `<span class="p33-seg${s < filled ? " is-on" : ""}"></span>`).join("");
    return `<div class="p33-sk-row">
      <div class="p33-sk-name">${escapeHtml(skill)}</div>
      <div class="p33-sk-segs">${segs}</div>
    </div>`;
  }).join("");

  const rightTiles = (projList.length
    ? projList.slice(0, 2).map((p) => `<div class="p33-proj-mini"><strong>${escapeHtml(p.name)}</strong><p>${escapeHtml(p.description)}</p></div>`).join("")
    : "");

  const iconItems = (hobbyList.length ? hobbyList : langList.length ? langList : certList).slice(0, 6);
  const iconTitle = hobbyList.length ? "HOBBIES" : langList.length ? "LANGUAGES" : "CERTIFICATIONS";
  const tileGlyphs = ["◈", "◉", "★", "✦", "♪", "◆"];
  const tilesHtml = iconItems.map((item, idx) => `
    <div class="p33-tile">
      <span class="p33-tile-ico">${tileGlyphs[idx % tileGlyphs.length]}</span>
      <span>${escapeHtml(item)}</span>
    </div>
  `).join("");

  const css = `
    body.tpl-pro33 .page {
      background: #f5f5f5;
      color: #1a1a1a;
      font-family: var(--rk-font);
      display: flex;
      flex-direction: column;
      border: 2pt solid #1a1a1a;
    }
    .p33-header {
      background: ${accent};
      padding: 6mm 10mm 6.5mm;
      text-align: center;
      border-bottom: 2pt solid #1a1a1a;
    }
    .p33-cv-diamond {
      width: 9mm;
      height: 9mm;
      border: 1.3pt solid #1a1a1a;
      transform: rotate(45deg);
      margin: 0 auto 3.5mm;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .p33-cv-diamond span {
      transform: rotate(-45deg);
      font-size: 6.8pt;
      font-weight: 800;
      letter-spacing: 0.04em;
    }
    .p33-name {
      font-size: 20pt;
      font-weight: 900;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #111111;
      line-height: 1.1;
    }
    .p33-role {
      margin-top: 1.2mm;
      font-size: 8.2pt;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #222222;
    }
    .p33-top-grid {
      display: grid;
      grid-template-columns: 58mm 1fr;
      gap: 7mm;
      padding: 6mm 10mm 5mm;
      align-items: start;
    }
    .p33-left-card {
      text-align: center;
      position: relative;
    }
    .p33-avatar-ring {
      width: 34mm;
      height: 34mm;
      border-radius: 50%;
      border: 2pt solid ${accent};
      padding: 1.2mm;
      margin: 0 auto 3.5mm;
      background: #ffffff;
    }
    .p33-avatar-img {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      object-fit: cover;
      display: block;
      filter: grayscale(100%);
    }
    .p33-avatar-mono {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: #1a1a1a;
      color: ${accent};
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18pt;
      font-weight: 900;
    }
    .p33-contact-item {
      margin-bottom: 2.2mm;
      font-size: 7.4pt;
      color: #222222;
      word-break: break-word;
    }
    .p33-c-dot {
      display: inline-flex;
      width: 5.5mm;
      height: 5.5mm;
      border-radius: 50%;
      background: #1a1a1a;
      color: #ffffff;
      font-size: 7pt;
      align-items: center;
      justify-content: center;
      margin-bottom: 0.6mm;
    }
    .p33-sec-badge-wrap {
      text-align: center;
      margin-bottom: 2.5mm;
    }
    .p33-yellow-dot {
      width: 7.5mm;
      height: 7.5mm;
      border-radius: 50%;
      background: ${accent};
      color: #111111;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 9pt;
      font-weight: 800;
      margin-bottom: 1mm;
    }
    .p33-h2-center {
      font-size: 9.5pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #111111;
    }
    .p33-about {
      font-size: 7.8pt;
      line-height: 1.5;
      color: #374151;
      text-align: center;
      margin-bottom: 4.5mm;
    }
    .p33-edu-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(34mm, 1fr));
      gap: 3mm;
      text-align: center;
    }
    .p33-edu-glyph {
      font-size: 13pt;
      color: #111111;
      margin-bottom: 0.8mm;
    }
    .p33-edu-inst {
      font-size: 7.7pt;
      font-weight: 800;
      text-transform: uppercase;
      color: #111111;
    }
    .p33-edu-yr {
      font-size: 7.1pt;
      color: #4b5563;
      margin: 0.5mm 0;
    }
    .p33-edu-deg {
      font-size: 7.2pt;
      color: #374151;
      line-height: 1.38;
    }
    .p33-exp-section {
      padding: 0 10mm 5mm;
    }
    .p33-rule-title {
      display: flex;
      align-items: center;
      gap: 3mm;
      margin-bottom: 3.5mm;
      font-size: 9.5pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    .p33-rule-title::before, .p33-rule-title::after {
      content: "";
      flex: 1;
      height: 1pt;
      background: #1a1a1a;
    }
    .p33-exp-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 3.5mm 5mm;
    }
    .p33-exp-card {
      display: flex;
      background: #ffffff;
      border: 1pt solid #d4d4d8;
      overflow: hidden;
    }
    .p33-date-rail {
      width: 7.5mm;
      background: ${accent};
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      padding: 1.5mm 0;
    }
    .p33-date-rail span {
      writing-mode: vertical-rl;
      transform: rotate(180deg);
      font-size: 6.7pt;
      font-weight: 800;
      color: #111111;
      letter-spacing: 0.04em;
      white-space: nowrap;
    }
    .p33-exp-body {
      padding: 2.6mm 3.2mm;
      flex: 1;
    }
    .p33-exp-glyph {
      font-size: 8.5pt;
      color: #111111;
      margin-bottom: 0.6mm;
    }
    .p33-exp-role {
      font-size: 8.2pt;
      font-weight: 800;
      color: #111111;
      line-height: 1.25;
    }
    .p33-exp-co {
      font-size: 7.2pt;
      color: #4b5563;
      margin: 0.5mm 0 1mm;
      font-weight: 600;
    }
    .p33-exp-desc {
      font-size: 7.2pt;
      line-height: 1.4;
      color: #374151;
    }
    .p33-bottom {
      margin-top: auto;
      padding: 4mm 10mm 7mm;
      display: grid;
      grid-template-columns: 1.15fr 1fr;
      gap: 7mm;
      border-top: 1.5pt solid #1a1a1a;
      background: #fafafa;
    }
    .p33-black-tab {
      display: inline-block;
      background: #1a1a1a;
      color: #ffffff;
      font-size: 8.5pt;
      font-weight: 800;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 1.6mm 8mm;
      border-radius: 999px;
      margin-bottom: 3.5mm;
    }
    .p33-sk-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2.2mm 4mm;
    }
    .p33-sk-name {
      font-size: 7.1pt;
      font-weight: 700;
      text-transform: uppercase;
      color: #111111;
      margin-bottom: 0.8mm;
    }
    .p33-sk-segs {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 0.9mm;
    }
    .p33-seg {
      height: 2.2mm;
      background: #1f2937;
      border-radius: 1px;
    }
    .p33-seg.is-on {
      background: ${accent};
    }
    .p33-tiles {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2.2mm;
      margin-bottom: 2.5mm;
    }
    .p33-tile {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      font-size: 6.9pt;
      font-weight: 700;
      color: #1f2937;
      gap: 0.8mm;
    }
    .p33-tile-ico {
      width: 6.5mm;
      height: 6.5mm;
      border: 1.2pt solid #1a1a1a;
      background: ${accent};
      color: #111111;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 8.5pt;
    }
    .p33-proj-mini {
      font-size: 7.2pt;
      line-height: 1.38;
      color: #374151;
      margin-bottom: 1.6mm;
    }
    .p33-proj-mini strong { color: #111111; }
  `;

  const content = `
    <header class="p33-header">
      <div class="p33-cv-diamond"><span>CV</span></div>
      <h1 class="p33-name">${escapeHtml(nameText)}</h1>
      ${info.jobTitle ? `<div class="p33-role">${escapeHtml(info.jobTitle)}</div>` : ""}
    </header>
    <div class="p33-top-grid">
      <div class="p33-left-card">
        <div class="p33-avatar-ring">${avatarHtml}</div>
        ${links[0] ? `<div class="p33-contact-item"><div class="p33-c-dot">↗</div><div>${escapeHtml(links[0])}</div></div>` : ""}
        ${info.phone ? `<div class="p33-contact-item"><div class="p33-c-dot">☎</div><div>${escapeHtml(info.phone)}</div></div>` : ""}
        ${info.email ? `<div class="p33-contact-item"><div class="p33-c-dot">✉</div><div>${escapeHtml(info.email)}</div></div>` : ""}
        ${info.address ? `<div class="p33-contact-item"><div class="p33-c-dot">⌖</div><div>${escapeHtml(info.address)}</div></div>` : ""}
      </div>
      <div>
        ${data.summary ? `
          <div class="p33-sec-badge-wrap">
            <div class="p33-yellow-dot">✎</div>
            <h2 class="p33-h2-center">About Me</h2>
          </div>
          <p class="p33-about">${escapeHtml(data.summary)}</p>` : ""}
        ${eduCards ? `
          <div class="p33-sec-badge-wrap">
            <div class="p33-yellow-dot">▲</div>
            <h2 class="p33-h2-center">Education</h2>
          </div>
          <div class="p33-edu-grid">${eduCards}</div>` : ""}
      </div>
    </div>
    ${expCards ? `
      <section class="p33-exp-section">
        <div class="p33-rule-title">Experience</div>
        <div class="p33-exp-grid">${expCards}</div>
      </section>` : ""}
    <footer class="p33-bottom">
      <div>
        <div class="p33-black-tab">Skills</div>
        <div class="p33-sk-grid">${skillBars}</div>
      </div>
      <div>
        <div class="p33-black-tab">${escapeHtml(rightTiles ? "Projects &amp; " + iconTitle : iconTitle)}</div>
        ${rightTiles}
        ${tilesHtml ? `<div class="p33-tiles">${tilesHtml}</div>` : ""}
      </div>
    </footer>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro33", css, content, options);
}
