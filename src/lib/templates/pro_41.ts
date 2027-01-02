import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 41 — Noir Headline
 * Stark editorial monochrome Swiss-zine layout with a top-right black CV badge,
 * bold heavy display headers, crisp vertical rule-separated 3-column upper grid,
 * and clean 2-column employment & projects sections.
 */
export function renderPro41(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#111111";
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
    ? `<img class="p41-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p41-mono">${escapeHtml(initials)}</div>`;

  const expList = data.experience ?? [];
  const eduList = data.education ?? [];
  const projList = data.projects ?? [];
  const certList = data.certifications ?? [];
  const langList = data.languages ?? [];
  const hobbyList = data.hobbies ?? [];
  const links = info.links ?? [];

  const contactItems = [
    links[0] ? `<span><strong>↗</strong> ${escapeHtml(links[0])}</span>` : "",
    info.phone ? `<span><strong>☎</strong> ${escapeHtml(info.phone)}</span>` : "",
    info.email ? `<span><strong>✉</strong> ${escapeHtml(info.email)}</span>` : "",
    info.address ? `<span><strong>⌖</strong> ${escapeHtml(info.address)}</span>` : "",
  ].filter(Boolean).join("");

  const eduHtml = eduList.slice(0, 3).map((item) => `
    <div class="p41-block">
      <div class="p41-strong">${escapeHtml(item.year)} | ${escapeHtml(item.degree)}</div>
      <div class="p41-text">${escapeHtml(item.institution)}${item.grade ? ` — Grade: ${escapeHtml(item.grade)}` : ""}</div>
    </div>
  `).join("");

  const midTitle = hobbyList.length ? "Interests" : langList.length ? "Languages" : "Certifications";
  const midItems = (hobbyList.length ? hobbyList : langList.length ? langList : certList).slice(0, 5);
  const midHtml = midItems.map((item) => `<div class="p41-list-line">${escapeHtml(item)}</div>`).join("");

  const skillHtml = skills.slice(0, 7).map((s) => `<div class="p41-list-line">${escapeHtml(s)}</div>`).join("");

  const empHtml = expList.slice(0, 4).map((item) => `
    <article class="p41-emp-item">
      <div class="p41-strong">${escapeHtml(item.duration)} | ${escapeHtml(item.title)} – ${escapeHtml(item.company)}</div>
      ${item.bullets?.length
        ? `<p class="p41-text">${item.bullets.slice(0, 2).map(escapeHtml).join(" ")}</p>`
        : ""}
    </article>
  `).join("");

  const projHtml = projList.slice(0, 2).map((p) => `
    <article class="p41-emp-item">
      <div class="p41-strong">${escapeHtml(p.name)}</div>
      <p class="p41-text">${escapeHtml(p.description)}</p>
      ${p.technologies?.length ? `<div class="p41-tech">${p.technologies.map(escapeHtml).join(" · ")}</div>` : ""}
    </article>
  `).join("");

  const css = `
    body.tpl-pro41 .page {
      background: #ffffff;
      color: #262626;
      font-family: var(--rk-font);
      padding: 0 12mm 10mm;
      display: flex;
      flex-direction: column;
      position: relative;
    }
    .p41-tab-row {
      display: flex;
      justify-content: flex-end;
      margin-bottom: 5mm;
    }
    .p41-cv-tab {
      background: ${accent};
      color: #ffffff;
      font-size: 11.5pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      padding: 4mm 6.5mm;
      text-transform: uppercase;
    }
    .p41-hero {
      display: grid;
      grid-template-columns: 38mm 1fr;
      gap: 7mm;
      align-items: start;
      margin-bottom: 7mm;
    }
    .p41-photo-box {
      width: 38mm;
      height: 46mm;
      background: #e5e7eb;
      overflow: hidden;
    }
    .p41-photo {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      filter: grayscale(100%);
    }
    .p41-mono {
      width: 100%;
      height: 100%;
      background: ${accent};
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 28pt;
      font-weight: 900;
    }
    .p41-role {
      font-size: 10pt;
      font-weight: 600;
      color: #111111;
      margin-bottom: 2.2mm;
    }
    .p41-name {
      font-size: 28pt;
      font-weight: 900;
      letter-spacing: -0.02em;
      color: ${accent};
      line-height: 1.05;
      margin-bottom: 2.5mm;
    }
    .p41-obj-label {
      font-size: 8.2pt;
      font-weight: 800;
      color: #111111;
      margin-bottom: 1.2mm;
    }
    .p41-summary {
      font-size: 8.1pt;
      line-height: 1.5;
      color: #4b5563;
    }
    .p41-h2 {
      font-size: 13pt;
      font-weight: 900;
      color: ${accent};
      letter-spacing: -0.01em;
      padding-bottom: 1.6mm;
      border-bottom: 0.9pt solid #9ca3af;
      margin-bottom: 3mm;
    }
    .p41-contact-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 2mm 6mm;
      font-size: 8.2pt;
      color: #262626;
      padding: 0 2mm;
      margin-bottom: 7mm;
    }
    .p41-contact-bar span {
      border-left: 0.9pt solid #525252;
      padding-left: 2.5mm;
    }
    .p41-grid-3 {
      display: grid;
      grid-template-columns: 1.12fr 0.94fr 0.94fr;
      gap: 6mm;
      margin-bottom: 7mm;
    }
    .p41-col-body {
      border-left: 0.9pt solid #737373;
      padding-left: 3mm;
    }
    .p41-block {
      margin-bottom: 2.8mm;
    }
    .p41-block:last-child { margin-bottom: 0; }
    .p41-strong {
      font-size: 7.9pt;
      font-weight: 800;
      color: #111111;
      text-transform: uppercase;
      line-height: 1.3;
      margin-bottom: 0.6mm;
    }
    .p41-text {
      font-size: 7.65pt;
      line-height: 1.46;
      color: #4b5563;
    }
    .p41-list-line {
      font-size: 7.75pt;
      line-height: 1.55;
      color: #262626;
      margin-bottom: 1.2mm;
    }
    .p41-grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4.5mm 7mm;
      margin-bottom: 6mm;
    }
    .p41-emp-item {
      border-left: 0.9pt solid #737373;
      padding-left: 3mm;
    }
    .p41-tech {
      margin-top: 0.8mm;
      font-size: 7.2pt;
      font-weight: 700;
      color: ${accent};
    }
  `;

  const content = `
    <div class="p41-tab-row"><div class="p41-cv-tab">CV / RESUME</div></div>
    <header class="p41-hero">
      <div class="p41-photo-box">${avatarHtml}</div>
      <div>
        ${info.jobTitle ? `<div class="p41-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        <h1 class="p41-name">${escapeHtml(nameText)}</h1>
        ${data.summary ? `<div class="p41-obj-label">Objective</div><p class="p41-summary">${escapeHtml(data.summary)}</p>` : ""}
      </div>
    </header>
    ${contactItems ? `
      <section>
        <h2 class="p41-h2">Contact</h2>
        <div class="p41-contact-bar">${contactItems}</div>
      </section>` : ""}
    <div class="p41-grid-3">
      <section>
        <h2 class="p41-h2">Education</h2>
        <div class="p41-col-body">${eduHtml}</div>
      </section>
      <section>
        <h2 class="p41-h2">${escapeHtml(midTitle)}</h2>
        <div class="p41-col-body">${midHtml}</div>
      </section>
      <section>
        <h2 class="p41-h2">Skills</h2>
        <div class="p41-col-body">${skillHtml}</div>
      </section>
    </div>
    ${empHtml ? `
      <section>
        <h2 class="p41-h2">Employment</h2>
        <div class="p41-grid-2">${empHtml}</div>
      </section>` : ""}
    ${projHtml ? `
      <section>
        <h2 class="p41-h2">Projects</h2>
        <div class="p41-grid-2">${projHtml}</div>
      </section>` : ""}
    ${(certList.length && (hobbyList.length || langList.length)) ? `
      <section>
        <h2 class="p41-h2">Certifications</h2>
        <div class="p41-grid-2">
          ${certList.slice(0, 4).map((c) => `<div class="p41-emp-item"><div class="p41-text">${escapeHtml(c)}</div></div>`).join("")}
        </div>
      </section>` : ""}
  `;

  return renderDocument(info.name || "Resume", "tpl-pro41", css, content, options);
}
