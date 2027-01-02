import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 01 — Cream Ribbon
 * Warm cream left sidebar with folded sky-blue ribbon banners, monogram/photo
 * frame, and crisp black-ruled editorial headings in the main column.
 */
export function renderPro01(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#6DA6C9";
  const cream = "#FBF0D1";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const nameText = info.name || "Your Name";
  const initials = nameText
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("") || "YN";

  const avatarHtml = info.photoUrl
    ? `<img class="p01-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p01-photo p01-monogram">${escapeHtml(initials)}</div>`;

  const contactRows = [
    info.address
      ? `<div class="p01-contact-row"><span class="p01-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg></span><span>${escapeHtml(info.address)}</span></div>`
      : "",
    info.phone
      ? `<div class="p01-contact-row"><span class="p01-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24 11.4 11.4 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.58 1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg></span><span>${escapeHtml(info.phone)}</span></div>`
      : "",
    info.email
      ? `<div class="p01-contact-row"><span class="p01-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg></span><span>${escapeHtml(info.email)}</span></div>`
      : "",
    ...(info.links ?? []).slice(0, 2).map(
      (link) => `<div class="p01-contact-row"><span class="p01-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.9 12a5 5 0 0 1 5-5h4v2h-4a3 3 0 1 0 0 6h4v2h-4a5 5 0 0 1-5-5zm6-1h4.2v2H9.9v-2zm5.2-4h-4v2h4a3 3 0 1 1 0 6h-4v2h4a5 5 0 0 0 0-10z"/></svg></span><span>${escapeHtml(link)}</span></div>`
    ),
  ].filter(Boolean).join("");

  const skillRows = skills.slice(0, 8).map((skill, idx) => {
    const pct = Math.max(58, 94 - idx * 5);
    return `<div class="p01-skill-item">
      <div class="p01-skill-name">${escapeHtml(skill)}</div>
      <div class="p01-skill-track"><span style="width:${pct}%"></span></div>
    </div>`;
  }).join("");

  const langList = (data.languages ?? []).slice(0, 5);
  const hobbyList = (data.hobbies ?? []).slice(0, 5);
  const certList = (data.certifications ?? []).slice(0, 4);

  const sideExtraTitle = langList.length ? "LANGUAGES" : hobbyList.length ? "INTERESTS" : certList.length ? "CERTIFICATES" : "";
  const sideExtraItems = langList.length ? langList : hobbyList.length ? hobbyList : certList;
  const sideExtraHtml = sideExtraItems.length
    ? `<section class="p01-side-sec">
        <div class="p01-ribbon">${escapeHtml(sideExtraTitle)}</div>
        <div class="p01-side-list">${sideExtraItems.map((item) => `<div class="p01-side-line">${escapeHtml(item)}</div>`).join("")}</div>
      </section>`
    : "";

  const eduHtml = (data.education ?? []).slice(0, 3).map((item) => `
    <article class="p01-entry">
      <div class="p01-entry-head">
        <span class="p01-entry-date">${escapeHtml(item.year)}</span>
        <span class="p01-entry-org">${escapeHtml(item.institution)}</span>
      </div>
      <ul class="p01-bullets">
        <li><strong>${escapeHtml(item.degree)}</strong>${item.grade ? ` — Grade: ${escapeHtml(item.grade)}` : ""}</li>
      </ul>
    </article>
  `).join("");

  const expHtml = (data.experience ?? []).slice(0, 4).map((item) => `
    <article class="p01-entry">
      <div class="p01-entry-head">
        <span class="p01-entry-date">${escapeHtml(item.duration)}</span>
        <span class="p01-entry-org">${escapeHtml(item.company)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</span>
      </div>
      ${item.title ? `<div class="p01-entry-role">${escapeHtml(item.title)}</div>` : ""}
      ${item.bullets?.length
        ? `<ul class="p01-bullets">${item.bullets.slice(0, 4).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
        : ""}
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).slice(0, 3).map((p) => `
    <article class="p01-entry">
      <div class="p01-entry-head">
        <span class="p01-entry-org">${escapeHtml(p.name)}</span>
        ${p.link ? `<span class="p01-entry-link">${escapeHtml(p.link)}</span>` : ""}
      </div>
      <ul class="p01-bullets">
        <li>${escapeHtml(p.description)}${p.technologies?.length ? ` (${p.technologies.map(escapeHtml).join(", ")})` : ""}</li>
      </ul>
    </article>
  `).join("");

  const achieveList = (data.achievements ?? []).slice(0, 3);
  const achieveHtml = achieveList.length
    ? `<section class="p01-main-sec">
        <h2 class="p01-rule-h2">Achievements</h2>
        <ul class="p01-bullets">${achieveList.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul>
      </section>`
    : "";

  const css = `
    body.tpl-pro01 .page {
      display: grid;
      grid-template-columns: 33% 67%;
      background: #fff;
      font-family: var(--rk-font);
      color: #1f2937;
      font-size: 8.2pt;
      line-height: 1.4;
    }
    .p01-sidebar {
      background: ${cream};
      padding: 10mm 5.5mm 9mm 5.5mm;
      display: flex;
      flex-direction: column;
      gap: 5.5mm;
      position: relative;
    }
    .p01-photo-wrap {
      display: flex;
      justify-content: center;
      margin-bottom: 1mm;
    }
    .p01-photo {
      width: 34mm;
      height: 36mm;
      object-fit: cover;
      border: 2.5px solid #fff;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.14);
      display: block;
    }
    .p01-monogram {
      background: ${accent};
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22pt;
      font-weight: 700;
      letter-spacing: 0.06em;
    }
    .p01-name {
      font-size: 18pt;
      font-weight: 700;
      text-align: center;
      color: #111827;
      line-height: 1.12;
      word-break: break-word;
    }
    .p01-role {
      font-size: 8.8pt;
      text-align: center;
      color: #374151;
      margin-top: 1.2mm;
      font-weight: 600;
    }
    .p01-side-sec {
      display: flex;
      flex-direction: column;
      gap: 3mm;
    }
    .p01-ribbon {
      position: relative;
      background: ${accent};
      color: #fff;
      font-size: 9.2pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 1.9mm 4mm 1.9mm 3.5mm;
      margin: 0 -2mm 0 -3mm;
    }
    .p01-ribbon::before {
      content: "";
      position: absolute;
      left: 0;
      top: -2.2mm;
      border-bottom: 2.2mm solid #3f6d8c;
      border-left: 2.2mm solid transparent;
    }
    .p01-ribbon::after {
      content: "";
      position: absolute;
      right: 0;
      bottom: -2.6mm;
      border-top: 2.6mm solid #3f6d8c;
      border-right: 4.5mm solid transparent;
    }
    .p01-contact-list {
      display: flex;
      flex-direction: column;
      gap: 2.4mm;
      padding-top: 1mm;
    }
    .p01-contact-row {
      display: flex;
      align-items: center;
      gap: 2.2mm;
      font-size: 7.7pt;
      color: #1f2937;
      word-break: break-word;
    }
    .p01-cico {
      width: 4.6mm;
      height: 4.6mm;
      border-radius: 50%;
      background: #1f2937;
      color: #fff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      padding: 1mm;
    }
    .p01-cico svg { width: 100%; height: 100%; }
    .p01-skill-list {
      display: flex;
      flex-direction: column;
      gap: 2.4mm;
      padding-top: 1mm;
    }
    .p01-skill-item {
      display: flex;
      flex-direction: column;
      gap: 0.9mm;
    }
    .p01-skill-name {
      font-size: 7.8pt;
      font-weight: 600;
      color: #1f2937;
    }
    .p01-skill-track {
      height: 1.4mm;
      background: rgba(0, 0, 0, 0.14);
      position: relative;
    }
    .p01-skill-track span {
      position: absolute;
      inset: 0 auto 0 0;
      background: ${accent};
    }
    .p01-side-list {
      display: flex;
      flex-direction: column;
      gap: 1.8mm;
      padding-top: 1mm;
    }
    .p01-side-line {
      font-size: 7.8pt;
      font-weight: 600;
      color: #1f2937;
      border-bottom: 1px solid rgba(0, 0, 0, 0.14);
      padding-bottom: 1.1mm;
    }
    .p01-main {
      padding: 9mm 9mm 9mm 8.5mm;
      display: flex;
      flex-direction: column;
      gap: 4.8mm;
      background: #fff;
    }
    .p01-main-sec {
      display: flex;
      flex-direction: column;
      gap: 2.4mm;
    }
    .p01-rule-h2 {
      font-size: 11.2pt;
      font-weight: 700;
      color: #111827;
      border-top: 1.5px solid #111827;
      border-bottom: 1.5px solid #111827;
      padding: 1.5mm 0 1.5mm 1mm;
      letter-spacing: 0.03em;
    }
    .p01-about-h2 {
      display: flex;
      align-items: center;
      gap: 2.2mm;
      font-size: 10.6pt;
      font-weight: 700;
      color: #111827;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      border-bottom: 1.5px solid #111827;
      padding-bottom: 1.4mm;
    }
    .p01-about-ico {
      width: 5.5mm;
      height: 5.5mm;
      border-radius: 50%;
      background: ${accent};
      color: #fff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 1.1mm;
    }
    .p01-about-ico svg { width: 100%; height: 100%; }
    .p01-entry {
      display: flex;
      flex-direction: column;
      gap: 1mm;
    }
    .p01-entry + .p01-entry {
      margin-top: 1.8mm;
    }
    .p01-entry-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 4mm;
      font-size: 8.5pt;
      font-weight: 700;
      color: #111827;
    }
    .p01-entry-date {
      color: #111827;
      white-space: nowrap;
      font-size: 8.2pt;
    }
    .p01-entry-org {
      color: #1f2937;
      font-weight: 700;
    }
    .p01-entry-link {
      font-size: 7.5pt;
      color: ${accent};
      font-weight: 500;
    }
    .p01-entry-role {
      font-size: 8pt;
      font-weight: 600;
      color: ${accent};
    }
    .p01-bullets {
      list-style: none;
      padding-left: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 1mm;
    }
    .p01-bullets li {
      position: relative;
      padding-left: 3.6mm;
      font-size: 7.9pt;
      color: #374151;
      line-height: 1.38;
    }
    .p01-bullets li::before {
      content: "";
      position: absolute;
      left: 0.6mm;
      top: 1.6mm;
      width: 1.4mm;
      height: 1.4mm;
      background: #111827;
    }
    .p01-summary {
      font-size: 8pt;
      color: #374151;
      line-height: 1.45;
      padding-left: 0.5mm;
    }
  `;

  const content = `
    <aside class="p01-sidebar">
      <div>
        <div class="p01-photo-wrap">${avatarHtml}</div>
        <h1 class="p01-name">${escapeHtml(nameText)}</h1>
        ${info.jobTitle ? `<div class="p01-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      ${contactRows
        ? `<section class="p01-side-sec">
            <div class="p01-ribbon">PERSONAL</div>
            <div class="p01-contact-list">${contactRows}</div>
          </section>`
        : ""}
      ${skillRows
        ? `<section class="p01-side-sec">
            <div class="p01-ribbon">SKILLS</div>
            <div class="p01-skill-list">${skillRows}</div>
          </section>`
        : ""}
      ${sideExtraHtml}
    </aside>
    <main class="p01-main">
      ${eduHtml
        ? `<section class="p01-main-sec">
            <h2 class="p01-rule-h2">Education</h2>
            ${eduHtml}
          </section>`
        : ""}
      ${expHtml
        ? `<section class="p01-main-sec">
            <h2 class="p01-rule-h2">Professional Experience</h2>
            ${expHtml}
          </section>`
        : ""}
      ${projHtml
        ? `<section class="p01-main-sec">
            <h2 class="p01-rule-h2">Projects</h2>
            ${projHtml}
          </section>`
        : ""}
      ${achieveHtml}
      ${data.summary
        ? `<section class="p01-main-sec">
            <h2 class="p01-about-h2"><span class="p01-about-ico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-5 0-9 2.5-9 5.5V22h18v-2.5C21 16.5 17 14 12 14z"/></svg></span>About Me</h2>
            <p class="p01-summary">${escapeHtml(data.summary)}</p>
          </section>`
        : ""}
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro01", css, content, options);
}
