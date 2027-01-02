import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 45 — Steel Rhombus
 * Dark steel-navy sidebar with a rotated rounded-diamond portrait straddling
 * the column edge, capsule contact pill at top-right, solid banner headings,
 * and outlined/filled skill progress bars.
 */
export function renderPro45(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#233547";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const links = info.links ?? [];

  const nameParts = (info.name || "Your Name").trim().split(/\s+/).filter(Boolean);
  const initials = nameParts.length >= 2
    ? (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase()
    : (nameParts[0] ? nameParts[0].slice(0, 2).toUpperCase() : "CV");

  const photoInner = info.photoUrl
    ? `<img class="p45-photo-img" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Portrait")}" />`
    : `<div class="p45-photo-mono">${escapeHtml(initials)}</div>`;

  const phoneIcon = `<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="${escapeHtml(accent)}" stroke-width="2.6"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.63a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.45-1.2a2 2 0 0 1 2.11-.45c.85.3 1.73.51 2.63.63A2 2 0 0 1 22 16.92z"/></svg>`;
  const mailIcon = `<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="${escapeHtml(accent)}" stroke-width="2.6"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`;
  const pinIcon = `<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="${escapeHtml(accent)}" stroke-width="2.6"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`;

  const pillContacts = [
    info.phone ? `<div class="p45-pill-row"><span class="p45-pill-ico">${phoneIcon}</span><span>${escapeHtml(info.phone)}</span></div>` : "",
    info.email ? `<div class="p45-pill-row"><span class="p45-pill-ico">${mailIcon}</span><span>${escapeHtml(info.email)}</span></div>` : "",
    info.address ? `<div class="p45-pill-row"><span class="p45-pill-ico">${pinIcon}</span><span>${escapeHtml(info.address)}</span></div>` : "",
  ].filter(Boolean).join("");

  const followItems = links.length
    ? links.slice(0, 3).map((l) => `<div class="p45-follow-item">${escapeHtml(l)}</div>`).join("")
    : (data.languages ?? []).slice(0, 3).map((l) => `<div class="p45-follow-item">${escapeHtml(l)}</div>`).join("");
  const followTitle = links.length ? "Follow Me" : "Languages";

  const sideSkills = skills.slice(0, 4).map((s, idx) => {
    const pct = Math.max(58, 92 - idx * 8);
    return `
      <div class="p45-side-skill">
        <div class="p45-side-skill-lbl">${escapeHtml(s)}</div>
        <div class="p45-side-track"><span style="width:${pct}%"></span></div>
      </div>
    `;
  }).join("");

  const mainSkills = skills.slice(4, 10).length ? skills.slice(4, 10) : skills.slice(0, 6);
  const mainSkillsHtml = mainSkills.map((s, idx) => {
    const pct = Math.max(48, 86 - (idx % 4) * 10);
    return `
      <div class="p45-ms-row">
        <span class="p45-ms-lbl">${escapeHtml(s)}</span>
        <div class="p45-ms-track"><span style="width:${pct}%"></span></div>
      </div>
    `;
  }).join("");

  const eduHtml = (data.education ?? []).slice(0, 3).map((item) => `
    <article class="p45-center-item">
      <h3>${escapeHtml(item.degree)} — ${escapeHtml(item.institution)}</h3>
      <div class="p45-date">${escapeHtml(item.year)}</div>
      ${item.grade ? `<p class="p45-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const expHtml = (data.experience ?? []).slice(0, 3).map((item) => `
    <article class="p45-center-item">
      <h3>${escapeHtml(item.title)} at ${escapeHtml(item.company)}</h3>
      <div class="p45-date">${escapeHtml(item.duration)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</div>
      ${item.bullets?.length
        ? `<p class="p45-desc">${item.bullets.slice(0, 2).map(escapeHtml).join(" ")}</p>`
        : ""}
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).length
    ? `<section class="p45-main-sec">
        <h2 class="p45-banner">Projects</h2>
        ${(data.projects ?? []).slice(0, 2).map((p) => `
          <article class="p45-center-item">
            <h3>${escapeHtml(p.name)}</h3>
            <p class="p45-desc">${escapeHtml(p.description)}</p>
            ${p.technologies?.length ? `<div class="p45-tech">${p.technologies.slice(0, 5).map(escapeHtml).join(" · ")}</div>` : ""}
          </article>
        `).join("")}
      </section>`
    : "";

  const css = `
    body.tpl-pro45 .page {
      position: relative;
      display: grid;
      grid-template-columns: 71mm 1fr;
      background: #ffffff;
      color: #2b2f35;
      font-size: 8.1pt;
      line-height: 1.44;
      min-height: 297mm;
    }
    .p45-rhombus {
      position: absolute;
      left: 51mm;
      top: 11mm;
      width: 44mm;
      height: 44mm;
      transform: rotate(45deg);
      border-radius: 6mm;
      overflow: hidden;
      background: #e5e7eb;
      border: 3px solid #ffffff;
      box-shadow: 0 2px 10px rgba(0,0,0,0.12);
      z-index: 4;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .p45-photo-img {
      width: 142%;
      height: 142%;
      max-width: none;
      object-fit: cover;
      transform: rotate(-45deg);
      display: block;
    }
    .p45-photo-mono {
      transform: rotate(-45deg);
      font-size: 24pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: ${accent};
    }
    .p45-side {
      background: ${accent};
      color: #f3f4f6;
      padding: 66mm 7mm 10mm 7mm;
      display: flex;
      flex-direction: column;
      gap: 6mm;
      text-align: center;
    }
    .p45-name {
      font-size: 16pt;
      font-weight: 500;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #ffffff;
      line-height: 1.15;
    }
    .p45-role {
      font-size: 8.5pt;
      color: #d1d5db;
      margin-top: 1mm;
    }
    .p45-side-h2 {
      font-size: 11pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #ffffff;
      margin-bottom: 2.5mm;
    }
    .p45-summary {
      font-size: 8pt;
      line-height: 1.5;
      color: #e5e7eb;
    }
    .p45-follow-item {
      font-size: 7.7pt;
      color: #e5e7eb;
      margin-bottom: 1.8mm;
      word-break: break-word;
    }
    .p45-side-skill {
      margin-bottom: 3.4mm;
    }
    .p45-side-skill-lbl {
      font-size: 7.8pt;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #f3f4f6;
      margin-bottom: 1.2mm;
    }
    .p45-side-track {
      height: 3.4mm;
      border: 1.2px solid #ffffff;
      padding: 0.5mm;
    }
    .p45-side-track span {
      display: block;
      height: 100%;
      background: #ffffff;
    }
    .p45-main {
      padding: 12mm 9mm 10mm 9mm;
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .p45-pill-wrap {
      display: flex;
      justify-content: flex-end;
      min-height: 44mm;
      align-items: flex-start;
      padding-left: 24mm;
    }
    .p45-contact-pill {
      background: ${accent};
      color: #ffffff;
      border-radius: 14mm 0 0 14mm;
      margin-right: -9mm;
      padding: 4mm 6mm 4mm 5.5mm;
      display: flex;
      flex-direction: column;
      gap: 2mm;
      min-width: 58mm;
    }
    .p45-pill-row {
      display: flex;
      align-items: center;
      gap: 2.2mm;
      font-size: 7.5pt;
      color: #f3f4f6;
      word-break: break-word;
    }
    .p45-pill-ico {
      width: 4.5mm;
      height: 4.5mm;
      border-radius: 50%;
      background: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .p45-banner {
      background: ${accent};
      color: #ffffff;
      font-size: 11.2pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      text-align: center;
      padding: 2mm 4mm;
      margin-bottom: 3.8mm;
    }
    .p45-center-item {
      text-align: center;
      margin-bottom: 3.8mm;
    }
    .p45-center-item:last-child { margin-bottom: 0; }
    .p45-center-item h3 {
      font-size: 8.6pt;
      font-weight: 700;
      color: #1f2937;
    }
    .p45-date {
      font-size: 7.8pt;
      color: #4b5563;
      margin-top: 0.6mm;
    }
    .p45-desc {
      font-size: 7.8pt;
      color: #4b5563;
      margin-top: 1mm;
      line-height: 1.42;
      max-width: 110mm;
      margin-left: auto;
      margin-right: auto;
    }
    .p45-tech {
      font-size: 7.3pt;
      font-weight: 600;
      color: ${accent};
      margin-top: 0.8mm;
    }
    .p45-ms-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2.8mm 5.5mm;
    }
    .p45-ms-row {
      display: grid;
      grid-template-columns: 22mm 1fr;
      align-items: center;
      gap: 2mm;
    }
    .p45-ms-lbl {
      font-size: 7.3pt;
      font-weight: 700;
      text-transform: uppercase;
      color: #1f2937;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .p45-ms-track {
      height: 2.4mm;
      background: #cfd5dc;
    }
    .p45-ms-track span {
      display: block;
      height: 100%;
      background: ${accent};
    }
  `;

  const content = `
    <div class="p45-rhombus">${photoInner}</div>
    <aside class="p45-side">
      <div>
        <h1 class="p45-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p45-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      ${data.summary ? `
        <section>
          <h2 class="p45-side-h2">Profile</h2>
          <p class="p45-summary">${escapeHtml(data.summary)}</p>
        </section>` : ""}
      ${followItems ? `
        <section>
          <h2 class="p45-side-h2">${escapeHtml(followTitle)}</h2>
          ${followItems}
        </section>` : ""}
      ${skills.length ? `
        <section>
          <h2 class="p45-side-h2">Skills</h2>
          ${sideSkills}
        </section>` : ""}
    </aside>
    <main class="p45-main">
      <div class="p45-pill-wrap">
        ${pillContacts ? `<div class="p45-contact-pill">${pillContacts}</div>` : ""}
      </div>
      ${(data.education ?? []).length ? `
        <section class="p45-main-sec">
          <h2 class="p45-banner">Education</h2>
          ${eduHtml}
        </section>` : ""}
      ${mainSkills.length ? `
        <section class="p45-main-sec">
          <h2 class="p45-banner">Professional Skills</h2>
          <div class="p45-ms-grid">${mainSkillsHtml}</div>
        </section>` : ""}
      ${(data.experience ?? []).length ? `
        <section class="p45-main-sec">
          <h2 class="p45-banner">Work Experience</h2>
          ${expHtml}
        </section>` : ""}
      ${projHtml}
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro45", css, content, options);
}
