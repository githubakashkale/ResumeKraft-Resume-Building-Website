import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 46 — Azure Badge
 * Clean white two-column layout driven by bright azure circular icon badges,
 * horizontal rules, timeline bullet markers, 10-dot skill meters, and crisp
 * flat software progress bars.
 */
export function renderPro46(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#2E66B4";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const links = info.links ?? [];

  const nameParts = (info.name || "Your Name").trim().split(/\s+/).filter(Boolean);
  const firstName = nameParts.length >= 2 ? nameParts.slice(0, nameParts.length - 1).join(" ") : (nameParts[0] || "Your Name");
  const lastName = nameParts.length >= 2 ? nameParts[nameParts.length - 1] : "";
  const initials = nameParts.length >= 2
    ? (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase()
    : (nameParts[0] ? nameParts[0].slice(0, 2).toUpperCase() : "CV");

  const photoHtml = info.photoUrl
    ? `<img class="p46-photo-img" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Portrait")}" />`
    : `<div class="p46-photo-mono">${escapeHtml(initials)}</div>`;

  const icoUser = `<svg width="11" height="11" viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7z"/></svg>`;
  const icoPhone = `<svg width="11" height="11" viewBox="0 0 24 24" fill="#fff"><path d="M6.6 10.8a15.4 15.4 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1z"/></svg>`;
  const icoBulb = `<svg width="11" height="11" viewBox="0 0 24 24" fill="#fff"><path d="M9 21h6v-1H9zm3-19a7 7 0 0 0-4 12.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26A7 7 0 0 0 12 2z"/></svg>`;
  const icoStar = `<svg width="11" height="11" viewBox="0 0 24 24" fill="#fff"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01z"/></svg>`;
  const icoBrief = `<svg width="11" height="11" viewBox="0 0 24 24" fill="#fff"><path d="M10 4h4a2 2 0 0 1 2 2v1h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4V6a2 2 0 0 1 2-2zm0 3h4V6h-4z"/></svg>`;
  const icoMon = `<svg width="11" height="11" viewBox="0 0 24 24" fill="#fff"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-6v2h3v1H7v-1h3v-2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 2v10h16V6z"/></svg>`;

  const contactRows = [
    info.address ? `<div class="p46-c-row"><span class="p46-c-lbl">Address</span><span class="p46-c-val">${escapeHtml(info.address)}</span></div>` : "",
    info.email ? `<div class="p46-c-row"><span class="p46-c-lbl">E-Mail</span><span class="p46-c-val">${escapeHtml(info.email)}</span></div>` : "",
    info.phone ? `<div class="p46-c-row"><span class="p46-c-lbl">Phone</span><span class="p46-c-val">${escapeHtml(info.phone)}</span></div>` : "",
    links[0] ? `<div class="p46-c-row"><span class="p46-c-lbl">Website</span><span class="p46-c-val">${escapeHtml(links[0])}</span></div>` : "",
  ].filter(Boolean).join("");

  const softSkills = (data.skills?.soft ?? []).length ? data.skills.soft : skills.slice(0, 4);
  const dotSkillsHtml = softSkills.slice(0, 4).map((s, idx) => {
    const filled = Math.max(5, 9 - idx);
    const dots = [];
    for (let i = 0; i < 10; i++) {
      dots.push(`<span class="p46-dot${i < filled ? " p46-dot--on" : ""}"></span>`);
    }
    return `
      <div class="p46-dskill">
        <div class="p46-dskill-lbl">${escapeHtml(s)}</div>
        <div class="p46-dots">${dots.join("")}</div>
      </div>
    `;
  }).join("");

  const techSkills = [
    ...(data.skills?.technical ?? []),
    ...(data.skills?.tools ?? []),
  ];
  const barSkills = techSkills.length ? techSkills.slice(0, 6) : skills.slice(0, 6);
  const barsHtml = barSkills.map((s, idx) => {
    const pct = Math.max(48, 86 - (idx % 3) * 12);
    return `
      <div class="p46-bar-item">
        <div class="p46-bar-lbl">${escapeHtml(s)}</div>
        <div class="p46-bar-track"><span style="width:${pct}%"></span></div>
      </div>
    `;
  }).join("");

  const eduHtml = (data.education ?? []).slice(0, 3).map((item) => `
    <article class="p46-tl-item">
      <span class="p46-tl-dot"></span>
      <div class="p46-tl-title"><strong>${escapeHtml(item.degree)}</strong>${item.year ? ` <span class="p46-tl-date">// ${escapeHtml(item.year)}</span>` : ""}</div>
      <div class="p46-tl-sub">${escapeHtml(item.institution)}</div>
      ${item.grade ? `<p class="p46-tl-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const expHtml = (data.experience ?? []).slice(0, 3).map((item) => `
    <article class="p46-tl-item">
      <span class="p46-tl-dot"></span>
      <div class="p46-tl-title"><strong>${escapeHtml(item.company || item.title)}</strong>${item.duration ? ` <span class="p46-tl-date">// ${escapeHtml(item.duration)}</span>` : ""}</div>
      <div class="p46-tl-sub">${escapeHtml(item.title)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</div>
      ${item.bullets?.length
        ? `<p class="p46-tl-desc">${item.bullets.slice(0, 2).map(escapeHtml).join(" ")}</p>`
        : ""}
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).length
    ? `<section class="p46-sec">
        <div class="p46-head"><span class="p46-badge">${icoStar}</span><h2>Projects</h2><span class="p46-rule"></span></div>
        ${(data.projects ?? []).slice(0, 2).map((p) => `
          <article class="p46-tl-item">
            <span class="p46-tl-dot"></span>
            <div class="p46-tl-title"><strong>${escapeHtml(p.name)}</strong></div>
            <p class="p46-tl-desc">${escapeHtml(p.description)}</p>
            ${p.technologies?.length ? `<div class="p46-tech">${p.technologies.slice(0, 5).map(escapeHtml).join(" · ")}</div>` : ""}
          </article>
        `).join("")}
      </section>`
    : "";

  const langHtml = (data.languages ?? []).length
    ? `<section class="p46-sec">
        <div class="p46-head"><span class="p46-badge">${icoBulb}</span><h2>Languages</h2><span class="p46-rule"></span></div>
        <div class="p46-lang-pills">
          ${(data.languages ?? []).slice(0, 4).map((l) => `<span>${escapeHtml(l)}</span>`).join("")}
        </div>
      </section>`
    : "";

  const css = `
    body.tpl-pro46 .page {
      display: grid;
      grid-template-columns: 74mm 1fr;
      gap: 9mm;
      background: #ffffff;
      color: #262626;
      padding: 11mm 11mm 10mm 11mm;
      font-size: 8pt;
      line-height: 1.42;
      min-height: 297mm;
    }
    .p46-left, .p46-right {
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .p46-id {
      text-align: center;
      padding-bottom: 1mm;
    }
    .p46-photo-wrap {
      width: 38mm;
      height: 38mm;
      border-radius: 50%;
      border: 4px solid #cbd5e1;
      overflow: hidden;
      margin: 0 auto 4mm auto;
      background: #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .p46-photo-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .p46-photo-mono {
      font-size: 24pt;
      font-weight: 700;
      color: ${accent};
    }
    .p46-first {
      font-size: 16pt;
      font-weight: 400;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: #111827;
      line-height: 1.12;
    }
    .p46-last {
      font-size: 20pt;
      font-weight: 800;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      color: #000000;
      line-height: 1.08;
    }
    .p46-role {
      font-size: 8pt;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #111827;
      margin-top: 1.5mm;
    }
    .p46-head {
      display: flex;
      align-items: center;
      gap: 2.5mm;
      margin-bottom: 3.2mm;
    }
    .p46-badge {
      width: 7.4mm;
      height: 7.4mm;
      border-radius: 50%;
      background: ${accent};
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .p46-head h2 {
      font-size: 12pt;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: ${accent};
      white-space: nowrap;
    }
    .p46-rule {
      flex: 1;
      height: 1.6px;
      background: ${accent};
    }
    .p46-summary {
      font-size: 7.9pt;
      line-height: 1.48;
      color: #374151;
    }
    .p46-c-row {
      display: grid;
      grid-template-columns: 18mm 1fr;
      gap: 2mm;
      align-items: baseline;
      margin-bottom: 2.4mm;
      font-size: 7.9pt;
    }
    .p46-c-lbl {
      font-size: 7.2pt;
      font-weight: 700;
      text-transform: uppercase;
      color: ${accent};
    }
    .p46-c-val {
      color: #1f2937;
      word-break: break-word;
    }
    .p46-dskill {
      text-align: center;
      margin-bottom: 3.2mm;
    }
    .p46-dskill-lbl {
      font-size: 8.6pt;
      text-transform: uppercase;
      color: #1f2937;
      margin-bottom: 1.2mm;
    }
    .p46-dots {
      display: flex;
      justify-content: center;
      gap: 1.3mm;
    }
    .p46-dot {
      width: 2.8mm;
      height: 2.8mm;
      border-radius: 50%;
      background: #d1d5db;
    }
    .p46-dot--on {
      background: ${accent};
    }
    .p46-tl-item {
      position: relative;
      padding-left: 5.5mm;
      margin-bottom: 3.8mm;
    }
    .p46-tl-item:last-child { margin-bottom: 0; }
    .p46-tl-dot {
      position: absolute;
      left: 0;
      top: 1.2mm;
      width: 2.8mm;
      height: 2.8mm;
      border-radius: 50%;
      background: #000000;
    }
    .p46-tl-title {
      font-size: 8.8pt;
      color: ${accent};
      text-transform: uppercase;
    }
    .p46-tl-date {
      color: #111827;
      font-weight: 400;
      text-transform: none;
      font-size: 8pt;
    }
    .p46-tl-sub {
      font-size: 8pt;
      font-weight: 700;
      color: #374151;
      text-transform: uppercase;
      margin-top: 0.4mm;
    }
    .p46-tl-desc {
      font-size: 7.5pt;
      color: #6b7280;
      margin-top: 0.9mm;
      line-height: 1.4;
    }
    .p46-tech {
      font-size: 7.3pt;
      font-weight: 600;
      color: ${accent};
      margin-top: 0.7mm;
    }
    .p46-bars-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3.4mm 6mm;
    }
    .p46-bar-lbl {
      font-size: 8.2pt;
      text-transform: uppercase;
      color: #1f2937;
      margin-bottom: 1.2mm;
    }
    .p46-bar-track {
      height: 2.6mm;
      background: #e5e7eb;
    }
    .p46-bar-track span {
      display: block;
      height: 100%;
      background: ${accent};
    }
    .p46-lang-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 2mm;
    }
    .p46-lang-pills span {
      font-size: 7.6pt;
      padding: 1mm 2.8mm;
      border: 1px solid ${accent};
      color: ${accent};
      border-radius: 999px;
      font-weight: 600;
    }
  `;

  const content = `
    <aside class="p46-left">
      <div class="p46-id">
        <div class="p46-photo-wrap">${photoHtml}</div>
        <div class="p46-first">${escapeHtml(firstName)}</div>
        ${lastName ? `<div class="p46-last">${escapeHtml(lastName)}</div>` : ""}
        ${info.jobTitle ? `<div class="p46-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      ${data.summary ? `
        <section class="p46-sec">
          <div class="p46-head"><span class="p46-badge">${icoUser}</span><h2>Profile</h2><span class="p46-rule"></span></div>
          <p class="p46-summary">${escapeHtml(data.summary)}</p>
        </section>` : ""}
      ${contactRows ? `
        <section class="p46-sec">
          <div class="p46-head"><span class="p46-badge">${icoPhone}</span><h2>Contact</h2><span class="p46-rule"></span></div>
          ${contactRows}
        </section>` : ""}
      ${softSkills.length ? `
        <section class="p46-sec">
          <div class="p46-head"><span class="p46-badge">${icoBulb}</span><h2>Skills</h2><span class="p46-rule"></span></div>
          ${dotSkillsHtml}
        </section>` : ""}
      ${langHtml}
    </aside>
    <main class="p46-right">
      ${(data.education ?? []).length ? `
        <section class="p46-sec">
          <div class="p46-head"><span class="p46-badge">${icoStar}</span><h2>Education</h2><span class="p46-rule"></span></div>
          ${eduHtml}
        </section>` : ""}
      ${(data.experience ?? []).length ? `
        <section class="p46-sec">
          <div class="p46-head"><span class="p46-badge">${icoBrief}</span><h2>Experience</h2><span class="p46-rule"></span></div>
          ${expHtml}
        </section>` : ""}
      ${projHtml}
      ${barSkills.length ? `
        <section class="p46-sec">
          <div class="p46-head"><span class="p46-badge">${icoMon}</span><h2>Software</h2><span class="p46-rule"></span></div>
          <div class="p46-bars-grid">${barsHtml}</div>
        </section>` : ""}
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro46", css, content, options);
}
