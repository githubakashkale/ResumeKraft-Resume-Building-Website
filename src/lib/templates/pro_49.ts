import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 49 — Cerulean Guide
 * Full-bleed cerulean top banner with overlapping portrait ring above a soft
 * cool-gray two-column grid featuring thin vertical guide rails, diamond
 * section markers, and diamond-tipped percentage skill bars.
 */
export function renderPro49(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#0093C9";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const links = info.links ?? [];

  const nameParts = (info.name || "Your Name").trim().split(/\s+/).filter(Boolean);
  const initials = nameParts.length >= 2
    ? (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase()
    : (nameParts[0] ? nameParts[0].slice(0, 2).toUpperCase() : "CV");

  const photoHtml = info.photoUrl
    ? `<img class="p49-photo-img" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Portrait")}" />`
    : `<div class="p49-photo-mono">${escapeHtml(initials)}</div>`;

  const eduHtml = (data.education ?? []).slice(0, 3).map((item) => `
    <article class="p49-item">
      <div class="p49-item-head">
        <strong>${escapeHtml(item.degree)}</strong>
        <span class="p49-date">${escapeHtml(item.year)}</span>
      </div>
      <div class="p49-sub">${escapeHtml(item.institution)}</div>
      ${item.grade ? `<p class="p49-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const expHtml = (data.experience ?? []).slice(0, 3).map((item) => `
    <article class="p49-item">
      <div class="p49-item-head">
        <strong>${escapeHtml(item.title)}</strong>
        <span class="p49-sub-right">${escapeHtml(item.company)}</span>
      </div>
      ${item.duration ? `<div class="p49-date-sm">${escapeHtml(item.duration)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</div>` : ""}
      ${item.bullets?.length
        ? `<p class="p49-desc">${item.bullets.slice(0, 2).map(escapeHtml).join(" ")}</p>`
        : ""}
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).length
    ? `<section class="p49-sec">
        <div class="p49-head"><span class="p49-dia"></span><h2>Projects</h2></div>
        ${(data.projects ?? []).slice(0, 2).map((p) => `
          <article class="p49-item">
            <div class="p49-item-head"><strong>${escapeHtml(p.name)}</strong></div>
            <p class="p49-desc">${escapeHtml(p.description)}</p>
          </article>
        `).join("")}
      </section>`
    : "";

  const awardItems = (data.achievements ?? []).length ? (data.achievements ?? []) : (data.certifications ?? []);
  const awardTitle = (data.achievements ?? []).length ? "Awards" : "Certifications";
  const awardsHtml = awardItems.length
    ? `<section class="p49-sec">
        <div class="p49-head"><span class="p49-dia"></span><h2>${escapeHtml(awardTitle)}</h2></div>
        ${awardItems.slice(0, 3).map((a) => `<div class="p49-award"><strong>${escapeHtml(a)}</strong></div>`).join("")}
      </section>`
    : "";

  const skillHtml = skills.slice(0, 5).map((s, idx) => {
    const pct = Math.max(65, 95 - idx * 6);
    return `
      <div class="p49-skill-row">
        <span class="p49-skill-lbl">${escapeHtml(s)}</span>
        <div class="p49-skill-track">
          <div class="p49-skill-fill" style="width:${pct}%">
            <span class="p49-skill-dia">${pct}%</span>
          </div>
        </div>
      </div>
    `;
  }).join("");

  const socialItems = links.length ? links.slice(0, 3) : (data.languages ?? []).slice(0, 3);
  const socialTitle = links.length ? "Social Media" : "Languages";
  const socialHtml = socialItems.length
    ? `<section class="p49-sec">
        <div class="p49-head"><span class="p49-dia"></span><h2>${escapeHtml(socialTitle)}</h2></div>
        ${socialItems.map((s) => `
          <div class="p49-soc-row">
            <span class="p49-soc-box">${escapeHtml(s.slice(0, 2).toUpperCase())}</span>
            <span class="p49-soc-txt">${escapeHtml(s)}</span>
          </div>
        `).join("")}
      </section>`
    : "";

  const phoneIco = `<svg width="9" height="9" viewBox="0 0 24 24" fill="${escapeHtml(accent)}"><path d="M6.6 10.8a15.4 15.4 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1z"/></svg>`;
  const mailIco = `<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="${escapeHtml(accent)}" stroke-width="2.4"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`;
  const pinIco = `<svg width="9" height="9" viewBox="0 0 24 24" fill="${escapeHtml(accent)}"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>`;

  const contactRows = [
    info.phone ? `<div class="p49-c-row">${phoneIco}<span>${escapeHtml(info.phone)}</span></div>` : "",
    info.email ? `<div class="p49-c-row">${mailIco}<span>${escapeHtml(info.email)}</span></div>` : "",
    info.address ? `<div class="p49-c-row">${pinIco}<span>${escapeHtml(info.address)}</span></div>` : "",
  ].filter(Boolean).join("");

  const css = `
    body.tpl-pro49 .page {
      background: #f4f6f7;
      color: #1f2937;
      font-size: 8.1pt;
      line-height: 1.44;
      min-height: 297mm;
      display: flex;
      flex-direction: column;
    }
    .p49-banner {
      background: ${accent};
      color: #ffffff;
      height: 30mm;
      padding: 0 14mm 0 56mm;
      display: flex;
      align-items: center;
      position: relative;
      margin-bottom: 11mm;
    }
    .p49-photo-wrap {
      position: absolute;
      left: 19mm;
      top: 5mm;
      width: 34mm;
      height: 34mm;
      border-radius: 50%;
      overflow: hidden;
      background: #e2e8f0;
      border: 3px solid #f4f6f7;
      box-shadow: 0 2px 8px rgba(0,0,0,0.12);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .p49-photo-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .p49-photo-mono {
      font-size: 20pt;
      font-weight: 700;
      color: ${accent};
    }
    .p49-name-row {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 3.5mm;
    }
    .p49-name {
      font-size: 18pt;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: #ffffff;
    }
    .p49-role {
      font-size: 10.5pt;
      font-weight: 400;
      color: rgba(255,255,255,0.92);
    }
    .p49-grid {
      flex: 1;
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: 9mm;
      padding: 0 10mm 10mm 13mm;
    }
    .p49-col {
      position: relative;
      padding-left: 6.5mm;
      border-left: 1.2px solid rgba(0, 147, 201, 0.35);
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .p49-head {
      position: relative;
      margin-bottom: 3mm;
    }
    .p49-dia {
      position: absolute;
      left: -8.9mm;
      top: 50%;
      width: 4.6mm;
      height: 4.6mm;
      background: ${accent};
      transform: translateY(-50%) rotate(45deg);
    }
    .p49-head h2 {
      font-size: 11.4pt;
      font-weight: 700;
      color: ${accent};
      padding-bottom: 1.2mm;
      border-bottom: 1px solid #d1d5db;
    }
    .p49-summary {
      font-size: 8pt;
      color: #374151;
      line-height: 1.48;
    }
    .p49-item {
      margin-bottom: 3.6mm;
    }
    .p49-item:last-child { margin-bottom: 0; }
    .p49-item-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 3mm;
      font-size: 8.6pt;
      color: #111827;
    }
    .p49-date {
      font-size: 7.9pt;
      color: #374151;
      white-space: nowrap;
    }
    .p49-sub-right {
      font-size: 8.2pt;
      color: #374151;
      font-weight: 500;
    }
    .p49-sub {
      font-size: 8pt;
      color: #4b5563;
      margin-top: 0.4mm;
    }
    .p49-date-sm {
      font-size: 7.4pt;
      color: ${accent};
      font-weight: 600;
      margin-top: 0.3mm;
    }
    .p49-desc {
      font-size: 7.8pt;
      color: #4b5563;
      margin-top: 0.8mm;
      line-height: 1.4;
    }
    .p49-award {
      font-size: 8.2pt;
      color: #111827;
      margin-bottom: 2.5mm;
    }
    .p49-skill-row {
      display: grid;
      grid-template-columns: 23mm 1fr;
      align-items: center;
      gap: 2.5mm;
      margin-bottom: 4.5mm;
    }
    .p49-skill-lbl {
      font-size: 7.9pt;
      font-weight: 700;
      color: #111827;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .p49-skill-track {
      height: 2.8mm;
      background: #cfd6dc;
      position: relative;
      padding-right: 4mm;
    }
    .p49-skill-fill {
      height: 100%;
      background: ${accent};
      position: relative;
    }
    .p49-skill-dia {
      position: absolute;
      right: -3.6mm;
      top: 50%;
      transform: translateY(-50%);
      background: ${accent};
      color: #ffffff;
      font-size: 5.8pt;
      font-weight: 700;
      padding: 1.2mm 1.5mm;
      border-radius: 1mm;
      line-height: 1;
    }
    .p49-soc-row {
      display: flex;
      align-items: center;
      gap: 2.8mm;
      margin-bottom: 2.6mm;
    }
    .p49-soc-box {
      width: 6.5mm;
      height: 6.5mm;
      border-radius: 1.2mm;
      background: ${accent};
      color: #ffffff;
      font-size: 6.5pt;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .p49-soc-txt {
      font-size: 7.9pt;
      color: #1f2937;
      word-break: break-word;
    }
    .p49-c-row {
      display: flex;
      align-items: center;
      gap: 2.6mm;
      font-size: 7.8pt;
      color: #1f2937;
      margin-bottom: 2.2mm;
      word-break: break-word;
    }
  `;

  const content = `
    <header class="p49-banner">
      <div class="p49-photo-wrap">${photoHtml}</div>
      <div class="p49-name-row">
        <h1 class="p49-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<span class="p49-role">${escapeHtml(info.jobTitle)}</span>` : ""}
      </div>
    </header>
    <div class="p49-grid">
      <main class="p49-col">
        ${data.summary ? `
          <section class="p49-sec">
            <div class="p49-head"><span class="p49-dia"></span><h2>About Me</h2></div>
            <p class="p49-summary">${escapeHtml(data.summary)}</p>
          </section>` : ""}
        ${(data.education ?? []).length ? `
          <section class="p49-sec">
            <div class="p49-head"><span class="p49-dia"></span><h2>Education</h2></div>
            ${eduHtml}
          </section>` : ""}
        ${(data.experience ?? []).length ? `
          <section class="p49-sec">
            <div class="p49-head"><span class="p49-dia"></span><h2>Experience</h2></div>
            ${expHtml}
          </section>` : ""}
        ${projHtml}
      </main>
      <aside class="p49-col">
        ${awardsHtml}
        ${skills.length ? `
          <section class="p49-sec">
            <div class="p49-head"><span class="p49-dia"></span><h2>Skill</h2></div>
            ${skillHtml}
          </section>` : ""}
        ${socialHtml}
        ${contactRows ? `
          <section class="p49-sec">
            <div class="p49-head"><span class="p49-dia"></span><h2>Contact Me</h2></div>
            ${contactRows}
          </section>` : ""}
      </aside>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro49", css, content, options);
}
