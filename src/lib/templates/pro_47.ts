import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 47 — Apricot Ribbon
 * Airy centered single-column layout topped by a sweeping apricot arc, circular
 * portrait, warm apricot ribbon pill headings spanning thin divider lines,
 * 3-column centered education, and crisp chevron bullet entries.
 */
export function renderPro47(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#F5A453";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const links = info.links ?? [];

  const nameParts = (info.name || "Your Name").trim().split(/\s+/).filter(Boolean);
  const initials = nameParts.length >= 2
    ? (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase()
    : (nameParts[0] ? nameParts[0].slice(0, 2).toUpperCase() : "CV");

  const photoHtml = info.photoUrl
    ? `<img class="p47-photo-img" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Portrait")}" />`
    : `<div class="p47-photo-mono">${escapeHtml(initials)}</div>`;

  const contactLine = [
    info.phone ? `Phone: ${escapeHtml(info.phone)}` : "",
    info.email ? `Email: ${escapeHtml(info.email)}` : "",
  ].filter(Boolean).join(" | ");

  const eduHtml = (data.education ?? []).slice(0, 3).map((item) => `
    <div class="p47-edu-col">
      <div class="p47-edu-deg">${escapeHtml(item.degree)}</div>
      <div class="p47-edu-inst">${escapeHtml(item.institution)}</div>
      <div class="p47-edu-meta">${escapeHtml(item.year)}${item.grade ? ` · ${escapeHtml(item.grade)}` : ""}</div>
    </div>
  `).join("");

  const expHtml = (data.experience ?? []).slice(0, 3).map((item) => `
    <article class="p47-exp-item">
      <div class="p47-exp-bar">
        <span class="p47-exp-role">${escapeHtml(item.title)}</span>
        <span class="p47-exp-co">${escapeHtml(item.company)}</span>
        ${item.location ? `<span class="p47-exp-loc">${escapeHtml(item.location)}</span>` : ""}
        <span class="p47-exp-dur">${escapeHtml(item.duration)}</span>
      </div>
      ${item.bullets?.length
        ? `<ul class="p47-bullets">${item.bullets.slice(0, 3).map((b) => `<li><span class="p47-chev">&#10148;</span><span>${escapeHtml(b)}</span></li>`).join("")}</ul>`
        : ""}
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).length
    ? `<section class="p47-sec">
        <div class="p47-ribbon-wrap"><div class="p47-ribbon">Projects</div></div>
        ${(data.projects ?? []).slice(0, 2).map((p) => `
          <article class="p47-exp-item">
            <div class="p47-exp-bar">
              <span class="p47-exp-role">${escapeHtml(p.name)}</span>
              ${p.technologies?.length ? `<span class="p47-exp-loc">${p.technologies.slice(0, 4).map(escapeHtml).join(", ")}</span>` : ""}
              ${p.link ? `<span class="p47-exp-dur">${escapeHtml(p.link)}</span>` : ""}
            </div>
            <p class="p47-proj-desc">${escapeHtml(p.description)}</p>
          </article>
        `).join("")}
      </section>`
    : "";

  const honItems = (data.achievements ?? []).length ? (data.achievements ?? []) : (data.certifications ?? []);
  const honTitle = (data.achievements ?? []).length ? "Honours" : "Certifications";
  const honHtml = honItems.length
    ? `<section class="p47-sec">
        <div class="p47-ribbon-wrap"><div class="p47-ribbon">${escapeHtml(honTitle)}</div></div>
        <ul class="p47-dots-list">
          ${honItems.slice(0, 4).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </section>`
    : "";

  const skillsHtml = skills.length
    ? `<section class="p47-sec">
        <div class="p47-ribbon-wrap"><div class="p47-ribbon">Skills</div></div>
        <div class="p47-pills">${skills.slice(0, 12).map((s) => `<span>${escapeHtml(s)}</span>`).join("")}</div>
      </section>`
    : "";

  const evalItems = [];
  if (data.summary) evalItems.push(data.summary);
  if ((data.languages ?? []).length) evalItems.push("Languages: " + (data.languages ?? []).join(", "));
  const evalHtml = evalItems.length
    ? `<section class="p47-sec">
        <div class="p47-ribbon-wrap"><div class="p47-ribbon">Profile</div></div>
        <ul class="p47-dots-list">
          ${evalItems.map((e) => `<li>${escapeHtml(e)}</li>`).join("")}
        </ul>
      </section>`
    : "";

  const css = `
    body.tpl-pro47 .page {
      background: #ffffff;
      color: #27272a;
      font-size: 8.2pt;
      line-height: 1.44;
      min-height: 297mm;
      position: relative;
    }
    .p47-arc {
      width: 100%;
      height: 10mm;
      background: ${accent};
      border-radius: 0 0 50% 50% / 0 0 55% 55%;
    }
    .p47-wrap {
      padding: 4mm 12mm 11mm 12mm;
      display: flex;
      flex-direction: column;
      gap: 5.5mm;
    }
    .p47-header {
      text-align: center;
    }
    .p47-photo {
      width: 28mm;
      height: 28mm;
      border-radius: 50%;
      border: 2px solid #9ca3af;
      overflow: hidden;
      margin: 0 auto 2.5mm auto;
      background: #f3f4f6;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .p47-photo-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .p47-photo-mono {
      font-size: 17pt;
      font-weight: 700;
      color: ${accent};
    }
    .p47-name {
      font-size: 20pt;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: ${accent};
      line-height: 1.1;
    }
    .p47-role {
      font-size: 10.5pt;
      font-weight: 600;
      color: ${accent};
      margin-top: 1mm;
    }
    .p47-contact {
      font-size: 7.8pt;
      color: #374151;
      margin-top: 1mm;
    }
    .p47-addr {
      font-size: 7.8pt;
      color: #4b5563;
      margin-top: 0.4mm;
    }
    .p47-ribbon-wrap {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-bottom: 3.5mm;
    }
    .p47-ribbon-wrap::before {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      top: 50%;
      height: 1.4px;
      background: ${accent};
      z-index: 0;
    }
    .p47-ribbon {
      position: relative;
      z-index: 1;
      background: ${accent};
      color: #ffffff;
      font-size: 11.2pt;
      font-weight: 700;
      letter-spacing: 0.04em;
      padding: 1.2mm 10mm;
      border-radius: 1.6mm;
    }
    .p47-edu-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(46mm, 1fr));
      gap: 4mm 6mm;
      text-align: center;
    }
    .p47-edu-deg {
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 8.8pt;
      font-weight: 700;
      color: ${accent};
    }
    .p47-edu-inst {
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 8.2pt;
      color: #1f2937;
      margin-top: 0.8mm;
    }
    .p47-edu-meta {
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 7.8pt;
      color: #4b5563;
      margin-top: 0.6mm;
    }
    .p47-exp-item {
      margin-bottom: 3.8mm;
    }
    .p47-exp-item:last-child { margin-bottom: 0; }
    .p47-exp-bar {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 2mm 4mm;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 8.4pt;
      font-weight: 700;
      color: ${accent};
      margin-bottom: 1.4mm;
    }
    .p47-bullets {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .p47-bullets li {
      display: flex;
      align-items: flex-start;
      gap: 2mm;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 8.1pt;
      color: #1f2937;
      margin-bottom: 1.1mm;
    }
    .p47-chev {
      font-size: 6.5pt;
      color: #111827;
      margin-top: 0.6mm;
      flex-shrink: 0;
    }
    .p47-proj-desc {
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 8pt;
      color: #374151;
    }
    .p47-dots-list {
      padding-left: 5mm;
      margin: 0;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 8.1pt;
      color: #1f2937;
    }
    .p47-dots-list li + li {
      margin-top: 1.2mm;
    }
    .p47-pills {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 2mm;
    }
    .p47-pills span {
      font-size: 7.7pt;
      padding: 1mm 3mm;
      border: 1px solid ${accent};
      color: #374151;
      border-radius: 999px;
      background: #fffaf5;
      font-weight: 600;
    }
  `;

  const content = `
    <div class="p47-arc"></div>
    <div class="p47-wrap">
      <header class="p47-header">
        <div class="p47-photo">${photoHtml}</div>
        <h1 class="p47-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p47-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        ${contactLine ? `<div class="p47-contact">${contactLine}</div>` : ""}
        ${info.address ? `<div class="p47-addr">Address: ${escapeHtml(info.address)}${links[0] ? ` | ${escapeHtml(links[0])}` : ""}</div>` : ""}
      </header>
      ${(data.education ?? []).length ? `
        <section class="p47-sec">
          <div class="p47-ribbon-wrap"><div class="p47-ribbon">Education</div></div>
          <div class="p47-edu-grid">${eduHtml}</div>
        </section>` : ""}
      ${(data.experience ?? []).length ? `
        <section class="p47-sec">
          <div class="p47-ribbon-wrap"><div class="p47-ribbon">Experience</div></div>
          ${expHtml}
        </section>` : ""}
      ${projHtml}
      ${skillsHtml}
      ${honHtml}
      ${evalHtml}
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro47", css, content, options);
}
