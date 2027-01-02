import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 61 — Peach Editorial
 * Soft warm blush-peach sidebar with centered wide-tracked name, circular
 * photo, crisp white rule dividers, and delicate diamond-tipped section lines.
 */
export function renderPro61(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#C98D6B";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const links = info.links ?? [];
  const experience = data.experience ?? [];
  const education = data.education ?? [];
  const projects = data.projects ?? [];
  const languages = data.languages ?? [];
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
    ? `<img class="p61-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Profile")}" />`
    : `<div class="p61-photo p61-photo--monogram">${escapeHtml(initials)}</div>`;

  const eduHtml = education
    .slice(0, 3)
    .map(
      (item) => `
      <div class="p61-side-edu">
        <div class="p61-side-edu-deg">${escapeHtml(item.degree)}</div>
        <div class="p61-side-edu-school">${escapeHtml(item.institution)}</div>
        <div class="p61-side-edu-yr">${escapeHtml(item.year)}${item.grade ? ` · ${escapeHtml(item.grade)}` : ""}</div>
      </div>`
    )
    .join("");

  const skillsHtml = skills
    .slice(0, 8)
    .map((s) => `<div class="p61-side-skill">${escapeHtml(s)}</div>`)
    .join("");

  const langsHtml = languages
    .slice(0, 4)
    .map((l) => `<div class="p61-side-skill">${escapeHtml(l)}</div>`)
    .join("");

  const expHtml = experience
    .slice(0, 3)
    .map(
      (item) => `
      <article class="p61-exp-item">
        <h3 class="p61-exp-title">${escapeHtml(item.title)}</h3>
        <div class="p61-exp-sub">${escapeHtml(item.company)}${item.location ? ` / ${escapeHtml(item.location)}` : ""} / ${escapeHtml(item.duration)}</div>
        ${
          item.bullets?.length
            ? `<ul class="p61-bullets">${item.bullets.slice(0, 4).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
            : ""
        }
      </article>`
    )
    .join("");

  const projHtml = projects.length
    ? `<section class="p61-main-sec">
        <h2 class="p61-main-h2">Projects</h2>
        <div class="p61-rule"><span class="p61-diamond"></span></div>
        ${projects
          .slice(0, 2)
          .map(
            (p) => `
          <article class="p61-exp-item">
            <h3 class="p61-exp-title">${escapeHtml(p.name)}</h3>
            <p class="p61-body-text">${escapeHtml(p.description)}</p>
            ${p.technologies?.length ? `<div class="p61-tech">${p.technologies.slice(0, 5).map(escapeHtml).join(" · ")}</div>` : ""}
          </article>`
          )
          .join("")}
      </section>`
    : "";

  const certsHtml = certifications.length
    ? `<section class="p61-main-sec">
        <h2 class="p61-main-h2">Certifications</h2>
        <div class="p61-rule"><span class="p61-diamond"></span></div>
        <ul class="p61-bullets">${certifications.slice(0, 3).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>
      </section>`
    : "";

  const css = `
    body.tpl-pro61 .page {
      display: grid;
      grid-template-columns: 73mm 1fr;
      background: #ffffff;
      color: #3f3834;
      font-family: var(--rk-font);
      font-size: 7.9pt;
      line-height: 1.48;
      min-height: 297mm;
    }
    .p61-sidebar {
      background: #fdece1;
      background: color-mix(in srgb, ${accent} 17%, #ffffff);
      padding: 10mm 7mm 8mm 7mm;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 4.5mm;
    }
    .p61-name {
      font-size: 20pt;
      font-weight: 500;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: #3d3530;
      line-height: 1.38;
    }
    .p61-job {
      font-size: 7.6pt;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: ${accent};
      font-weight: 600;
      margin-top: -2mm;
    }
    .p61-photo {
      width: 39mm;
      height: 39mm;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid #ffffff;
      display: block;
    }
    .p61-photo--monogram {
      display: flex;
      align-items: center;
      justify-content: center;
      background: ${accent};
      color: #ffffff;
      font-size: 22pt;
      font-weight: 600;
      letter-spacing: 0.08em;
    }
    .p61-side-sec {
      width: 100%;
    }
    .p61-side-h2 {
      font-size: 9pt;
      font-weight: 700;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: #2f2926;
      padding-bottom: 2.2mm;
      border-bottom: 1.5px solid #ffffff;
      margin-bottom: 3mm;
    }
    .p61-contact-item {
      margin-bottom: 2.6mm;
      font-size: 7.5pt;
      color: #4b433e;
      word-break: break-word;
    }
    .p61-contact-ico {
      display: block;
      font-size: 9.5pt;
      color: #6b5e57;
      margin-bottom: 0.4mm;
    }
    .p61-side-edu + .p61-side-edu {
      margin-top: 3mm;
    }
    .p61-side-edu-deg {
      font-size: 7.9pt;
      font-weight: 700;
      color: #3a322d;
    }
    .p61-side-edu-school {
      font-size: 7.5pt;
      color: #574d47;
    }
    .p61-side-edu-yr {
      font-size: 7.2pt;
      color: #786b64;
    }
    .p61-side-skill {
      font-size: 7.7pt;
      color: #4b433e;
      padding: 1mm 0;
    }
    .p61-main {
      padding: 13mm 11mm 10mm 11mm;
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .p61-main-h2 {
      font-size: 10.5pt;
      font-weight: 500;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: #4b433e;
    }
    .p61-rule {
      position: relative;
      height: 1px;
      background: #f5d8c8;
      background: color-mix(in srgb, ${accent} 32%, #ffffff);
      margin: 2.6mm 0 3.6mm 0;
    }
    .p61-diamond {
      position: absolute;
      left: 34%;
      top: 50%;
      width: 2.2mm;
      height: 2.2mm;
      background: #f5d8c8;
      background: color-mix(in srgb, ${accent} 36%, #ffffff);
      transform: translateY(-50%) rotate(45deg);
    }
    .p61-body-text {
      font-size: 7.9pt;
      color: #4b433e;
      line-height: 1.52;
    }
    .p61-exp-item + .p61-exp-item {
      margin-top: 4.2mm;
    }
    .p61-exp-title {
      font-size: 8.6pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #2f2926;
    }
    .p61-exp-sub {
      font-size: 7.6pt;
      color: #6b5e57;
      margin-top: 0.6mm;
      margin-bottom: 1.4mm;
    }
    .p61-bullets {
      margin: 0;
      padding-left: 3.8mm;
      font-size: 7.7pt;
      color: #4b433e;
    }
    .p61-bullets li + li { margin-top: 0.9mm; }
    .p61-tech {
      font-size: 7.3pt;
      color: ${accent};
      margin-top: 0.8mm;
      font-weight: 600;
    }
  `;

  const content = `
    <aside class="p61-sidebar">
      <h1 class="p61-name">${escapeHtml(firstName)}${lastName ? `<br />${escapeHtml(lastName)}` : ""}</h1>
      ${info.jobTitle ? `<div class="p61-job">${escapeHtml(info.jobTitle)}</div>` : ""}
      ${photoHtml}
      <section class="p61-side-sec">
        <h2 class="p61-side-h2">Contact</h2>
        ${info.address ? `<div class="p61-contact-item"><span class="p61-contact-ico">⌂</span>${escapeHtml(info.address)}</div>` : ""}
        ${info.phone ? `<div class="p61-contact-item"><span class="p61-contact-ico">☎</span>${escapeHtml(info.phone)}</div>` : ""}
        ${info.email ? `<div class="p61-contact-item"><span class="p61-contact-ico">✉</span>${escapeHtml(info.email)}</div>` : ""}
        ${links.slice(0, 1).map((l) => `<div class="p61-contact-item"><span class="p61-contact-ico">↗</span>${escapeHtml(l)}</div>`).join("")}
      </section>
      ${eduHtml ? `<section class="p61-side-sec"><h2 class="p61-side-h2">Education</h2>${eduHtml}</section>` : ""}
      ${skillsHtml ? `<section class="p61-side-sec"><h2 class="p61-side-h2">Skills</h2>${skillsHtml}</section>` : ""}
      ${langsHtml ? `<section class="p61-side-sec"><h2 class="p61-side-h2">Languages</h2>${langsHtml}</section>` : ""}
    </aside>
    <main class="p61-main">
      ${data.summary ? `<section class="p61-main-sec"><h2 class="p61-main-h2">Professional Profile</h2><div class="p61-rule"><span class="p61-diamond"></span></div><p class="p61-body-text">${escapeHtml(data.summary)}</p></section>` : ""}
      ${expHtml ? `<section class="p61-main-sec"><h2 class="p61-main-h2">Work Experience</h2><div class="p61-rule"><span class="p61-diamond"></span></div>${expHtml}</section>` : ""}
      ${projHtml}
      ${certsHtml}
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro61", css, content, options);
}
