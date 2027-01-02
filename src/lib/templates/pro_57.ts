import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 57 — Mint Terracotta
 * Crisp white header with square photo, terracotta serif name, folded sage-mint
 * ribbon section banners, soft mint left sidebar, and clean work timeline.
 */
export function renderPro57(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#6FB98F";
  const secondary = "#BE6B44";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const links = info.links ?? [];
  const experience = data.experience ?? [];
  const education = data.education ?? [];
  const projects = data.projects ?? [];
  const languages = data.languages ?? [];
  const certifications = data.certifications ?? [];
  const achievements = data.achievements ?? [];
  const hobbies = data.hobbies ?? [];

  const initials =
    (info.name || "YN")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase() || "YN";

  const photoHtml = info.photoUrl
    ? `<img class="p57-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Profile")}" />`
    : `<div class="p57-photo p57-photo--monogram">${escapeHtml(initials)}</div>`;

  const contactRows = [
    info.phone ? `<div>${escapeHtml(info.phone)}</div>` : "",
    info.email ? `<div>${escapeHtml(info.email)}</div>` : "",
    info.address ? `<div>${escapeHtml(info.address)}</div>` : "",
    links.length ? `<div>${escapeHtml(links[0])}</div>` : "",
  ]
    .filter(Boolean)
    .join("");

  const eduHtml = education
    .slice(0, 3)
    .map(
      (item) => `
      <article class="p57-edu-item">
        <div class="p57-edu-year">${escapeHtml(item.year)}</div>
        <div class="p57-edu-degree">${escapeHtml(item.degree)}</div>
        <div class="p57-edu-school">${escapeHtml(item.institution)}</div>
        ${item.grade ? `<div class="p57-edu-grade">${escapeHtml(item.grade)}</div>` : ""}
      </article>`
    )
    .join("");

  const relatedItems = [
    ...certifications.slice(0, 3),
    ...achievements.slice(0, 2),
  ].slice(0, 5);

  const relatedHtml = relatedItems.length
    ? `<ul class="p57-side-list">${relatedItems.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
    : hobbies.length
      ? `<ul class="p57-side-list">${hobbies.slice(0, 5).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
      : "";

  const relatedTitle = certifications.length
    ? "Certifications"
    : achievements.length
      ? "Highlights"
      : "Interests";

  const skillsHtml = skills.length
    ? `<ul class="p57-side-list p57-side-list--tight">${skills.slice(0, 10).map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>`
    : "";

  const langsHtml = languages.length
    ? `<div class="p57-lang-row">${languages.slice(0, 4).map((l) => `<span class="p57-lang-pill">${escapeHtml(l)}</span>`).join("")}</div>`
    : "";

  const expHtml = experience
    .slice(0, 3)
    .map(
      (item) => `
      <article class="p57-exp-item">
        <div class="p57-exp-date">${escapeHtml(item.duration)}</div>
        <h3 class="p57-exp-company">${escapeHtml(item.company || item.title)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</h3>
        <div class="p57-exp-role">${escapeHtml(item.title)}</div>
        ${
          item.bullets?.length
            ? `<ul class="p57-bullets">${item.bullets.slice(0, 4).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
            : ""
        }
      </article>`
    )
    .join("");

  const projHtml = projects.length
    ? `<section class="p57-section">
        <div class="p57-ribbon-wrap">
          <h2 class="p57-ribbon"><span>Projects</span></h2>
        </div>
        <div class="p57-proj-list">
          ${projects
            .slice(0, 2)
            .map(
              (p) => `
            <article class="p57-proj-item">
              <div class="p57-proj-head">
                <strong>${escapeHtml(p.name)}</strong>
                ${p.link ? `<span class="p57-proj-link">${escapeHtml(p.link)}</span>` : ""}
              </div>
              <p class="p57-proj-desc">${escapeHtml(p.description)}</p>
              ${p.technologies?.length ? `<div class="p57-proj-tech">${p.technologies.slice(0, 5).map(escapeHtml).join(" · ")}</div>` : ""}
            </article>`
            )
            .join("")}
        </div>
      </section>`
    : "";

  const css = `
    body.tpl-pro57 .page {
      display: flex;
      flex-direction: column;
      background: #ffffff;
      color: #2c2f2d;
      font-family: Georgia, "Times New Roman", serif;
      font-size: 8.1pt;
      line-height: 1.42;
      padding: 8mm 10mm 9mm 10mm;
    }
    .p57-header {
      display: grid;
      grid-template-columns: 33mm 1fr auto;
      gap: 6mm;
      align-items: center;
      padding-bottom: 4.5mm;
      border-bottom: 1.8px solid ${accent};
      margin-bottom: 5mm;
    }
    .p57-photo {
      width: 33mm;
      height: 30mm;
      object-fit: cover;
      display: block;
      border-radius: 1px;
      background: #e5e7eb;
    }
    .p57-photo--monogram {
      display: flex;
      align-items: center;
      justify-content: center;
      background: ${accent};
      color: #ffffff;
      font-size: 20pt;
      font-weight: 700;
      letter-spacing: 0.06em;
    }
    .p57-name {
      font-size: 24pt;
      font-weight: 700;
      letter-spacing: 0.04em;
      color: ${secondary};
      line-height: 1.06;
      text-transform: uppercase;
    }
    .p57-job {
      margin-top: 1.5mm;
      font-size: 11.5pt;
      font-weight: 700;
      color: #1f2421;
      letter-spacing: 0.01em;
    }
    .p57-contact {
      text-align: right;
      font-size: 7.8pt;
      line-height: 1.65;
      color: #4b5563;
      max-width: 58mm;
      word-break: break-word;
    }
    .p57-body {
      display: grid;
      grid-template-columns: 60mm 1fr;
      gap: 7mm;
      flex: 1;
      align-items: start;
    }
    .p57-sidebar {
      background: #ddecd9;
      background: color-mix(in srgb, ${accent} 19%, #ffffff);
      padding: 4mm 4.5mm 6mm 4.5mm;
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
      min-height: 230mm;
    }
    .p57-main {
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
      padding-top: 1mm;
    }
    .p57-section {
      display: flex;
      flex-direction: column;
      gap: 2.2mm;
    }
    .p57-ribbon-wrap {
      position: relative;
      margin-bottom: 1mm;
    }
    .p57-ribbon {
      display: block;
      background: ${accent};
      color: #ffffff;
      font-size: 9.8pt;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 2mm 4mm;
      margin-left: -4.5mm;
      margin-right: -4.5mm;
      position: relative;
    }
    .p57-ribbon::after {
      content: "";
      position: absolute;
      right: 0;
      bottom: -2.2mm;
      width: 0;
      height: 0;
      border-top: 2.2mm solid #4b7d61;
      border-right: 3mm solid transparent;
      border-top-color: color-mix(in srgb, ${accent} 65%, #111827);
    }
    .p57-main .p57-ribbon {
      margin-left: -2mm;
      margin-right: 0;
      padding-left: 4.5mm;
    }
    .p57-summary {
      font-size: 8pt;
      line-height: 1.48;
      color: #374151;
    }
    .p57-edu-item + .p57-edu-item {
      margin-top: 2.4mm;
    }
    .p57-edu-year {
      font-size: 7.8pt;
      font-weight: 700;
      color: #4f7d60;
      color: color-mix(in srgb, ${accent} 70%, #1f2937);
    }
    .p57-edu-degree {
      font-weight: 700;
      font-size: 8pt;
      color: #1f2421;
      margin-top: 0.4mm;
    }
    .p57-edu-school {
      font-size: 7.6pt;
      color: #374151;
    }
    .p57-edu-grade {
      font-size: 7.3pt;
      color: #4b5563;
      font-style: italic;
    }
    .p57-side-list {
      list-style: none;
      padding: 0;
      margin: 0;
      font-size: 7.7pt;
      color: #252b27;
    }
    .p57-side-list li {
      padding: 0.8mm 0;
      border-bottom: 1px solid rgba(0, 0, 0, 0.05);
    }
    .p57-side-list li:last-child { border-bottom: none; }
    .p57-side-list--tight li { padding: 0.65mm 0; }
    .p57-lang-row {
      display: flex;
      flex-wrap: wrap;
      gap: 1.5mm;
    }
    .p57-lang-pill {
      font-size: 7.3pt;
      padding: 0.7mm 2.2mm;
      border: 1px solid ${accent};
      background: #ffffff;
      color: #2c2f2d;
      border-radius: 2px;
    }
    .p57-exp-item {
      padding-bottom: 2.8mm;
      border-bottom: 1px solid #e5e7eb;
    }
    .p57-exp-item:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }
    .p57-exp-date {
      font-size: 7.8pt;
      color: #6b9e80;
      color: color-mix(in srgb, ${accent} 78%, #374151);
      font-weight: 600;
    }
    .p57-exp-company {
      font-size: 9pt;
      font-weight: 700;
      color: ${secondary};
      text-transform: uppercase;
      letter-spacing: 0.03em;
      margin-top: 0.8mm;
    }
    .p57-exp-role {
      font-size: 8.3pt;
      font-weight: 700;
      color: #548c6b;
      color: color-mix(in srgb, ${accent} 76%, #1f2937);
      margin-top: 0.5mm;
      margin-bottom: 1.2mm;
    }
    .p57-bullets {
      margin: 0;
      padding-left: 4mm;
      list-style: square;
      font-size: 7.9pt;
      color: #2f3532;
    }
    .p57-bullets li + li {
      margin-top: 0.8mm;
    }
    .p57-proj-list {
      display: flex;
      flex-direction: column;
      gap: 2.4mm;
    }
    .p57-proj-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 3mm;
      font-size: 8.3pt;
      color: ${secondary};
    }
    .p57-proj-link {
      font-size: 7.2pt;
      color: #6b7280;
    }
    .p57-proj-desc {
      font-size: 7.8pt;
      color: #374151;
      margin-top: 0.5mm;
    }
    .p57-proj-tech {
      font-size: 7.3pt;
      color: #548c6b;
      color: color-mix(in srgb, ${accent} 74%, #1f2937);
      margin-top: 0.5mm;
      font-style: italic;
    }
  `;

  const content = `
    <header class="p57-header">
      ${photoHtml}
      <div>
        <h1 class="p57-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p57-job">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      <div class="p57-contact">${contactRows}</div>
    </header>
    <div class="p57-body">
      <aside class="p57-sidebar">
        ${eduHtml ? `<section class="p57-section"><div class="p57-ribbon-wrap"><h2 class="p57-ribbon"><span>Education</span></h2></div>${eduHtml}</section>` : ""}
        ${relatedHtml ? `<section class="p57-section"><div class="p57-ribbon-wrap"><h2 class="p57-ribbon"><span>${escapeHtml(relatedTitle)}</span></h2></div>${relatedHtml}</section>` : ""}
        ${skillsHtml ? `<section class="p57-section"><div class="p57-ribbon-wrap"><h2 class="p57-ribbon"><span>Skills</span></h2></div>${skillsHtml}</section>` : ""}
        ${langsHtml ? `<section class="p57-section"><div class="p57-ribbon-wrap"><h2 class="p57-ribbon"><span>Languages</span></h2></div>${langsHtml}</section>` : ""}
      </aside>
      <main class="p57-main">
        ${data.summary ? `<section class="p57-section"><div class="p57-ribbon-wrap"><h2 class="p57-ribbon"><span>Profile</span></h2></div><p class="p57-summary">${escapeHtml(data.summary)}</p></section>` : ""}
        ${expHtml ? `<section class="p57-section"><div class="p57-ribbon-wrap"><h2 class="p57-ribbon"><span>Work</span></h2></div>${expHtml}</section>` : ""}
        ${projHtml}
      </main>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro57", css, content, options);
}
