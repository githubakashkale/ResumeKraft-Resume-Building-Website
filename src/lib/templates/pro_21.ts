import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

export function renderPro21(data: ResumeSection, options?: ResumeRenderOptions) {
  const info = data.personal_info ?? {};
  const accent = options?.accentColor ?? "#66a9dc";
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
    ? `<img class="p21-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" />`
    : `<div class="p21-photo p21-photo--mono">${escapeHtml(initials)}</div>`;

  const contactItems = [
    info.phone
      ? {
          label: "Mobile",
          value: info.phone,
          icon: `<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.24 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.57 3.6 1 1 0 01-.24 1z"/></svg>`,
        }
      : null,
    info.email
      ? {
          label: "E-mail",
          value: info.email,
          icon: `<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>`,
        }
      : null,
    info.address
      ? {
          label: "Living place",
          value: info.address,
          icon: `<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11a7 7 0 1114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
        }
      : null,
    links.length
      ? {
          label: "Portfolio / Links",
          value: links.join(" • "),
          icon: `<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>`,
        }
      : null,
  ].filter((item): item is { label: string; value: string; icon: string } => Boolean(item));

  const barLevels = [90, 82, 76, 86, 72, 68, 80, 65];

  const css = `
    body.tpl-pro21 .page {
      display: grid;
      grid-template-columns: 35% 65%;
      background: #ffffff;
      font-size: calc(8pt * var(--rk-scale));
      line-height: calc(1.38 * var(--rk-scale));
      color: #4b5563;
      min-height: 297mm;
    }
    .p21-left {
      padding: 8mm 6mm 8mm 7.5mm;
      display: flex;
      flex-direction: column;
      gap: 4.8mm;
      background: #ffffff;
    }
    .p21-kicker {
      font-size: 13pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      text-align: center;
      color: #111827;
      margin-bottom: 2.5mm;
    }
    .p21-photo-box {
      width: 39mm;
      height: 46mm;
      margin: 0 auto 2.5mm auto;
      overflow: hidden;
      background: #eef4f9;
      border: 1px solid #d7e4ef;
    }
    .p21-photo {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .p21-photo--mono {
      display: flex;
      align-items: center;
      justify-content: center;
      background: ${accent};
      color: #ffffff;
      font-size: 20pt;
      font-weight: 800;
    }
    .p21-name {
      font-size: 14.5pt;
      font-weight: 800;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      text-align: center;
      color: #111827;
      line-height: 1.15;
    }
    .p21-role {
      font-size: 8pt;
      text-align: center;
      color: #6b7280;
      margin-top: 1mm;
      font-weight: 500;
    }
    .p21-side-title {
      font-size: 10.6pt;
      font-weight: 800;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      color: ${accent};
      margin-bottom: 2.5mm;
    }
    .p21-info-row {
      display: flex;
      align-items: flex-start;
      gap: 2.4mm;
      margin-bottom: 2.4mm;
    }
    .p21-info-row:last-child { margin-bottom: 0; }
    .p21-info-icon {
      width: 6mm;
      height: 6mm;
      border: 1.3px solid ${accent};
      color: ${accent};
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 0.3mm;
    }
    .p21-info-lbl {
      font-size: 7.2pt;
      font-weight: 700;
      color: #1f2937;
      line-height: 1.2;
    }
    .p21-info-val {
      font-size: 7.1pt;
      color: #6b7280;
      word-break: break-word;
      line-height: 1.3;
    }
    .p21-skill-row {
      display: grid;
      grid-template-columns: 1fr 27mm;
      align-items: center;
      gap: 2mm;
      margin-bottom: 2.2mm;
    }
    .p21-skill-name {
      font-size: 7.2pt;
      color: #4b5563;
      line-height: 1.2;
    }
    .p21-skill-track {
      height: 1.8mm;
      background: #e2e8f0;
      width: 100%;
    }
    .p21-skill-fill {
      height: 100%;
      background: ${accent};
    }
    .p21-lang-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 1.4mm;
    }
    .p21-lang-tag {
      font-size: 7.1pt;
      padding: 0.7mm 2.2mm;
      border: 1px solid ${accent};
      color: ${accent};
      font-weight: 600;
      border-radius: 2px;
    }
    .p21-right {
      display: flex;
      flex-direction: column;
    }
    .p21-banner {
      background: ${accent};
      color: #ffffff;
      padding: 9mm 9mm 3mm 7mm;
    }
    .p21-banner-title {
      font-size: 11.4pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #ffffff;
    }
    .p21-profile-band {
      padding: 3.5mm 9mm 4mm 7mm;
      font-size: 7.8pt;
      line-height: 1.45;
      color: #4b5563;
      border-bottom: 3.5mm solid ${accent};
      margin-bottom: 5mm;
    }
    .p21-right-body {
      padding: 0 9mm 8mm 7mm;
      display: flex;
      flex-direction: column;
      gap: 4.8mm;
    }
    .p21-main-title {
      font-size: 11pt;
      font-weight: 800;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      color: ${accent};
      margin-bottom: 2.6mm;
    }
    .p21-entry {
      position: relative;
      padding-left: 5.8mm;
      margin-bottom: 3mm;
    }
    .p21-entry:last-child { margin-bottom: 0; }
    .p21-ring {
      position: absolute;
      left: 0;
      top: 0.8mm;
      width: 3.5mm;
      height: 3.5mm;
      border-radius: 50%;
      border: 1.2px solid ${accent};
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .p21-ring::after {
      content: "";
      width: 1.6mm;
      height: 1.6mm;
      border-radius: 50%;
      background: ${accent};
    }
    .p21-entry-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 3mm;
      margin-bottom: 0.7mm;
    }
    .p21-entry-title {
      font-size: 8.2pt;
      font-weight: 800;
      color: #1f2937;
      line-height: 1.26;
    }
    .p21-entry-date {
      font-size: 7.2pt;
      font-weight: 700;
      color: #1f2937;
      white-space: nowrap;
      text-transform: uppercase;
    }
    .p21-entry-sub {
      font-size: 7.4pt;
      color: #6b7280;
      line-height: 1.38;
    }
    .p21-bullets {
      list-style: disc;
      padding-left: 3.8mm;
      margin: 0.7mm 0 0 0;
    }
    .p21-bullets li {
      font-size: 7.45pt;
      line-height: 1.36;
      color: #4b5563;
      margin-bottom: 0.55mm;
    }
    .p21-subhead {
      font-size: 7.8pt;
      font-weight: 800;
      color: #1f2937;
      margin: 1.6mm 0 0.8mm 0;
    }
  `;

  const sideInfo = contactItems.length
    ? `<div class="side-block">
        <h2 class="p21-side-title">Information</h2>
        ${contactItems
          .map(
            (c) => `<div class="p21-info-row">
              <span class="p21-info-icon">${c ? c.icon : ""}</span>
              <div>
                <div class="p21-info-lbl">${c ? escapeHtml(c.label) : ""}</div>
                <div class="p21-info-val">${c ? escapeHtml(c.value) : ""}</div>
              </div>
            </div>`
          )
          .join("")}
      </div>`
    : "";

  const sideSkills = skills.length
    ? `<div class="side-block">
        <h2 class="p21-side-title">Skills</h2>
        ${skills
          .slice(0, 8)
          .map(
            (s, idx) => `<div class="p21-skill-row">
              <div class="p21-skill-name">${escapeHtml(s)}</div>
              <div class="p21-skill-track"><div class="p21-skill-fill" style="width:${barLevels[idx] ?? 70}%"></div></div>
            </div>`
          )
          .join("")}
      </div>`
    : "";

  const sideLangs = languages.length
    ? `<div class="side-block">
        <h2 class="p21-side-title">Languages</h2>
        <div class="p21-lang-tags">
          ${languages.map((l) => `<span class="p21-lang-tag">${escapeHtml(l)}</span>`).join("")}
        </div>
      </div>`
    : "";

  const mainEdu = education.length
    ? `<section class="main-section">
        <h2 class="p21-main-title">Education</h2>
        ${education
          .map(
            (ed) => `<article class="p21-entry">
              <span class="p21-ring"></span>
              <div class="p21-entry-head">
                <div class="p21-entry-title">${escapeHtml(ed.institution)} | ${escapeHtml(ed.degree)}</div>
                <div class="p21-entry-date">${escapeHtml(ed.year)}</div>
              </div>
              ${ed.grade ? `<div class="p21-entry-sub">Grade: ${escapeHtml(ed.grade)}</div>` : ""}
            </article>`
          )
          .join("")}
      </section>`
    : "";

  const mainExp = experience.length
    ? `<section class="main-section">
        <h2 class="p21-main-title">Experience</h2>
        ${experience
          .map(
            (ex) => `<article class="p21-entry">
              <span class="p21-ring"></span>
              <div class="p21-entry-head">
                <div class="p21-entry-title">${escapeHtml(ex.company)} | ${escapeHtml(ex.title)}</div>
                <div class="p21-entry-date">${escapeHtml(ex.duration)}</div>
              </div>
              ${ex.location ? `<div class="p21-entry-sub">${escapeHtml(ex.location)}</div>` : ""}
              ${
                ex.bullets && ex.bullets.length
                  ? `<ul class="p21-bullets">${ex.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
                  : ""
              }
            </article>`
          )
          .join("")}
      </section>`
    : "";

  const mainProjects = projects.length
    ? `<section class="main-section">
        <h2 class="p21-main-title">Projects</h2>
        ${projects
          .map(
            (p) => `<article class="p21-entry">
              <span class="p21-ring"></span>
              <div class="p21-entry-head">
                <div class="p21-entry-title">${escapeHtml(p.name)}</div>
                ${p.link ? `<div class="p21-entry-date" style="text-transform:none;font-weight:500;">${escapeHtml(p.link)}</div>` : ""}
              </div>
              ${p.description ? `<div class="p21-entry-sub">${escapeHtml(p.description)}</div>` : ""}
              ${p.technologies && p.technologies.length ? `<div class="p21-entry-sub"><strong>Tech:</strong> ${p.technologies.map(escapeHtml).join(", ")}</div>` : ""}
            </article>`
          )
          .join("")}
      </section>`
    : "";

  const extra =
    certifications.length || achievements.length || hobbies.length
      ? `<section class="main-section">
          <h2 class="p21-main-title">Special Skills &amp; Certs</h2>
          ${
            certifications.length
              ? `<div class="p21-subhead">Certifications:</div><ul class="p21-bullets">${certifications.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>`
              : ""
          }
          ${
            achievements.length
              ? `<div class="p21-subhead">Achievements:</div><ul class="p21-bullets">${achievements.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul>`
              : ""
          }
          ${
            hobbies.length
              ? `<div class="p21-subhead">Interests:</div><div class="p21-entry-sub">${hobbies.map(escapeHtml).join(" &bull; ")}</div>`
              : ""
          }
        </section>`
      : "";

  const content = `
    <aside class="p21-left">
      <div>
        <div class="p21-kicker">Resume</div>
        <div class="p21-photo-box">${photoHtml}</div>
        <h1 class="p21-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p21-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      ${sideInfo}
      ${sideSkills}
      ${sideLangs}
    </aside>
    <main class="p21-right">
      <div class="p21-banner">
        <div class="p21-banner-title">Profile</div>
      </div>
      <div class="p21-profile-band">
        ${escapeHtml(data.summary || "")}
      </div>
      <div class="p21-right-body">
        ${mainEdu}
        ${mainExp}
        ${mainProjects}
        ${extra}
      </div>
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro21", css, content, options);
}
