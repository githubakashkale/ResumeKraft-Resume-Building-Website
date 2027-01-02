import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 48 — Nocturne Pillar
 * Dramatic symmetrical 3-column dark poster: charcoal side panels framing a
 * central slate-blue pillar topped with a large ringed portrait, subtle
 * geometric line-art accents, cyan highlights, and hexagonal dot ratings.
 */
export function renderPro48(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#2196C4";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const links = info.links ?? [];

  const nameParts = (info.name || "Your Name").trim().split(/\s+/).filter(Boolean);
  const initials = nameParts.length >= 2
    ? (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase()
    : (nameParts[0] ? nameParts[0].slice(0, 2).toUpperCase() : "CV");

  const photoHtml = info.photoUrl
    ? `<img class="p48-photo-img" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Portrait")}" />`
    : `<div class="p48-photo-mono">${escapeHtml(initials)}</div>`;

  const expHtml = (data.experience ?? []).slice(0, 3).map((item) => `
    <article class="p48-entry">
      <div class="p48-co">${escapeHtml(item.company || item.title)}</div>
      <div class="p48-role-line">${escapeHtml(item.title)}</div>
      <div class="p48-dur">${escapeHtml(item.duration)}</div>
      ${item.bullets?.length ? `<p class="p48-desc">${item.bullets.slice(0, 2).map(escapeHtml).join(" ")}</p>` : ""}
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).slice(0, 3).map((item) => `
    <article class="p48-entry">
      <div class="p48-co">${escapeHtml(item.institution)}</div>
      <div class="p48-role-line">${escapeHtml(item.degree)}</div>
      <div class="p48-dur">${escapeHtml(item.year)}</div>
      ${item.grade ? `<p class="p48-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).slice(0, 2).map((p) => `
    <article class="p48-entry">
      <div class="p48-co">${escapeHtml(p.name)}</div>
      <p class="p48-desc">${escapeHtml(p.description)}</p>
    </article>
  `).join("");

  const toolItems = ((data.skills?.technical ?? []).concat(data.skills?.tools ?? [])).slice(0, 4);
  const softItems = (data.skills?.soft ?? []).length ? (data.skills?.soft ?? []).slice(0, 4) : skills.slice(4, 8);
  const leftMeterItems = toolItems.length ? toolItems : skills.slice(0, 4);
  const rightMeterItems = softItems.length ? softItems : skills.slice(0, 4);

  const renderHexRow = (label: string, filled: number, reverse: boolean) => {
    const hexes = [];
    for (let i = 0; i < 6; i++) {
      const on = i < filled;
      hexes.push(`<span class="p48-hex${on ? " p48-hex--on" : ""}"></span>`);
    }
    return reverse
      ? `<div class="p48-meter-row p48-meter-row--r"><div class="p48-hex-wrap">${hexes.join("")}</div><span class="p48-meter-lbl">${escapeHtml(label)}</span></div>`
      : `<div class="p48-meter-row"><span class="p48-meter-lbl">${escapeHtml(label)}</span><div class="p48-hex-wrap">${hexes.join("")}</div></div>`;
  };

  const leftMeters = leftMeterItems.map((s, idx) => renderHexRow(s, Math.max(3, 5 - (idx % 3)), false)).join("");
  const rightMeters = rightMeterItems.map((s, idx) => renderHexRow(s, Math.max(3, 5 - ((idx + 1) % 3)), true)).join("");

  const centerInfo = [
    info.address ? `<div class="p48-ci"><div class="p48-ci-lbl">Address:</div><div class="p48-ci-val">${escapeHtml(info.address)}</div></div>` : "",
    info.phone ? `<div class="p48-ci"><div class="p48-ci-lbl">Phone:</div><div class="p48-ci-val">${escapeHtml(info.phone)}</div></div>` : "",
    info.email ? `<div class="p48-ci"><div class="p48-ci-lbl">Email:</div><div class="p48-ci-val">${escapeHtml(info.email)}</div></div>` : "",
    links[0] ? `<div class="p48-ci"><div class="p48-ci-lbl">Website:</div><div class="p48-ci-val">${escapeHtml(links[0])}</div></div>` : "",
  ].filter(Boolean).join("");

  const badgeItems = (data.languages ?? []).length ? (data.languages ?? []).slice(0, 4) : links.slice(0, 4);
  const badgeHtml = badgeItems.length
    ? `<div class="p48-badge-grid">
        ${badgeItems.map((b) => `<div class="p48-sbadge"><span class="p48-scircle">${escapeHtml(b.slice(0, 2).toUpperCase())}</span><span class="p48-stxt">${escapeHtml(b)}</span></div>`).join("")}
      </div>`
    : "";

  const leftDoodle = `<svg class="p48-doodle" viewBox="0 0 220 120" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.4"><rect x="14" y="18" width="46" height="32" rx="3"/><line x1="8" y1="54" x2="66" y2="54"/><circle cx="102" cy="34" r="16"/><path d="M94 34h16M102 26v16"/><path d="M148 16l22 14v24l-22 14-22-14V30z"/><circle cx="40" cy="88" r="12"/><path d="M28 88h24M40 76v24"/><rect x="86" y="72" width="42" height="24" rx="12"/><path d="M168 74l12 22h-24z"/><circle cx="195" cy="40" r="9"/></svg>`;
  const rightDoodle = `<svg class="p48-doodle" viewBox="0 0 220 120" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.4"><circle cx="38" cy="32" r="14"/><path d="M28 46l20-28"/><rect x="78" y="16" width="38" height="28" rx="3"/><circle cx="97" cy="30" r="7"/><path d="M144 22h52M144 36h38M144 50h46"/><path d="M28 84l26-14v28z"/><circle cx="98" cy="84" r="16"/><path d="M84 84h28"/><rect x="142" y="70" width="44" height="30" rx="4"/><path d="M148 86l10-8 10 10 12-10"/></svg>`;

  const css = `
    body.tpl-pro48 .page {
      display: grid;
      grid-template-columns: 1fr 56mm 1fr;
      background: #1d232a;
      color: #e5e7eb;
      font-size: 7.9pt;
      line-height: 1.42;
      min-height: 297mm;
    }
    .p48-wing {
      padding: 6mm 6.5mm 9mm 6.5mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .p48-doodle {
      width: 100%;
      height: 36mm;
      display: block;
      margin-bottom: 4mm;
    }
    .p48-h2 {
      font-size: 16pt;
      font-weight: 800;
      color: #ffffff;
      text-align: center;
      margin-bottom: 4mm;
      padding-bottom: 1.6mm;
      border-bottom: 1px solid rgba(255,255,255,0.12);
    }
    .p48-entry {
      margin-bottom: 4mm;
    }
    .p48-co {
      font-size: 9pt;
      font-weight: 800;
      color: ${accent};
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }
    .p48-role-line {
      font-size: 8.6pt;
      font-weight: 700;
      color: #ffffff;
      margin-top: 0.5mm;
    }
    .p48-dur {
      font-size: 7.5pt;
      color: #9ca3af;
      margin-bottom: 1mm;
    }
    .p48-desc {
      font-size: 7.4pt;
      color: #cbd5e1;
      line-height: 1.38;
    }
    .p48-sub-block {
      margin-top: 3mm;
    }
    .p48-meter-sec {
      margin-top: 4mm;
      padding-top: 3mm;
    }
    .p48-meter-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 2.5mm;
      margin-bottom: 2.4mm;
    }
    .p48-meter-row--r {
      justify-content: space-between;
    }
    .p48-meter-lbl {
      font-size: 7.7pt;
      color: #d1d5db;
    }
    .p48-hex-wrap {
      display: flex;
      gap: 1.2mm;
    }
    .p48-hex {
      width: 3.1mm;
      height: 3.4mm;
      background: rgba(255,255,255,0.14);
      clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
    }
    .p48-hex--on {
      background: ${accent};
    }
    .p48-center {
      background: #2b4456;
      padding: 8mm 5.5mm 9mm 5.5mm;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 4.5mm;
    }
    .p48-photo-ring {
      width: 44mm;
      height: 44mm;
      border-radius: 50%;
      border: 3px solid #cbd5e1;
      overflow: hidden;
      background: #1d232a;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .p48-photo-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .p48-photo-mono {
      font-size: 26pt;
      font-weight: 700;
      color: ${accent};
    }
    .p48-name {
      font-size: 18pt;
      font-weight: 700;
      color: #ffffff;
      line-height: 1.1;
    }
    .p48-role {
      font-size: 8.2pt;
      color: #cbd5e1;
      margin-top: 1mm;
    }
    .p48-summary {
      font-size: 7.4pt;
      color: #e2e8f0;
      line-height: 1.44;
    }
    .p48-dash {
      width: 100%;
      border-top: 1px dashed rgba(255,255,255,0.38);
    }
    .p48-ci {
      margin-bottom: 2.6mm;
    }
    .p48-ci-lbl {
      font-size: 8.5pt;
      font-weight: 700;
      color: #ffffff;
    }
    .p48-ci-val {
      font-size: 7.7pt;
      color: ${accent};
      word-break: break-word;
    }
    .p48-badge-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3mm 2.5mm;
      width: 100%;
      margin-top: auto;
    }
    .p48-sbadge {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.2mm;
    }
    .p48-scircle {
      width: 8mm;
      height: 8mm;
      border-radius: 50%;
      border: 1.3px solid #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 6.5pt;
      font-weight: 700;
      color: #ffffff;
    }
    .p48-stxt {
      font-size: 6.8pt;
      color: #e5e7eb;
      word-break: break-word;
    }
  `;

  const content = `
    <div class="p48-wing">
      <div>
        ${leftDoodle}
        ${(data.experience ?? []).length ? `<h2 class="p48-h2">Experiences</h2>${expHtml}` : ""}
      </div>
      ${leftMeterItems.length ? `<section class="p48-meter-sec"><h2 class="p48-h2">Software</h2>${leftMeters}</section>` : ""}
    </div>
    <aside class="p48-center">
      <div class="p48-photo-ring">${photoHtml}</div>
      <div>
        <h1 class="p48-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p48-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      ${data.summary ? `<p class="p48-summary">${escapeHtml(data.summary)}</p>` : ""}
      <div class="p48-dash"></div>
      <div class="p48-contact-list">${centerInfo}</div>
      ${badgeHtml}
    </aside>
    <div class="p48-wing">
      <div>
        ${rightDoodle}
        ${(data.education ?? []).length ? `<h2 class="p48-h2">Education</h2>${eduHtml}` : ""}
        ${(data.projects ?? []).length ? `<div class="p48-sub-block"><h2 class="p48-h2">Projects</h2>${projHtml}</div>` : ""}
      </div>
      ${rightMeterItems.length ? `<section class="p48-meter-sec"><h2 class="p48-h2">Skills</h2>${rightMeters}</section>` : ""}
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro48", css, content, options);
}
