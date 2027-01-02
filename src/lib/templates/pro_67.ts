import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 67 — Coral Seafoam
 * Breezy single-column layout framed by dual left-edge coral & seafoam
 * vertical bars, italic seafoam display headers, full-width coral contact
 * ribbon, and paired double rule dividers.
 */
export function renderPro67(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#F29D90";
  const seafoam = "#9EC5BF";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const experience = data.experience ?? [];
  const education = data.education ?? [];
  const projects = data.projects ?? [];
  const languages = data.languages ?? [];
  const certifications = data.certifications ?? [];

  const contactParts = [
    info.phone ? `p: ${escapeHtml(info.phone)}` : "",
    info.email ? `e: ${escapeHtml(info.email)}` : "",
    info.address ? `a: ${escapeHtml(info.address)}` : "",
  ].filter(Boolean);

  const expHtml = experience
    .slice(0, 3)
    .map(
      (item) => `
      <article class="p67-entry">
        <h3 class="p67-entry-title">${escapeHtml(item.company || item.title)} // ${escapeHtml(item.title)} (${escapeHtml(item.duration)})</h3>
        ${
          item.bullets?.length
            ? `<p class="p67-entry-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>`
            : ""
        }
      </article>`
    )
    .join("");

  const eduHtml = education
    .slice(0, 3)
    .map(
      (item) => `
      <article class="p67-entry">
        <h3 class="p67-entry-title">${escapeHtml(item.institution)} (${escapeHtml(item.year)})</h3>
        <p class="p67-entry-desc">${escapeHtml(item.degree)}${item.grade ? ` — Grade: ${escapeHtml(item.grade)}` : ""}</p>
      </article>`
    )
    .join("");

  const projHtml = projects.length
    ? `<section class="p67-sec">
        <h2 class="p67-script-h2">Projects</h2>
        <div class="p67-proj-grid">
          ${projects
            .slice(0, 2)
            .map(
              (p) => `
            <article>
              <h3 class="p67-entry-title">${escapeHtml(p.name)}</h3>
              <p class="p67-entry-desc">${escapeHtml(p.description)}</p>
              ${p.technologies?.length ? `<div class="p67-tech">${p.technologies.slice(0, 5).map(escapeHtml).join(" · ")}</div>` : ""}
            </article>`
            )
            .join("")}
        </div>
      </section>`
    : "";

  const skillsHtml = skills.length
    ? `<div class="p67-pills">${skills.slice(0, 12).map((s) => `<span class="p67-pill">${escapeHtml(s)}</span>`).join("")}</div>`
    : "";

  const extraLine = [
    ...(languages.length ? [`<strong>Languages:</strong> ${languages.slice(0, 5).map(escapeHtml).join(", ")}`] : []),
    ...(certifications.length ? [`<strong>Certifications:</strong> ${certifications.slice(0, 3).map(escapeHtml).join(", ")}`] : []),
  ].join(" &nbsp;&nbsp;|&nbsp;&nbsp; ");

  const css = `
    body.tpl-pro67 .page {
      display: grid;
      grid-template-columns: 3.2mm 8mm 1fr;
      background: #ffffff;
      color: #6b7280;
      font-family: var(--rk-font);
      font-size: 8.1pt;
      line-height: 1.5;
      min-height: 297mm;
    }
    .p67-bar-coral {
      background: ${accent};
    }
    .p67-bar-seafoam {
      background: ${seafoam};
    }
    .p67-content {
      padding: 12mm 12mm 10mm 9mm;
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
    }
    .p67-header {
      text-align: center;
      padding-bottom: 2.5mm;
    }
    .p67-name {
      font-family: Georgia, "Times New Roman", serif;
      font-style: italic;
      font-size: 32pt;
      font-weight: 400;
      color: ${seafoam};
      line-height: 1.08;
      letter-spacing: 0.01em;
    }
    .p67-job {
      font-size: 8.5pt;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: ${accent};
      margin-top: 1.2mm;
      font-weight: 600;
    }
    .p67-rule-coral {
      height: 2.2mm;
      background: ${accent};
    }
    .p67-rule-seafoam {
      height: 3.4mm;
      background: ${seafoam};
    }
    .p67-double-rule {
      display: flex;
      flex-direction: column;
      gap: 1.4mm;
      margin: 1mm 0;
    }
    .p67-double-rule .p67-rule-coral {
      height: 1.8mm;
    }
    .p67-double-rule .p67-rule-seafoam {
      height: 3mm;
    }
    .p67-profile {
      display: grid;
      grid-template-columns: 32mm 1fr;
      gap: 5mm;
      align-items: start;
      padding: 2mm 2mm;
    }
    .p67-script-h2 {
      font-family: Georgia, "Times New Roman", serif;
      font-style: italic;
      font-size: 19pt;
      font-weight: 400;
      color: ${seafoam};
      line-height: 1.12;
      margin-bottom: 2mm;
    }
    .p67-summary {
      font-size: 8.2pt;
      color: #6f767e;
      line-height: 1.54;
    }
    .p67-contact-bar {
      background: ${accent};
      color: #ffffff;
      padding: 2.6mm 5mm;
      font-size: 8.2pt;
      font-weight: 600;
      text-align: center;
      letter-spacing: 0.02em;
    }
    .p67-sec {
      padding: 0 2mm;
    }
    .p67-entry + .p67-entry {
      margin-top: 3.8mm;
    }
    .p67-entry-title {
      font-size: 9.8pt;
      font-style: italic;
      font-weight: 700;
      color: ${accent};
      margin-bottom: 1.2mm;
    }
    .p67-entry-desc {
      font-size: 8pt;
      color: #6f767e;
      line-height: 1.5;
    }
    .p67-proj-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 5mm;
    }
    .p67-tech {
      font-size: 7.4pt;
      color: ${seafoam};
      font-weight: 700;
      margin-top: 0.8mm;
    }
    .p67-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 1.8mm;
    }
    .p67-pill {
      padding: 1mm 2.8mm;
      border: 1px solid ${seafoam};
      border-radius: 999px;
      font-size: 7.5pt;
      color: #4b5563;
      background: #f4faf9;
    }
    .p67-extra {
      font-size: 7.8pt;
      color: #5b636b;
      padding: 1.8mm 2mm 0 2mm;
      border-top: 1px dashed ${seafoam};
    }
  `;

  const content = `
    <div class="p67-bar-coral"></div>
    <div class="p67-bar-seafoam"></div>
    <div class="p67-content">
      <header class="p67-header">
        <h1 class="p67-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p67-job">${escapeHtml(info.jobTitle)}</div>` : ""}
      </header>
      <div class="p67-rule-coral"></div>
      ${data.summary ? `<section class="p67-profile"><h2 class="p67-script-h2">Profile</h2><p class="p67-summary">${escapeHtml(data.summary)}</p></section>` : ""}
      ${contactParts.length ? `<div class="p67-contact-bar">${contactParts.join(" &nbsp;-&nbsp; ")}</div>` : ""}
      ${expHtml ? `<section class="p67-sec"><h2 class="p67-script-h2">Experience</h2>${expHtml}</section>` : ""}
      <div class="p67-double-rule"><div class="p67-rule-coral"></div><div class="p67-rule-seafoam"></div></div>
      ${eduHtml ? `<section class="p67-sec"><h2 class="p67-script-h2">Education</h2>${eduHtml}</section>` : ""}
      ${projHtml}
      ${skillsHtml ? `<section class="p67-sec"><h2 class="p67-script-h2">Skills</h2>${skillsHtml}</section>` : ""}
      ${extraLine ? `<div class="p67-extra">${extraLine}</div>` : ""}
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro67", css, content, options);
}
