import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 60 — Charcoal Banner
 * Bold full-width charcoal header with square photo, white circular-icon
 * contact strip, dark rectangular section banners, and crisp outlined bars.
 */
export function renderPro60(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#333333";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const links = info.links ?? [];
  const experience = data.experience ?? [];
  const education = data.education ?? [];
  const projects = data.projects ?? [];
  const languages = data.languages ?? [];
  const hobbies = data.hobbies ?? [];
  const achievements = data.achievements ?? [];

  const initials =
    (info.name || "YN")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase() || "YN";

  const photoHtml = info.photoUrl
    ? `<img class="p60-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Profile")}" />`
    : `<div class="p60-photo p60-photo--monogram">${escapeHtml(initials)}</div>`;

  const eduHtml = education
    .slice(0, 3)
    .map(
      (item) => `
      <article class="p60-item">
        <div class="p60-item-title">${escapeHtml(item.institution)} / ${escapeHtml(item.year)}</div>
        <div class="p60-item-sub">${escapeHtml(item.degree)}</div>
        ${item.grade ? `<p class="p60-item-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
      </article>`
    )
    .join("");

  const expHtml = experience
    .slice(0, 3)
    .map(
      (item) => `
      <article class="p60-item">
        <div class="p60-item-title">${escapeHtml(item.company || item.title)} / ${escapeHtml(item.duration)}</div>
        <div class="p60-item-sub">${escapeHtml(item.title)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</div>
        ${
          item.bullets?.length
            ? `<ul class="p60-bullets">${item.bullets.slice(0, 3).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
            : ""
        }
      </article>`
    )
    .join("");

  const projHtml = projects.length
    ? `<section class="p60-section">
        <h2 class="p60-banner-h2">Projects</h2>
        ${projects
          .slice(0, 2)
          .map(
            (p) => `
          <article class="p60-item">
            <div class="p60-item-title">${escapeHtml(p.name)}</div>
            <p class="p60-item-desc">${escapeHtml(p.description)}</p>
            ${p.technologies?.length ? `<div class="p60-item-tech">${p.technologies.slice(0, 5).map(escapeHtml).join(", ")}</div>` : ""}
          </article>`
          )
          .join("")}
      </section>`
    : "";

  const abilityBars = skills
    .slice(0, 6)
    .map((s, idx) => {
      const pct = Math.max(52, 92 - idx * 7);
      return `<div class="p60-bar-row">
        <span class="p60-bar-label">${escapeHtml(s)}</span>
        <div class="p60-bar-track"><span class="p60-bar-fill" style="width:${pct}%"></span></div>
      </div>`;
    })
    .join("");

  const rightList = languages.length ? languages.slice(0, 4) : hobbies.length ? hobbies.slice(0, 4) : achievements.slice(0, 4);
  const rightListTitle = languages.length ? "Languages" : hobbies.length ? "Interests" : "Achievements";
  const rightBars = rightList
    .map((item, idx) => {
      const pct = Math.max(46, 90 - idx * 12);
      return `<div class="p60-bar-row">
        <span class="p60-bar-label">${escapeHtml(item)}</span>
        <div class="p60-bar-track"><span class="p60-bar-fill" style="width:${pct}%"></span></div>
      </div>`;
    })
    .join("");

  const css = `
    body.tpl-pro60 .page {
      background: #ffffff;
      color: #2b2b2b;
      font-family: var(--rk-font);
      font-size: 7.9pt;
      line-height: 1.42;
      padding: 8mm 10mm 9mm 10mm;
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
    }
    .p60-hero {
      background: ${accent};
      color: #ffffff;
      display: grid;
      grid-template-columns: 1fr 37mm;
      align-items: center;
      min-height: 39mm;
      padding: 0 0 0 8mm;
    }
    .p60-name {
      font-size: 27pt;
      font-weight: 800;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      line-height: 1.04;
    }
    .p60-job {
      margin-top: 1.5mm;
      font-size: 10pt;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.85);
    }
    .p60-photo {
      width: 37mm;
      height: 39mm;
      object-fit: cover;
      display: block;
      background: #525252;
    }
    .p60-photo--monogram {
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.14);
      color: #ffffff;
      font-size: 22pt;
      font-weight: 800;
    }
    .p60-contact-strip {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr auto;
      gap: 3mm;
      align-items: center;
      border-top: 1px solid #d4d4d4;
      border-bottom: 1.5px solid #2b2b2b;
      padding: 2.8mm 0;
    }
    .p60-contact-item {
      display: flex;
      align-items: center;
      gap: 2mm;
      font-size: 7.2pt;
      color: #3f3f46;
      word-break: break-word;
    }
    .p60-cico {
      width: 6mm;
      height: 6mm;
      border-radius: 50%;
      background: ${accent};
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 7pt;
      flex-shrink: 0;
    }
    .p60-contact-pill {
      background: ${accent};
      color: #ffffff;
      font-size: 7.3pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 1.6mm 4mm;
      white-space: nowrap;
    }
    .p60-grid {
      display: grid;
      grid-template-columns: 1.08fr 0.92fr;
      gap: 8mm;
      flex: 1;
      align-items: start;
    }
    .p60-col {
      display: flex;
      flex-direction: column;
      gap: 5mm;
    }
    .p60-section {
      display: flex;
      flex-direction: column;
      gap: 2.8mm;
    }
    .p60-banner-h2 {
      background: ${accent};
      color: #ffffff;
      font-size: 9.8pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.09em;
      text-align: center;
      padding: 1.8mm 3mm;
    }
    .p60-left .p60-banner-h2 {
      max-width: 78%;
    }
    .p60-summary {
      font-size: 7.7pt;
      color: #374151;
      line-height: 1.48;
      text-align: justify;
    }
    .p60-item + .p60-item {
      margin-top: 1.2mm;
      padding-top: 2mm;
      border-top: 1px dashed #e5e7eb;
    }
    .p60-item-title {
      font-size: 8.1pt;
      font-weight: 800;
      text-transform: uppercase;
      color: #18181b;
    }
    .p60-item-sub {
      font-size: 7.8pt;
      font-weight: 600;
      color: #3f3f46;
      margin-top: 0.4mm;
    }
    .p60-item-desc {
      font-size: 7.5pt;
      color: #52525b;
      margin-top: 0.6mm;
    }
    .p60-item-tech {
      font-size: 7.2pt;
      color: ${accent};
      font-weight: 600;
      margin-top: 0.6mm;
    }
    .p60-bullets {
      margin: 0.8mm 0 0 0;
      padding-left: 3.6mm;
      font-size: 7.4pt;
      color: #52525b;
    }
    .p60-bullets li + li { margin-top: 0.6mm; }
    .p60-bars {
      display: flex;
      flex-direction: column;
      gap: 2.8mm;
      padding-top: 1mm;
    }
    .p60-bar-row {
      display: grid;
      grid-template-columns: 31mm 1fr;
      gap: 2.6mm;
      align-items: center;
    }
    .p60-bar-label {
      font-size: 7.4pt;
      font-weight: 700;
      text-transform: uppercase;
      color: #27272a;
      word-break: break-word;
    }
    .p60-bar-track {
      height: 2.6mm;
      border: 1.2px solid ${accent};
      background: #ffffff;
    }
    .p60-bar-fill {
      display: block;
      height: 100%;
      background: ${accent};
    }
    .p60-notes {
      font-size: 7.5pt;
      color: #3f3f46;
      padding-left: 3.8mm;
      margin: 0;
    }
    .p60-notes li + li { margin-top: 1mm; }
  `;

  const content = `
    <header class="p60-hero">
      <div>
        <h1 class="p60-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p60-job">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      ${photoHtml}
    </header>
    <div class="p60-contact-strip">
      <div class="p60-contact-item"><span class="p60-cico">⌂</span><span>${escapeHtml(info.address || "")}</span></div>
      <div class="p60-contact-item"><span class="p60-cico">☎</span><span>${escapeHtml(info.phone || "")}</span></div>
      <div class="p60-contact-item"><span class="p60-cico">✉</span><span>${escapeHtml(info.email || links[0] || "")}</span></div>
      <div class="p60-contact-pill">Contact</div>
    </div>
    <div class="p60-grid">
      <div class="p60-col p60-left">
        ${eduHtml ? `<section class="p60-section"><h2 class="p60-banner-h2">Education</h2>${eduHtml}</section>` : ""}
        ${expHtml ? `<section class="p60-section"><h2 class="p60-banner-h2">Experience</h2>${expHtml}</section>` : ""}
        ${projHtml}
      </div>
      <div class="p60-col">
        ${data.summary ? `<section class="p60-section"><h2 class="p60-banner-h2">About Me</h2><p class="p60-summary">${escapeHtml(data.summary)}</p></section>` : ""}
        ${abilityBars ? `<section class="p60-section"><h2 class="p60-banner-h2">Abilities</h2><div class="p60-bars">${abilityBars}</div></section>` : ""}
        ${rightBars ? `<section class="p60-section"><h2 class="p60-banner-h2">${escapeHtml(rightListTitle)}</h2><div class="p60-bars">${rightBars}</div></section>` : ""}
        ${achievements.length && languages.length ? `<section class="p60-section"><h2 class="p60-banner-h2">Highlights</h2><ul class="p60-notes">${achievements.slice(0, 3).map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul></section>` : ""}
      </div>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro60", css, content, options);
}
