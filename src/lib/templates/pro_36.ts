import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 36 — Aqua Diagonal
 * Vibrant turquoise angled header banner, circular ringed portrait, crisp white 2-column body
 * with circular aqua icon badges, and a diagonal turquoise footer featuring framed skill bars
 * and vertical pill language meters.
 */
export function renderPro36(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#36BAC7";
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
    ? `<img class="p36-avatar-img" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p36-avatar-mono">${escapeHtml(initials)}</div>`;

  const expList = data.experience ?? [];
  const eduList = data.education ?? [];
  const projList = data.projects ?? [];
  const certList = data.certifications ?? [];
  const langList = data.languages ?? [];

  const expHtml = expList.slice(0, 3).map((item) => `
    <article class="p36-row-entry">
      <div class="p36-row-date">${escapeHtml(item.duration)}</div>
      <div>
        <div class="p36-row-title">${escapeHtml(item.company)} | ${escapeHtml(item.title)}</div>
        ${item.bullets?.length
          ? `<div class="p36-row-desc">${item.bullets.slice(0, 2).map(escapeHtml).join(" ")}</div>`
          : ""}
      </div>
    </article>
  `).join("");

  const eduHtml = eduList.slice(0, 3).map((item) => `
    <article class="p36-row-entry">
      <div class="p36-row-date">${escapeHtml(item.year)}</div>
      <div>
        <div class="p36-row-title">${escapeHtml(item.institution)} | ${escapeHtml(item.degree)}</div>
        ${item.grade ? `<div class="p36-row-desc">Grade: ${escapeHtml(item.grade)}</div>` : ""}
      </div>
    </article>
  `).join("");

  const certHtml = certList.slice(0, 4).map((c) => `<li>${escapeHtml(c)}</li>`).join("");

  const proSkillsHtml = projList.length
    ? projList.slice(0, 2).map((p) => `<div class="p36-proj-item"><strong>${escapeHtml(p.name)}:</strong> ${escapeHtml(p.description)}</div>`).join("")
    : skills.slice(0, 4).map((s) => `<li class="p36-li">${escapeHtml(s)}</li>`).join("");

  const softBars = skills.slice(0, 8).map((skill, idx) => {
    const pct = Math.max(48, 94 - idx * 6);
    return `<div class="p36-fbar">
      <div class="p36-fbar-lbl">${escapeHtml(skill)}</div>
      <div class="p36-fbar-track"><span style="width:${pct}%"></span></div>
    </div>`;
  }).join("");

  const langMeters = (langList.length ? langList : ["English"]).slice(0, 4).map((lang, idx) => {
    const pct = Math.max(52, 92 - idx * 14);
    return `<div class="p36-vmeter">
      <div class="p36-vmeter-track"><span style="height:${pct}%"></span></div>
      <div class="p36-vmeter-lbl">${escapeHtml(lang)}</div>
    </div>`;
  }).join("");

  const css = `
    body.tpl-pro36 .page {
      background: #ffffff;
      color: #4b5563;
      font-family: var(--rk-font);
      display: flex;
      flex-direction: column;
    }
    .p36-hero {
      background: ${accent};
      color: #ffffff;
      padding: 9mm 12mm 16mm;
      clip-path: polygon(0 0, 100% 0, 100% 94%, 0 77%);
      display: grid;
      grid-template-columns: 44mm 1fr;
      gap: 6mm;
      align-items: start;
    }
    .p36-id {
      text-align: center;
      padding-right: 5mm;
      border-right: 1pt solid rgba(255,255,255,0.65);
    }
    .p36-avatar-ring {
      width: 28mm;
      height: 28mm;
      border-radius: 50%;
      border: 1.8pt solid #ffffff;
      overflow: hidden;
      margin: 0 auto 2.5mm;
      background: rgba(255,255,255,0.18);
    }
    .p36-avatar-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      filter: grayscale(100%);
    }
    .p36-avatar-mono {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16pt;
      font-weight: 800;
      color: #ffffff;
    }
    .p36-name {
      font-size: 13pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #ffffff;
      line-height: 1.15;
    }
    .p36-role {
      font-size: 7.8pt;
      color: rgba(255,255,255,0.92);
      margin-top: 1mm;
    }
    .p36-about-h2 {
      font-size: 11.5pt;
      font-weight: 800;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: #ffffff;
      margin-bottom: 2.2mm;
    }
    .p36-summary {
      font-size: 7.9pt;
      line-height: 1.5;
      color: rgba(255,255,255,0.96);
    }
    .p36-contact-strip {
      margin-top: 2.8mm;
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 1.5mm 4.5mm;
      font-size: 7.3pt;
      color: #ffffff;
      font-weight: 600;
    }
    .p36-body {
      flex: 1;
      padding: 2mm 12mm 6mm;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6mm 9mm;
      align-content: start;
    }
    .p36-h2 {
      display: flex;
      align-items: center;
      gap: 2.8mm;
      font-size: 10.5pt;
      font-weight: 800;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: ${accent};
      margin-bottom: 3.2mm;
    }
    .p36-badge {
      width: 9mm;
      height: 9mm;
      border-radius: 50%;
      background: ${accent};
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 10pt;
      flex-shrink: 0;
    }
    .p36-row-entry {
      display: grid;
      grid-template-columns: 19mm 1fr;
      gap: 2.5mm;
      margin-bottom: 3.4mm;
    }
    .p36-row-date {
      font-size: 7.3pt;
      font-weight: 800;
      color: #1f2937;
      line-height: 1.3;
    }
    .p36-row-title {
      font-size: 8pt;
      font-weight: 700;
      color: #1f2937;
      line-height: 1.3;
      margin-bottom: 0.8mm;
    }
    .p36-row-desc {
      font-size: 7.45pt;
      line-height: 1.45;
      color: #4b5563;
    }
    .p36-list {
      margin: 0;
      padding-left: 4mm;
      font-size: 7.6pt;
      line-height: 1.5;
      color: #374151;
    }
    .p36-list li { margin-bottom: 1.4mm; }
    .p36-proj-item {
      font-size: 7.6pt;
      line-height: 1.45;
      color: #374151;
      margin-bottom: 2mm;
    }
    .p36-footer {
      display: grid;
      grid-template-columns: 1.55fr 1fr;
      background: ${accent};
      color: #ffffff;
      min-height: 54mm;
    }
    .p36-foot-left {
      padding: 6mm 8mm 7mm 12mm;
    }
    .p36-foot-right {
      padding: 6mm 10mm 7mm 9mm;
      background: rgba(0,0,0,0.08);
      clip-path: polygon(10% 0, 100% 0, 100% 100%, 0 100%);
    }
    .p36-foot-h2 {
      font-size: 10pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #ffffff;
      text-align: center;
      margin-bottom: 4mm;
    }
    .p36-fbar-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3mm 5mm;
    }
    .p36-fbar-lbl {
      font-size: 7.4pt;
      color: #ffffff;
      margin-bottom: 1mm;
    }
    .p36-fbar-track {
      height: 2.3mm;
      border: 0.8pt solid rgba(255,255,255,0.85);
      background: rgba(255,255,255,0.12);
    }
    .p36-fbar-track span {
      display: block;
      height: 100%;
      background: #ffffff;
    }
    .p36-vmeters {
      display: flex;
      justify-content: space-around;
      align-items: flex-end;
      gap: 2.5mm;
      padding-top: 1mm;
    }
    .p36-vmeter {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2mm;
    }
    .p36-vmeter-track {
      width: 2.6mm;
      height: 25mm;
      border-radius: 999px;
      border: 0.9pt solid #ffffff;
      display: flex;
      align-items: flex-end;
      overflow: hidden;
      background: rgba(255,255,255,0.12);
    }
    .p36-vmeter-track span {
      display: block;
      width: 100%;
      background: #ffffff;
      border-radius: 999px;
    }
    .p36-vmeter-lbl {
      font-size: 7.2pt;
      color: #ffffff;
      text-align: center;
      font-weight: 600;
    }
  `;

  const content = `
    <header class="p36-hero">
      <div class="p36-id">
        <div class="p36-avatar-ring">${avatarHtml}</div>
        <h1 class="p36-name">${escapeHtml(nameText)}</h1>
        ${info.jobTitle ? `<div class="p36-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      <div>
        <h2 class="p36-about-h2">About Me</h2>
        ${data.summary ? `<p class="p36-summary">${escapeHtml(data.summary)}</p>` : ""}
        <div class="p36-contact-strip">
          ${info.phone ? `<span>${escapeHtml(info.phone)}</span>` : ""}
          ${info.email ? `<span>${escapeHtml(info.email)}</span>` : ""}
          ${info.address ? `<span>${escapeHtml(info.address)}</span>` : ""}
        </div>
      </div>
    </header>
    <main class="p36-body">
      ${expHtml ? `
        <section>
          <h2 class="p36-h2"><span class="p36-badge">■</span>Work Experience</h2>
          ${expHtml}
        </section>` : ""}
      ${eduHtml ? `
        <section>
          <h2 class="p36-h2"><span class="p36-badge">▲</span>Education</h2>
          ${eduHtml}
        </section>` : ""}
      ${certHtml ? `
        <section>
          <h2 class="p36-h2"><span class="p36-badge">▤</span>Certificates</h2>
          <ul class="p36-list">${certHtml}</ul>
        </section>` : ""}
      ${proSkillsHtml ? `
        <section>
          <h2 class="p36-h2"><span class="p36-badge">★</span>${projList.length ? "Key Projects" : "Core Strengths"}</h2>
          ${projList.length ? proSkillsHtml : `<ul class="p36-list">${proSkillsHtml}</ul>`}
        </section>` : ""}
    </main>
    <footer class="p36-footer">
      <div class="p36-foot-left">
        <h2 class="p36-foot-h2">Software &amp; Technical Skills</h2>
        <div class="p36-fbar-grid">${softBars}</div>
      </div>
      <div class="p36-foot-right">
        <h2 class="p36-foot-h2">Languages</h2>
        <div class="p36-vmeters">${langMeters}</div>
      </div>
    </footer>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro36", css, content, options);
}
