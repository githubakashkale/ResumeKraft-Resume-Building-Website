import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

export function renderPro18(data: ResumeSection, options?: ResumeRenderOptions) {
  const info = data.personal_info ?? {};
  const accent = options?.accentColor ?? "#5d7a82";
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
    ? `<img class="p18-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" />`
    : `<div class="p18-photo p18-photo--mono">${escapeHtml(initials)}</div>`;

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

  const css = `
    body.tpl-pro18 .page {
      display: flex;
      background: #ffffff;
      font-size: calc(8pt * var(--rk-scale));
      line-height: calc(1.39 * var(--rk-scale));
      color: #4b5563;
      min-height: 297mm;
    }
    .p18-side {
      width: 31%;
      background: #d5e2e4;
      padding: 8mm 5.5mm 8mm 5.5mm;
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
      flex-shrink: 0;
    }
    .p18-photo-wrap {
      width: 36mm;
      height: 36mm;
      border-radius: 3mm;
      overflow: hidden;
      margin: 0 auto;
      background: #bcced1;
      border: 2px solid #ffffff;
    }
    .p18-photo {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .p18-photo--mono {
      display: flex;
      align-items: center;
      justify-content: center;
      background: ${accent};
      color: #ffffff;
      font-size: 16pt;
      font-weight: 800;
    }
    .p18-pill-tag {
      margin: 2mm auto 1.2mm auto;
      background: ${accent};
      color: #ffffff;
      font-size: 6.4pt;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 0.8mm 2.8mm;
      border-radius: 1.5mm;
      display: table;
    }
    .p18-name {
      font-size: 16pt;
      font-weight: 800;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #364549;
      text-align: center;
      line-height: 1.12;
    }
    .p18-role {
      font-size: 7.5pt;
      color: #4f646b;
      text-align: center;
      margin-top: 1mm;
      font-weight: 600;
    }
    .p18-contact-row {
      display: flex;
      align-items: flex-start;
      gap: 2.2mm;
      margin-bottom: 2.3mm;
    }
    .p18-contact-row:last-child { margin-bottom: 0; }
    .p18-icon-sq {
      width: 5.2mm;
      height: 5.2mm;
      border-radius: 1.2mm;
      background: ${accent};
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 0.4mm;
    }
    .p18-contact-lbl {
      font-size: 6.6pt;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: ${accent};
      line-height: 1.2;
    }
    .p18-contact-val {
      font-size: 7.2pt;
      color: #2f3b3f;
      word-break: break-word;
      line-height: 1.28;
    }
    .p18-side-title {
      font-size: 8.8pt;
      font-weight: 800;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      color: #364549;
      margin-bottom: 1.8mm;
      padding-bottom: 0.9mm;
      border-bottom: 1px solid rgba(93, 122, 130, 0.35);
    }
    .p18-summary {
      font-size: 7.4pt;
      line-height: 1.46;
      color: #3f4f54;
    }
    .p18-side-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 1.3mm;
    }
    .p18-side-tag {
      font-size: 6.9pt;
      padding: 0.7mm 2mm;
      border-radius: 2px;
      background: rgba(255, 255, 255, 0.65);
      color: #33454a;
      font-weight: 600;
    }
    .p18-main {
      width: 69%;
      padding: 8.5mm 9mm 8mm 8mm;
      display: flex;
      flex-direction: column;
      gap: 5mm;
    }
    .p18-main-title {
      font-size: 11pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #4a5559;
      border-bottom: 1px solid #cfd6d9;
      padding-bottom: 1.2mm;
      margin-bottom: 2.5mm;
    }
    .p18-grid-entry {
      display: grid;
      grid-template-columns: 27mm 1fr;
      gap: 4mm;
      margin-bottom: 3mm;
      padding-bottom: 2mm;
      border-bottom: 1px solid #eef1f2;
    }
    .p18-grid-entry:last-child {
      margin-bottom: 0;
      padding-bottom: 0;
      border-bottom: none;
    }
    .p18-date {
      font-size: 7.6pt;
      font-weight: 700;
      color: #556267;
      line-height: 1.32;
    }
    .p18-entry-org {
      font-size: 8.3pt;
      font-weight: 800;
      color: #2f383b;
      line-height: 1.25;
      margin-bottom: 0.5mm;
    }
    .p18-entry-role {
      font-size: 7.6pt;
      font-weight: 600;
      color: ${accent};
      margin-bottom: 1mm;
    }
    .p18-bullets {
      list-style: disc;
      padding-left: 3.8mm;
      margin: 0;
    }
    .p18-bullets li {
      font-size: 7.5pt;
      line-height: 1.38;
      color: #4b5563;
      margin-bottom: 0.6mm;
    }
    .p18-proj-item {
      margin-bottom: 2.5mm;
    }
    .p18-proj-item:last-child { margin-bottom: 0; }
    .p18-proj-desc {
      font-size: 7.5pt;
      line-height: 1.36;
      color: #4b5563;
    }
    .p18-proj-meta {
      font-size: 7pt;
      color: ${accent};
      margin-top: 0.4mm;
    }
    .p18-skills-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 1.4mm 2mm;
    }
    .p18-skill-chip {
      font-size: 7.2pt;
      padding: 0.8mm 2.4mm;
      background: #f1f5f6;
      border-left: 2px solid ${accent};
      color: #364549;
      font-weight: 600;
    }
  `;

  const mainEdu = education.length
    ? `<section class="main-section">
        <h2 class="p18-main-title">Education</h2>
        ${education
          .map(
            (ed) => `<article class="p18-grid-entry">
              <div class="p18-date">${escapeHtml(ed.year)}</div>
              <div>
                <div class="p18-entry-org">${escapeHtml(ed.institution)}</div>
                <div class="p18-entry-role">${escapeHtml(ed.degree)}</div>
                ${ed.grade ? `<div class="p18-proj-desc">Grade: ${escapeHtml(ed.grade)}</div>` : ""}
              </div>
            </article>`
          )
          .join("")}
      </section>`
    : "";

  const mainExp = experience.length
    ? `<section class="main-section">
        <h2 class="p18-main-title">Work Experience</h2>
        ${experience
          .map(
            (ex) => `<article class="p18-grid-entry">
              <div class="p18-date">${escapeHtml(ex.duration)}${ex.location ? `<br /><span style="font-weight:500;color:#7a868b">${escapeHtml(ex.location)}</span>` : ""}</div>
              <div>
                <div class="p18-entry-org">${escapeHtml(ex.company)}</div>
                <div class="p18-entry-role">${escapeHtml(ex.title)}</div>
                ${
                  ex.bullets && ex.bullets.length
                    ? `<ul class="p18-bullets">${ex.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
                    : ""
                }
              </div>
            </article>`
          )
          .join("")}
      </section>`
    : "";

  const mainProjects = projects.length
    ? `<section class="main-section">
        <h2 class="p18-main-title">Projects</h2>
        ${projects
          .map(
            (p) => `<article class="p18-proj-item">
              <div class="p18-entry-org">${escapeHtml(p.name)}</div>
              ${p.description ? `<p class="p18-proj-desc">${escapeHtml(p.description)}</p>` : ""}
              ${
                (p.technologies && p.technologies.length) || p.link
                  ? `<div class="p18-proj-meta">${
                      p.technologies && p.technologies.length ? p.technologies.map(escapeHtml).join(" • ") : ""
                    }${p.link ? `${p.technologies && p.technologies.length ? " | " : ""}${escapeHtml(p.link)}` : ""}</div>`
                  : ""
              }
            </article>`
          )
          .join("")}
      </section>`
    : "";

  const certAndAch = [...certifications, ...achievements];
  const mainCerts = certAndAch.length
    ? `<section class="main-section">
        <h2 class="p18-main-title">Certificates</h2>
        <ul class="p18-bullets">
          ${certAndAch.slice(0, 6).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
        </ul>
      </section>`
    : "";

  const mainSkills = skills.length
    ? `<section class="main-section">
        <h2 class="p18-main-title">Pro Skills</h2>
        <div class="p18-skills-grid">
          ${skills.map((s) => `<span class="p18-skill-chip">${escapeHtml(s)}</span>`).join("")}
        </div>
      </section>`
    : "";

  const content = `
    <aside class="p18-side">
      <div>
        <div class="p18-photo-wrap">${photoHtml}</div>
        <div class="p18-pill-tag">${escapeHtml(initials)}</div>
        <h1 class="p18-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p18-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      ${
        contactItems.length
          ? `<div class="side-block">
              ${contactItems
                .map(
                  (c) => `<div class="p18-contact-row">
                    <span class="p18-icon-sq">${c ? c.icon : ""}</span>
                    <div>
                      <div class="p18-contact-lbl">${c ? escapeHtml(c.label) : ""}</div>
                      <div class="p18-contact-val">${c ? escapeHtml(c.value) : ""}</div>
                    </div>
                  </div>`
                )
                .join("")}
            </div>`
          : ""
      }
      ${
        data.summary
          ? `<div class="side-block">
              <h2 class="p18-side-title">About Me</h2>
              <p class="p18-summary">${escapeHtml(data.summary)}</p>
            </div>`
          : ""
      }
      ${
        languages.length
          ? `<div class="side-block">
              <h2 class="p18-side-title">Languages</h2>
              <div class="p18-side-tags">
                ${languages.map((l) => `<span class="p18-side-tag">${escapeHtml(l)}</span>`).join("")}
              </div>
            </div>`
          : ""
      }
      ${
        hobbies.length
          ? `<div class="side-block">
              <h2 class="p18-side-title">Interests</h2>
              <div class="p18-side-tags">
                ${hobbies.map((h) => `<span class="p18-side-tag">${escapeHtml(h)}</span>`).join("")}
              </div>
            </div>`
          : ""
      }
    </aside>
    <main class="p18-main">
      ${mainEdu}
      ${mainExp}
      ${mainProjects}
      ${mainCerts}
      ${mainSkills}
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro18", css, content, options);
}
