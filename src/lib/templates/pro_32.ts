import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 32 — Seafoam Wash
 * Soft watercolor seafoam top banner, classic serif typography, ivory editorial 2-column body,
 * full-width tinted skill bars, and warm gray-mint bottom info band.
 */
export function renderPro32(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#76B9B9";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const nameText = info.name || "Your Name";

  const expList = data.experience ?? [];
  const eduList = data.education ?? [];
  const projList = data.projects ?? [];
  const certList = data.certifications ?? [];
  const achList = data.achievements ?? [];
  const langList = data.languages ?? [];
  const links = info.links ?? [];

  const expHtml = expList.slice(0, 4).map((item) => `
    <article class="p32-entry">
      <div class="p32-date">${escapeHtml(item.duration)}</div>
      <div class="p32-org">${escapeHtml(item.company)}${item.location ? ` | ${escapeHtml(item.location)}` : ""}</div>
      <div class="p32-role">${escapeHtml(item.title)}</div>
      ${item.bullets?.length
        ? `<p class="p32-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>`
        : ""}
    </article>
  `).join("");

  const eduHtml = eduList.slice(0, 3).map((item) => `
    <article class="p32-entry">
      <div class="p32-date">${escapeHtml(item.year)}</div>
      <div class="p32-org">${escapeHtml(item.institution)}</div>
      <div class="p32-role">${escapeHtml(item.degree)}</div>
      ${item.grade ? `<p class="p32-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const projHtml = projList.slice(0, 2).map((item) => `
    <article class="p32-entry">
      <div class="p32-org">${escapeHtml(item.name)}</div>
      <p class="p32-desc">${escapeHtml(item.description)}</p>
      ${item.technologies?.length ? `<div class="p32-tech">${item.technologies.map(escapeHtml).join(" · ")}</div>` : ""}
    </article>
  `).join("");

  const barList = skills.slice(0, 6).map((skill, idx) => {
    const pct = Math.max(48, 94 - idx * 8);
    return `<div class="p32-bar-track">
      <div class="p32-bar-fill" style="width:${pct}%"></div>
      <span class="p32-bar-text">${escapeHtml(skill)}</span>
    </div>`;
  }).join("");

  const certAch = certList.concat(achList).slice(0, 4);

  const css = `
    body.tpl-pro32 .page {
      background: #f9f8f5;
      color: #3a3d40;
      font-family: Georgia, "Times New Roman", serif;
      display: flex;
      flex-direction: column;
    }
    .p32-header {
      padding: 13mm 14mm 11mm;
      text-align: center;
      position: relative;
      background:
        radial-gradient(ellipse 68% 95% at 18% 25%, ${accent}48 0%, transparent 72%),
        radial-gradient(ellipse 60% 85% at 80% 35%, ${accent}52 0%, transparent 68%),
        radial-gradient(ellipse 46% 65% at 52% 10%, ${accent}38 0%, transparent 65%),
        radial-gradient(ellipse 35% 55% at 32% 78%, ${accent}30 0%, transparent 72%),
        linear-gradient(180deg, ${accent}22 0%, #f9f8f5 100%);
    }
    .p32-name {
      font-size: 23pt;
      font-weight: 400;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #1c2226;
      line-height: 1.15;
    }
    .p32-subtitle {
      margin-top: 2mm;
      font-size: 8.6pt;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #374151;
    }
    .p32-summary {
      margin: 4mm auto 0;
      max-width: 82%;
      font-size: 8pt;
      line-height: 1.5;
      color: #4b5563;
      font-style: italic;
    }
    .p32-main {
      flex: 1;
      padding: 4mm 14mm 6mm;
      display: grid;
      grid-template-columns: 1fr 1.06fr;
      gap: 10mm;
    }
    .p32-h2 {
      font-size: 11.5pt;
      font-weight: 400;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #1f2428;
      padding-bottom: 1.8mm;
      border-bottom: 1px solid #d1d5db;
      margin-bottom: 3.8mm;
    }
    .p32-sec {
      margin-bottom: 5.5mm;
    }
    .p32-sec:last-child { margin-bottom: 0; }
    .p32-entry {
      margin-bottom: 3.8mm;
    }
    .p32-entry:last-child { margin-bottom: 0; }
    .p32-date {
      font-size: 7.4pt;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #2f353b;
      margin-bottom: 0.5mm;
    }
    .p32-org {
      font-size: 8.2pt;
      font-weight: 700;
      color: #1f2428;
      line-height: 1.3;
    }
    .p32-role {
      font-size: 8pt;
      font-weight: 700;
      color: #475569;
      margin-bottom: 0.8mm;
    }
    .p32-desc {
      font-size: 7.65pt;
      line-height: 1.48;
      color: #4b5563;
    }
    .p32-tech {
      margin-top: 0.7mm;
      font-size: 7.1pt;
      color: ${accent};
      font-family: var(--rk-font);
      font-weight: 600;
    }
    .p32-bar-track {
      position: relative;
      height: 6.2mm;
      background: #e5e7ea;
      margin-bottom: 2.2mm;
      display: flex;
      align-items: center;
      overflow: hidden;
    }
    .p32-bar-fill {
      position: absolute;
      inset: 0 auto 0 0;
      background: ${accent}66;
    }
    .p32-bar-text {
      position: relative;
      z-index: 1;
      padding-left: 2.5mm;
      font-size: 7.6pt;
      color: #1f2937;
      font-family: Georgia, serif;
    }
    .p32-cert-list {
      list-style: none;
      padding: 0;
      font-size: 7.65pt;
      line-height: 1.5;
      color: #4b5563;
    }
    .p32-cert-list li { margin-bottom: 1.1mm; }
    .p32-footer {
      background: #eceee9;
      padding: 6mm 14mm 7mm;
      display: grid;
      grid-template-columns: 1fr 1.06fr;
      gap: 10mm;
      border-top: 1px solid #dfe3de;
    }
    .p32-foot-head {
      display: flex;
      align-items: center;
      gap: 2.5mm;
      font-size: 10.5pt;
      font-weight: 400;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #1f2428;
      margin-bottom: 2.6mm;
    }
    .p32-foot-badge {
      width: 6.5mm;
      height: 6.5mm;
      background: ${accent}88;
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 8.5pt;
      font-family: var(--rk-font);
    }
    .p32-info-grid {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 1mm 3.5mm;
      font-size: 7.7pt;
      color: #374151;
    }
    .p32-info-lbl { font-weight: 700; color: #1f2428; }
    .p32-lang-text {
      font-size: 7.7pt;
      line-height: 1.55;
      color: #374151;
    }
  `;

  const content = `
    <header class="p32-header">
      <h1 class="p32-name">${escapeHtml(nameText)}</h1>
      ${info.jobTitle ? `<div class="p32-subtitle">${escapeHtml(info.jobTitle)}</div>` : ""}
      ${data.summary ? `<p class="p32-summary">${escapeHtml(data.summary)}</p>` : ""}
    </header>
    <div class="p32-main">
      <div>
        ${expHtml ? `<section class="p32-sec"><h2 class="p32-h2">Work Experience</h2>${expHtml}</section>` : ""}
        ${projHtml ? `<section class="p32-sec"><h2 class="p32-h2">Notable Projects</h2>${projHtml}</section>` : ""}
      </div>
      <div>
        ${eduHtml ? `<section class="p32-sec"><h2 class="p32-h2">Education</h2>${eduHtml}</section>` : ""}
        ${barList ? `<section class="p32-sec"><h2 class="p32-h2">Skills &amp; Competencies</h2>${barList}</section>` : ""}
        ${certAch.length ? `
          <section class="p32-sec">
            <h2 class="p32-h2">${certList.length ? "Certifications" : "Achievements"}</h2>
            <ul class="p32-cert-list">${certAch.map((item) => `<li>— ${escapeHtml(item)}</li>`).join("")}</ul>
          </section>` : ""}
      </div>
    </div>
    <footer class="p32-footer">
      <div>
        <div class="p32-foot-head"><span class="p32-foot-badge">i</span>Information</div>
        <div class="p32-info-grid">
          ${info.phone ? `<span class="p32-info-lbl">Mobile:</span><span>${escapeHtml(info.phone)}</span>` : ""}
          ${info.email ? `<span class="p32-info-lbl">Email:</span><span>${escapeHtml(info.email)}</span>` : ""}
          ${info.address ? `<span class="p32-info-lbl">Location:</span><span>${escapeHtml(info.address)}</span>` : ""}
          ${links[0] ? `<span class="p32-info-lbl">Profile:</span><span>${escapeHtml(links[0])}</span>` : ""}
        </div>
      </div>
      <div>
        <div class="p32-foot-head">Languages &amp; Links</div>
        <div class="p32-lang-text">
          ${langList.length ? `<div><strong>Languages:</strong> ${langList.map(escapeHtml).join(", ")}</div>` : ""}
          ${links.slice(1, 3).map((l) => `<div>${escapeHtml(l)}</div>`).join("")}
          ${!langList.length && links.length <= 1 ? `<div>References available upon request.</div>` : ""}
        </div>
      </div>
    </footer>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro32", css, content, options);
}
