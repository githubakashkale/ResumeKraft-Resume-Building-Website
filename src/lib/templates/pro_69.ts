import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 69 — Graphite Pulse
 * Refined light-grey sidebar with circular photo, star-rated languages,
 * compact dark social chips, circular-icon top contact strip, arrow-badge
 * timeline entries, and bottom split dashed-meter & checkmark skills.
 */
export function renderPro69(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#4B4B4B";
  const info = data.personal_info ?? {};
  const techSkills = data.skills?.technical ?? [];
  const toolSkills = data.skills?.tools ?? [];
  const softSkills = data.skills?.soft ?? [];
  const allSkills = collectSkills(data);

  const softwareList =
    techSkills.length || toolSkills.length
      ? [...techSkills, ...toolSkills].slice(0, 6)
      : allSkills.slice(0, 6);
  const professionalList = softSkills.length
    ? softSkills.slice(0, 6)
    : allSkills.slice(softwareList.length, softwareList.length + 6);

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
    ? `<img class="p69-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Profile")}" />`
    : `<div class="p69-photo p69-photo--monogram">${escapeHtml(initials)}</div>`;

  const starsFor = (filled: number) => {
    const out = [];
    for (let i = 0; i < 5; i += 1) {
      out.push(`<span class="p69-star${i < filled ? " p69-star--on" : ""}">★</span>`);
    }
    return `<span class="p69-stars">${out.join("")}</span>`;
  };

  const langsHtml = languages
    .slice(0, 5)
    .map((l, idx) => {
      const level = idx === 0 ? 5 : idx === 1 ? 4 : 3;
      return `<div class="p69-lang-row"><span>${escapeHtml(l)}</span>${starsFor(level)}</div>`;
    })
    .join("");

  const linksHtml = links
    .slice(0, 4)
    .map(
      (l) => `<div class="p69-link-row"><span class="p69-link-chip">↗</span><span class="p69-link-txt">${escapeHtml(l)}</span></div>`
    )
    .join("");

  const eduHtml = education
    .slice(0, 3)
    .map(
      (item) => `
      <article class="p69-entry">
        <span class="p69-arrow">➜</span>
        <div>
          <div class="p69-entry-date">${escapeHtml(item.year)}</div>
          <div class="p69-entry-title">${escapeHtml(item.degree)}</div>
          <div class="p69-entry-sub">${escapeHtml(item.institution)}${item.grade ? ` — ${escapeHtml(item.grade)}` : ""}</div>
        </div>
      </article>`
    )
    .join("");

  const expHtml = experience
    .slice(0, 3)
    .map(
      (item) => `
      <article class="p69-entry">
        <span class="p69-arrow">➜</span>
        <div>
          <div class="p69-entry-date">${escapeHtml(item.duration)}</div>
          <div class="p69-entry-sub">${escapeHtml(item.company || item.title)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</div>
          <div class="p69-entry-title">${escapeHtml(item.title)}</div>
          ${
            item.bullets?.length
              ? `<p class="p69-entry-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>`
              : ""
          }
        </div>
      </article>`
    )
    .join("");

  const projHtml = projects.length
    ? `<section class="p69-main-sec">
        <h2 class="p69-main-h2">Projects</h2>
        ${projects
          .slice(0, 2)
          .map(
            (p) => `<article class="p69-entry">
              <span class="p69-arrow">➜</span>
              <div>
                <div class="p69-entry-title">${escapeHtml(p.name)}</div>
                <p class="p69-entry-desc">${escapeHtml(p.description)}</p>
                ${p.technologies?.length ? `<div class="p69-entry-tech">${p.technologies.slice(0, 5).map(escapeHtml).join(" · ")}</div>` : ""}
              </div>
            </article>`
          )
          .join("")}
      </section>`
    : "";

  const segMeterFor = (filled: number) => {
    const segs = [];
    for (let i = 0; i < 12; i += 1) {
      segs.push(`<span class="p69-seg${i < filled ? " p69-seg--on" : ""}"></span>`);
    }
    return `<div class="p69-segs">${segs.join("")}</div>`;
  };

  const swHtml = softwareList
    .map((s, idx) => {
      const filled = Math.max(6, 11 - idx);
      return `<div class="p69-seg-row"><span class="p69-seg-label">${escapeHtml(s)}</span>${segMeterFor(filled)}</div>`;
    })
    .join("");

  const profHtml = professionalList
    .map((s) => `<div class="p69-check-row"><span class="p69-check">✓</span><span>${escapeHtml(s)}</span></div>`)
    .join("");

  const css = `
    body.tpl-pro69 .page {
      display: grid;
      grid-template-columns: 65mm 1fr;
      background: #ffffff;
      color: #2f2f2f;
      font-family: var(--rk-font);
      font-size: 7.9pt;
      line-height: 1.44;
      padding: 8mm 10mm 8mm 9mm;
      gap: 8mm;
      min-height: 297mm;
    }
    .p69-sidebar {
      background: #f2f2f2;
      padding: 9mm 5.5mm 6mm 5.5mm;
      display: flex;
      flex-direction: column;
      gap: 5.5mm;
    }
    .p69-identity {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }
    .p69-photo {
      width: 39mm;
      height: 39mm;
      border-radius: 50%;
      object-fit: cover;
      border: 3px solid #ffffff;
      box-shadow: 0 0 0 1px #d4d4d4;
      display: block;
      margin-bottom: 4.5mm;
    }
    .p69-photo--monogram {
      display: flex;
      align-items: center;
      justify-content: center;
      background: ${accent};
      color: #ffffff;
      font-size: 21pt;
      font-weight: 700;
      letter-spacing: 0.06em;
    }
    .p69-name {
      font-size: 16.5pt;
      font-weight: 800;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: #1a1a1a;
      line-height: 1.1;
    }
    .p69-job {
      font-size: 8.6pt;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #525252;
      margin-top: 1.5mm;
    }
    .p69-side-rule {
      height: 1px;
      background: #c9c9c9;
      margin: 0 2mm;
    }
    .p69-side-h2 {
      font-size: 9pt;
      font-weight: 800;
      color: #1a1a1a;
      margin-bottom: 2.6mm;
    }
    .p69-summary {
      font-size: 7.5pt;
      color: #404040;
      line-height: 1.5;
    }
    .p69-lang-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 7.6pt;
      color: #374151;
      margin-bottom: 1.8mm;
    }
    .p69-stars {
      display: inline-flex;
      gap: 0.5mm;
      font-size: 8.4pt;
    }
    .p69-star {
      color: #d4d4d4;
    }
    .p69-star--on {
      color: ${accent};
    }
    .p69-link-row {
      display: flex;
      align-items: center;
      gap: 2.2mm;
      margin-bottom: 2mm;
      font-size: 7.3pt;
      color: #374151;
    }
    .p69-link-chip {
      width: 4.5mm;
      height: 4.5mm;
      border-radius: 1mm;
      background: ${accent};
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 6.2pt;
      flex-shrink: 0;
    }
    .p69-link-txt {
      word-break: break-word;
    }
    .p69-signoff {
      margin-top: auto;
      padding-top: 5mm;
      text-align: center;
    }
    .p69-sig-name {
      font-size: 13pt;
      font-weight: 300;
      color: #262626;
      border-bottom: 1px solid #d4d4d4;
      padding-bottom: 1.2mm;
    }
    .p69-sig-job {
      font-size: 7pt;
      color: #737373;
      margin-top: 1mm;
    }
    .p69-main {
      display: flex;
      flex-direction: column;
      gap: 5.5mm;
      padding-top: 5mm;
    }
    .p69-contact-strip {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 3mm;
      padding-bottom: 5mm;
      border-bottom: 2px solid #262626;
    }
    .p69-contact-item {
      display: flex;
      align-items: center;
      gap: 2mm;
      font-size: 7.1pt;
      color: #374151;
      word-break: break-word;
    }
    .p69-cico {
      width: 6mm;
      height: 6mm;
      border-radius: 50%;
      background: ${accent};
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 6.8pt;
      flex-shrink: 0;
    }
    .p69-main-h2 {
      font-size: 9.8pt;
      font-weight: 800;
      color: #171717;
      margin-bottom: 3mm;
    }
    .p69-entry {
      display: grid;
      grid-template-columns: 6mm 1fr;
      gap: 2.2mm;
      align-items: start;
      margin-bottom: 3.4mm;
    }
    .p69-arrow {
      width: 4.2mm;
      height: 4.2mm;
      border-radius: 50%;
      background: ${accent};
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 6pt;
      margin-top: 0.6mm;
    }
    .p69-entry-date {
      font-size: 7.5pt;
      font-weight: 700;
      color: #262626;
    }
    .p69-entry-title {
      font-size: 8.1pt;
      font-weight: 700;
      color: #1f2937;
    }
    .p69-entry-sub {
      font-size: 7.5pt;
      color: #525252;
    }
    .p69-entry-desc {
      font-size: 7.5pt;
      color: #525252;
      margin-top: 0.5mm;
      line-height: 1.42;
    }
    .p69-entry-tech {
      font-size: 7.1pt;
      color: ${accent};
      font-weight: 600;
      margin-top: 0.5mm;
    }
    .p69-skills-sec {
      margin-top: auto;
      padding-top: 4mm;
      border-top: 1.8px solid #262626;
    }
    .p69-skills-grid {
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: 6mm;
    }
    .p69-sub-label {
      font-size: 7.4pt;
      font-style: italic;
      font-weight: 600;
      color: #525252;
      margin-bottom: 2mm;
    }
    .p69-seg-row {
      display: grid;
      grid-template-columns: 28mm 1fr;
      gap: 2.5mm;
      align-items: center;
      margin-bottom: 2.2mm;
    }
    .p69-seg-label {
      font-size: 7.4pt;
      color: #262626;
    }
    .p69-segs {
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: 0.8mm;
    }
    .p69-seg {
      height: 1.4mm;
      background: #e5e7eb;
    }
    .p69-seg--on {
      background: ${accent};
    }
    .p69-check-row {
      display: flex;
      align-items: center;
      gap: 2mm;
      font-size: 7.4pt;
      color: #262626;
      margin-bottom: 2mm;
    }
    .p69-check {
      width: 3.6mm;
      height: 3.6mm;
      border-radius: 50%;
      background: ${accent};
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 6pt;
      flex-shrink: 0;
    }
  `;

  const content = `
    <aside class="p69-sidebar">
      <div class="p69-identity">
        ${photoHtml}
        <h1 class="p69-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p69-job">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      <div class="p69-side-rule"></div>
      ${data.summary ? `<section><h2 class="p69-side-h2">About Me</h2><p class="p69-summary">${escapeHtml(data.summary)}</p></section>` : ""}
      ${langsHtml ? `<section><h2 class="p69-side-h2">Language</h2>${langsHtml}</section>` : ""}
      ${linksHtml ? `<section><h2 class="p69-side-h2">Follow Me</h2>${linksHtml}</section>` : ""}
      <div class="p69-signoff">
        <div class="p69-sig-name">${escapeHtml(info.name || "Your Name")}</div>
        ${info.jobTitle ? `<div class="p69-sig-job">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
    </aside>
    <main class="p69-main">
      <div class="p69-contact-strip">
        <div class="p69-contact-item"><span class="p69-cico">☎</span><span>${escapeHtml(info.phone || "")}</span></div>
        <div class="p69-contact-item"><span class="p69-cico">✉</span><span>${escapeHtml(info.email || "")}</span></div>
        <div class="p69-contact-item"><span class="p69-cico">⌂</span><span>${escapeHtml(info.address || "")}</span></div>
      </div>
      ${eduHtml ? `<section class="p69-main-sec"><h2 class="p69-main-h2">Education</h2>${eduHtml}</section>` : ""}
      ${expHtml ? `<section class="p69-main-sec"><h2 class="p69-main-h2">Experience</h2>${expHtml}</section>` : ""}
      ${projHtml}
      ${swHtml || profHtml ? `<section class="p69-skills-sec"><h2 class="p69-main-h2">Skills</h2><div class="p69-skills-grid">${swHtml ? `<div><div class="p69-sub-label">Software Skills</div>${swHtml}</div>` : ""}${profHtml ? `<div><div class="p69-sub-label">Professional Skills</div>${profHtml}</div>` : ""}</div></section>` : ""}
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro69", css, content, options);
}
