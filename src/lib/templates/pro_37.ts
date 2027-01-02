import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 37 — Sky Pedestal
 * Outer charcoal frame border with a centered sky-blue top pedestal holding portrait & name,
 * boxed flanked-line section headers, clean 2-column center grid, and a notched dark footer
 * featuring sky-blue knobbed skill sliders.
 */
export function renderPro37(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#83C5E2";
  const darkSlate = "#262e36";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const nameText = info.name || "Your Name";
  const initials = nameText
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("") || "YN";

  const avatarHtml = info.photoUrl
    ? `<img class="p37-avatar-img" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p37-avatar-mono">${escapeHtml(initials)}</div>`;

  const expList = data.experience ?? [];
  const eduList = data.education ?? [];
  const projList = data.projects ?? [];
  const certList = data.certifications ?? [];
  const langList = data.languages ?? [];
  const links = info.links ?? [];

  const eduHtml = eduList.slice(0, 2).map((item) => `
    <div class="p37-entry">
      <div class="p37-entry-title">${escapeHtml(item.institution)} / ${escapeHtml(item.year)}</div>
      <div class="p37-entry-desc">${escapeHtml(item.degree)}${item.grade ? ` — Grade: ${escapeHtml(item.grade)}` : ""}</div>
    </div>
  `).join("");

  const expHtml = expList.slice(0, 3).map((item) => `
    <div class="p37-entry">
      <div class="p37-entry-title">${escapeHtml(item.company)} / ${escapeHtml(item.title)} / ${escapeHtml(item.duration)}</div>
      ${item.bullets?.length
        ? `<div class="p37-entry-desc">${item.bullets.slice(0, 2).map(escapeHtml).join(" ")}</div>`
        : ""}
    </div>
  `).join("");

  const projHtml = projList.slice(0, 2).map((p) => `
    <div class="p37-entry">
      <div class="p37-entry-title">${escapeHtml(p.name)}</div>
      <div class="p37-entry-desc">${escapeHtml(p.description)}${p.technologies?.length ? ` (${p.technologies.map(escapeHtml).join(", ")})` : ""}</div>
    </div>
  `).join("");

  const sliders = skills.slice(0, 4).map((skill, idx) => {
    const pct = Math.max(48, 92 - idx * 10);
    return `<div class="p37-slider">
      <div class="p37-slider-lbl">${escapeHtml(skill)}</div>
      <div class="p37-slider-track">
        <span class="p37-slider-fill" style="width:${pct}%"></span>
        <span class="p37-slider-knob" style="left:${pct}%"></span>
      </div>
    </div>`;
  }).join("");

  const css = `
    body.tpl-pro37 .page {
      background: #ffffff;
      color: #4b5563;
      font-family: var(--rk-font);
      display: flex;
      flex-direction: column;
      padding: 5mm 5mm 0;
    }
    .p37-frame {
      flex: 1;
      border: 1.8pt solid ${darkSlate};
      border-bottom: none;
      display: flex;
      flex-direction: column;
    }
    .p37-pedestal {
      width: 90mm;
      background: ${accent};
      margin: -5mm auto 0;
      padding: 5mm 6mm 4.5mm;
      text-align: center;
    }
    .p37-avatar-ring {
      width: 26mm;
      height: 26mm;
      border-radius: 50%;
      border: 1.8pt solid ${darkSlate};
      overflow: hidden;
      margin: 0 auto 2.5mm;
      background: #e5eef5;
    }
    .p37-avatar-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      filter: grayscale(100%);
    }
    .p37-avatar-mono {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16pt;
      font-weight: 800;
      color: ${darkSlate};
    }
    .p37-name {
      font-size: 14pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: ${darkSlate};
    }
    .p37-role {
      font-size: 7.6pt;
      font-weight: 600;
      color: #20313d;
      margin-top: 0.8mm;
    }
    .p37-inner {
      padding: 4.5mm 7mm 5mm;
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
      flex: 1;
    }
    .p37-flank {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 3mm;
      font-size: 11pt;
      font-weight: 800;
      color: ${darkSlate};
      margin-bottom: 2.2mm;
    }
    .p37-flank::before, .p37-flank::after {
      content: "";
      width: 16mm;
      height: 1pt;
      background: ${darkSlate};
    }
    .p37-box {
      border: 0.8pt solid #9ca3af;
      padding: 2.8mm 4mm;
    }
    .p37-about {
      font-size: 7.8pt;
      line-height: 1.5;
      color: #4b5563;
      text-align: center;
    }
    .p37-cols {
      display: grid;
      grid-template-columns: 1fr 1.08fr;
      gap: 0;
      flex: 1;
    }
    .p37-col-l {
      padding-right: 5.5mm;
      display: flex;
      flex-direction: column;
      gap: 4mm;
    }
    .p37-col-r {
      padding-left: 5.5mm;
      border-left: 0.9pt solid #9ca3af;
      display: flex;
      flex-direction: column;
      gap: 4mm;
    }
    .p37-info-row {
      font-size: 7.6pt;
      color: #374151;
      margin-bottom: 1.6mm;
      word-break: break-word;
    }
    .p37-info-row:last-child { margin-bottom: 0; }
    .p37-info-row strong { color: ${darkSlate}; }
    .p37-entry {
      margin-bottom: 2.8mm;
    }
    .p37-entry:last-child { margin-bottom: 0; }
    .p37-entry-title {
      font-size: 7.8pt;
      font-weight: 800;
      color: ${darkSlate};
      line-height: 1.3;
      margin-bottom: 0.7mm;
    }
    .p37-entry-desc {
      font-size: 7.45pt;
      line-height: 1.45;
      color: #4b5563;
    }
    .p37-cert-list {
      margin: 0;
      padding-left: 3.8mm;
      font-size: 7.45pt;
      line-height: 1.48;
      color: #4b5563;
    }
    .p37-cert-list li { margin-bottom: 1.1mm; }
    .p37-footer {
      background: ${darkSlate};
      color: #e5e7eb;
      margin: 0 -5mm;
      padding: 8mm 12mm 7mm;
      clip-path: polygon(0 0, 47% 0, 50% 8%, 53% 0, 100% 0, 100% 100%, 0 100%);
      display: grid;
      grid-template-columns: 1fr 1.08fr;
      gap: 10mm;
    }
    .p37-flank-light {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 3mm;
      font-size: 10.5pt;
      font-weight: 800;
      color: #ffffff;
      margin-bottom: 3.5mm;
    }
    .p37-flank-light::before, .p37-flank-light::after {
      content: "";
      width: 14mm;
      height: 0.9pt;
      background: rgba(255,255,255,0.65);
    }
    .p37-slider {
      margin-bottom: 3mm;
    }
    .p37-slider-lbl {
      font-size: 7.6pt;
      font-weight: 600;
      color: #ffffff;
      margin-bottom: 1.2mm;
    }
    .p37-slider-track {
      position: relative;
      height: 4px;
      background: rgba(255,255,255,0.18);
      border-radius: 2px;
    }
    .p37-slider-fill {
      position: absolute;
      inset: 0 auto 0 0;
      background: ${accent};
      border-radius: 2px;
    }
    .p37-slider-knob {
      position: absolute;
      top: 50%;
      transform: translate(-50%, -50%);
      width: 3.2mm;
      height: 3.2mm;
      border-radius: 50%;
      background: #ffffff;
    }
    .p37-dark-box {
      border: 0.8pt solid rgba(255,255,255,0.4);
      padding: 3.2mm 4mm;
      font-size: 7.5pt;
      line-height: 1.5;
      color: #dbe3ee;
    }
    .p37-dark-box strong {
      display: block;
      color: #ffffff;
      margin-bottom: 0.8mm;
      font-size: 7.6pt;
    }
    .p37-dark-gap { margin-top: 2.5mm; }
  `;

  const content = `
    <div class="p37-frame">
      <header class="p37-pedestal">
        <div class="p37-avatar-ring">${avatarHtml}</div>
        <h1 class="p37-name">${escapeHtml(nameText)}</h1>
        ${info.jobTitle ? `<div class="p37-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </header>
      <div class="p37-inner">
        ${data.summary ? `
          <section>
            <h2 class="p37-flank">About Me</h2>
            <div class="p37-box"><p class="p37-about">${escapeHtml(data.summary)}</p></div>
          </section>` : ""}
        <div class="p37-cols">
          <div class="p37-col-l">
            <section>
              <h2 class="p37-flank">Information</h2>
              <div class="p37-box">
                ${info.phone ? `<div class="p37-info-row"><strong>Mobile:</strong> ${escapeHtml(info.phone)}</div>` : ""}
                ${info.email ? `<div class="p37-info-row"><strong>Email:</strong> ${escapeHtml(info.email)}</div>` : ""}
                ${info.address ? `<div class="p37-info-row"><strong>Location:</strong> ${escapeHtml(info.address)}</div>` : ""}
                ${links[0] ? `<div class="p37-info-row"><strong>Link:</strong> ${escapeHtml(links[0])}</div>` : ""}
              </div>
            </section>
            ${eduHtml ? `
              <section>
                <h2 class="p37-flank">Education</h2>
                <div class="p37-box">${eduHtml}</div>
              </section>` : ""}
            ${certList.length ? `
              <section>
                <h2 class="p37-flank">Certificates</h2>
                <div class="p37-box"><ul class="p37-cert-list">${certList.slice(0, 3).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul></div>
              </section>` : ""}
          </div>
          <div class="p37-col-r">
            ${expHtml ? `<section><h2 class="p37-flank">Experience</h2>${expHtml}</section>` : ""}
            ${projHtml ? `<section><h2 class="p37-flank">Projects</h2>${projHtml}</section>` : ""}
          </div>
        </div>
      </div>
    </div>
    <footer class="p37-footer">
      <div>
        <h2 class="p37-flank-light">Skills</h2>
        ${sliders}
      </div>
      <div>
        <h2 class="p37-flank-light">Special Skills</h2>
        <div class="p37-dark-box">
          <strong>Core Competencies</strong>
          <div>${escapeHtml(skills.slice(4, 10).join(" · ") || skills.slice(0, 5).join(" · "))}</div>
          ${langList.length ? `<strong class="p37-dark-gap">Language Proficiency</strong><div>${escapeHtml(langList.join(" · "))}</div>` : ""}
        </div>
      </div>
    </footer>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro37", css, content, options);
}
