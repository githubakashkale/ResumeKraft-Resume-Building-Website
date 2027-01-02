import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 58 — Monochrome Bubbles
 * Airy light-grey studio layout with circular ringed photo, thick underlined
 * name header, vertical timeline rails, progress bars, and overlapping skill
 * bubble cluster.
 */
export function renderPro58(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#555555";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const experience = data.experience ?? [];
  const education = data.education ?? [];
  const projects = data.projects ?? [];
  const languages = data.languages ?? [];
  const achievements = data.achievements ?? [];
  const certifications = data.certifications ?? [];

  const initials =
    (info.name || "YN")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase() || "YN";

  const photoHtml = info.photoUrl
    ? `<img class="p58-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Profile")}" />`
    : `<div class="p58-photo p58-photo--monogram">${escapeHtml(initials)}</div>`;

  const contactLines = [
    info.phone ? `<div>${escapeHtml(info.phone)}</div>` : "",
    info.email ? `<div>${escapeHtml(info.email)}</div>` : "",
    info.address ? `<div>${escapeHtml(info.address)}</div>` : "",
  ]
    .filter(Boolean)
    .join("");

  const eduHtml = education
    .slice(0, 3)
    .map(
      (item) => `
      <div class="p58-tl-row">
        <div class="p58-tl-date">${escapeHtml(item.year)}</div>
        <div class="p58-tl-dot"></div>
        <div class="p58-tl-body">
          <div class="p58-tl-title">${escapeHtml(item.institution)}</div>
          <div class="p58-tl-sub">${escapeHtml(item.degree)}${item.grade ? ` · ${escapeHtml(item.grade)}` : ""}</div>
        </div>
      </div>`
    )
    .join("");

  const barSkills = skills.slice(0, 6);
  const barHtml = barSkills
    .map((skill, idx) => {
      const pct = Math.max(58, 94 - idx * 6);
      return `<div class="p58-bar-row">
        <span class="p58-bar-label">${escapeHtml(skill)}</span>
        <div class="p58-bar-track"><span class="p58-bar-fill" style="width:${pct}%"></span></div>
      </div>`;
    })
    .join("");

  const bubbleSkills = skills.length > 6 ? skills.slice(0, 5) : skills.slice(0, 5);
  const bubblesHtml = bubbleSkills.length
    ? `<div class="p58-bubbles">
        ${bubbleSkills[0] ? `<div class="p58-bubble p58-b1">${escapeHtml(bubbleSkills[0])}</div>` : ""}
        ${bubbleSkills[1] ? `<div class="p58-bubble p58-b2">${escapeHtml(bubbleSkills[1])}</div>` : ""}
        ${bubbleSkills[2] ? `<div class="p58-bubble p58-b3">${escapeHtml(bubbleSkills[2])}</div>` : ""}
        ${bubbleSkills[3] ? `<div class="p58-bubble p58-b4">${escapeHtml(bubbleSkills[3])}</div>` : ""}
        ${bubbleSkills[4] ? `<div class="p58-bubble p58-b5">${escapeHtml(bubbleSkills[4])}</div>` : ""}
      </div>`
    : "";

  const expHtml = experience
    .slice(0, 3)
    .map(
      (item) => `
      <div class="p58-tl-row">
        <div class="p58-tl-date">${escapeHtml(item.duration)}</div>
        <div class="p58-tl-dot"></div>
        <div class="p58-tl-body">
          <div class="p58-tl-title">${escapeHtml(item.title)}</div>
          <div class="p58-tl-sub">${escapeHtml(item.company)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</div>
          ${
            item.bullets?.length
              ? `<ul class="p58-bullets">${item.bullets.slice(0, 3).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
              : ""
          }
        </div>
      </div>`
    )
    .join("");

  const projHtml = projects.length
    ? projects
        .slice(0, 2)
        .map(
          (p) => `
        <div class="p58-tl-row">
          <div class="p58-tl-date">${p.technologies?.length ? escapeHtml(p.technologies[0]) : "Project"}</div>
          <div class="p58-tl-dot"></div>
          <div class="p58-tl-body">
            <div class="p58-tl-title">${escapeHtml(p.name)}</div>
            <div class="p58-tl-desc">${escapeHtml(p.description)}</div>
          </div>
        </div>`
        )
        .join("")
    : "";

  const awards = [...achievements.slice(0, 3), ...certifications.slice(0, 2)].slice(0, 4);
  const awardsHtml = awards.length
    ? awards
        .map(
          (item) => `
        <div class="p58-award-row">
          <span class="p58-award-dot"></span>
          <span class="p58-award-text">${escapeHtml(item)}</span>
        </div>`
        )
        .join("")
    : "";

  const langsHtml = languages.length
    ? `<div class="p58-langs">${languages.slice(0, 5).map((l) => `<span class="p58-lang-tag">${escapeHtml(l)}</span>`).join("")}</div>`
    : "";

  const css = `
    body.tpl-pro58 .page {
      background: #f5f5f5;
      color: #2b2b2b;
      font-family: var(--rk-font);
      font-size: 8pt;
      line-height: 1.4;
      padding: 10mm 11mm 10mm 11mm;
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .p58-header {
      display: grid;
      grid-template-columns: 34mm 1fr 56mm;
      gap: 6mm;
      align-items: center;
    }
    .p58-photo-ring {
      width: 32mm;
      height: 32mm;
      border-radius: 50%;
      padding: 1.5mm;
      border: 1.5px solid #9ca3af;
      background: #f5f5f5;
    }
    .p58-photo {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      object-fit: cover;
      display: block;
    }
    .p58-photo--monogram {
      display: flex;
      align-items: center;
      justify-content: center;
      background: ${accent};
      color: #ffffff;
      font-size: 18pt;
      font-weight: 700;
    }
    .p58-name {
      font-size: 21pt;
      font-weight: 800;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: #171717;
      padding-bottom: 1.6mm;
      border-bottom: 2.5px solid #171717;
      line-height: 1.05;
    }
    .p58-contact {
      margin-top: 2mm;
      font-size: 7.7pt;
      color: #525252;
      line-height: 1.45;
    }
    .p58-bio-box {
      padding-left: 2mm;
    }
    .p58-job {
      font-size: 9.8pt;
      font-weight: 700;
      color: #1f2937;
      padding-bottom: 1.6mm;
      border-bottom: 1.5px solid #171717;
      margin-bottom: 1.8mm;
    }
    .p58-summary-label {
      font-size: 7.2pt;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #404040;
      margin-bottom: 0.8mm;
    }
    .p58-summary {
      font-size: 7.5pt;
      color: #525252;
      line-height: 1.38;
    }
    .p58-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6mm 8mm;
      flex: 1;
    }
    .p58-col {
      display: flex;
      flex-direction: column;
      gap: 5.5mm;
    }
    .p58-h2 {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 3mm;
      font-size: 10.5pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #171717;
      margin-bottom: 3mm;
    }
    .p58-h2::after {
      content: "";
      flex: 1;
      max-width: 14mm;
      height: 1.8px;
      background: ${accent};
    }
    .p58-tl {
      display: flex;
      flex-direction: column;
      gap: 3mm;
      position: relative;
    }
    .p58-tl-row {
      display: grid;
      grid-template-columns: 20mm 4mm 1fr;
      gap: 2.2mm;
      align-items: start;
      position: relative;
    }
    .p58-tl-row::before {
      content: "";
      position: absolute;
      left: 23.6mm;
      top: 2mm;
      bottom: -3.2mm;
      width: 1px;
      background: #bdbdbd;
    }
    .p58-tl-row:last-child::before {
      bottom: 2mm;
    }
    .p58-tl-date {
      font-size: 7.4pt;
      font-weight: 700;
      color: #3f3f46;
      line-height: 1.25;
      padding-top: 0.4mm;
    }
    .p58-tl-dot {
      width: 2.2mm;
      height: 2.2mm;
      border-radius: 50%;
      background: ${accent};
      margin: 1.2mm auto 0 auto;
      position: relative;
      z-index: 1;
    }
    .p58-tl-title {
      font-size: 8.2pt;
      font-weight: 700;
      color: #171717;
      line-height: 1.22;
    }
    .p58-tl-sub {
      font-size: 7.4pt;
      color: #6b7280;
      margin-top: 0.5mm;
    }
    .p58-tl-desc {
      font-size: 7.4pt;
      color: #525252;
      margin-top: 0.6mm;
    }
    .p58-bullets {
      margin: 1mm 0 0 0;
      padding-left: 3.4mm;
      font-size: 7.3pt;
      color: #525252;
    }
    .p58-bullets li + li { margin-top: 0.6mm; }
    .p58-bars {
      display: flex;
      flex-direction: column;
      gap: 2.6mm;
    }
    .p58-bar-row {
      display: grid;
      grid-template-columns: 27mm 1fr;
      gap: 3mm;
      align-items: center;
    }
    .p58-bar-label {
      font-size: 7.9pt;
      font-weight: 700;
      color: #404040;
    }
    .p58-bar-track {
      height: 2.4mm;
      background: #dedede;
      border-radius: 999px;
      overflow: hidden;
    }
    .p58-bar-fill {
      display: block;
      height: 100%;
      background: ${accent};
      border-radius: 999px;
    }
    .p58-bubbles {
      position: relative;
      height: 54mm;
      width: 100%;
    }
    .p58-bubble {
      position: absolute;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 2mm;
      font-weight: 700;
      line-height: 1.15;
      color: #ffffff;
      word-break: break-word;
    }
    .p58-b1 {
      width: 28mm;
      height: 28mm;
      left: 22mm;
      top: 6mm;
      background: ${accent};
      font-size: 8.2pt;
      z-index: 3;
    }
    .p58-b2 {
      width: 25mm;
      height: 25mm;
      left: 4mm;
      top: 23mm;
      background: color-mix(in srgb, ${accent} 78%, #000000);
      font-size: 7.4pt;
      z-index: 4;
    }
    .p58-b3 {
      width: 23mm;
      height: 23mm;
      right: 6mm;
      top: 4mm;
      background: #8a8a8a;
      background: color-mix(in srgb, ${accent} 62%, #d4d4d4);
      font-size: 7.3pt;
      z-index: 2;
    }
    .p58-b4 {
      width: 18mm;
      height: 18mm;
      left: 6mm;
      top: 3mm;
      background: #b5b5b5;
      background: color-mix(in srgb, ${accent} 42%, #e5e5e5);
      color: #262626;
      font-size: 6.7pt;
      z-index: 1;
    }
    .p58-b5 {
      width: 19mm;
      height: 19mm;
      right: 14mm;
      bottom: 3mm;
      background: #d1d1d1;
      background: color-mix(in srgb, ${accent} 26%, #ffffff);
      color: #262626;
      font-size: 6.6pt;
      z-index: 2;
    }
    .p58-award-row {
      display: flex;
      align-items: flex-start;
      gap: 2.5mm;
      margin-bottom: 2mm;
      font-size: 7.7pt;
      color: #3f3f46;
    }
    .p58-award-dot {
      width: 2mm;
      height: 2mm;
      border-radius: 50%;
      background: ${accent};
      margin-top: 1.5mm;
      flex-shrink: 0;
    }
    .p58-langs {
      display: flex;
      flex-wrap: wrap;
      gap: 1.8mm;
    }
    .p58-lang-tag {
      padding: 0.9mm 2.6mm;
      border: 1px solid #bdbdbd;
      border-radius: 999px;
      font-size: 7.3pt;
      color: #374151;
      background: #ffffff;
    }
  `;

  const content = `
    <header class="p58-header">
      <div class="p58-photo-ring">${photoHtml}</div>
      <div>
        <h1 class="p58-name">${escapeHtml(info.name || "Your Name")}</h1>
        <div class="p58-contact">${contactLines}</div>
      </div>
      <div class="p58-bio-box">
        ${info.jobTitle ? `<div class="p58-job">${escapeHtml(info.jobTitle)}</div>` : ""}
        ${data.summary ? `<div class="p58-summary-label">Who Am I:</div><p class="p58-summary">${escapeHtml(data.summary)}</p>` : ""}
      </div>
    </header>
    <div class="p58-grid">
      <div class="p58-col">
        ${eduHtml ? `<section><h2 class="p58-h2">Education</h2><div class="p58-tl">${eduHtml}</div></section>` : ""}
        ${barHtml ? `<section><h2 class="p58-h2">Core Competencies</h2><div class="p58-bars">${barHtml}</div></section>` : ""}
        ${projHtml ? `<section><h2 class="p58-h2">Projects</h2><div class="p58-tl">${projHtml}</div></section>` : ""}
        ${langsHtml ? `<section><h2 class="p58-h2">Languages</h2>${langsHtml}</section>` : ""}
      </div>
      <div class="p58-col">
        ${expHtml ? `<section><h2 class="p58-h2">Experience</h2><div class="p58-tl">${expHtml}</div></section>` : ""}
        ${bubblesHtml ? `<section><h2 class="p58-h2">Skill Focus</h2>${bubblesHtml}</section>` : ""}
        ${awardsHtml ? `<section><h2 class="p58-h2">Awards &amp; Certs</h2>${awardsHtml}</section>` : ""}
      </div>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro58", css, content, options);
}
