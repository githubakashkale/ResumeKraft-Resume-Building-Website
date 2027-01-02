import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 64 — Onyx Quote
 * Full-height jet onyx sidebar with circular photo, stacked tracked name,
 * crisp outlined white skill bars, diamond social icons, and light-grey
 * quotation highlight cards in the main column.
 */
export function renderPro64(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#242424";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const links = info.links ?? [];
  const experience = data.experience ?? [];
  const education = data.education ?? [];
  const projects = data.projects ?? [];
  const languages = data.languages ?? [];
  const achievements = data.achievements ?? [];
  const certifications = data.certifications ?? [];

  const nameParts = (info.name || "Your Name").trim().split(/\s+/);
  const firstName = nameParts.length > 1 ? nameParts.slice(0, -1).join(" ") : nameParts[0];
  const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : "";

  const initials =
    nameParts
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase() || "YN";

  const photoHtml = info.photoUrl
    ? `<img class="p64-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Profile")}" />`
    : `<div class="p64-photo p64-photo--monogram">${escapeHtml(initials)}</div>`;

  const skillsHtml = skills
    .slice(0, 6)
    .map((s, idx) => {
      const pct = Math.max(58, 94 - idx * 6);
      return `<div class="p64-skill-row">
        <div class="p64-skill-name">${escapeHtml(s)}</div>
        <div class="p64-skill-track"><span class="p64-skill-fill" style="width:${pct}%"></span></div>
      </div>`;
    })
    .join("");

  const socialItems = [
    ...(info.phone ? [{ label: "P", text: info.phone }] : []),
    ...(info.email ? [{ label: "@", text: info.email }] : []),
    ...(info.address ? [{ label: "A", text: info.address }] : []),
    ...links.slice(0, 3).map((l) => ({ label: "↗", text: l })),
  ].slice(0, 5);

  const socialHtml = socialItems
    .map(
      (item) => `<div class="p64-social-item">
        <span class="p64-diamond-ico"><span>${escapeHtml(item.label)}</span></span>
        <div class="p64-social-text">${escapeHtml(item.text)}</div>
      </div>`
    )
    .join("");

  const expHtml = experience
    .slice(0, 3)
    .map(
      (item) => `
      <article class="p64-entry">
        <div class="p64-entry-head">
          <h3 class="p64-entry-title">${escapeHtml(item.title)}</h3>
          <span class="p64-entry-date">${escapeHtml(item.duration)}</span>
        </div>
        <div class="p64-entry-sub">${escapeHtml(item.company)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</div>
        ${
          item.bullets?.length
            ? `<ul class="p64-bullets">${item.bullets.slice(0, 3).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
            : ""
        }
      </article>`
    )
    .join("");

  const eduHtml = education
    .slice(0, 2)
    .map(
      (item) => `
      <article class="p64-entry">
        <div class="p64-entry-head">
          <h3 class="p64-entry-title">${escapeHtml(item.degree)}</h3>
          <span class="p64-entry-date">${escapeHtml(item.year)}</span>
        </div>
        <div class="p64-entry-sub">${escapeHtml(item.institution)}${item.grade ? ` — ${escapeHtml(item.grade)}` : ""}</div>
      </article>`
    )
    .join("");

  const langsHtml = languages
    .slice(0, 4)
    .map(
      (l, idx) => `<div class="p64-lang-item">
        <span class="p64-lang-name">${escapeHtml(l)}</span>
        <span class="p64-lang-level">${idx === 0 ? "Primary / Fluent" : "Working Proficiency"}</span>
      </div>`
    )
    .join("");

  const highlightCards = [
    ...projects.slice(0, 2).map((p) => ({
      quote: p.description,
      attribution: p.name + (p.technologies?.length ? " / " + p.technologies.slice(0, 3).join(", ") : ""),
    })),
    ...achievements.slice(0, 2).map((a) => ({
      quote: a,
      attribution: "Key Achievement",
    })),
    ...certifications.slice(0, 1).map((c) => ({
      quote: c,
      attribution: "Certification",
    })),
  ].slice(0, 3);

  const cardsHtml = highlightCards
    .map(
      (card) => `
      <div class="p64-quote-wrap">
        <div class="p64-quote-card">
          <span class="p64-quote-mark">“</span>
          <p class="p64-quote-text">${escapeHtml(card.quote)}</p>
        </div>
        <div class="p64-quote-attr">${escapeHtml(card.attribution)}</div>
      </div>`
    )
    .join("");

  const css = `
    body.tpl-pro64 .page {
      display: grid;
      grid-template-columns: 71mm 1fr;
      background: #ffffff;
      color: #2f2f2f;
      font-family: var(--rk-font);
      font-size: 7.9pt;
      line-height: 1.46;
      min-height: 297mm;
    }
    .p64-sidebar {
      background: ${accent};
      color: #ffffff;
      padding: 10mm 8mm 8mm 8mm;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 5.5mm;
    }
    .p64-photo {
      width: 41mm;
      height: 41mm;
      border-radius: 50%;
      object-fit: cover;
      border: 2.5px solid #ffffff;
      background: #ffffff;
      display: block;
    }
    .p64-photo--monogram {
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.14);
      color: #ffffff;
      font-size: 22pt;
      font-weight: 400;
      letter-spacing: 0.08em;
    }
    .p64-name {
      font-size: 20pt;
      font-weight: 400;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      line-height: 1.28;
      color: #ffffff;
    }
    .p64-job {
      font-size: 7.4pt;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.78);
      margin-top: -2.5mm;
    }
    .p64-side-rule {
      width: 100%;
      height: 1px;
      background: rgba(255, 255, 255, 0.35);
    }
    .p64-side-sec {
      width: 100%;
    }
    .p64-side-box {
      display: inline-block;
      font-size: 8.6pt;
      font-weight: 400;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #ffffff;
      padding: 0 3mm 1.5mm 3mm;
      border-bottom: 1.2px solid rgba(255, 255, 255, 0.8);
      margin-bottom: 3.8mm;
    }
    .p64-skill-row {
      margin-bottom: 3.1mm;
    }
    .p64-skill-name {
      font-size: 7.2pt;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.92);
      margin-bottom: 1.2mm;
    }
    .p64-skill-track {
      height: 2.6mm;
      border: 1.2px solid #ffffff;
      background: transparent;
      padding: 0.4mm;
    }
    .p64-skill-fill {
      display: block;
      height: 100%;
      background: #ffffff;
    }
    .p64-social-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.6mm;
      margin-bottom: 3mm;
    }
    .p64-diamond-ico {
      width: 6.2mm;
      height: 6.2mm;
      border: 1px solid rgba(255, 255, 255, 0.85);
      transform: rotate(45deg);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .p64-diamond-ico span {
      transform: rotate(-45deg);
      font-size: 6.4pt;
      font-weight: 600;
      color: #ffffff;
    }
    .p64-social-text {
      font-size: 7pt;
      color: rgba(255, 255, 255, 0.86);
      letter-spacing: 0.04em;
      word-break: break-word;
    }
    .p64-main {
      padding: 11mm 11mm 9mm 10mm;
      display: flex;
      flex-direction: column;
      gap: 5.5mm;
    }
    .p64-h2 {
      font-size: 9pt;
      font-weight: 700;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #262626;
      padding-bottom: 1.5mm;
      border-bottom: 1.4px solid ${accent};
      margin-bottom: 3.2mm;
    }
    .p64-summary {
      font-size: 7.9pt;
      color: #404040;
      line-height: 1.52;
    }
    .p64-entry + .p64-entry {
      margin-top: 3mm;
    }
    .p64-entry-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 3mm;
    }
    .p64-entry-title {
      font-size: 8.2pt;
      font-weight: 700;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: #262626;
    }
    .p64-entry-date {
      font-size: 7.2pt;
      color: #737373;
      white-space: nowrap;
      letter-spacing: 0.05em;
    }
    .p64-entry-sub {
      font-size: 7.4pt;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #737373;
      margin: 0.5mm 0 1mm 0;
    }
    .p64-bullets {
      margin: 0;
      padding-left: 3.5mm;
      font-size: 7.6pt;
      color: #404040;
    }
    .p64-bullets li + li { margin-top: 0.6mm; }
    .p64-lang-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2mm 6mm;
    }
    .p64-lang-item {
      display: flex;
      flex-direction: column;
    }
    .p64-lang-name {
      font-size: 8pt;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #262626;
    }
    .p64-lang-level {
      font-size: 7pt;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #737373;
    }
    .p64-quote-wrap + .p64-quote-wrap {
      margin-top: 3mm;
    }
    .p64-quote-card {
      background: #f2f2f2;
      padding: 3.2mm 4.5mm;
      display: grid;
      grid-template-columns: 5mm 1fr;
      gap: 2mm;
      align-items: start;
    }
    .p64-quote-mark {
      font-family: Georgia, serif;
      font-size: 18pt;
      line-height: 0.8;
      color: #a3a3a3;
      font-weight: 700;
    }
    .p64-quote-text {
      font-size: 7.5pt;
      color: #3f3f46;
      line-height: 1.44;
    }
    .p64-quote-attr {
      text-align: right;
      font-size: 7pt;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #525252;
      margin-top: 1.2mm;
    }
  `;

  const content = `
    <aside class="p64-sidebar">
      ${photoHtml}
      <h1 class="p64-name">${escapeHtml(firstName)}${lastName ? `<br />${escapeHtml(lastName)}` : ""}</h1>
      ${info.jobTitle ? `<div class="p64-job">${escapeHtml(info.jobTitle)}</div>` : ""}
      <div class="p64-side-rule"></div>
      ${skillsHtml ? `<section class="p64-side-sec"><div class="p64-side-box">Skills</div>${skillsHtml}</section>` : ""}
      ${socialHtml ? `<section class="p64-side-sec"><div class="p64-side-box">Contact</div>${socialHtml}</section>` : ""}
    </aside>
    <main class="p64-main">
      ${data.summary ? `<section><h2 class="p64-h2">Profile</h2><p class="p64-summary">${escapeHtml(data.summary)}</p></section>` : ""}
      ${expHtml ? `<section><h2 class="p64-h2">Experience</h2>${expHtml}</section>` : ""}
      ${eduHtml ? `<section><h2 class="p64-h2">Education</h2>${eduHtml}</section>` : ""}
      ${langsHtml ? `<section><h2 class="p64-h2">Languages</h2><div class="p64-lang-grid">${langsHtml}</div></section>` : ""}
      ${cardsHtml ? `<section><h2 class="p64-h2">Highlights &amp; Projects</h2>${cardsHtml}</section>` : ""}
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro64", css, content, options);
}
