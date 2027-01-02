import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 10 — Bubble Monograph
 * Minimalist grey header band with centered portrait photo, dot-line timeline
 * columns, monochrome skill bars, and an overlapping circular bubble-cluster skill map.
 */
export function renderPro10(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#4B5563";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const nameText = info.name || "Your Name";
  const initials = nameText
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("") || "YN";

  const avatarHtml = info.photoUrl
    ? `<img class="p10-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p10-photo p10-monogram">${escapeHtml(initials)}</div>`;

  const bubbleSpecs = [
    { x: 105, y: 78, r: 34, fill: "#4b5563" },
    { x: 54, y: 54, r: 24, fill: "#9ca3af" },
    { x: 158, y: 66, r: 26, fill: "#6b7280" },
    { x: 64, y: 112, r: 28, fill: "#374151" },
    { x: 116, y: 34, r: 17, fill: "#9ca3af" },
    { x: 126, y: 120, r: 19, fill: "#d1d5db" },
  ];

  const bubbleSkills = skills.slice(0, 6);
  const bubbleSvg = bubbleSkills.length
    ? `<svg class="p10-bubbles" viewBox="0 0 210 152" aria-hidden="true">
        ${bubbleSkills.map((skill, idx) => {
          const sp = bubbleSpecs[idx % bubbleSpecs.length];
          const fill = idx === 0 ? accent : sp.fill;
          const shortLbl = skill.length > 12 ? skill.slice(0, 11) + "…" : skill;
          const txtFill = idx === 5 ? "#1f2937" : "#ffffff";
          return `<circle cx="${sp.x}" cy="${sp.y}" r="${sp.r}" fill="${fill}" fill-opacity="0.92" stroke="#ffffff" stroke-width="2" />
            <text x="${sp.x}" y="${sp.y + 3}" text-anchor="middle" fill="${txtFill}" font-size="${sp.r > 25 ? 8.4 : 7.1}" font-weight="700" font-family="sans-serif">${escapeHtml(shortLbl.toUpperCase())}</text>`;
        }).join("")}
      </svg>`
    : "";

  const eduHtml = (data.education ?? []).slice(0, 3).map((item) => `
    <article class="p10-tl-item">
      <div class="p10-date">${escapeHtml(item.year)}</div>
      <div class="p10-org">${escapeHtml(item.institution)}</div>
      <div class="p10-title">${escapeHtml(item.degree)}</div>
      ${item.grade ? `<p class="p10-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const expHtml = (data.experience ?? []).slice(0, 3).map((item) => `
    <article class="p10-tl-item p10-exp-split">
      <div>
        <div class="p10-date">${escapeHtml(item.duration)}</div>
        <div class="p10-org">${escapeHtml(item.company)}</div>
        ${item.location ? `<div class="p10-loc">${escapeHtml(item.location)}</div>` : ""}
      </div>
      <div>
        <div class="p10-title">${escapeHtml(item.title)}</div>
        ${item.bullets?.length
          ? `<p class="p10-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>`
          : ""}
      </div>
    </article>
  `).join("");

  const skillBars = skills.slice(0, 4).map((s, idx) => {
    const pct = Math.max(48, 84 - idx * 10);
    return `<div class="p10-skill-row"><div class="p10-skill-lbl">${escapeHtml(s)}</div><div class="p10-track"><span style="width:${pct}%"></span></div></div>`;
  }).join("");

  const achieveList = (data.achievements ?? []).slice(0, 3);
  const awardList = (data.certifications ?? []).slice(0, 3);
  const projList = (data.projects ?? []).slice(0, 2);

  const css = `
    body.tpl-pro10 .page {
      background: #fff;
      font-family: var(--rk-font);
      color: #27272a;
      font-size: 8pt;
      line-height: 1.42;
      display: flex;
      flex-direction: column;
    }
    .p10-top-tag-bar {
      display: flex;
      justify-content: flex-end;
      padding: 4mm 10mm 1.5mm 10mm;
      background: #fff;
    }
    .p10-top-tag {
      font-size: 11.5pt;
      font-weight: 800;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #111827;
      border-bottom: 2.5px solid #111827;
      padding-bottom: 0.6mm;
    }
    .p10-header {
      background: #f0f0f0;
      display: grid;
      grid-template-columns: 38% 24% 38%;
      align-items: center;
      padding: 4mm 10mm;
      gap: 4mm;
    }
    .p10-contact {
      display: flex;
      flex-direction: column;
      gap: 2mm;
      font-size: 7.7pt;
      color: #374151;
      word-break: break-word;
    }
    .p10-crow {
      display: flex;
      align-items: center;
      gap: 2mm;
    }
    .p10-cico {
      width: 4.5mm;
      height: 4.5mm;
      border-radius: 50%;
      background: ${accent};
      color: #fff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.9mm;
      flex-shrink: 0;
    }
    .p10-cico svg { width: 100%; height: 100%; }
    .p10-photo-wrap {
      display: flex;
      justify-content: center;
    }
    .p10-photo {
      width: 28mm;
      height: 34mm;
      object-fit: cover;
      border: 2.5px solid #fff;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.14);
      display: block;
    }
    .p10-monogram {
      background: ${accent};
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20pt;
      font-weight: 700;
    }
    .p10-id {
      padding-left: 3mm;
    }
    .p10-name {
      font-size: 20pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      color: #111827;
      line-height: 1.08;
    }
    .p10-id-line {
      height: 1.2mm;
      width: 100%;
      background: #111827;
      margin: 2mm 0;
    }
    .p10-role {
      font-size: 9.2pt;
      font-weight: 700;
      color: ${accent};
    }
    .p10-body {
      padding: 6mm 10mm 8mm 10mm;
      display: flex;
      flex-direction: column;
      gap: 5mm;
      flex: 1;
    }
    .p10-h2 {
      display: flex;
      align-items: center;
      gap: 3mm;
      font-size: 10.6pt;
      font-weight: 800;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: #111827;
      margin-bottom: 2.6mm;
    }
    .p10-h2::after {
      content: "";
      flex: 1;
      height: 1px;
      background: #111827;
    }
    .p10-summary {
      font-size: 8pt;
      color: #4b5563;
      line-height: 1.46;
    }
    .p10-cols {
      display: grid;
      grid-template-columns: 52% 48%;
      gap: 8mm;
    }
    .p10-col {
      display: flex;
      flex-direction: column;
      gap: 5mm;
    }
    .p10-tl {
      border-left: 1px solid #9ca3af;
      padding-left: 4.5mm;
      margin-left: 1.8mm;
      display: flex;
      flex-direction: column;
      gap: 3mm;
    }
    .p10-tl-item {
      position: relative;
    }
    .p10-tl-item::before {
      content: "";
      position: absolute;
      left: -5.65mm;
      top: 1.1mm;
      width: 2.1mm;
      height: 2.1mm;
      border-radius: 50%;
      background: ${accent};
    }
    .p10-exp-split {
      display: grid;
      grid-template-columns: 34% 66%;
      gap: 2.8mm;
    }
    .p10-date {
      font-size: 7.4pt;
      font-weight: 700;
      color: #111827;
    }
    .p10-org {
      font-size: 7.8pt;
      font-weight: 600;
      color: #374151;
    }
    .p10-loc {
      font-size: 7.2pt;
      color: #6b7280;
    }
    .p10-title {
      font-size: 8pt;
      font-weight: 700;
      color: ${accent};
      margin-bottom: 0.5mm;
    }
    .p10-desc {
      font-size: 7.6pt;
      color: #4b5563;
      line-height: 1.4;
    }
    .p10-meta {
      font-size: 7.6pt;
      color: #374151;
      margin-bottom: 2mm;
    }
    .p10-skill-list {
      display: flex;
      flex-direction: column;
      gap: 2mm;
    }
    .p10-skill-lbl {
      font-size: 7.6pt;
      font-weight: 700;
      color: #1f2937;
      margin-bottom: 0.8mm;
    }
    .p10-track {
      height: 2.5mm;
      background: #e5e7eb;
      position: relative;
    }
    .p10-track span {
      position: absolute;
      inset: 0 auto 0 0;
      background: ${accent};
    }
    .p10-bubbles {
      width: 100%;
      max-height: 52mm;
      display: block;
    }
    .p10-bottom {
      margin-top: auto;
      background: #f5f5f5;
      margin-left: -10mm;
      margin-right: -10mm;
      margin-bottom: -8mm;
      padding: 5mm 10mm 7mm 10mm;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8mm;
    }
    .p10-b-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 1.6mm;
      font-size: 7.7pt;
      color: #374151;
    }
    .p10-b-list li::before {
      content: "• ";
      font-weight: 700;
      color: #111827;
    }
  `;

  const content = `
    <div class="p10-top-tag-bar">
      <div class="p10-top-tag">Personal Resume</div>
    </div>
    <header class="p10-header">
      <div class="p10-contact">
        ${info.phone ? `<div class="p10-crow"><span class="p10-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24 11.4 11.4 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.58 1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg></span><span>${escapeHtml(info.phone)}</span></div>` : ""}
        ${info.email ? `<div class="p10-crow"><span class="p10-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg></span><span>${escapeHtml(info.email)}</span></div>` : ""}
        ${info.address ? `<div class="p10-crow"><span class="p10-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg></span><span>${escapeHtml(info.address)}</span></div>` : ""}
        ${(info.links ?? []).slice(0, 1).map((l) => `<div class="p10-crow"><span class="p10-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.9 12a5 5 0 0 1 5-5h4v2h-4a3 3 0 1 0 0 6h4v2h-4a5 5 0 0 1-5-5zm6-1h4.2v2H9.9v-2zm5.2-4h-4v2h4a3 3 0 1 1 0 6h-4v2h4a5 5 0 0 0 0-10z"/></svg></span><span>${escapeHtml(l)}</span></div>`).join("")}
      </div>
      <div class="p10-photo-wrap">${avatarHtml}</div>
      <div class="p10-id">
        <h1 class="p10-name">${escapeHtml(nameText)}</h1>
        <div class="p10-id-line"></div>
        ${info.jobTitle ? `<div class="p10-role">Objective: ${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
    </header>
    <div class="p10-body">
      ${data.summary
        ? `<section>
            <h2 class="p10-h2">Who Am I</h2>
            <p class="p10-summary">${escapeHtml(data.summary)}</p>
          </section>`
        : ""}
      <div class="p10-cols">
        <div class="p10-col">
          ${eduHtml
            ? `<section>
                <h2 class="p10-h2">Education</h2>
                <div class="p10-tl">${eduHtml}</div>
              </section>`
            : ""}
          ${expHtml
            ? `<section>
                <h2 class="p10-h2">Experience</h2>
                <div class="p10-tl">${expHtml}</div>
              </section>`
            : ""}
        </div>
        <div class="p10-col">
          ${skillBars || (data.languages ?? []).length
            ? `<section>
                <h2 class="p10-h2">Personal Qualities</h2>
                ${(data.languages ?? []).length ? `<div class="p10-meta"><strong>Languages:</strong> ${(data.languages ?? []).slice(0, 4).map(escapeHtml).join(" · ")}</div>` : ""}
                <div class="p10-skill-list">${skillBars}</div>
              </section>`
            : ""}
          ${bubbleSvg
            ? `<section>
                <h2 class="p10-h2">Personal Skills</h2>
                ${bubbleSvg}
              </section>`
            : ""}
        </div>
      </div>
      <div class="p10-bottom">
        <section>
          <h2 class="p10-h2">${projList.length ? "Projects" : "Achievements"}</h2>
          ${projList.length
            ? `<ul class="p10-b-list">${projList.map((p) => `<li><strong>${escapeHtml(p.name)}:</strong> ${escapeHtml(p.description)}</li>`).join("")}</ul>`
            : `<ul class="p10-b-list">${achieveList.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul>`}
        </section>
        <section>
          <h2 class="p10-h2">Awards &amp; Certifications</h2>
          <ul class="p10-b-list">${[...awardList, ...(projList.length ? achieveList : [])].slice(0, 4).map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul>
        </section>
      </div>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro10", css, content, options);
}
