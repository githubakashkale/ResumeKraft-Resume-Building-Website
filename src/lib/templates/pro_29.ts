import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 29 — Velvet Rose
 * Dark low-poly charcoal canvas, centered circular portrait, magenta-rose accents,
 * symmetric central axis divider, and bottom circular-icon contact strip.
 */
export function renderPro29(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#E91E63";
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
    ? `<img class="p29-avatar-img" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p29-avatar-mono">${escapeHtml(initials)}</div>`;

  const expList = data.experience ?? [];
  const eduList = data.education ?? [];
  const projList = data.projects ?? [];
  const langList = data.languages ?? [];
  const certList = data.certifications ?? [];
  const achList = data.achievements ?? [];
  const links = info.links ?? [];

  const leftExpHtml = expList.slice(0, 3).map((item) => `
    <article class="p29-entry p29-right">
      <div class="p29-entry-head">
        <span class="p29-accent">${escapeHtml(item.company || item.title)}</span>${item.title && item.company ? ` <span class="p29-sep">|</span> <span class="p29-accent">${escapeHtml(item.title)}</span>` : ""}
        <span class="p29-date">${escapeHtml(item.duration)}</span>
      </div>
      ${item.bullets?.length
        ? `<p class="p29-body">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>`
        : ""}
    </article>
  `).join("");

  const rightEduHtml = eduList.slice(0, 3).map((item) => `
    <article class="p29-entry p29-left">
      <div class="p29-entry-head">
        <span class="p29-date">${escapeHtml(item.year)}</span>
        <span class="p29-accent">${escapeHtml(item.institution)}</span>${item.degree ? ` <span class="p29-sep">|</span> <span class="p29-accent">${escapeHtml(item.degree)}</span>` : ""}
      </div>
      ${item.grade ? `<p class="p29-body">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const rightProjHtml = projList.slice(0, 2).map((item) => `
    <article class="p29-entry p29-left">
      <div class="p29-entry-head">
        <span class="p29-accent">${escapeHtml(item.name)}</span>
      </div>
      <p class="p29-body">${escapeHtml(item.description)}</p>
      ${item.technologies?.length ? `<p class="p29-tech">${item.technologies.map(escapeHtml).join(" • ")}</p>` : ""}
    </article>
  `).join("");

  const leftLangHtml = langList.length
    ? langList.slice(0, 5).map((lang) => `<div class="p29-tag-row">${escapeHtml(lang)}</div>`).join("")
    : "";

  const rightSkillHtml = skills.length
    ? skills.slice(0, 10).map((skill) => `<span class="p29-skill-item">${escapeHtml(skill)}</span>`).join("")
    : "";

  const extraItems = certList.concat(achList).slice(0, 3);
  const leftExtraHtml = extraItems.length
    ? `<section class="p29-sec">
        <h2 class="p29-h2 p29-right">${certList.length ? "CERTIFICATIONS" : "ACHIEVEMENTS"}</h2>
        ${extraItems.map((item) => `<div class="p29-subrow p29-right">${escapeHtml(item)}</div>`).join("")}
      </section>`
    : "";

  const footItems = [
    info.phone ? { label: "Mobile", value: info.phone, icon: "☎" } : null,
    info.email ? { label: "E-mail", value: info.email, icon: "✉" } : null,
    info.address ? { label: "Living place", value: info.address, icon: "⌖" } : null,
    !info.address && links.length ? { label: "Website", value: links[0], icon: "↗" } : null,
  ].filter((item): item is { label: string; value: string; icon: string } => Boolean(item));

  const footHtml = footItems.slice(0, 3).map((item) => `
    <div class="p29-foot-item">
      <span class="p29-foot-icon">${item.icon}</span>
      <div>
        <div class="p29-foot-label">${escapeHtml(item.label)}:</div>
        <div class="p29-foot-val">${escapeHtml(item.value)}</div>
      </div>
    </div>
  `).join("");

  const css = `
    body.tpl-pro29 .page {
      display: flex;
      flex-direction: column;
      background:
        linear-gradient(128deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.03) 34%, transparent 34.2%),
        linear-gradient(232deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.025) 28%, transparent 28.2%),
        linear-gradient(58deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.28) 46%, transparent 46.2%),
        #191a1e;
      color: #d6d9df;
      font-family: var(--rk-font);
      padding: 11mm 14mm 9mm;
      position: relative;
    }
    .p29-header {
      text-align: center;
      margin-bottom: 7mm;
    }
    .p29-avatar-ring {
      width: 27mm;
      height: 27mm;
      border-radius: 50%;
      margin: 0 auto 3.5mm;
      padding: 1.1mm;
      border: 1px solid rgba(255,255,255,0.55);
      background: #24262b;
    }
    .p29-avatar-img {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      object-fit: cover;
      display: block;
      filter: grayscale(100%);
    }
    .p29-avatar-mono {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: linear-gradient(135deg, #2d3038, #1c1d22);
      color: ${accent};
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16pt;
      font-weight: 800;
      letter-spacing: 0.06em;
    }
    .p29-name {
      font-size: 20pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: ${accent};
      line-height: 1.15;
    }
    .p29-role {
      margin-top: 1.5mm;
      font-size: 8.6pt;
      font-weight: 600;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #f3f4f6;
    }
    .p29-grid {
      flex: 1;
      display: grid;
      grid-template-columns: 1fr 1fr;
      position: relative;
      padding-bottom: 4mm;
    }
    .p29-grid::before {
      content: "";
      position: absolute;
      left: 50%;
      top: 0;
      bottom: 0;
      width: 1px;
      background: rgba(255,255,255,0.34);
      transform: translateX(-0.5px);
    }
    .p29-col-left {
      padding-right: 7mm;
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .p29-col-right {
      padding-left: 7mm;
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .p29-h2 {
      font-size: 12pt;
      font-weight: 700;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: #f9fafb;
      margin-bottom: 3mm;
    }
    .p29-right { text-align: right; }
    .p29-left { text-align: left; }
    .p29-summary {
      font-size: 8.1pt;
      line-height: 1.55;
      color: #c2c6ce;
      text-align: right;
    }
    .p29-entry {
      margin-bottom: 3.6mm;
    }
    .p29-entry:last-child { margin-bottom: 0; }
    .p29-entry-head {
      font-size: 8pt;
      font-weight: 700;
      line-height: 1.35;
      margin-bottom: 1.2mm;
      color: #f3f4f6;
    }
    .p29-accent { color: ${accent}; }
    .p29-sep { color: rgba(255,255,255,0.45); }
    .p29-date {
      color: #f3f4f6;
      font-weight: 700;
      margin: 0 1.4mm;
      font-size: 7.4pt;
    }
    .p29-body {
      font-size: 7.75pt;
      line-height: 1.5;
      color: #b7bcc6;
    }
    .p29-tech {
      margin-top: 0.8mm;
      font-size: 7.2pt;
      color: ${accent};
      opacity: 0.9;
    }
    .p29-tag-row {
      font-size: 8.1pt;
      font-weight: 700;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: ${accent};
      margin-bottom: 2.2mm;
      text-align: right;
    }
    .p29-skill-wrap {
      display: flex;
      flex-wrap: wrap;
      gap: 2mm 3mm;
    }
    .p29-skill-item {
      font-size: 7.9pt;
      font-weight: 700;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      color: ${accent};
      padding: 0.9mm 2.2mm;
      border: 1px solid rgba(255,255,255,0.14);
      border-radius: 2px;
      background: rgba(255,255,255,0.03);
    }
    .p29-subrow {
      font-size: 7.75pt;
      line-height: 1.45;
      color: #c2c6ce;
      margin-bottom: 1.4mm;
    }
    .p29-footer {
      border-top: 1px solid ${accent};
      padding-top: 4mm;
      margin-top: 2mm;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 4mm;
    }
    .p29-foot-item {
      display: flex;
      align-items: center;
      gap: 2.8mm;
    }
    .p29-foot-icon {
      width: 8mm;
      height: 8mm;
      border-radius: 50%;
      border: 1.2pt solid ${accent};
      color: ${accent};
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 9pt;
      flex-shrink: 0;
    }
    .p29-foot-label {
      font-size: 7.1pt;
      font-weight: 700;
      color: #f3f4f6;
      letter-spacing: 0.04em;
    }
    .p29-foot-val {
      font-size: 7.3pt;
      color: #b7bcc6;
      word-break: break-word;
    }
  `;

  const content = `
    <header class="p29-header">
      <div class="p29-avatar-ring">${avatarHtml}</div>
      <h1 class="p29-name">${escapeHtml(nameText)}</h1>
      ${info.jobTitle ? `<div class="p29-role">${escapeHtml(info.jobTitle)}</div>` : ""}
    </header>
    <div class="p29-grid">
      <div class="p29-col-left">
        ${data.summary ? `
          <section class="p29-sec">
            <h2 class="p29-h2 p29-right">PROFILE</h2>
            <p class="p29-summary">${escapeHtml(data.summary)}</p>
          </section>` : ""}
        ${leftExpHtml ? `
          <section class="p29-sec">
            <h2 class="p29-h2 p29-right">WORK EXPERIENCE</h2>
            ${leftExpHtml}
          </section>` : ""}
        ${leftLangHtml ? `
          <section class="p29-sec">
            <h2 class="p29-h2 p29-right">LANGUAGES</h2>
            ${leftLangHtml}
          </section>` : ""}
        ${leftExtraHtml}
      </div>
      <div class="p29-col-right">
        ${rightEduHtml ? `
          <section class="p29-sec">
            <h2 class="p29-h2 p29-left">EDUCATION</h2>
            ${rightEduHtml}
          </section>` : ""}
        ${rightProjHtml ? `
          <section class="p29-sec">
            <h2 class="p29-h2 p29-left">KEY PROJECTS</h2>
            ${rightProjHtml}
          </section>` : ""}
        ${rightSkillHtml ? `
          <section class="p29-sec">
            <h2 class="p29-h2 p29-left">SKILLS</h2>
            <div class="p29-skill-wrap">${rightSkillHtml}</div>
          </section>` : ""}
      </div>
    </div>
    ${footHtml ? `<footer class="p29-footer">${footHtml}</footer>` : ""}
  `;

  return renderDocument(info.name || "Resume", "tpl-pro29", css, content, options);
}
