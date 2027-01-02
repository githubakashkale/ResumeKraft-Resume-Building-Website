import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 35 — Azure Gold
 * Dual-tone sky-cobalt sidebar with photo header scrim and dot-knobbed skill sliders,
 * paired with a vibrant marigold-gold main canvas holding crisp white-outlined cards.
 */
export function renderPro35(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#F4B400";
  const sidebarBg = "#5A9AD5";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const nameText = info.name || "Your Name";
  const initials = nameText
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("") || "YN";

  const rawHex = accent.replace("#", "");
  const fullHex = rawHex.length === 3
    ? rawHex.charAt(0) + rawHex.charAt(0) + rawHex.charAt(1) + rawHex.charAt(1) + rawHex.charAt(2) + rawHex.charAt(2)
    : rawHex;
  const rVal = parseInt(fullHex.slice(0, 2), 16) || 0;
  const gVal = parseInt(fullHex.slice(2, 4), 16) || 0;
  const bVal = parseInt(fullHex.slice(4, 6), 16) || 0;
  const luma = (rVal * 299 + gVal * 587 + bVal * 114) / 1000;
  const onAccent = luma > 145 ? "#17181a" : "#ffffff";
  const onAccentMuted = luma > 145 ? "#2d3035" : "rgba(255,255,255,0.88)";
  const cardBorder = luma > 145 ? "#ffffff" : "rgba(255,255,255,0.68)";

  const avatarHtml = info.photoUrl
    ? `<img class="p35-hero-img" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p35-hero-mono">${escapeHtml(initials)}</div>`;

  const expList = data.experience ?? [];
  const eduList = data.education ?? [];
  const projList = data.projects ?? [];
  const certList = data.certifications ?? [];
  const achList = data.achievements ?? [];
  const langList = data.languages ?? [];
  const links = info.links ?? [];

  const sliderSkills = skills.slice(0, 6).map((skill, idx) => {
    const pct = Math.max(46, 94 - idx * 8);
    return `<div class="p35-slider-row">
      <div class="p35-slider-lbl">${escapeHtml(skill)}</div>
      <div class="p35-slider-track">
        <span class="p35-slider-fill" style="width:${pct}%"></span>
        <span class="p35-slider-knob" style="left:${pct}%"></span>
      </div>
    </div>`;
  }).join("");

  const eduHtml = eduList.slice(0, 3).map((item) => `
    <div class="p35-entry">
      <div class="p35-entry-head"><strong>${escapeHtml(item.degree)}</strong><span>${escapeHtml(item.year)}</span></div>
      <div class="p35-entry-desc">${escapeHtml(item.institution)}${item.grade ? ` — Grade: ${escapeHtml(item.grade)}` : ""}</div>
    </div>
  `).join("");

  const expHtml = expList.slice(0, 3).map((item) => `
    <div class="p35-entry">
      <div class="p35-entry-head"><strong>${escapeHtml(item.title)} — ${escapeHtml(item.company)}</strong><span>${escapeHtml(item.duration)}</span></div>
      ${item.bullets?.length
        ? `<div class="p35-entry-desc">${item.bullets.slice(0, 2).map(escapeHtml).join(" ")}</div>`
        : ""}
    </div>
  `).join("");

  const projHtml = projList.slice(0, 2).map((item) => `
    <div class="p35-entry">
      <div class="p35-entry-head"><strong>${escapeHtml(item.name)}</strong></div>
      <div class="p35-entry-desc">${escapeHtml(item.description)}${item.technologies?.length ? ` (${item.technologies.map(escapeHtml).join(", ")})` : ""}</div>
    </div>
  `).join("");

  const certs = certList.concat(achList).slice(0, 3).map((c) => `
    <div class="p35-entry">
      <div class="p35-entry-head"><strong>${escapeHtml(c)}</strong></div>
    </div>
  `).join("");

  const css = `
    body.tpl-pro35 .page {
      display: grid;
      grid-template-columns: 79mm 1fr;
      min-height: 297mm;
      font-family: Georgia, "Times New Roman", serif;
      background: ${accent};
    }
    .p35-sidebar {
      background: ${sidebarBg};
      color: #ffffff;
      display: flex;
      flex-direction: column;
    }
    .p35-hero {
      position: relative;
      height: 55mm;
      overflow: hidden;
      background: #2f6ca8;
    }
    .p35-hero-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
      display: block;
    }
    .p35-hero-mono {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 36pt;
      font-weight: 800;
      color: rgba(255,255,255,0.9);
      font-family: var(--rk-font);
      background: linear-gradient(145deg, #3c7ec0, #234f7d);
      padding-bottom: 8mm;
    }
    .p35-hero-scrim {
      position: absolute;
      inset: auto 0 0 0;
      background: linear-gradient(180deg, rgba(17,24,39,0) 0%, rgba(17,24,39,0.78) 100%);
      padding: 6mm 5.5mm 3mm;
    }
    .p35-name {
      font-size: 16pt;
      font-weight: 700;
      color: #ffffff;
      line-height: 1.12;
      font-family: Georgia, serif;
    }
    .p35-role {
      font-size: 7.4pt;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: rgba(255,255,255,0.92);
      margin-top: 1mm;
      font-family: var(--rk-font);
    }
    .p35-side-body {
      padding: 6mm 6.5mm 8mm;
      display: flex;
      flex-direction: column;
      gap: 6mm;
      flex: 1;
      font-family: var(--rk-font);
    }
    .p35-side-h2 {
      display: flex;
      align-items: center;
      gap: 2.5mm;
      font-size: 9.2pt;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #ffffff;
      margin-bottom: 2.5mm;
    }
    .p35-summary {
      font-size: 7.8pt;
      line-height: 1.5;
      color: rgba(255,255,255,0.94);
    }
    .p35-contact-row {
      display: flex;
      align-items: center;
      gap: 3mm;
      font-size: 7.7pt;
      color: #ffffff;
      margin-bottom: 2.4mm;
      word-break: break-word;
    }
    .p35-c-ico {
      font-size: 10pt;
      width: 5mm;
      text-align: center;
      flex-shrink: 0;
    }
    .p35-slider-row {
      margin-bottom: 3mm;
    }
    .p35-slider-lbl {
      font-size: 7.6pt;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #ffffff;
      margin-bottom: 1.5mm;
    }
    .p35-slider-track {
      position: relative;
      height: 1.8px;
      background: rgba(17,24,39,0.45);
    }
    .p35-slider-fill {
      position: absolute;
      inset: 0 auto 0 0;
      height: 100%;
      background: #ffffff;
    }
    .p35-slider-knob {
      position: absolute;
      top: 50%;
      transform: translate(-50%, -50%);
      width: 3mm;
      height: 3mm;
      border-radius: 50%;
      background: #ffffff;
    }
    .p35-langs {
      font-size: 7.7pt;
      color: rgba(255,255,255,0.95);
      line-height: 1.55;
    }
    .p35-main {
      background: ${accent};
      padding: 6mm 6mm 6mm 5.5mm;
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
      color: ${onAccent};
    }
    .p35-card {
      border: 1.8pt solid ${cardBorder};
      border-radius: 1.5mm;
      padding: 4mm 5mm;
      background: rgba(255,255,255,0.03);
    }
    .p35-card-h2 {
      display: flex;
      align-items: center;
      gap: 2.5mm;
      font-size: 11pt;
      font-weight: 700;
      color: ${onAccent};
      padding-bottom: 1.8mm;
      border-bottom: 1pt solid ${cardBorder};
      margin-bottom: 2.8mm;
    }
    .p35-entry {
      margin-bottom: 3mm;
    }
    .p35-entry:last-child { margin-bottom: 0; }
    .p35-entry-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 3mm;
      font-size: 8.4pt;
      color: ${onAccent};
      margin-bottom: 0.7mm;
    }
    .p35-entry-head span {
      font-size: 7.5pt;
      font-weight: 600;
      white-space: nowrap;
      color: ${onAccentMuted};
    }
    .p35-entry-desc {
      font-size: 7.65pt;
      line-height: 1.46;
      color: ${onAccentMuted};
      font-family: var(--rk-font);
    }
    .p35-grow { flex: 1; }
  `;

  const content = `
    <aside class="p35-sidebar">
      <div class="p35-hero">
        ${avatarHtml}
        <div class="p35-hero-scrim">
          <h1 class="p35-name">${escapeHtml(nameText)}</h1>
          ${info.jobTitle ? `<div class="p35-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        </div>
      </div>
      <div class="p35-side-body">
        ${data.summary ? `
          <section>
            <h2 class="p35-side-h2"><span>●</span>Profile</h2>
            <p class="p35-summary">${escapeHtml(data.summary)}</p>
          </section>` : ""}
        <section>
          ${info.phone ? `<div class="p35-contact-row"><span class="p35-c-ico">☎</span><span>${escapeHtml(info.phone)}</span></div>` : ""}
          ${info.email ? `<div class="p35-contact-row"><span class="p35-c-ico">✉</span><span>${escapeHtml(info.email)}</span></div>` : ""}
          ${info.address ? `<div class="p35-contact-row"><span class="p35-c-ico">⌖</span><span>${escapeHtml(info.address)}</span></div>` : ""}
          ${links[0] ? `<div class="p35-contact-row"><span class="p35-c-ico">↗</span><span>${escapeHtml(links[0])}</span></div>` : ""}
        </section>
        ${sliderSkills ? `
          <section>
            <h2 class="p35-side-h2"><span>★</span>Skills</h2>
            ${sliderSkills}
          </section>` : ""}
        ${langList.length ? `
          <section>
            <h2 class="p35-side-h2"><span>◎</span>Languages</h2>
            <div class="p35-langs">${langList.map(escapeHtml).join(" · ")}</div>
          </section>` : ""}
      </div>
    </aside>
    <main class="p35-main">
      ${eduHtml ? `<section class="p35-card"><h2 class="p35-card-h2"><span>▲</span>Education</h2>${eduHtml}</section>` : ""}
      ${expHtml ? `<section class="p35-card"><h2 class="p35-card-h2"><span>■</span>Work Experience</h2>${expHtml}</section>` : ""}
      ${projHtml ? `<section class="p35-card"><h2 class="p35-card-h2"><span>◆</span>Projects</h2>${projHtml}</section>` : ""}
      ${certs ? `<section class="p35-card"><h2 class="p35-card-h2"><span>✦</span>Certificates &amp; Awards</h2>${certs}</section>` : ""}
      <div class="p35-grow"></div>
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro35", css, content, options);
}
