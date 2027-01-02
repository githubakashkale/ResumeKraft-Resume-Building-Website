import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

export function renderPro20(data: ResumeSection, options?: ResumeRenderOptions) {
  const info = data.personal_info ?? {};
  const accent = options?.accentColor ?? "#d4a28c";
  const skills = collectSkills(data);
  const experience = data.experience ?? [];
  const education = data.education ?? [];
  const projects = data.projects ?? [];
  const certifications = data.certifications ?? [];
  const languages = data.languages ?? [];
  const hobbies = data.hobbies ?? [];
  const achievements = data.achievements ?? [];
  const links = info.links ?? [];

  const nameParts = (info.name || "Your Name").trim().split(/\s+/);
  const firstName = nameParts[0] || "Your";
  const lastName = nameParts.slice(1).join(" ");
  const initials = nameParts
    .slice(0, 2)
    .map((p) => (p[0] ? p[0].toUpperCase() : ""))
    .join("") || "R";

  const photoHtml = info.photoUrl
    ? `<img class="p20-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" />`
    : `<div class="p20-photo p20-photo--mono">${escapeHtml(initials)}</div>`;

  const contactItems = [
    info.address
      ? {
          value: info.address,
          icon: `<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="#374151" stroke-width="1.8"><path d="M12 21s-7-6.2-7-11a7 7 0 1114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
        }
      : null,
    info.phone
      ? {
          value: info.phone,
          icon: `<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="#374151" stroke-width="1.8"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.24 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.57 3.6 1 1 0 01-.24 1z"/></svg>`,
        }
      : null,
    info.email
      ? {
          value: info.email,
          icon: `<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="#374151" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>`,
        }
      : null,
    links.length
      ? {
          value: links.join(" • "),
          icon: `<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="#374151" stroke-width="1.8"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>`,
        }
      : null,
  ].filter((item): item is { value: string; icon: string } => Boolean(item));

  const css = `
    body.tpl-pro20 .page {
      background: #ffffff;
      padding: 8mm 10mm 9mm 10mm;
      font-size: calc(8pt * var(--rk-scale));
      line-height: calc(1.42 * var(--rk-scale));
      color: #2b2928;
      display: flex;
      flex-direction: column;
      min-height: 297mm;
    }
    .p20-top-strip {
      display: grid;
      grid-template-columns: 36% 64%;
      align-items: center;
      margin-bottom: 5mm;
    }
    .p20-top-rule {
      height: 1.5px;
      background: #1f1d1c;
      margin-right: 6mm;
    }
    .p20-top-role {
      font-size: 7.4pt;
      font-weight: 700;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #1f1d1c;
    }
    .p20-grid {
      display: grid;
      grid-template-columns: 36% 64%;
      flex: 1;
    }
    .p20-left {
      padding-right: 7mm;
      border-right: 1px solid #d6d3d1;
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
      text-align: center;
    }
    .p20-name-first {
      font-size: 20pt;
      font-weight: 400;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #1f1d1c;
      line-height: 1.1;
    }
    .p20-name-last {
      font-size: 17pt;
      font-weight: 300;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: ${accent};
      line-height: 1.2;
      margin-top: 1mm;
    }
    .p20-photo-ring {
      width: 38mm;
      height: 38mm;
      border-radius: 50%;
      overflow: hidden;
      margin: 2.5mm auto 0 auto;
      border: 3px solid #f4ece7;
      background: #f4ece7;
    }
    .p20-photo {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .p20-photo--mono {
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f7efe9;
      color: ${accent};
      font-size: 16pt;
      font-weight: 600;
      letter-spacing: 0.1em;
    }
    .p20-left-head {
      font-size: 8.8pt;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #4b4846;
      padding: 1.2mm 0;
      border-top: 1px solid #bdb8b4;
      border-bottom: 1px solid #bdb8b4;
      margin-bottom: 2.6mm;
    }
    .p20-contact-list {
      display: flex;
      flex-direction: column;
      gap: 2.4mm;
      align-items: flex-end;
    }
    .p20-contact-item {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 2.5mm;
      width: 100%;
      text-align: right;
    }
    .p20-contact-text {
      font-size: 7.3pt;
      color: #2b2928;
      word-break: break-word;
      line-height: 1.3;
    }
    .p20-contact-badge {
      width: 6.4mm;
      height: 6.4mm;
      border-radius: 50%;
      background: #f4e3d8;
      border: 1px solid ${accent};
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .p20-edu-item {
      margin-bottom: 2.5mm;
      text-align: right;
    }
    .p20-edu-item:last-child { margin-bottom: 0; }
    .p20-edu-deg {
      font-size: 7.7pt;
      font-weight: 700;
      color: #1f1d1c;
    }
    .p20-edu-inst {
      font-size: 7.3pt;
      color: #4b4846;
    }
    .p20-edu-yr {
      font-size: 6.9pt;
      color: ${accent};
      font-weight: 600;
    }
    .p20-skill-list {
      list-style: none;
      padding: 0;
      margin: 0;
      text-align: right;
    }
    .p20-skill-list li {
      font-size: 7.5pt;
      font-weight: 600;
      color: #2b2928;
      margin-bottom: 1.3mm;
    }
    .p20-right {
      padding-left: 7mm;
      display: flex;
      flex-direction: column;
      gap: 4.8mm;
    }
    .p20-right-head {
      font-size: 9.2pt;
      font-weight: 400;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #6f6a66;
      border-bottom: 1px solid #c9c4c0;
      padding-bottom: 1.2mm;
      margin-bottom: 2.5mm;
    }
    .p20-summary {
      font-size: 7.9pt;
      line-height: 1.5;
      color: #3f3d3b;
    }
    .p20-entry {
      margin-bottom: 3.4mm;
    }
    .p20-entry:last-child { margin-bottom: 0; }
    .p20-entry-title {
      font-size: 8.4pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #1f1d1c;
      line-height: 1.25;
    }
    .p20-entry-sub {
      font-size: 7.5pt;
      color: ${accent};
      font-weight: 600;
      padding-bottom: 1.1mm;
      margin-bottom: 1.4mm;
      border-bottom: 1px solid #e7e5e4;
    }
    .p20-bullets {
      list-style: disc;
      padding-left: 3.8mm;
      margin: 0;
    }
    .p20-bullets li {
      font-size: 7.55pt;
      line-height: 1.4;
      color: #3f3d3b;
      margin-bottom: 0.65mm;
    }
    .p20-desc {
      font-size: 7.55pt;
      line-height: 1.4;
      color: #3f3d3b;
    }
    .p20-meta {
      font-size: 7pt;
      color: #78716c;
      margin-top: 0.5mm;
    }
  `;

  const leftContact = contactItems.length
    ? `<div class="side-block">
        <div class="p20-left-head">Contact</div>
        <div class="p20-contact-list">
          ${contactItems
            .map(
              (c) => `<div class="p20-contact-item">
                <span class="p20-contact-text">${c ? escapeHtml(c.value) : ""}</span>
                <span class="p20-contact-badge">${c ? c.icon : ""}</span>
              </div>`
            )
            .join("")}
        </div>
      </div>`
    : "";

  const leftEdu = education.length
    ? `<div class="side-block">
        <div class="p20-left-head">Education</div>
        ${education
          .map(
            (ed) => `<div class="p20-edu-item">
              <div class="p20-edu-deg">${escapeHtml(ed.degree)}</div>
              <div class="p20-edu-inst">${escapeHtml(ed.institution)}</div>
              <div class="p20-edu-yr">${escapeHtml(ed.year)}${ed.grade ? ` &bull; ${escapeHtml(ed.grade)}` : ""}</div>
            </div>`
          )
          .join("")}
      </div>`
    : "";

  const leftSkills = skills.length
    ? `<div class="side-block">
        <div class="p20-left-head">Skills</div>
        <ul class="p20-skill-list">
          ${skills.slice(0, 10).map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
        </ul>
      </div>`
    : "";

  const leftLangs = languages.length
    ? `<div class="side-block">
        <div class="p20-left-head">Languages</div>
        <ul class="p20-skill-list">
          ${languages.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}
        </ul>
      </div>`
    : "";

  const rightSummary = data.summary
    ? `<section class="main-section">
        <h2 class="p20-right-head">Professional Profile</h2>
        <p class="p20-summary">${escapeHtml(data.summary)}</p>
      </section>`
    : "";

  const rightExp = experience.length
    ? `<section class="main-section">
        <h2 class="p20-right-head">Work Experience</h2>
        ${experience
          .map(
            (ex) => `<article class="p20-entry">
              <div class="p20-entry-title">${escapeHtml(ex.title)}</div>
              <div class="p20-entry-sub">${escapeHtml(ex.company)}${ex.location ? ` / ${escapeHtml(ex.location)}` : ""}${ex.duration ? ` / ${escapeHtml(ex.duration)}` : ""}</div>
              ${
                ex.bullets && ex.bullets.length
                  ? `<ul class="p20-bullets">${ex.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
                  : ""
              }
            </article>`
          )
          .join("")}
      </section>`
    : "";

  const rightProjects = projects.length
    ? `<section class="main-section">
        <h2 class="p20-right-head">Selected Projects</h2>
        ${projects
          .map(
            (p) => `<article class="p20-entry">
              <div class="p20-entry-title">${escapeHtml(p.name)}</div>
              ${p.technologies && p.technologies.length ? `<div class="p20-entry-sub">${p.technologies.map(escapeHtml).join(" &bull; ")}</div>` : ""}
              ${p.description ? `<p class="p20-desc">${escapeHtml(p.description)}</p>` : ""}
              ${p.link ? `<div class="p20-meta">${escapeHtml(p.link)}</div>` : ""}
            </article>`
          )
          .join("")}
      </section>`
    : "";

  const extra = [...certifications, ...achievements];
  const rightExtra =
    extra.length || hobbies.length
      ? `<section class="main-section">
          <h2 class="p20-right-head">${extra.length ? "Certifications & Honors" : "Interests"}</h2>
          ${extra.length ? `<ul class="p20-bullets">${extra.slice(0, 5).map((e) => `<li>${escapeHtml(e)}</li>`).join("")}</ul>` : ""}
          ${hobbies.length ? `<div class="p20-meta" style="margin-top:1.5mm;"><strong>Interests:</strong> ${hobbies.map(escapeHtml).join(" &bull; ")}</div>` : ""}
        </section>`
      : "";

  const content = `
    <div class="p20-top-strip">
      <div class="p20-top-rule"></div>
      <div class="p20-top-role">${escapeHtml(info.jobTitle || "Curriculum Vitae")}</div>
    </div>
    <div class="p20-grid">
      <aside class="p20-left">
        <div>
          <h1 class="p20-name-first">${escapeHtml(firstName)}</h1>
          ${lastName ? `<div class="p20-name-last">${escapeHtml(lastName)}</div>` : ""}
          <div class="p20-photo-ring">${photoHtml}</div>
        </div>
        ${leftContact}
        ${leftEdu}
        ${leftSkills}
        ${leftLangs}
      </aside>
      <main class="p20-right">
        ${rightSummary}
        ${rightExp}
        ${rightProjects}
        ${rightExtra}
      </main>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro20", css, content, options);
}
