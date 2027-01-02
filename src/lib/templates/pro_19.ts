import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

export function renderPro19(data: ResumeSection, options?: ResumeRenderOptions) {
  const info = data.personal_info ?? {};
  const accent = options?.accentColor ?? "#e8702a";
  const nameInk = "#5b3263";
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
    ? `<img class="p19-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" />`
    : `<div class="p19-photo p19-photo--mono">${escapeHtml(initials)}</div>`;

  const contactParts = [
    info.phone ? `<strong>Tel :</strong> ${escapeHtml(info.phone)}` : "",
    info.email ? `<strong>E-mail :</strong> ${escapeHtml(info.email)}` : "",
    info.address ? `<strong>Loc :</strong> ${escapeHtml(info.address)}` : "",
    links.length ? `<strong>Web :</strong> ${links.map(escapeHtml).join(" | ")}` : "",
  ].filter(Boolean);

  const css = `
    body.tpl-pro19 .page {
      background: #ffffff;
      font-size: calc(8pt * var(--rk-scale));
      line-height: calc(1.38 * var(--rk-scale));
      color: #2d2926;
      min-height: 297mm;
      position: relative;
      display: flex;
      flex-direction: column;
    }
    .p19-stripe-bg {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      width: 28%;
      background: ${accent};
      z-index: 0;
    }
    .p19-content {
      position: relative;
      z-index: 1;
      padding: 6mm 9mm 8mm 0;
      display: flex;
      flex-direction: column;
      gap: 0;
      flex: 1;
    }
    .p19-row {
      display: grid;
      grid-template-columns: 28% 72%;
    }
    .p19-left {
      padding: 0 5.5mm 0 7mm;
      color: #ffffff;
    }
    .p19-right {
      padding: 0 0 0 6mm;
    }
    .p19-photo-box {
      width: 34mm;
      height: 41mm;
      margin: 2mm auto 4mm auto;
      border: 2px solid rgba(255, 255, 255, 0.78);
      overflow: hidden;
      background: rgba(255, 255, 255, 0.14);
    }
    .p19-photo {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .p19-photo--mono {
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      font-size: 18pt;
      font-weight: 800;
      letter-spacing: 0.06em;
    }
    .p19-contact-top {
      text-align: right;
      font-size: 7.4pt;
      line-height: 1.48;
      color: #374151;
      margin-bottom: 3mm;
    }
    .p19-name {
      font-size: 25pt;
      font-weight: 800;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: ${nameInk};
      line-height: 1.05;
      margin-bottom: 1.2mm;
    }
    .p19-role {
      font-size: 8.8pt;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: ${accent};
      margin-bottom: 2.2mm;
    }
    .p19-summary {
      font-size: 7.8pt;
      line-height: 1.46;
      color: #44403c;
      margin-bottom: 4.5mm;
    }
    .p19-sec-head {
      display: grid;
      grid-template-columns: 28% 72%;
      align-items: center;
      margin-bottom: 3.2mm;
    }
    .p19-sec-label {
      padding: 1.2mm 4mm 1.2mm 6.5mm;
      font-size: 8.3pt;
      font-weight: 800;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #ffffff;
      border-bottom: 1.3px solid #ffffff;
      display: flex;
      align-items: center;
      gap: 2mm;
    }
    .p19-sec-dot {
      width: 1.8mm;
      height: 1.8mm;
      border-radius: 50%;
      background: #ffffff;
      flex-shrink: 0;
    }
    .p19-sec-line {
      height: 1.3px;
      background: #1f2937;
      margin-left: 0;
      align-self: end;
    }
    .p19-entry-row {
      display: grid;
      grid-template-columns: 28% 72%;
      margin-bottom: 3.2mm;
    }
    .p19-entry-date {
      padding: 0 5.5mm 0 6.5mm;
      text-align: right;
      font-size: 7.6pt;
      font-weight: 600;
      color: #fff7ed;
      line-height: 1.32;
    }
    .p19-entry-body {
      padding-left: 6mm;
    }
    .p19-entry-head {
      font-size: 8.3pt;
      line-height: 1.26;
      margin-bottom: 0.9mm;
    }
    .p19-entry-title {
      font-weight: 800;
      text-transform: uppercase;
      color: #1f2937;
    }
    .p19-entry-org {
      font-weight: 500;
      color: #4b5563;
    }
    .p19-plus-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .p19-plus-list li {
      position: relative;
      padding-left: 3.6mm;
      font-size: 7.5pt;
      line-height: 1.36;
      color: #3f3a36;
      margin-bottom: 0.65mm;
    }
    .p19-plus-list li::before {
      content: "+";
      position: absolute;
      left: 0;
      top: 0;
      font-weight: 700;
      color: ${accent};
    }
    .p19-sec-block {
      margin-bottom: 3.5mm;
    }
    .p19-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 1.4mm 2mm;
    }
    .p19-chip {
      font-size: 7.2pt;
      padding: 0.7mm 2.2mm;
      background: #fff4ec;
      border: 1px solid #f5caa9;
      color: #7c2d12;
      font-weight: 600;
    }
    .p19-awards-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .p19-awards-list li {
      font-size: 7.6pt;
      line-height: 1.42;
      color: #292524;
      margin-bottom: 0.8mm;
    }
    .p19-awards-lead {
      font-weight: 800;
      text-transform: uppercase;
      color: #1f2937;
    }
    .p19-inline-meta {
      font-size: 7.5pt;
      color: #3f3a36;
      line-height: 1.45;
    }
  `;

  const renderSectionBand = (label: string) => `
    <div class="p19-sec-head">
      <div class="p19-sec-label"><span class="p19-sec-dot"></span><span>${escapeHtml(label)}</span></div>
      <div class="p19-sec-line"></div>
    </div>
  `;

  const expSection = experience.length
    ? `<section class="p19-sec-block">
        ${renderSectionBand("Employment")}
        ${experience
          .map(
            (ex) => `<article class="p19-entry-row">
              <div class="p19-entry-date">${escapeHtml(ex.duration)}${ex.location ? `<br />${escapeHtml(ex.location)}` : ""}</div>
              <div class="p19-entry-body">
                <div class="p19-entry-head">
                  <span class="p19-entry-title">${escapeHtml(ex.title)}</span>
                  <span class="p19-entry-org"> &ndash; ${escapeHtml(ex.company)}</span>
                </div>
                ${
                  ex.bullets && ex.bullets.length
                    ? `<ul class="p19-plus-list">${ex.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
                    : ""
                }
              </div>
            </article>`
          )
          .join("")}
      </section>`
    : "";

  const eduSection = education.length
    ? `<section class="p19-sec-block">
        ${renderSectionBand("Education")}
        ${education
          .map(
            (ed) => `<article class="p19-entry-row">
              <div class="p19-entry-date">${escapeHtml(ed.year)}</div>
              <div class="p19-entry-body">
                <div class="p19-entry-head">
                  <span class="p19-entry-title">${escapeHtml(ed.degree)}</span>
                  <span class="p19-entry-org"> &ndash; ${escapeHtml(ed.institution)}</span>
                </div>
                ${ed.grade ? `<ul class="p19-plus-list"><li>Grade: ${escapeHtml(ed.grade)}</li></ul>` : ""}
              </div>
            </article>`
          )
          .join("")}
      </section>`
    : "";

  const projSection = projects.length
    ? `<section class="p19-sec-block">
        ${renderSectionBand("Projects")}
        ${projects
          .map(
            (p) => `<article class="p19-entry-row">
              <div class="p19-entry-date">${escapeHtml(p.link || "Project")}</div>
              <div class="p19-entry-body">
                <div class="p19-entry-head">
                  <span class="p19-entry-title">${escapeHtml(p.name)}</span>
                  ${p.technologies && p.technologies.length ? `<span class="p19-entry-org"> &ndash; ${p.technologies.map(escapeHtml).join(", ")}</span>` : ""}
                </div>
                ${p.description ? `<ul class="p19-plus-list"><li>${escapeHtml(p.description)}</li></ul>` : ""}
              </div>
            </article>`
          )
          .join("")}
      </section>`
    : "";

  const skillsSection = skills.length
    ? `<section class="p19-sec-block">
        ${renderSectionBand("Skills")}
        <div class="p19-entry-row">
          <div class="p19-entry-date">Core Stack</div>
          <div class="p19-entry-body">
            <div class="p19-chips">
              ${skills.map((s) => `<span class="p19-chip">${escapeHtml(s)}</span>`).join("")}
            </div>
          </div>
        </div>
      </section>`
    : "";

  const awardsAll = [...certifications, ...achievements];
  const awardsSection = awardsAll.length
    ? `<section class="p19-sec-block">
        ${renderSectionBand("Awards")}
        <div class="p19-entry-row">
          <div class="p19-entry-date">Honors &amp; Certs</div>
          <div class="p19-entry-body">
            <ul class="p19-awards-list">
              ${awardsAll.map((a) => `<li><span class="p19-awards-lead">&bull;</span> ${escapeHtml(a)}</li>`).join("")}
            </ul>
          </div>
        </div>
      </section>`
    : "";

  const langSection =
    languages.length || hobbies.length
      ? `<section class="p19-sec-block">
          ${renderSectionBand("More")}
          <div class="p19-entry-row">
            <div class="p19-entry-date">${languages.length ? "Languages" : "Interests"}</div>
            <div class="p19-entry-body">
              ${languages.length ? `<div class="p19-inline-meta"><strong>Languages:</strong> ${languages.map(escapeHtml).join(" &bull; ")}</div>` : ""}
              ${hobbies.length ? `<div class="p19-inline-meta"><strong>Interests:</strong> ${hobbies.map(escapeHtml).join(" &bull; ")}</div>` : ""}
            </div>
          </div>
        </section>`
      : "";

  const content = `
    <div class="p19-stripe-bg"></div>
    <div class="p19-content">
      <div class="p19-row" style="margin-bottom:4mm;">
        <div class="p19-left">
          <div class="p19-photo-box">${photoHtml}</div>
        </div>
        <div class="p19-right">
          ${contactParts.length ? `<div class="p19-contact-top">${contactParts.join("<br />")}</div>` : ""}
          <h1 class="p19-name">${escapeHtml(info.name || "Your Name")}</h1>
          ${info.jobTitle ? `<div class="p19-role">${escapeHtml(info.jobTitle)}</div>` : ""}
          ${data.summary ? `<p class="p19-summary">${escapeHtml(data.summary)}</p>` : ""}
        </div>
      </div>
      ${expSection}
      ${eduSection}
      ${projSection}
      ${skillsSection}
      ${awardsSection}
      ${langSection}
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro19", css, content, options);
}
