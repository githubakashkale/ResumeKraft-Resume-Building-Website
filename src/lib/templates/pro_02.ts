import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 02 — Blush Azure
 * Soft blush-rose framed sidebar with white section label boxes paired with a
 * crisp white main column featuring sky-blue icon headers and 2x2 contact grid.
 */
export function renderPro02(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#5FA6D4";
  const blush = "#DFB4B6";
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
    ? `<img class="p02-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p02-photo p02-monogram">${escapeHtml(initials)}</div>`;

  const infoItems = [
    info.jobTitle ? `Role: ${info.jobTitle}` : "",
    info.address ? `Location: ${info.address}` : "",
    info.phone ? `Tel: ${info.phone}` : "",
    info.email ? `Mail: ${info.email}` : "",
  ].filter(Boolean);

  const sideSkills = skills.slice(0, 8);
  const sideLangs = (data.languages ?? []).slice(0, 5);
  const sideHobbies = (data.hobbies ?? []).slice(0, 4);

  const contactGrid = [
    info.phone
      ? `<div class="p02-citem"><span class="p02-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24 11.4 11.4 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.58 1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg></span><span>${escapeHtml(info.phone)}</span></div>`
      : "",
    info.email
      ? `<div class="p02-citem"><span class="p02-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg></span><span>${escapeHtml(info.email)}</span></div>`
      : "",
    info.address
      ? `<div class="p02-citem"><span class="p02-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg></span><span>${escapeHtml(info.address)}</span></div>`
      : "",
    ...(info.links ?? []).slice(0, 1).map(
      (link) => `<div class="p02-citem"><span class="p02-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.9 12a5 5 0 0 1 5-5h4v2h-4a3 3 0 1 0 0 6h4v2h-4a5 5 0 0 1-5-5zm6-1h4.2v2H9.9v-2zm5.2-4h-4v2h4a3 3 0 1 1 0 6h-4v2h4a5 5 0 0 0 0-10z"/></svg></span><span>${escapeHtml(link)}</span></div>`
    ),
  ].filter(Boolean).join("");

  const eduHtml = (data.education ?? []).slice(0, 3).map((item) => `
    <article class="p02-entry">
      <div class="p02-entry-row">
        <span class="p02-accent-txt">${escapeHtml(item.year)}</span>
        <span class="p02-accent-txt p02-bold">${escapeHtml(item.institution)}</span>
      </div>
      <div class="p02-sub-accent">${escapeHtml(item.degree)}${item.grade ? ` · Grade: ${escapeHtml(item.grade)}` : ""}</div>
    </article>
  `).join("");

  const expHtml = (data.experience ?? []).slice(0, 3).map((item) => `
    <article class="p02-entry">
      <div class="p02-entry-row">
        <span class="p02-accent-txt">${escapeHtml(item.duration)}</span>
        <span class="p02-accent-txt p02-bold">${escapeHtml(item.company)}</span>
        <span class="p02-accent-txt">${escapeHtml(item.title)}</span>
      </div>
      ${item.bullets?.length
        ? `<ul class="p02-bullets">${item.bullets.slice(0, 3).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
        : ""}
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).slice(0, 2).map((p) => `
    <article class="p02-entry">
      <div class="p02-entry-row">
        <span class="p02-accent-txt p02-bold">${escapeHtml(p.name)}</span>
        ${p.technologies?.length ? `<span class="p02-tech">${p.technologies.map(escapeHtml).join(", ")}</span>` : ""}
      </div>
      <ul class="p02-bullets"><li>${escapeHtml(p.description)}</li></ul>
    </article>
  `).join("");

  const honorItems = [
    ...(data.achievements ?? []),
    ...(data.certifications ?? []),
  ].slice(0, 4);

  const css = `
    body.tpl-pro02 .page {
      display: grid;
      grid-template-columns: 31% 69%;
      background: #fff;
      font-family: var(--rk-font);
      color: #1f2937;
      font-size: 8.1pt;
      line-height: 1.4;
      padding: 4.5mm 4.5mm 4.5mm 4.5mm;
      gap: 4mm;
    }
    .p02-sidebar {
      background: ${blush};
      border: 1.4px solid #3f3a3b;
      padding: 7mm 4.5mm 6mm 4.5mm;
      display: flex;
      flex-direction: column;
      gap: 4.8mm;
      color: #fff;
    }
    .p02-photo {
      width: 100%;
      height: 44mm;
      object-fit: cover;
      border: 1.2px solid #fff;
      display: block;
    }
    .p02-monogram {
      background: ${accent};
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 28pt;
      font-weight: 700;
      letter-spacing: 0.06em;
    }
    .p02-side-box {
      background: #fff;
      color: ${accent};
      text-align: center;
      font-weight: 700;
      font-size: 8.8pt;
      padding: 1.2mm 2mm;
      letter-spacing: 0.04em;
      margin-bottom: 2.2mm;
    }
    .p02-side-bullets {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 1.5mm;
    }
    .p02-side-bullets li {
      position: relative;
      padding-left: 3.4mm;
      font-size: 7.7pt;
      line-height: 1.35;
      color: #fff;
      text-shadow: 0 0 1px rgba(0, 0, 0, 0.08);
      word-break: break-word;
    }
    .p02-side-bullets li::before {
      content: "";
      position: absolute;
      left: 0.6mm;
      top: 1.6mm;
      width: 1.3mm;
      height: 1.3mm;
      border-radius: 50%;
      background: #fff;
    }
    .p02-main {
      padding: 5mm 5mm 4mm 4mm;
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
    }
    .p02-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 4mm;
      border-bottom: 1.5px solid #e5e7eb;
      padding-bottom: 2.8mm;
    }
    .p02-name {
      font-size: 21pt;
      font-weight: 700;
      color: ${accent};
      line-height: 1.08;
    }
    .p02-obj {
      font-size: 9.2pt;
      font-weight: 700;
      color: ${accent};
      text-align: right;
    }
    .p02-cgrid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2.2mm 5mm;
      margin-top: 1mm;
    }
    .p02-citem {
      display: flex;
      align-items: center;
      gap: 2.2mm;
      font-size: 7.8pt;
      color: #374151;
      word-break: break-word;
    }
    .p02-cico {
      width: 4.8mm;
      height: 4.8mm;
      border-radius: 1mm;
      background: #1f2937;
      color: #fff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.9mm;
      flex-shrink: 0;
    }
    .p02-cico svg { width: 100%; height: 100%; }
    .p02-summary {
      font-size: 7.9pt;
      color: #374151;
      line-height: 1.42;
      background: #f8fafc;
      border-left: 2.5px solid ${accent};
      padding: 2mm 3mm;
    }
    .p02-sec {
      display: flex;
      flex-direction: column;
      gap: 2.2mm;
    }
    .p02-sec-h2 {
      display: flex;
      align-items: center;
      gap: 2.2mm;
      font-size: 10.6pt;
      font-weight: 700;
      color: ${accent};
      border-bottom: 1.4px solid ${accent};
      padding-bottom: 1.1mm;
    }
    .p02-hico {
      width: 5.4mm;
      height: 5.4mm;
      border-radius: 1.2mm;
      background: ${accent};
      color: #fff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 1mm;
      flex-shrink: 0;
    }
    .p02-hico svg { width: 100%; height: 100%; }
    .p02-entry {
      display: flex;
      flex-direction: column;
      gap: 0.9mm;
    }
    .p02-entry + .p02-entry {
      margin-top: 1.6mm;
    }
    .p02-entry-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: baseline;
      gap: 1.5mm 4mm;
    }
    .p02-accent-txt {
      color: ${accent};
      font-size: 8.3pt;
      font-weight: 600;
    }
    .p02-bold { font-weight: 700; }
    .p02-sub-accent {
      color: ${accent};
      font-size: 7.9pt;
      font-weight: 600;
    }
    .p02-tech {
      font-size: 7.5pt;
      color: #6b7280;
    }
    .p02-bullets {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.9mm;
    }
    .p02-bullets li {
      position: relative;
      padding-left: 3.2mm;
      font-size: 7.8pt;
      color: #1f2937;
      line-height: 1.38;
    }
    .p02-bullets li::before {
      content: "";
      position: absolute;
      left: 0.5mm;
      top: 1.6mm;
      width: 1.2mm;
      height: 1.2mm;
      border-radius: 50%;
      background: ${accent};
    }
  `;

  const content = `
    <aside class="p02-sidebar">
      <div>${avatarHtml}</div>
      ${infoItems.length
        ? `<section>
            <div class="p02-side-box">Information</div>
            <ul class="p02-side-bullets">${infoItems.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
          </section>`
        : ""}
      ${sideSkills.length
        ? `<section>
            <div class="p02-side-box">Skills</div>
            <ul class="p02-side-bullets">${sideSkills.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
          </section>`
        : ""}
      ${sideLangs.length
        ? `<section>
            <div class="p02-side-box">Languages</div>
            <ul class="p02-side-bullets">${sideLangs.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}</ul>
          </section>`
        : ""}
      ${sideHobbies.length
        ? `<section>
            <div class="p02-side-box">Interests</div>
            <ul class="p02-side-bullets">${sideHobbies.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>
          </section>`
        : ""}
    </aside>
    <main class="p02-main">
      <header>
        <div class="p02-head">
          <h1 class="p02-name">${escapeHtml(nameText)}</h1>
          ${info.jobTitle ? `<div class="p02-obj">Objective: ${escapeHtml(info.jobTitle)}</div>` : ""}
        </div>
        ${contactGrid ? `<div class="p02-cgrid">${contactGrid}</div>` : ""}
      </header>
      ${data.summary ? `<p class="p02-summary">${escapeHtml(data.summary)}</p>` : ""}
      ${eduHtml
        ? `<section class="p02-sec">
            <h2 class="p02-sec-h2"><span class="p02-hico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/></svg></span>Education</h2>
            ${eduHtml}
          </section>`
        : ""}
      ${expHtml
        ? `<section class="p02-sec">
            <h2 class="p02-sec-h2"><span class="p02-hico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 4h4a2 2 0 0 1 2 2v2h4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h4V6a2 2 0 0 1 2-2zm4 4V6h-4v2h4z"/></svg></span>Experience</h2>
            ${expHtml}
          </section>`
        : ""}
      ${projHtml
        ? `<section class="p02-sec">
            <h2 class="p02-sec-h2"><span class="p02-hico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0 4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/></svg></span>Projects</h2>
            ${projHtml}
          </section>`
        : ""}
      ${honorItems.length
        ? `<section class="p02-sec">
            <h2 class="p02-sec-h2"><span class="p02-hico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 5h-2V3H7v2H5a2 2 0 0 0-2 2v1a4 4 0 0 0 3.74 3.98A5 5 0 0 0 11 15.9V19H8v2h8v-2h-3v-3.1a5 5 0 0 0 4.26-3.92A4 4 0 0 0 21 8V7a2 2 0 0 0-2-2z"/></svg></span>Honors &amp; Certifications</h2>
            <ul class="p02-bullets">${honorItems.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>
          </section>`
        : ""}
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro02", css, content, options);
}
