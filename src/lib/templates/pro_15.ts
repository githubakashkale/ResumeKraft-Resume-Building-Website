import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

export function renderPro15(data: ResumeSection, options?: ResumeRenderOptions) {
  const info = data.personal_info ?? {};
  const accent = options?.accentColor ?? "#35b6a8";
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
    ? `<img class="p15-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" />`
    : `<div class="p15-photo p15-photo--mono">${escapeHtml(initials)}</div>`;

  const contactItems = [
    info.phone
      ? {
          label: "Mobile",
          value: info.phone,
          icon: `<svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.24 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.57 3.6 1 1 0 01-.24 1z"/></svg>`,
        }
      : null,
    info.email
      ? {
          label: "E-mail",
          value: info.email,
          icon: `<svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5z"/></svg>`,
        }
      : null,
    info.address
      ? {
          label: "Location",
          value: info.address,
          icon: `<svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1114.5 9 2.5 2.5 0 0112 11.5z"/></svg>`,
        }
      : null,
    links.length
      ? {
          label: "Links",
          value: links.join(" | "),
          icon: `<svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M3.9 12a5 5 0 015-5h4v2h-4a3 3 0 100 6h4v2h-4a5 5 0 01-5-5zm6.1 1h4v-2h-4zm5-6h-4v2h4a3 3 0 110 6h-4v2h4a5 5 0 000-10z"/></svg>`,
        }
      : null,
  ].filter((item): item is { label: string; value: string; icon: string } => Boolean(item));

  const skillLevels = [92, 86, 80, 76, 72, 68, 64, 60];

  const css = `
    body.tpl-pro15 .page {
      display: flex;
      flex-direction: column;
      background: #ffffff;
      font-size: calc(8.1pt * var(--rk-scale));
      line-height: calc(1.38 * var(--rk-scale));
      color: #2b2e34;
    }
    .p15-header {
      background: #3a3c3d;
      color: #ffffff;
      padding: 9mm 11mm 8mm 11mm;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8mm;
      position: relative;
      min-height: 44mm;
    }
    .p15-header-left {
      flex: 1;
      text-align: center;
    }
    .p15-name {
      font-size: 24pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #ffffff;
      line-height: 1.08;
      margin-bottom: 2.5mm;
    }
    .p15-role {
      font-size: 8.6pt;
      font-weight: 600;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: ${accent};
      margin-bottom: 2.5mm;
    }
    .p15-header-tagline {
      font-size: 7.7pt;
      line-height: 1.4;
      color: #d8dcdf;
      max-width: 112mm;
      margin: 0 auto;
    }
    .p15-photo-wrap {
      width: 34mm;
      height: 34mm;
      border-radius: 50%;
      border: 3px solid #d9dddf;
      overflow: hidden;
      flex-shrink: 0;
      background: #2b2d2e;
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.25);
    }
    .p15-photo {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .p15-photo--mono {
      display: flex;
      align-items: center;
      justify-content: center;
      background: ${accent};
      color: #ffffff;
      font-size: 16pt;
      font-weight: 800;
      letter-spacing: 0.06em;
    }
    .p15-body {
      display: flex;
      flex: 1;
    }
    .p15-side {
      width: 33%;
      background: #333536;
      color: #e6eaed;
      padding: 5mm 0 8mm 0;
      display: flex;
      flex-direction: column;
      gap: 4mm;
    }
    .p15-ribbon {
      position: relative;
      padding: 2mm 4mm 2mm 6.5mm;
      font-size: 8.6pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #ffffff;
      margin-bottom: 2.2mm;
    }
    .p15-ribbon::after {
      content: "";
      position: absolute;
      left: 0;
      bottom: -2.4mm;
      width: 4mm;
      height: 2.4mm;
      background: rgba(0, 0, 0, 0.35);
      clip-path: polygon(0 0, 100% 0, 100% 100%);
    }
    .p15-ribbon--teal { background: ${accent}; }
    .p15-ribbon--orange { background: #e88735; }
    .p15-ribbon--green { background: #8dc252; }
    .p15-ribbon--yellow { background: #c9be3d; color: #1f2326; }
    .p15-side-inner {
      padding: 0 5.5mm 0 6.5mm;
    }
    .p15-contact-row {
      display: flex;
      align-items: flex-start;
      gap: 2.8mm;
      margin-bottom: 2.8mm;
    }
    .p15-contact-row:last-child { margin-bottom: 0; }
    .p15-icon-circle {
      width: 5.8mm;
      height: 5.8mm;
      border-radius: 50%;
      background: #f3f5f6;
      color: #333536;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 0.3mm;
    }
    .p15-contact-lbl {
      font-size: 6.7pt;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #a8b0b6;
      line-height: 1.2;
    }
    .p15-contact-val {
      font-size: 7.5pt;
      color: #f4f6f8;
      word-break: break-word;
      line-height: 1.28;
    }
    .p15-side-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .p15-side-list li {
      position: relative;
      padding-left: 3.2mm;
      font-size: 7.4pt;
      line-height: 1.35;
      color: #e4e8eb;
      margin-bottom: 1.8mm;
    }
    .p15-side-list li::before {
      content: "";
      position: absolute;
      left: 0;
      top: 1.45mm;
      width: 1.4mm;
      height: 1.4mm;
      border-radius: 50%;
      background: #f4f6f8;
    }
    .p15-skill-item {
      margin-bottom: 2.2mm;
    }
    .p15-skill-name {
      font-size: 7.3pt;
      color: #f0f3f5;
      margin-bottom: 0.8mm;
      font-weight: 600;
    }
    .p15-skill-track {
      height: 1.7mm;
      background: #1f2122;
      width: 100%;
    }
    .p15-skill-fill {
      height: 100%;
      background: #ffffff;
    }
    .p15-lang-wrap {
      display: flex;
      flex-wrap: wrap;
      gap: 1.6mm;
    }
    .p15-lang-pill {
      font-size: 7pt;
      padding: 0.7mm 2.2mm;
      background: rgba(255, 255, 255, 0.12);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 2px;
      color: #f4f6f8;
    }
    .p15-hobbies-row {
      display: flex;
      flex-wrap: wrap;
      gap: 1.6mm 2.6mm;
    }
    .p15-hobby-chip {
      font-size: 7.1pt;
      color: #eef1f3;
      display: inline-flex;
      align-items: center;
      gap: 1.2mm;
    }
    .p15-hobby-dot {
      width: 1.5mm;
      height: 1.5mm;
      border-radius: 50%;
      background: #ded455;
    }
    .p15-main {
      width: 67%;
      background: #ffffff;
      padding: 7.5mm 9.5mm 8mm 9.5mm;
      display: flex;
      flex-direction: column;
      gap: 5mm;
    }
    .p15-section-title {
      font-size: 11.2pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #1e2124;
      margin-bottom: 2.4mm;
      padding-bottom: 1mm;
      border-bottom: 1.5px solid #eceff1;
    }
    .p15-summary {
      font-size: 7.9pt;
      line-height: 1.48;
      color: #4b525a;
    }
    .p15-entry {
      margin-bottom: 3.1mm;
    }
    .p15-entry:last-child { margin-bottom: 0; }
    .p15-entry-head {
      font-size: 8.2pt;
      font-weight: 700;
      line-height: 1.28;
      margin-bottom: 0.8mm;
    }
    .p15-head-orange { color: #e88735; }
    .p15-head-green { color: #6fa636; }
    .p15-head-teal { color: ${accent}; }
    .p15-entry-sub {
      font-size: 7.4pt;
      color: #6b7280;
      font-weight: 600;
      margin-bottom: 0.8mm;
    }
    .p15-bullets {
      list-style: disc;
      padding-left: 3.8mm;
      margin: 0;
    }
    .p15-bullets li {
      font-size: 7.6pt;
      line-height: 1.38;
      color: #3f454d;
      margin-bottom: 0.7mm;
    }
    .p15-proj-desc {
      font-size: 7.6pt;
      line-height: 1.36;
      color: #3f454d;
      margin-bottom: 0.5mm;
    }
    .p15-proj-meta {
      font-size: 7pt;
      color: #6b7280;
    }
  `;

  const sideContact = contactItems.length
    ? `<div class="side-block">
        <div class="p15-ribbon p15-ribbon--teal">Information</div>
        <div class="p15-side-inner">
          ${contactItems
            .map(
              (c) => `<div class="p15-contact-row">
                <div class="p15-icon-circle">${c ? c.icon : ""}</div>
                <div>
                  <div class="p15-contact-lbl">${c ? escapeHtml(c.label) : ""}</div>
                  <div class="p15-contact-val">${c ? escapeHtml(c.value) : ""}</div>
                </div>
              </div>`
            )
            .join("")}
        </div>
      </div>`
    : "";

  const sideCerts = certifications.length
    ? `<div class="side-block">
        <div class="p15-ribbon p15-ribbon--orange">Certificates</div>
        <div class="p15-side-inner">
          <ul class="p15-side-list">
            ${certifications.slice(0, 6).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
          </ul>
        </div>
      </div>`
    : "";

  const sideSkills = skills.length
    ? `<div class="side-block">
        <div class="p15-ribbon p15-ribbon--green">Special Skills</div>
        <div class="p15-side-inner">
          ${skills
            .slice(0, 8)
            .map((s, idx) => {
              const w = skillLevels[idx] ?? 58;
              return `<div class="p15-skill-item">
                <div class="p15-skill-name">${escapeHtml(s)}</div>
                <div class="p15-skill-track"><div class="p15-skill-fill" style="width:${w}%"></div></div>
              </div>`;
            })
            .join("")}
        </div>
      </div>`
    : "";

  const sideLangs = languages.length
    ? `<div class="side-block">
        <div class="p15-ribbon p15-ribbon--teal">Languages</div>
        <div class="p15-side-inner">
          <div class="p15-lang-wrap">
            ${languages.map((l) => `<span class="p15-lang-pill">${escapeHtml(l)}</span>`).join("")}
          </div>
        </div>
      </div>`
    : "";

  const sideHobbies = hobbies.length
    ? `<div class="side-block">
        <div class="p15-ribbon p15-ribbon--yellow">Hobbies</div>
        <div class="p15-side-inner">
          <div class="p15-hobbies-row">
            ${hobbies.map((h) => `<span class="p15-hobby-chip"><span class="p15-hobby-dot"></span>${escapeHtml(h)}</span>`).join("")}
          </div>
        </div>
      </div>`
    : "";

  const mainProfile = data.summary
    ? `<section class="main-section">
        <h2 class="p15-section-title">Profile</h2>
        <p class="p15-summary">${escapeHtml(data.summary)}</p>
      </section>`
    : "";

  const mainEdu = education.length
    ? `<section class="main-section">
        <h2 class="p15-section-title">Education</h2>
        ${education
          .map(
            (ed) => `<article class="p15-entry">
              <div class="p15-entry-head p15-head-orange">${escapeHtml(ed.institution)}${ed.degree ? ` | ${escapeHtml(ed.degree)}` : ""}${ed.year ? ` / ${escapeHtml(ed.year)}` : ""}</div>
              ${ed.grade ? `<div class="p15-entry-sub">Grade: ${escapeHtml(ed.grade)}</div>` : ""}
            </article>`
          )
          .join("")}
      </section>`
    : "";

  const mainExp = experience.length
    ? `<section class="main-section">
        <h2 class="p15-section-title">Experience</h2>
        ${experience
          .map(
            (ex) => `<article class="p15-entry">
              <div class="p15-entry-head p15-head-green">${escapeHtml(ex.company)}${ex.title ? ` | ${escapeHtml(ex.title)}` : ""}${ex.duration ? ` / ${escapeHtml(ex.duration)}` : ""}</div>
              ${ex.location ? `<div class="p15-entry-sub">${escapeHtml(ex.location)}</div>` : ""}
              ${
                ex.bullets && ex.bullets.length
                  ? `<ul class="p15-bullets">${ex.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
                  : ""
              }
            </article>`
          )
          .join("")}
      </section>`
    : "";

  const mainProjects = projects.length
    ? `<section class="main-section">
        <h2 class="p15-section-title">Projects</h2>
        ${projects
          .map(
            (p) => `<article class="p15-entry">
              <div class="p15-entry-head p15-head-teal">${escapeHtml(p.name)}</div>
              ${p.description ? `<p class="p15-proj-desc">${escapeHtml(p.description)}</p>` : ""}
              ${
                (p.technologies && p.technologies.length) || p.link
                  ? `<div class="p15-proj-meta">${
                      p.technologies && p.technologies.length
                        ? `<strong>Tech:</strong> ${p.technologies.map(escapeHtml).join(", ")}`
                        : ""
                    }${p.link ? `${p.technologies && p.technologies.length ? " &bull; " : ""}${escapeHtml(p.link)}` : ""}</div>`
                  : ""
              }
            </article>`
          )
          .join("")}
      </section>`
    : "";

  const mainAch = achievements.length
    ? `<section class="main-section">
        <h2 class="p15-section-title">Achievements</h2>
        <ul class="p15-bullets">
          ${achievements.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}
        </ul>
      </section>`
    : "";

  const tagline = data.summary
    ? data.summary.split(".")[0].trim() + (data.summary.includes(".") ? "." : "")
    : "";

  const content = `
    <header class="p15-header">
      <div class="p15-header-left">
        <h1 class="p15-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p15-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        ${tagline ? `<p class="p15-header-tagline">${escapeHtml(tagline.slice(0, 150))}</p>` : ""}
      </div>
      <div class="p15-photo-wrap">${photoHtml}</div>
    </header>
    <div class="p15-body">
      <aside class="p15-side">
        ${sideContact}
        ${sideCerts}
        ${sideSkills}
        ${sideLangs}
        ${sideHobbies}
      </aside>
      <main class="p15-main">
        ${mainProfile}
        ${mainEdu}
        ${mainExp}
        ${mainProjects}
        ${mainAch}
      </main>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro15", css, content, options);
}
