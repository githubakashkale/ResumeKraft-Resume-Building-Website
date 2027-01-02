import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 68 — Silver Badge
 * Architectural light-grey left sidebar with tall portrait photo frame,
 * circular hobby badges, award medals, signature footer, slider-dot software
 * skills, check-badge professional skills, and large circular experience badges.
 */
export function renderPro68(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#4D4D4D";
  const info = data.personal_info ?? {};
  const techSkills = data.skills?.technical ?? [];
  const toolSkills = data.skills?.tools ?? [];
  const softSkills = data.skills?.soft ?? [];
  const allSkills = collectSkills(data);

  const softwareList =
    techSkills.length || toolSkills.length
      ? [...techSkills, ...toolSkills].slice(0, 6)
      : allSkills.slice(0, 6);
  const professionalList = softSkills.length
    ? softSkills.slice(0, 6)
    : allSkills.slice(softwareList.length, softwareList.length + 6);

  const links = info.links ?? [];
  const experience = data.experience ?? [];
  const education = data.education ?? [];
  const projects = data.projects ?? [];
  const languages = data.languages ?? [];
  const hobbies = data.hobbies ?? [];
  const awards = [...(data.achievements ?? []), ...(data.certifications ?? [])].slice(0, 3);

  const initials =
    (info.name || "YN")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase() || "YN";

  const photoHtml = info.photoUrl
    ? `<img class="p68-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Profile")}" />`
    : `<div class="p68-photo p68-photo--monogram">${escapeHtml(initials)}</div>`;

  const contactRows = [
    info.phone ? `<div><strong>Call:</strong> ${escapeHtml(info.phone)}</div>` : "",
    info.email ? `<div><strong>Email:</strong> ${escapeHtml(info.email)}</div>` : "",
    info.address ? `<div><strong>Location:</strong> ${escapeHtml(info.address)}</div>` : "",
  ]
    .filter(Boolean)
    .join("");

  const hobbyHtml = hobbies.length
    ? `<section class="p68-side-sec">
        <h2 class="p68-side-h2">Hobbies &amp; Interest</h2>
        <div class="p68-hobbies">
          ${hobbies
            .slice(0, 3)
            .map(
              (h) => `<div class="p68-hobby">
              <div class="p68-hobby-circle">${escapeHtml((h || "H")[0].toUpperCase())}</div>
              <span>${escapeHtml(h)}</span>
            </div>`
            )
            .join("")}
        </div>
      </section>`
    : "";

  const awardsHtml = awards.length
    ? `<section class="p68-side-sec">
        <h2 class="p68-side-h2">Awards &amp; Recognitions</h2>
        ${awards
          .map(
            (a, idx) => `<div class="p68-award">
            <span class="p68-medal">${idx + 1}</span>
            <span class="p68-award-text">${escapeHtml(a)}</span>
          </div>`
          )
          .join("")}
      </section>`
    : "";

  const eduHtml = education
    .slice(0, 3)
    .map(
      (item) => `
      <article class="p68-edu-item">
        <div class="p68-year">${escapeHtml(item.year)}</div>
        <div class="p68-edu-deg">${escapeHtml(item.degree)}</div>
        <div class="p68-edu-sch">${escapeHtml(item.institution)}${item.grade ? ` — ${escapeHtml(item.grade)}` : ""}</div>
      </article>`
    )
    .join("");

  const swHtml = softwareList
    .map((s, idx) => {
      const pct = Math.max(54, 92 - idx * 6);
      return `<div class="p68-slider-row">
        <span class="p68-slider-label">${escapeHtml(s)}</span>
        <div class="p68-slider-track"><span class="p68-slider-fill" style="width:${pct}%"></span><span class="p68-slider-dot" style="left:${pct}%"></span></div>
      </div>`;
    })
    .join("");

  const profHtml = professionalList
    .map(
      (s) => `<div class="p68-check-row"><span class="p68-check">✓</span><span>${escapeHtml(s)}</span></div>`
    )
    .join("");

  const expHtml = experience
    .slice(0, 3)
    .map((item, idx) => {
      const yearMatch = String(item.duration || "").match(/\d{4}/);
      const badgeText = yearMatch ? yearMatch[0].slice(2) : String(idx + 1);
      return `<article class="p68-exp-item">
        <div class="p68-big-badge">${escapeHtml(badgeText)}</div>
        <div>
          <div class="p68-year">${escapeHtml(item.duration)}</div>
          <div class="p68-exp-co">${escapeHtml(item.company || item.title)}</div>
          <div class="p68-exp-role">${escapeHtml(item.title)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</div>
          ${
            item.bullets?.length
              ? `<p class="p68-exp-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>`
              : ""
          }
        </div>
      </article>`;
    })
    .join("");

  const projHtml = projects.length
    ? `<section class="p68-main-sec">
        <h2 class="p68-main-h2">Projects</h2>
        <div class="p68-proj-grid">
          ${projects
            .slice(0, 2)
            .map(
              (p) => `<article class="p68-proj-card">
                <div class="p68-edu-deg">${escapeHtml(p.name)}</div>
                <p class="p68-exp-desc">${escapeHtml(p.description)}</p>
                ${p.technologies?.length ? `<div class="p68-proj-tech">${p.technologies.slice(0, 4).map(escapeHtml).join(" · ")}</div>` : ""}
              </article>`
            )
            .join("")}
        </div>
      </section>`
    : "";

  const css = `
    body.tpl-pro68 .page {
      display: grid;
      grid-template-columns: 64mm 1fr;
      background: #ffffff;
      color: #2f2f2f;
      font-family: var(--rk-font);
      font-size: 7.9pt;
      line-height: 1.42;
      padding: 8mm 10mm 8mm 9mm;
      gap: 8mm;
      min-height: 297mm;
    }
    .p68-sidebar {
      background: #f2f2f2;
      padding: 3.5mm 4.5mm 6mm 4.5mm;
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
    }
    .p68-photo {
      width: 100%;
      height: 56mm;
      object-fit: cover;
      display: block;
      background: #595959;
    }
    .p68-photo--monogram {
      display: flex;
      align-items: center;
      justify-content: center;
      background: #595959;
      color: #ffffff;
      font-size: 32pt;
      font-weight: 700;
      letter-spacing: 0.08em;
    }
    .p68-side-sec {
      display: flex;
      flex-direction: column;
      gap: 2.2mm;
    }
    .p68-side-h2 {
      font-size: 9pt;
      font-weight: 800;
      color: #1f1f1f;
      margin-bottom: 0.6mm;
    }
    .p68-info-row {
      display: grid;
      grid-template-columns: 7mm 1fr;
      gap: 2.2mm;
      align-items: start;
      font-size: 7pt;
      color: #4b5563;
      line-height: 1.38;
      margin-bottom: 1.4mm;
      word-break: break-word;
    }
    .p68-info-ico {
      width: 6.4mm;
      height: 6.4mm;
      border-radius: 50%;
      background: ${accent};
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 7.5pt;
      font-weight: 700;
    }
    .p68-info-title {
      font-weight: 700;
      color: #1f1f1f;
      font-size: 7.2pt;
    }
    .p68-hobbies {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2mm;
      text-align: center;
    }
    .p68-hobby {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.2mm;
      font-size: 6.8pt;
      color: #4b5563;
    }
    .p68-hobby-circle {
      width: 11mm;
      height: 11mm;
      border-radius: 50%;
      border: 1.4px solid #bdbdbd;
      background: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 9.5pt;
      font-weight: 700;
      color: ${accent};
    }
    .p68-award {
      display: grid;
      grid-template-columns: 7mm 1fr;
      gap: 2.2mm;
      align-items: center;
      margin-bottom: 1.6mm;
    }
    .p68-medal {
      width: 6.4mm;
      height: 6.4mm;
      border-radius: 50%;
      border: 1.4px solid ${accent};
      color: ${accent};
      font-weight: 800;
      font-size: 7.8pt;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #ffffff;
    }
    .p68-award-text {
      font-size: 7.1pt;
      color: #3f3f46;
      line-height: 1.32;
    }
    .p68-signoff {
      margin-top: auto;
      padding-top: 5mm;
      text-align: center;
    }
    .p68-sig-name {
      font-size: 13pt;
      font-weight: 300;
      color: #262626;
      border-bottom: 1px solid #d4d4d4;
      padding-bottom: 1.2mm;
    }
    .p68-sig-job {
      font-size: 7pt;
      color: #737373;
      margin-top: 1mm;
    }
    .p68-main {
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
      padding-top: 2mm;
    }
    .p68-header {
      border-bottom: 2.2px solid #262626;
      padding-bottom: 3mm;
    }
    .p68-name {
      font-size: 23pt;
      font-weight: 800;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      color: #171717;
      line-height: 1.06;
    }
    .p68-job {
      font-size: 11.5pt;
      color: #525252;
      margin-top: 1mm;
    }
    .p68-main-h2 {
      font-size: 9.8pt;
      font-weight: 800;
      color: #171717;
      margin-bottom: 2.4mm;
    }
    .p68-summary {
      font-size: 7.7pt;
      color: #404040;
      line-height: 1.46;
    }
    .p68-edu-item + .p68-edu-item {
      margin-top: 2.4mm;
    }
    .p68-year {
      font-size: 7.6pt;
      font-weight: 700;
      color: #262626;
    }
    .p68-edu-deg {
      font-size: 8pt;
      font-weight: 600;
      color: #374151;
    }
    .p68-edu-sch {
      font-size: 7.5pt;
      color: #525252;
    }
    .p68-skills-grid {
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: 6mm;
    }
    .p68-sub-label {
      font-size: 7.4pt;
      font-style: italic;
      font-weight: 600;
      color: #525252;
      margin-bottom: 2mm;
    }
    .p68-slider-row {
      display: grid;
      grid-template-columns: 28mm 1fr;
      gap: 2.5mm;
      align-items: center;
      margin-bottom: 2mm;
    }
    .p68-slider-label {
      font-size: 7.5pt;
      color: #262626;
    }
    .p68-slider-track {
      position: relative;
      height: 1.6px;
      background: #d4d4d4;
    }
    .p68-slider-fill {
      position: absolute;
      left: 0;
      top: 0;
      height: 100%;
      background: ${accent};
    }
    .p68-slider-dot {
      position: absolute;
      top: 50%;
      width: 2.1mm;
      height: 2.1mm;
      border-radius: 50%;
      background: ${accent};
      transform: translate(-50%, -50%);
    }
    .p68-check-row {
      display: flex;
      align-items: center;
      gap: 2mm;
      font-size: 7.5pt;
      color: #262626;
      margin-bottom: 1.8mm;
    }
    .p68-check {
      width: 3.6mm;
      height: 3.6mm;
      border-radius: 50%;
      background: ${accent};
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 6pt;
      flex-shrink: 0;
    }
    .p68-exp-item {
      display: grid;
      grid-template-columns: 16mm 1fr;
      gap: 4mm;
      align-items: start;
      margin-bottom: 3.4mm;
    }
    .p68-big-badge {
      width: 14.5mm;
      height: 14.5mm;
      border-radius: 50%;
      border: 1.2px solid #cbd5e1;
      background: #fafafa;
      color: #262626;
      font-size: 15pt;
      font-weight: 500;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .p68-exp-co {
      font-size: 7.6pt;
      color: #525252;
    }
    .p68-exp-role {
      font-size: 8pt;
      font-weight: 700;
      color: #1f2937;
    }
    .p68-exp-desc {
      font-size: 7.5pt;
      color: #525252;
      margin-top: 0.6mm;
      line-height: 1.38;
    }
    .p68-proj-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4mm;
    }
    .p68-proj-card {
      padding: 2.2mm 2.8mm;
      background: #f8f8f8;
      border-left: 2px solid ${accent};
    }
    .p68-proj-tech {
      font-size: 7pt;
      color: ${accent};
      font-weight: 600;
      margin-top: 0.6mm;
    }
  `;

  const content = `
    <aside class="p68-sidebar">
      ${photoHtml}
      <section class="p68-side-sec">
        <h2 class="p68-side-h2">Profile Info</h2>
        <div class="p68-info-row"><span class="p68-info-ico">●</span><div><div class="p68-info-title">Name</div>${escapeHtml(info.name || "Your Name")}</div></div>
        ${contactRows ? `<div class="p68-info-row"><span class="p68-info-ico">☎</span><div><div class="p68-info-title">Contact</div>${contactRows}</div></div>` : ""}
        ${links.length ? `<div class="p68-info-row"><span class="p68-info-ico">↗</span><div><div class="p68-info-title">Connect</div>${links.slice(0, 3).map((l) => `<div>${escapeHtml(l)}</div>`).join("")}</div></div>` : ""}
        ${languages.length ? `<div class="p68-info-row"><span class="p68-info-ico">A</span><div><div class="p68-info-title">Language</div>${languages.slice(0, 4).map((l) => `<div>${escapeHtml(l)}</div>`).join("")}</div></div>` : ""}
      </section>
      ${hobbyHtml}
      ${awardsHtml}
      <div class="p68-signoff">
        <div class="p68-sig-name">${escapeHtml(info.name || "Your Name")}</div>
        ${info.jobTitle ? `<div class="p68-sig-job">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
    </aside>
    <main class="p68-main">
      <header class="p68-header">
        <h1 class="p68-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p68-job">${escapeHtml(info.jobTitle)}</div>` : ""}
      </header>
      ${data.summary ? `<section class="p68-main-sec"><h2 class="p68-main-h2">Who I'm</h2><p class="p68-summary">${escapeHtml(data.summary)}</p></section>` : ""}
      ${eduHtml ? `<section class="p68-main-sec"><h2 class="p68-main-h2">Education</h2>${eduHtml}</section>` : ""}
      ${swHtml || profHtml ? `<section class="p68-main-sec"><h2 class="p68-main-h2">Skills</h2><div class="p68-skills-grid">${swHtml ? `<div><div class="p68-sub-label">Software Skills</div>${swHtml}</div>` : ""}${profHtml ? `<div><div class="p68-sub-label">Professional Skills</div>${profHtml}</div>` : ""}</div></section>` : ""}
      ${expHtml ? `<section class="p68-main-sec"><h2 class="p68-main-h2">Experience</h2>${expHtml}</section>` : ""}
      ${projHtml}
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro68", css, content, options);
}
