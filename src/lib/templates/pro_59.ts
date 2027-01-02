import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 59 — Crimson Sidebar
 * Full-height deep crimson sidebar with white inset frame, circular photo,
 * centered contact badges, 3-column skill bars, and SVG donut language rings.
 */
export function renderPro59(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#AC2B28";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const links = info.links ?? [];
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
    ? `<img class="p59-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Profile")}" />`
    : `<div class="p59-photo p59-photo--monogram">${escapeHtml(initials)}</div>`;

  const sideLinks = links.slice(0, 3).map((l) => `<div class="p59-side-link">${escapeHtml(l)}</div>`).join("");

  const eduHtml = education
    .slice(0, 3)
    .map(
      (item) => `
      <article class="p59-entry">
        <div class="p59-entry-head">
          <strong class="p59-entry-title">${escapeHtml(item.degree)}</strong>
          <span class="p59-entry-date">${escapeHtml(item.year)}</span>
        </div>
        <div class="p59-entry-sub">${escapeHtml(item.institution)}${item.grade ? ` — ${escapeHtml(item.grade)}` : ""}</div>
      </article>`
    )
    .join("");

  const skillItems = skills.slice(0, 6);
  const skillsHtml = skillItems
    .map((s, idx) => {
      const pct = Math.max(48, 92 - idx * 8);
      return `<div class="p59-skill-cell">
        <div class="p59-skill-name">${escapeHtml(s)}</div>
        <div class="p59-skill-track"><span class="p59-skill-fill" style="width:${pct}%"></span></div>
      </div>`;
    })
    .join("");

  const expHtml = experience
    .slice(0, 3)
    .map(
      (item) => `
      <article class="p59-entry">
        <div class="p59-entry-head">
          <strong class="p59-entry-title">${escapeHtml(item.title)} at ${escapeHtml(item.company)}</strong>
          <span class="p59-entry-date">${escapeHtml(item.duration)}</span>
        </div>
        ${
          item.bullets?.length
            ? `<p class="p59-entry-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>`
            : ""
        }
      </article>`
    )
    .join("");

  const projHtml = projects.length
    ? projects
        .slice(0, 2)
        .map(
          (p) => `
        <article class="p59-entry">
          <div class="p59-entry-head">
            <strong class="p59-entry-title">${escapeHtml(p.name)}</strong>
            ${p.link ? `<span class="p59-entry-date">${escapeHtml(p.link)}</span>` : ""}
          </div>
          <p class="p59-entry-desc">${escapeHtml(p.description)}</p>
        </article>`
        )
        .join("")
    : "";

  const langItems = languages.length ? languages.slice(0, 4) : [];
  const circumference = 150.8;
  const langsHtml = langItems
    .map((lang, idx) => {
      const pct = Math.max(50, 96 - idx * 14);
      const offset = circumference - (circumference * pct) / 100;
      return `<div class="p59-donut-item">
        <svg class="p59-donut" viewBox="0 0 60 60">
          <circle cx="30" cy="30" r="24" fill="none" stroke="#e5e7eb" stroke-width="3.2" />
          <circle cx="30" cy="30" r="24" fill="none" stroke="${accent}" stroke-width="3.2" stroke-dasharray="${circumference}" stroke-dashoffset="${offset.toFixed(1)}" transform="rotate(-90 30 30)" />
          <text x="30" y="34" text-anchor="middle" font-size="13" fill="#4b5563" font-weight="600">${pct}%</text>
        </svg>
        <div class="p59-donut-label">${escapeHtml(lang)}</div>
      </div>`;
    })
    .join("");

  const sideCerts = [...certifications.slice(0, 2), ...achievements.slice(0, 2)].slice(0, 3);
  const sideCertsHtml = sideCerts.length
    ? `<section class="p59-side-sec">
        <h2 class="p59-side-h2">Highlights</h2>
        <div class="p59-side-list">${sideCerts.map((c) => `<div>${escapeHtml(c)}</div>`).join("")}</div>
      </section>`
    : "";

  const css = `
    body.tpl-pro59 .page {
      display: grid;
      grid-template-columns: 64mm 1fr;
      background: #ffffff;
      color: #374151;
      font-family: var(--rk-font);
      font-size: 7.9pt;
      line-height: 1.42;
      min-height: 297mm;
    }
    .p59-sidebar {
      background: ${accent};
      color: #ffffff;
      padding: 4mm;
    }
    .p59-side-frame {
      border: 1px solid rgba(255, 255, 255, 0.72);
      height: 100%;
      padding: 7mm 5mm 8mm 5mm;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 5mm;
    }
    .p59-photo {
      width: 39mm;
      height: 39mm;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid rgba(255, 255, 255, 0.85);
      display: block;
    }
    .p59-photo--monogram {
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.16);
      color: #ffffff;
      font-size: 22pt;
      font-weight: 700;
      letter-spacing: 0.05em;
    }
    .p59-side-sec {
      width: 100%;
      padding-top: 4mm;
      border-top: 1px solid rgba(255, 255, 255, 0.45);
    }
    .p59-side-sec:first-of-type {
      border-top: none;
      padding-top: 0;
    }
    .p59-side-h2 {
      font-size: 11pt;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #ffffff;
      margin-bottom: 2.8mm;
    }
    .p59-side-text {
      font-size: 7.4pt;
      line-height: 1.48;
      color: rgba(255, 255, 255, 0.94);
    }
    .p59-side-link {
      font-size: 7.2pt;
      color: rgba(255, 255, 255, 0.92);
      margin-bottom: 1.6mm;
      word-break: break-word;
    }
    .p59-side-list {
      font-size: 7.3pt;
      color: rgba(255, 255, 255, 0.92);
      display: flex;
      flex-direction: column;
      gap: 1.4mm;
    }
    .p59-contact-block {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.2mm;
      margin-bottom: 3mm;
      font-size: 7.5pt;
      word-break: break-word;
    }
    .p59-ico {
      width: 7mm;
      height: 7mm;
      border-radius: 50%;
      border: 1.2px solid rgba(255, 255, 255, 0.85);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 8pt;
      margin-bottom: 0.4mm;
    }
    .p59-main {
      padding: 10mm 11mm 9mm 10mm;
      display: flex;
      flex-direction: column;
      gap: 5.2mm;
    }
    .p59-header {
      border-bottom: 2.5px solid ${accent};
      padding-bottom: 4mm;
    }
    .p59-name {
      font-size: 25pt;
      font-weight: 500;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: ${accent};
      line-height: 1.06;
    }
    .p59-job {
      margin-top: 1.2mm;
      font-size: 10.5pt;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #4b5563;
    }
    .p59-h2 {
      font-size: 9.8pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      color: #27272a;
      border-bottom: 1.2px solid ${accent};
      padding-bottom: 1mm;
      margin-bottom: 2.6mm;
    }
    .p59-entry + .p59-entry {
      margin-top: 2.6mm;
    }
    .p59-entry-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 3mm;
    }
    .p59-entry-title {
      font-size: 8.3pt;
      font-weight: 700;
      color: #1f2937;
    }
    .p59-entry-date {
      font-size: 7.4pt;
      font-weight: 600;
      color: #52525b;
      white-space: nowrap;
    }
    .p59-entry-sub {
      font-size: 7.6pt;
      color: #6b7280;
      margin-top: 0.4mm;
    }
    .p59-entry-desc {
      font-size: 7.6pt;
      color: #52525b;
      margin-top: 0.7mm;
      line-height: 1.4;
    }
    .p59-skills-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 3.4mm 6mm;
    }
    .p59-skill-name {
      font-size: 7.7pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      color: #27272a;
      margin-bottom: 1.2mm;
    }
    .p59-skill-track {
      height: 1.9mm;
      background: #c7c7c7;
      position: relative;
    }
    .p59-skill-fill {
      display: block;
      height: 100%;
      background: ${accent};
    }
    .p59-donuts {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 4mm;
      padding-top: 1mm;
    }
    .p59-donut-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.5mm;
    }
    .p59-donut {
      width: 19mm;
      height: 19mm;
    }
    .p59-donut-label {
      font-size: 7.6pt;
      font-weight: 700;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: #374151;
      text-align: center;
    }
  `;

  const content = `
    <aside class="p59-sidebar">
      <div class="p59-side-frame">
        ${photoHtml}
        ${data.summary ? `<section class="p59-side-sec"><h2 class="p59-side-h2">Profile</h2><p class="p59-side-text">${escapeHtml(data.summary)}</p></section>` : ""}
        ${sideLinks ? `<section class="p59-side-sec"><h2 class="p59-side-h2">Follow Me</h2>${sideLinks}</section>` : ""}
        ${sideCertsHtml}
        <section class="p59-side-sec">
          <h2 class="p59-side-h2">Contact Me</h2>
          ${info.phone ? `<div class="p59-contact-block"><span class="p59-ico">☎</span><span>${escapeHtml(info.phone)}</span></div>` : ""}
          ${info.email ? `<div class="p59-contact-block"><span class="p59-ico">✉</span><span>${escapeHtml(info.email)}</span></div>` : ""}
          ${info.address ? `<div class="p59-contact-block"><span class="p59-ico">⌂</span><span>${escapeHtml(info.address)}</span></div>` : ""}
        </section>
      </div>
    </aside>
    <main class="p59-main">
      <header class="p59-header">
        <h1 class="p59-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p59-job">${escapeHtml(info.jobTitle)}</div>` : ""}
      </header>
      ${eduHtml ? `<section><h2 class="p59-h2">Education</h2>${eduHtml}</section>` : ""}
      ${skillsHtml ? `<section><h2 class="p59-h2">Skills</h2><div class="p59-skills-grid">${skillsHtml}</div></section>` : ""}
      ${expHtml ? `<section><h2 class="p59-h2">Experience</h2>${expHtml}</section>` : ""}
      ${projHtml ? `<section><h2 class="p59-h2">Projects</h2>${projHtml}</section>` : ""}
      ${langsHtml ? `<section><h2 class="p59-h2">Languages</h2><div class="p59-donuts">${langsHtml}</div></section>` : ""}
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro59", css, content, options);
}
