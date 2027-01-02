import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

export function renderPro16(data: ResumeSection, options?: ResumeRenderOptions) {
  const info = data.personal_info ?? {};
  const accent = options?.accentColor ?? "#8d2a2f";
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
    ? `<img class="p16-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" />`
    : `<div class="p16-photo p16-photo--mono">${escapeHtml(initials)}</div>`;

  const dotCounts = [8, 7, 7, 6, 6, 7, 5, 6];

  const renderDots = (filled: number) => {
    let out = "";
    for (let i = 0; i < 10; i++) {
      out += `<span class="p16-dot${i < filled ? " p16-dot--on" : ""}"></span>`;
    }
    return out;
  };

  const contactLines = [
    info.email ? { lbl: "Email", val: info.email } : null,
    info.phone ? { lbl: "Phone", val: info.phone } : null,
    info.address ? { lbl: "Address", val: info.address } : null,
    links.length ? { lbl: "Web", val: links.join(" • ") } : null,
  ].filter((item): item is { lbl: string; val: string } => Boolean(item));

  const css = `
    body.tpl-pro16 .page {
      background: #f9d8be;
      padding: 6mm;
      display: flex;
      font-size: calc(8pt * var(--rk-scale));
      line-height: calc(1.38 * var(--rk-scale));
      color: #46231f;
    }
    .p16-frame {
      flex: 1;
      border: 2px dashed ${accent};
      padding: 6.5mm 7mm 0 7mm;
      display: flex;
      gap: 8mm;
      min-height: 285mm;
      position: relative;
    }
    .p16-pillar {
      width: 34%;
      background: ${accent};
      color: #fae6d6;
      border-radius: 34mm 34mm 0 0;
      padding: 5.5mm 5mm 7mm 5mm;
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
      flex-shrink: 0;
    }
    .p16-photo-ring {
      width: 44mm;
      height: 44mm;
      border-radius: 50%;
      overflow: hidden;
      margin: 0 auto 1.5mm auto;
      border: 3px solid #f9d8be;
      background: #6c1e22;
      flex-shrink: 0;
    }
    .p16-photo {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .p16-photo--mono {
      display: flex;
      align-items: center;
      justify-content: center;
      background: #6c1e22;
      color: #fae6d6;
      font-size: 20pt;
      font-weight: 800;
      letter-spacing: 0.06em;
    }
    .p16-side-h {
      font-size: 9.8pt;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #fceadd;
      border-bottom: 1px solid rgba(250, 230, 214, 0.55);
      padding-bottom: 1mm;
      margin-bottom: 2.2mm;
    }
    .p16-skill-row {
      margin-bottom: 2mm;
    }
    .p16-skill-label {
      font-size: 7.4pt;
      color: #fdf0e6;
      margin-bottom: 0.9mm;
      font-weight: 600;
    }
    .p16-dots {
      display: flex;
      gap: 1.2mm;
    }
    .p16-dot {
      width: 2.7mm;
      height: 2.7mm;
      border-radius: 50%;
      border: 1px solid #fae6d6;
      display: inline-block;
    }
    .p16-dot--on {
      background: #fae6d6;
    }
    .p16-side-item {
      margin-bottom: 2mm;
    }
    .p16-side-lbl {
      font-size: 6.7pt;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      color: #f3c4a4;
      font-weight: 700;
    }
    .p16-side-val {
      font-size: 7.3pt;
      color: #fef3eb;
      word-break: break-word;
      line-height: 1.32;
    }
    .p16-lang-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 1.3mm;
    }
    .p16-lang-list li {
      font-size: 7.7pt;
      color: #fdf0e6;
      display: flex;
      align-items: center;
      gap: 2mm;
    }
    .p16-lang-list li::before {
      content: "";
      width: 1.8mm;
      height: 1.8mm;
      border-radius: 50%;
      background: #f9d8be;
      flex-shrink: 0;
    }
    .p16-main {
      flex: 1;
      padding: 4mm 1mm 7mm 0;
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
    }
    .p16-header {
      margin-bottom: 0.5mm;
    }
    .p16-name {
      font-size: 27pt;
      font-weight: 800;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: ${accent};
      line-height: 1.05;
      margin-bottom: 1.2mm;
    }
    .p16-role {
      font-size: 10.5pt;
      font-weight: 600;
      color: ${accent};
      margin-bottom: 2.2mm;
    }
    .p16-summary {
      font-size: 7.8pt;
      line-height: 1.44;
      color: #5c2a24;
    }
    .p16-main-h {
      font-size: 10.6pt;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: ${accent};
      border-bottom: 1.2px solid ${accent};
      padding-bottom: 0.8mm;
      margin-bottom: 2.4mm;
    }
    .p16-entry {
      margin-bottom: 2.7mm;
    }
    .p16-entry:last-child { margin-bottom: 0; }
    .p16-entry-title {
      font-size: 8.2pt;
      font-weight: 700;
      color: #4d1b18;
      line-height: 1.28;
    }
    .p16-entry-sub {
      font-size: 7.4pt;
      color: #7c3831;
      font-weight: 600;
      margin-bottom: 0.7mm;
    }
    .p16-bullets {
      list-style: disc;
      padding-left: 3.8mm;
      margin: 0;
    }
    .p16-bullets li {
      font-size: 7.5pt;
      line-height: 1.35;
      color: #532620;
      margin-bottom: 0.6mm;
    }
    .p16-desc {
      font-size: 7.5pt;
      line-height: 1.35;
      color: #532620;
    }
    .p16-meta {
      font-size: 7pt;
      color: #7c3831;
      margin-top: 0.4mm;
    }
    .p16-interests-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2.5mm;
    }
    .p16-interest-card {
      font-size: 7.3pt;
      font-weight: 700;
      color: ${accent};
      text-transform: uppercase;
      letter-spacing: 0.04em;
      padding: 1.2mm 2mm;
      border: 1px dashed ${accent};
      border-radius: 2px;
      text-align: center;
    }
  `;

  const sideSkills = skills.length
    ? `<div class="side-block">
        <h2 class="p16-side-h">My Skills</h2>
        ${skills
          .slice(0, 7)
          .map(
            (s, idx) => `<div class="p16-skill-row">
              <div class="p16-skill-label">${escapeHtml(s)}</div>
              <div class="p16-dots">${renderDots(dotCounts[idx] ?? 6)}</div>
            </div>`
          )
          .join("")}
      </div>`
    : "";

  const sideContact = contactLines.length
    ? `<div class="side-block">
        <h2 class="p16-side-h">Contact</h2>
        ${contactLines
          .map(
            (c) => `<div class="p16-side-item">
              <div class="p16-side-lbl">${c ? escapeHtml(c.lbl) : ""}</div>
              <div class="p16-side-val">${c ? escapeHtml(c.val) : ""}</div>
            </div>`
          )
          .join("")}
      </div>`
    : "";

  const sideLangs = languages.length
    ? `<div class="side-block">
        <h2 class="p16-side-h">Languages</h2>
        <ul class="p16-lang-list">
          ${languages.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}
        </ul>
      </div>`
    : "";

  const mainEdu = education.length
    ? `<section class="main-section">
        <h2 class="p16-main-h">Education</h2>
        ${education
          .map(
            (ed) => `<article class="p16-entry">
              <div class="p16-entry-title">${ed.year ? `${escapeHtml(ed.year)} / ` : ""}${escapeHtml(ed.degree)}</div>
              <div class="p16-entry-sub">${escapeHtml(ed.institution)}${ed.grade ? ` &bull; ${escapeHtml(ed.grade)}` : ""}</div>
            </article>`
          )
          .join("")}
      </section>`
    : "";

  const mainExp = experience.length
    ? `<section class="main-section">
        <h2 class="p16-main-h">Experience</h2>
        ${experience
          .map(
            (ex) => `<article class="p16-entry">
              <div class="p16-entry-title">${ex.duration ? `${escapeHtml(ex.duration)} / ` : ""}${escapeHtml(ex.title)}</div>
              <div class="p16-entry-sub">${escapeHtml(ex.company)}${ex.location ? ` &bull; ${escapeHtml(ex.location)}` : ""}</div>
              ${
                ex.bullets && ex.bullets.length
                  ? `<ul class="p16-bullets">${ex.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
                  : ""
              }
            </article>`
          )
          .join("")}
      </section>`
    : "";

  const mainProjects = projects.length
    ? `<section class="main-section">
        <h2 class="p16-main-h">Projects</h2>
        ${projects
          .map(
            (p) => `<article class="p16-entry">
              <div class="p16-entry-title">${escapeHtml(p.name)}</div>
              ${p.description ? `<p class="p16-desc">${escapeHtml(p.description)}</p>` : ""}
              ${
                (p.technologies && p.technologies.length) || p.link
                  ? `<div class="p16-meta">${
                      p.technologies && p.technologies.length
                        ? `<strong>Tech:</strong> ${p.technologies.map(escapeHtml).join(", ")}`
                        : ""
                    }${p.link ? `${p.technologies && p.technologies.length ? " • " : ""}${escapeHtml(p.link)}` : ""}</div>`
                  : ""
              }
            </article>`
          )
          .join("")}
      </section>`
    : "";

  const awards = [...certifications, ...achievements];
  const mainAwards = awards.length
    ? `<section class="main-section">
        <h2 class="p16-main-h">Awards / Certificates</h2>
        <ul class="p16-bullets">
          ${awards.slice(0, 6).map((a) => `<li>${escapeHtml(a)}</li>`).join("")}
        </ul>
      </section>`
    : "";

  const mainInterests = hobbies.length
    ? `<section class="main-section">
        <h2 class="p16-main-h">Interests</h2>
        <div class="p16-interests-grid">
          ${hobbies.slice(0, 6).map((h) => `<div class="p16-interest-card">${escapeHtml(h)}</div>`).join("")}
        </div>
      </section>`
    : "";

  const content = `
    <div class="p16-frame">
      <aside class="p16-pillar">
        <div class="p16-photo-ring">${photoHtml}</div>
        ${sideSkills}
        ${sideContact}
        ${sideLangs}
      </aside>
      <main class="p16-main">
        <header class="p16-header">
          <h1 class="p16-name">${escapeHtml(info.name || "Your Name")}</h1>
          ${info.jobTitle ? `<div class="p16-role">${escapeHtml(info.jobTitle)}</div>` : ""}
          ${data.summary ? `<p class="p16-summary">${escapeHtml(data.summary)}</p>` : ""}
        </header>
        ${mainEdu}
        ${mainExp}
        ${mainProjects}
        ${mainAwards}
        ${mainInterests}
      </main>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro16", css, content, options);
}
