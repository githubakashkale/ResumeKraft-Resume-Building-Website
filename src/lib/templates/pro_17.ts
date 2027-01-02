import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

export function renderPro17(data: ResumeSection, options?: ResumeRenderOptions) {
  const info = data.personal_info ?? {};
  const accent = options?.accentColor ?? "#256fb5";
  const highlight = "#e51962";
  const skills = collectSkills(data);
  const experience = data.experience ?? [];
  const education = data.education ?? [];
  const projects = data.projects ?? [];
  const certifications = data.certifications ?? [];
  const languages = data.languages ?? [];
  const hobbies = data.hobbies ?? [];
  const achievements = data.achievements ?? [];
  const links = info.links ?? [];

  const initials = (info.name || "R")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => (p[0] ? p[0].toUpperCase() : ""))
    .join("") || "R";

  const photoHtml = info.photoUrl
    ? `<img class="p17-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" />`
    : `<div class="p17-photo p17-photo--mono">${escapeHtml(initials)}</div>`;

  const contactItems = [
    info.phone
      ? {
          label: "Phone",
          value: info.phone,
          icon: `<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.24 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.57 3.6 1 1 0 01-.24 1z"/></svg>`,
        }
      : null,
    info.email
      ? {
          label: "Email",
          value: info.email,
          icon: `<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5z"/></svg>`,
        }
      : null,
    info.address
      ? {
          label: "Address",
          value: info.address,
          icon: `<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1114.5 9 2.5 2.5 0 0112 11.5z"/></svg>`,
        }
      : null,
    links.length
      ? {
          label: "Links",
          value: links.join(" • "),
          icon: `<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><path d="M3.9 12a5 5 0 015-5h4v2h-4a3 3 0 100 6h4v2h-4a5 5 0 01-5-5zm6.1 1h4v-2h-4zm5-6h-4v2h4a3 3 0 110 6h-4v2h4a5 5 0 000-10z"/></svg>`,
        }
      : null,
  ].filter((item): item is { label: string; value: string; icon: string } => Boolean(item));

  const sliderPos = [78, 86, 68, 82, 62, 74];

  const css = `
    body.tpl-pro17 .page {
      display: flex;
      background: #efefef;
      font-size: calc(7.9pt * var(--rk-scale));
      line-height: calc(1.38 * var(--rk-scale));
      color: #4b5563;
      min-height: 297mm;
    }
    .p17-side {
      width: 36%;
      background: #ececec;
      display: flex;
      flex-direction: column;
      flex-shrink: 0;
    }
    .p17-hero {
      background: ${accent};
      color: #ffffff;
      padding: 12mm 6mm 14mm 6mm;
      text-align: center;
      position: relative;
      overflow: hidden;
    }
    .p17-photo-wrap {
      width: 34mm;
      height: 34mm;
      border-radius: 50%;
      border: 2.5px solid #ffffff;
      margin: 0 auto 3.5mm auto;
      overflow: hidden;
      background: rgba(255, 255, 255, 0.16);
      position: relative;
      z-index: 2;
    }
    .p17-photo {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .p17-photo--mono {
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16pt;
      font-weight: 800;
      color: #ffffff;
    }
    .p17-name {
      font-size: 15.5pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      line-height: 1.12;
      position: relative;
      z-index: 2;
    }
    .p17-role {
      font-size: 7.7pt;
      font-weight: 600;
      color: #dbeafe;
      margin-top: 1.5mm;
      position: relative;
      z-index: 2;
    }
    .p17-wave {
      position: absolute;
      left: 0;
      right: 0;
      bottom: -1px;
      width: 100%;
      height: 14mm;
      z-index: 1;
      display: block;
    }
    .p17-side-body {
      padding: 4mm 6mm 7mm 6mm;
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
      flex: 1;
    }
    .p17-profile-row {
      display: flex;
      align-items: flex-start;
      gap: 2.5mm;
    }
    .p17-summary {
      font-size: 7.4pt;
      line-height: 1.44;
      color: #4b5563;
    }
    .p17-badge {
      width: 5.8mm;
      height: 5.8mm;
      border-radius: 50%;
      background: ${accent};
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .p17-contact-row {
      display: flex;
      align-items: flex-start;
      gap: 2.6mm;
      margin-bottom: 2.5mm;
    }
    .p17-contact-row:last-child { margin-bottom: 0; }
    .p17-contact-val {
      font-size: 7.4pt;
      color: #374151;
      word-break: break-word;
      line-height: 1.28;
      font-weight: 600;
    }
    .p17-contact-lbl {
      font-size: 6.5pt;
      color: #6b7280;
    }
    .p17-side-head {
      display: flex;
      align-items: center;
      gap: 2.4mm;
      margin-bottom: 2.5mm;
    }
    .p17-side-head-title {
      font-size: 9pt;
      font-weight: 800;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: #1f2937;
    }
    .p17-slider-row {
      margin-bottom: 2.6mm;
    }
    .p17-slider-label {
      font-size: 7.2pt;
      color: #374151;
      margin-bottom: 1.4mm;
      font-weight: 600;
    }
    .p17-slider-track {
      position: relative;
      height: 1.6px;
      background: ${accent};
      width: 100%;
    }
    .p17-slider-knob {
      position: absolute;
      top: 50%;
      transform: translate(-50%, -50%);
      width: 3mm;
      height: 3mm;
      border-radius: 50%;
      background: ${highlight};
    }
    .p17-lang-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-wrap: wrap;
      gap: 1.4mm;
    }
    .p17-lang-pill {
      font-size: 7pt;
      padding: 0.7mm 2.2mm;
      border-radius: 999px;
      background: #ffffff;
      border: 1px solid ${accent};
      color: ${accent};
      font-weight: 600;
    }
    .p17-main {
      width: 64%;
      padding: 8mm 7mm 8mm 6mm;
      display: flex;
      flex-direction: column;
      gap: 5mm;
      background: #f5f5f5;
    }
    .p17-main-head {
      display: flex;
      align-items: center;
      gap: 2.5mm;
      margin-bottom: 2.2mm;
    }
    .p17-main-head-title {
      font-size: 10.6pt;
      font-weight: 800;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: #1f2937;
    }
    .p17-timeline {
      position: relative;
      padding-left: 7mm;
      border-left: 1.3px solid ${highlight};
      margin-left: 2.8mm;
      display: flex;
      flex-direction: column;
      gap: 3mm;
    }
    .p17-node {
      position: relative;
    }
    .p17-node::before {
      content: "";
      position: absolute;
      left: -8.65mm;
      top: 0.7mm;
      width: 3mm;
      height: 3mm;
      border-radius: 50%;
      background: #f5f5f5;
      border: 2px solid ${highlight};
    }
    .p17-item-title {
      font-size: 8.1pt;
      font-weight: 700;
      color: ${accent};
      line-height: 1.28;
    }
    .p17-item-date {
      font-size: 7.2pt;
      font-weight: 700;
      color: #1f2937;
      margin-top: 0.5mm;
    }
    .p17-item-sub {
      font-size: 7.4pt;
      color: #4b5563;
      margin-top: 0.3mm;
    }
    .p17-bullets {
      list-style: disc;
      padding-left: 3.6mm;
      margin: 0.8mm 0 0 0;
    }
    .p17-bullets li {
      font-size: 7.4pt;
      line-height: 1.34;
      color: #4b5563;
      margin-bottom: 0.5mm;
    }
    .p17-plain-list {
      list-style: none;
      padding-left: 8.2mm;
      margin: 0;
    }
    .p17-plain-list li {
      font-size: 7.5pt;
      line-height: 1.38;
      color: #374151;
      margin-bottom: 0.9mm;
    }
    .p17-hobbies {
      display: flex;
      flex-wrap: wrap;
      gap: 2.2mm 4mm;
      padding-left: 8.2mm;
    }
    .p17-hobby-item {
      display: flex;
      align-items: center;
      gap: 1.5mm;
      font-size: 7.2pt;
      color: #374151;
      font-weight: 600;
    }
    .p17-hobby-dot {
      width: 2.2mm;
      height: 2.2mm;
      border-radius: 50%;
      background: ${accent};
    }
  `;

  const sideSkills = skills.length
    ? `<div class="side-block">
        <div class="p17-side-head">
          <span class="p17-badge"><svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M3 17h18v2H3zm0-6h18v2H3zm0-6h18v2H3z"/></svg></span>
          <span class="p17-side-head-title">Key Skills</span>
        </div>
        ${skills
          .slice(0, 6)
          .map(
            (s, idx) => `<div class="p17-slider-row">
              <div class="p17-slider-label">${escapeHtml(s)}</div>
              <div class="p17-slider-track"><span class="p17-slider-knob" style="left:${sliderPos[idx] ?? 70}%"></span></div>
            </div>`
          )
          .join("")}
      </div>`
    : "";

  const sideLangs = languages.length
    ? `<div class="side-block">
        <div class="p17-side-head">
          <span class="p17-badge"><svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm0 18a8 8 0 01-7.45-5.1L9 13v2a1 1 0 001 1h2v3.94c-.33.04-.66.06-1 .06z"/></svg></span>
          <span class="p17-side-head-title">Languages</span>
        </div>
        <ul class="p17-lang-list">
          ${languages.map((l) => `<li class="p17-lang-pill">${escapeHtml(l)}</li>`).join("")}
        </ul>
      </div>`
    : "";

  const mainEdu = education.length
    ? `<section class="main-section">
        <div class="p17-main-head">
          <span class="p17-badge"><svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/></svg></span>
          <h2 class="p17-main-head-title">Education</h2>
        </div>
        <div class="p17-timeline">
          ${education
            .map(
              (ed) => `<article class="p17-node">
                <div class="p17-item-title">${escapeHtml(ed.institution)}${ed.degree ? ` | ${escapeHtml(ed.degree)}` : ""}</div>
                ${ed.grade ? `<div class="p17-item-sub">Grade: ${escapeHtml(ed.grade)}</div>` : ""}
                ${ed.year ? `<div class="p17-item-date">${escapeHtml(ed.year)}</div>` : ""}
              </article>`
            )
            .join("")}
        </div>
      </section>`
    : "";

  const mainExp = experience.length
    ? `<section class="main-section">
        <div class="p17-main-head">
          <span class="p17-badge"><svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M20 7h-4V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zm-6 0h-4V5h4z"/></svg></span>
          <h2 class="p17-main-head-title">Experience</h2>
        </div>
        <div class="p17-timeline">
          ${experience
            .map(
              (ex) => `<article class="p17-node">
                <div class="p17-item-title">${escapeHtml(ex.company)}${ex.duration ? ` &nbsp; ${escapeHtml(ex.duration)}` : ""}</div>
                <div class="p17-item-date">${escapeHtml(ex.title)}${ex.location ? ` &bull; ${escapeHtml(ex.location)}` : ""}</div>
                ${
                  ex.bullets && ex.bullets.length
                    ? `<ul class="p17-bullets">${ex.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
                    : ""
                }
              </article>`
            )
            .join("")}
        </div>
      </section>`
    : "";

  const mainProjects = projects.length
    ? `<section class="main-section">
        <div class="p17-main-head">
          <span class="p17-badge"><svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/></svg></span>
          <h2 class="p17-main-head-title">Projects</h2>
        </div>
        <div class="p17-timeline">
          ${projects
            .map(
              (p) => `<article class="p17-node">
                <div class="p17-item-title">${escapeHtml(p.name)}</div>
                ${p.description ? `<div class="p17-item-sub">${escapeHtml(p.description)}</div>` : ""}
                ${
                  (p.technologies && p.technologies.length) || p.link
                    ? `<div class="p17-item-sub"><strong>${
                        p.technologies && p.technologies.length ? p.technologies.map(escapeHtml).join(", ") : ""
                      }</strong>${p.link ? ` ${escapeHtml(p.link)}` : ""}</div>`
                    : ""
                }
              </article>`
            )
            .join("")}
        </div>
      </section>`
    : "";

  const extraItems = [...certifications, ...achievements];
  const mainExtra = extraItems.length
    ? `<section class="main-section">
        <div class="p17-main-head">
          <span class="p17-badge"><svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/></svg></span>
          <h2 class="p17-main-head-title">Certifications &amp; Honors</h2>
        </div>
        <ul class="p17-plain-list">
          ${extraItems.slice(0, 5).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </section>`
    : "";

  const mainHobbies = hobbies.length
    ? `<section class="main-section">
        <div class="p17-main-head">
          <span class="p17-badge"><svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg></span>
          <h2 class="p17-main-head-title">Hobbies</h2>
        </div>
        <div class="p17-hobbies">
          ${hobbies.map((h) => `<span class="p17-hobby-item"><span class="p17-hobby-dot"></span>${escapeHtml(h)}</span>`).join("")}
        </div>
      </section>`
    : "";

  const content = `
    <aside class="p17-side">
      <div class="p17-hero">
        <div class="p17-photo-wrap">${photoHtml}</div>
        <h1 class="p17-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p17-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        <svg class="p17-wave" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,38 Q48,0 105,34 T300,48 L300,60 L0,60 Z" fill="${highlight}" />
          <path d="M0,48 Q68,18 145,44 T300,52 L300,60 L0,60 Z" fill="#ececec" />
        </svg>
      </div>
      <div class="p17-side-body">
        ${
          data.summary
            ? `<div class="p17-profile-row">
                <span class="p17-badge"><svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-4.4 0-8 2-8 4.5V21h16v-2.5C20 16 16.4 14 12 14z"/></svg></span>
                <p class="p17-summary">${escapeHtml(data.summary)}</p>
              </div>`
            : ""
        }
        ${
          contactItems.length
            ? `<div class="side-block">
                ${contactItems
                  .map(
                    (c) => `<div class="p17-contact-row">
                      <span class="p17-badge">${c ? c.icon : ""}</span>
                      <div>
                        <div class="p17-contact-val">${c ? escapeHtml(c.value) : ""}</div>
                        <div class="p17-contact-lbl">${c ? escapeHtml(c.label) : ""}</div>
                      </div>
                    </div>`
                  )
                  .join("")}
              </div>`
            : ""
        }
        ${sideSkills}
        ${sideLangs}
      </div>
    </aside>
    <main class="p17-main">
      ${mainEdu}
      ${mainExp}
      ${mainProjects}
      ${mainExtra}
      ${mainHobbies}
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro17", css, content, options);
}
