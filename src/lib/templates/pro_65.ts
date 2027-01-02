import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 65 — Monarch Minimal
 * High-ATS editorial monochrome layout crowned with a delicate geometric
 * emblem, hairline contact bar, centered About Me band, and asymmetric
 * vertical-divided columns.
 */
export function renderPro65(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#1A1A1A";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const techSkills = data.skills?.technical ?? [];
  const toolSkills = data.skills?.tools ?? [];
  const softSkills = data.skills?.soft ?? [];
  const primarySkills = techSkills.length || softSkills.length ? [...softSkills, ...techSkills].slice(0, 6) : skills.slice(0, 6);
  const secondarySkills = toolSkills.length ? toolSkills.slice(0, 6) : skills.slice(6, 12);

  const experience = data.experience ?? [];
  const education = data.education ?? [];
  const projects = data.projects ?? [];
  const languages = data.languages ?? [];
  const certifications = data.certifications ?? [];
  const achievements = data.achievements ?? [];

  const eduHtml = education
    .slice(0, 3)
    .map(
      (item) => `
      <div class="p65-side-edu">
        <div class="p65-edu-deg">${escapeHtml(item.degree)}</div>
        <div class="p65-edu-sch">${escapeHtml(item.institution)}</div>
        <div class="p65-edu-yr">${escapeHtml(item.year)}${item.grade ? ` · ${escapeHtml(item.grade)}` : ""}</div>
      </div>`
    )
    .join("");

  const expHtml = experience
    .slice(0, 4)
    .map(
      (item) => `
      <article class="p65-exp-item">
        <h3 class="p65-exp-title">${escapeHtml(item.title)}</h3>
        <div class="p65-exp-meta">${escapeHtml(item.company)}${item.location ? ` / ${escapeHtml(item.location)}` : ""} / ${escapeHtml(item.duration)}</div>
        ${
          item.bullets?.length
            ? `<ul class="p65-bullets">${item.bullets.slice(0, 4).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
            : ""
        }
      </article>`
    )
    .join("");

  const projHtml = projects.length
    ? `<section class="p65-main-sec">
        <h2 class="p65-h2">Projects</h2>
        ${projects
          .slice(0, 2)
          .map(
            (p) => `
          <article class="p65-exp-item">
            <h3 class="p65-exp-title">${escapeHtml(p.name)}</h3>
            ${p.technologies?.length ? `<div class="p65-exp-meta">${p.technologies.slice(0, 5).map(escapeHtml).join(" · ")}</div>` : ""}
            <p class="p65-body">${escapeHtml(p.description)}</p>
          </article>`
          )
          .join("")}
      </section>`
    : "";

  const extraItems = [...certifications.slice(0, 2), ...achievements.slice(0, 2)].slice(0, 3);
  const extraHtml = extraItems.length
    ? `<section class="p65-main-sec">
        <h2 class="p65-h2">Certifications &amp; Honors</h2>
        <ul class="p65-bullets">${extraItems.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
      </section>`
    : "";

  const crownSvg = `<svg class="p65-crown" viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 19L3 7L12 13L20 3L28 13L37 7L35 19H5Z" stroke="${escapeHtml(accent)}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M5 21.5H35" stroke="${escapeHtml(accent)}" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="20" cy="14" r="1.8" fill="${escapeHtml(accent)}"/>
  </svg>`;

  const css = `
    body.tpl-pro65 .page {
      background: #ffffff;
      color: #2c2c2c;
      font-family: var(--rk-font);
      font-size: 8pt;
      line-height: 1.48;
      padding: 9mm 12mm 10mm 12mm;
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
    }
    .p65-header {
      text-align: center;
      padding-bottom: 3mm;
    }
    .p65-crown {
      width: 10mm;
      height: 6mm;
      display: block;
      margin: 0 auto 1.2mm auto;
    }
    .p65-job {
      font-size: 8pt;
      font-weight: 600;
      letter-spacing: 0.34em;
      text-transform: uppercase;
      color: #4b5563;
      margin-bottom: 1.2mm;
    }
    .p65-name {
      font-size: 31pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: ${accent};
      line-height: 1.02;
    }
    .p65-contact-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 4mm;
      border-top: 1px solid #d4d4d4;
      border-bottom: 1px solid #d4d4d4;
      padding: 2.8mm 0;
      font-size: 7.7pt;
      color: #525252;
      letter-spacing: 0.03em;
    }
    .p65-about {
      text-align: center;
      padding: 2mm 4mm 4.5mm 4mm;
      border-bottom: 1px solid #d4d4d4;
    }
    .p65-about .p65-h2 {
      margin-bottom: 2.4mm;
    }
    .p65-summary {
      font-size: 8pt;
      color: #404040;
      line-height: 1.54;
    }
    .p65-grid {
      display: grid;
      grid-template-columns: 60mm 1fr;
      flex: 1;
      padding-top: 2mm;
    }
    .p65-left {
      padding-right: 7mm;
      border-right: 1px solid #d4d4d4;
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .p65-right {
      padding-left: 8mm;
      display: flex;
      flex-direction: column;
      gap: 5.5mm;
    }
    .p65-h2 {
      font-size: 9.2pt;
      font-weight: 800;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: ${accent};
      margin-bottom: 3.4mm;
    }
    .p65-side-edu + .p65-side-edu {
      margin-top: 3.2mm;
    }
    .p65-edu-deg {
      font-size: 7.9pt;
      font-weight: 600;
      color: #262626;
    }
    .p65-edu-sch {
      font-size: 7.6pt;
      color: #525252;
    }
    .p65-edu-yr {
      font-size: 7.3pt;
      color: #737373;
    }
    .p65-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 2mm;
      font-size: 7.8pt;
      color: #404040;
    }
    .p65-exp-item + .p65-exp-item {
      margin-top: 4mm;
    }
    .p65-exp-title {
      font-size: 8.5pt;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #262626;
    }
    .p65-exp-meta {
      font-size: 7.7pt;
      color: #6b7280;
      margin: 0.6mm 0 1.4mm 0;
    }
    .p65-body {
      font-size: 7.8pt;
      color: #404040;
      line-height: 1.48;
    }
    .p65-bullets {
      margin: 0;
      padding-left: 3.8mm;
      font-size: 7.7pt;
      color: #404040;
    }
    .p65-bullets li + li { margin-top: 0.8mm; }
  `;

  const content = `
    <header class="p65-header">
      ${crownSvg}
      ${info.jobTitle ? `<div class="p65-job">${escapeHtml(info.jobTitle)}</div>` : ""}
      <h1 class="p65-name">${escapeHtml(info.name || "Your Name")}</h1>
    </header>
    <div class="p65-contact-bar">
      <span>${escapeHtml(info.address || "")}</span>
      <span>${escapeHtml(info.phone || "")}</span>
      <span>${escapeHtml(info.email || "")}</span>
    </div>
    ${data.summary ? `<section class="p65-about"><h2 class="p65-h2">About Me</h2><p class="p65-summary">${escapeHtml(data.summary)}</p></section>` : ""}
    <div class="p65-grid">
      <aside class="p65-left">
        ${eduHtml ? `<section><h2 class="p65-h2">Education</h2>${eduHtml}</section>` : ""}
        ${primarySkills.length ? `<section><h2 class="p65-h2">Competencies</h2><ul class="p65-list">${primarySkills.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul></section>` : ""}
        ${secondarySkills.length ? `<section><h2 class="p65-h2">Tech Skills</h2><ul class="p65-list">${secondarySkills.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul></section>` : ""}
        ${languages.length ? `<section><h2 class="p65-h2">Languages</h2><ul class="p65-list">${languages.slice(0, 4).map((l) => `<li>${escapeHtml(l)}</li>`).join("")}</ul></section>` : ""}
      </aside>
      <main class="p65-right">
        ${expHtml ? `<section class="p65-main-sec"><h2 class="p65-h2">Experience</h2>${expHtml}</section>` : ""}
        ${projHtml}
        ${extraHtml}
      </main>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro65", css, content, options);
}
