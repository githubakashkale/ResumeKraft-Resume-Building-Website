import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 62 — Obsidian Cream
 * Full-height deep obsidian sidebar with overlapping cream header ribbon,
 * framed rectangular section boxes, and white slider-tick skill meters.
 */
export function renderPro62(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#3C3B38";
  const cream = "#F0ECE0";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const links = info.links ?? [];
  const experience = data.experience ?? [];
  const education = data.education ?? [];
  const projects = data.projects ?? [];
  const languages = data.languages ?? [];

  const initials =
    (info.name || "YN")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase() || "YN";

  const photoHtml = info.photoUrl
    ? `<img class="p62-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Profile")}" />`
    : `<div class="p62-photo p62-photo--monogram">${escapeHtml(initials)}</div>`;

  const contactText = [info.phone, info.email, info.address, links[0]].filter(Boolean).map(escapeHtml).join(" / ");

  const skillsHtml = skills
    .slice(0, 6)
    .map((s, idx) => {
      const pct = Math.max(54, 90 - idx * 6);
      return `<div class="p62-slider-row">
        <div class="p62-slider-label">${escapeHtml(s)}</div>
        <div class="p62-slider-line"><span class="p62-slider-tick" style="left:${pct}%"></span></div>
      </div>`;
    })
    .join("");

  const eduHtml = education
    .slice(0, 3)
    .map(
      (item) => `
      <div class="p62-side-edu">
        <div class="p62-side-edu-deg">${escapeHtml(item.degree)}</div>
        <div class="p62-side-edu-sch">${escapeHtml(item.institution)}</div>
        <div class="p62-side-edu-yr">${escapeHtml(item.year)}${item.grade ? ` · ${escapeHtml(item.grade)}` : ""}</div>
      </div>`
    )
    .join("");

  const langsHtml = languages.length
    ? `<section class="p62-side-sec">
        <div class="p62-box-title p62-box-title--light">Languages</div>
        <div class="p62-side-langs">${languages.slice(0, 4).map((l) => `<div>${escapeHtml(l)}</div>`).join("")}</div>
      </section>`
    : "";

  const expHtml = experience
    .slice(0, 3)
    .map(
      (item) => `
      <article class="p62-exp-item">
        <h3 class="p62-exp-role">${escapeHtml(item.title)}</h3>
        <div class="p62-exp-meta">${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""} / ${escapeHtml(item.duration)}</div>
        ${
          item.bullets?.length
            ? `<p class="p62-exp-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>`
            : ""
        }
      </article>`
    )
    .join("");

  const projHtml = projects.length
    ? `<section class="p62-main-sec">
        <div class="p62-box-title p62-box-title--dark">Projects</div>
        ${projects
          .slice(0, 2)
          .map(
            (p) => `
          <article class="p62-exp-item">
            <h3 class="p62-exp-role">${escapeHtml(p.name)}</h3>
            ${p.technologies?.length ? `<div class="p62-exp-meta">${p.technologies.slice(0, 5).map(escapeHtml).join(" / ")}</div>` : ""}
            <p class="p62-exp-desc">${escapeHtml(p.description)}</p>
          </article>`
          )
          .join("")}
      </section>`
    : "";

  const css = `
    body.tpl-pro62 .page {
      position: relative;
      background: #ffffff;
      color: #2f2f2d;
      font-family: var(--rk-font);
      font-size: 7.9pt;
      line-height: 1.5;
      min-height: 297mm;
    }
    .p62-cream-band {
      position: absolute;
      left: 0;
      right: 0;
      top: 14mm;
      height: 44mm;
      background: ${cream};
      z-index: 0;
    }
    .p62-grid {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: 82mm 1fr;
      min-height: 297mm;
    }
    .p62-sidebar {
      background: ${accent};
      color: #ffffff;
      padding: 13mm 11mm 10mm 11mm;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 6.5mm;
    }
    .p62-photo {
      width: 48mm;
      height: 48mm;
      border-radius: 50%;
      object-fit: cover;
      display: block;
      margin-bottom: 1mm;
    }
    .p62-photo--monogram {
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.14);
      color: #ffffff;
      font-size: 26pt;
      font-weight: 500;
      letter-spacing: 0.08em;
      border: 1.5px solid rgba(255, 255, 255, 0.45);
    }
    .p62-side-sec {
      width: 100%;
    }
    .p62-box-title {
      display: inline-block;
      padding: 1.4mm 6mm;
      font-size: 8pt;
      font-weight: 600;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      margin-bottom: 4.5mm;
    }
    .p62-box-title--light {
      border: 1.4px solid #ffffff;
      color: #ffffff;
    }
    .p62-box-title--dark {
      border: 1.4px solid #262626;
      color: #262626;
    }
    .p62-slider-row {
      margin-bottom: 3.8mm;
    }
    .p62-slider-label {
      font-size: 7.4pt;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.9);
      margin-bottom: 2.2mm;
    }
    .p62-slider-line {
      position: relative;
      height: 1.5px;
      background: rgba(255, 255, 255, 0.85);
      width: 100%;
    }
    .p62-slider-tick {
      position: absolute;
      top: 50%;
      width: 1.8px;
      height: 3.4mm;
      background: #ffffff;
      transform: translate(-50%, -50%);
    }
    .p62-side-edu + .p62-side-edu {
      margin-top: 3.8mm;
    }
    .p62-side-edu-deg {
      font-size: 7.6pt;
      font-weight: 600;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #ffffff;
    }
    .p62-side-edu-sch {
      font-size: 7.2pt;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.78);
      margin-top: 0.6mm;
    }
    .p62-side-edu-yr {
      font-size: 7pt;
      color: rgba(255, 255, 255, 0.68);
      margin-top: 0.4mm;
    }
    .p62-side-langs {
      font-size: 7.4pt;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.88);
      display: flex;
      flex-direction: column;
      gap: 1.6mm;
    }
    .p62-main {
      padding: 23mm 11mm 10mm 11mm;
      display: flex;
      flex-direction: column;
      gap: 7mm;
    }
    .p62-header {
      text-align: center;
      margin-bottom: 5mm;
    }
    .p62-name {
      font-size: 23pt;
      font-weight: 400;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      color: #1f1f1d;
      line-height: 1.15;
    }
    .p62-name-rule {
      width: 58%;
      height: 1.6px;
      background: #2f2f2d;
      margin: 2.6mm auto;
    }
    .p62-contact {
      font-size: 7.6pt;
      color: #3f3f3c;
      letter-spacing: 0.04em;
      word-break: break-word;
    }
    .p62-job {
      font-size: 7.5pt;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #6b675e;
      margin-top: 1.2mm;
    }
    .p62-main-sec {
      text-align: center;
    }
    .p62-summary {
      text-align: left;
      font-size: 7.9pt;
      color: #3f3f3c;
      line-height: 1.56;
    }
    .p62-exp-item + .p62-exp-item {
      margin-top: 4.2mm;
    }
    .p62-exp-role {
      font-size: 8.2pt;
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: #262626;
    }
    .p62-exp-meta {
      font-size: 7.8pt;
      font-style: italic;
      color: #57534e;
      margin: 1mm 0 1.4mm 0;
    }
    .p62-exp-desc {
      text-align: left;
      font-size: 7.8pt;
      color: #3f3f3c;
      line-height: 1.52;
    }
  `;

  const content = `
    <div class="p62-cream-band"></div>
    <div class="p62-grid">
      <aside class="p62-sidebar">
        ${photoHtml}
        ${skillsHtml ? `<section class="p62-side-sec"><div class="p62-box-title p62-box-title--light">Skills</div>${skillsHtml}</section>` : ""}
        ${eduHtml ? `<section class="p62-side-sec"><div class="p62-box-title p62-box-title--light">Education</div>${eduHtml}</section>` : ""}
        ${langsHtml}
      </aside>
      <main class="p62-main">
        <header class="p62-header">
          <h1 class="p62-name">${escapeHtml(info.name || "Your Name")}</h1>
          <div class="p62-name-rule"></div>
          ${contactText ? `<div class="p62-contact">${contactText}</div>` : ""}
          ${info.jobTitle ? `<div class="p62-job">${escapeHtml(info.jobTitle)}</div>` : ""}
        </header>
        ${data.summary ? `<section class="p62-main-sec"><div class="p62-box-title p62-box-title--dark">Profile</div><p class="p62-summary">${escapeHtml(data.summary)}</p></section>` : ""}
        ${expHtml ? `<section class="p62-main-sec"><div class="p62-box-title p62-box-title--dark">Experience</div>${expHtml}</section>` : ""}
        ${projHtml}
      </main>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro62", css, content, options);
}
