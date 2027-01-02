import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 42 — Coral Matrix
 * High-contrast dark charcoal studio canvas with a bold coral-pink floating sidebar,
 * peeking circular portrait header, 5-dot skill & language matrices, and year-column
 * education & experience rows.
 */
export function renderPro42(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#ED4663";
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
    ? `<img class="p42-avatar-img" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p42-avatar-mono">${escapeHtml(initials)}</div>`;

  const expList = data.experience ?? [];
  const eduList = data.education ?? [];
  const projList = data.projects ?? [];
  const certList = data.certifications ?? [];
  const langList = data.languages ?? [];
  const hobbyList = data.hobbies ?? [];
  const links = info.links ?? [];

  const dotRow = (label: string, filled: number) => {
    const dots = [0, 1, 2, 3, 4].map((d) => `<span class="p42-dot${d < filled ? " is-dark" : ""}"></span>`).join("");
    return `<div class="p42-matrix-row">
      <span class="p42-matrix-lbl">${escapeHtml(label)}</span>
      <span class="p42-dots">${dots}</span>
    </div>`;
  };

  const skillMatrix = skills.slice(0, 6).map((s, idx) => dotRow(s, Math.max(2, 5 - Math.floor(idx / 2)))).join("");
  const langMatrix = langList.slice(0, 5).map((l, idx) => dotRow(l, Math.max(2, 5 - idx))).join("");

  const eduHtml = eduList.slice(0, 3).map((item) => `
    <div class="p42-row">
      <div class="p42-yr">${escapeHtml(item.year)}</div>
      <div>
        <div class="p42-title">${escapeHtml(item.degree)}</div>
        <div class="p42-sub">${escapeHtml(item.institution)}${item.grade ? ` · Grade: ${escapeHtml(item.grade)}` : ""}</div>
      </div>
    </div>
  `).join("");

  const expHtml = expList.slice(0, 3).map((item) => `
    <div class="p42-row">
      <div class="p42-yr">${escapeHtml(item.duration)}</div>
      <div>
        <div class="p42-title">${escapeHtml(item.title)}</div>
        <div class="p42-sub">${escapeHtml(item.company)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</div>
        ${item.bullets?.length
          ? `<p class="p42-desc">${item.bullets.slice(0, 2).map(escapeHtml).join(" ")}</p>`
          : ""}
      </div>
    </div>
  `).join("");

  const projHtml = projList.slice(0, 2).map((p) => `
    <div class="p42-row">
      <div class="p42-yr">PROJECT</div>
      <div>
        <div class="p42-title">${escapeHtml(p.name)}</div>
        <p class="p42-desc">${escapeHtml(p.description)}</p>
      </div>
    </div>
  `).join("");

  const footChips = (hobbyList.length ? hobbyList : certList).slice(0, 4);
  const footTitle = hobbyList.length ? "HOBBIES" : "CERTIFICATIONS";

  const css = `
    body.tpl-pro42 .page {
      background: #2c2d30;
      color: #e5e7eb;
      font-family: var(--rk-font);
      min-height: 297mm;
      display: grid;
      grid-template-columns: 70mm 1fr;
      gap: 0;
      position: relative;
    }
    .p42-left-wrap {
      padding: 8mm 0 10mm 8mm;
      display: flex;
      flex-direction: column;
    }
    .p42-sidebar {
      flex: 1;
      background: ${accent};
      color: #ffffff;
      display: flex;
      flex-direction: column;
    }
    .p42-side-top {
      padding: 8mm 6mm 6mm;
      text-align: center;
    }
    .p42-avatar-ring {
      width: 30mm;
      height: 30mm;
      border-radius: 50%;
      overflow: hidden;
      border: 2pt solid rgba(255,255,255,0.88);
      margin: 0 auto 3.5mm;
      background: #1f2023;
    }
    .p42-avatar-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      filter: grayscale(100%);
    }
    .p42-avatar-mono {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18pt;
      font-weight: 800;
      color: ${accent};
    }
    .p42-name {
      font-size: 15.5pt;
      font-weight: 800;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #ffffff;
      line-height: 1.15;
    }
    .p42-role {
      font-size: 7.7pt;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: rgba(255,255,255,0.88);
      margin-top: 1.2mm;
    }
    .p42-contacts {
      padding: 0 5.5mm 5mm;
      display: flex;
      flex-direction: column;
      gap: 2.2mm;
      font-size: 7.4pt;
      word-break: break-word;
    }
    .p42-c-row {
      display: flex;
      align-items: center;
      gap: 2.4mm;
      color: #ffffff;
    }
    .p42-c-ico {
      width: 4.5mm;
      text-align: center;
      font-size: 9pt;
      flex-shrink: 0;
    }
    .p42-side-sec {
      border-top: 0.8pt solid rgba(255,255,255,0.45);
      padding: 4.5mm 5.5mm 5mm;
    }
    .p42-side-h2 {
      text-align: center;
      font-size: 10pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #ffffff;
      margin-bottom: 3.2mm;
    }
    .p42-matrix-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 2mm;
      margin-bottom: 2.1mm;
    }
    .p42-matrix-row:last-child { margin-bottom: 0; }
    .p42-matrix-lbl {
      font-size: 7pt;
      font-weight: 700;
      text-transform: uppercase;
      color: #24191c;
      letter-spacing: 0.03em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 28mm;
    }
    .p42-dots {
      display: inline-flex;
      gap: 1.2mm;
      flex-shrink: 0;
    }
    .p42-dot {
      width: 2.6mm;
      height: 2.6mm;
      border-radius: 50%;
      background: #ffffff;
    }
    .p42-dot.is-dark {
      background: #222326;
    }
    .p42-hobby-wrap {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 1.8mm;
    }
    .p42-hobby-pill {
      font-size: 7pt;
      font-weight: 700;
      background: rgba(0,0,0,0.18);
      color: #ffffff;
      padding: 1mm 2.4mm;
      border-radius: 999px;
    }
    .p42-main {
      padding: 12mm 11mm 10mm 10mm;
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .p42-h2 {
      display: flex;
      align-items: center;
      gap: 2.6mm;
      font-size: 9.8pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: ${accent};
      padding-bottom: 1.6mm;
      border-bottom: 1.2pt solid #e5e7eb;
      margin-bottom: 3.5mm;
    }
    .p42-h2-ico {
      font-size: 11pt;
      color: ${accent};
    }
    .p42-summary {
      font-size: 8.1pt;
      line-height: 1.55;
      color: #d6d9df;
    }
    .p42-divider {
      height: 0.8pt;
      background: rgba(255,255,255,0.22);
    }
    .p42-row {
      display: grid;
      grid-template-columns: 23mm 1fr;
      gap: 4mm;
      margin-bottom: 4mm;
    }
    .p42-row:last-child { margin-bottom: 0; }
    .p42-yr {
      font-size: 7.7pt;
      font-weight: 700;
      color: #e5e7eb;
      letter-spacing: 0.03em;
      padding-top: 0.3mm;
    }
    .p42-title {
      font-size: 8.6pt;
      font-weight: 700;
      text-transform: uppercase;
      color: #ffffff;
      letter-spacing: 0.04em;
      margin-bottom: 0.6mm;
    }
    .p42-sub {
      font-size: 7.5pt;
      text-transform: uppercase;
      color: #b7bcc6;
      letter-spacing: 0.03em;
      margin-bottom: 1mm;
    }
    .p42-desc {
      font-size: 7.55pt;
      line-height: 1.48;
      color: #c5c9d2;
    }
  `;

  const content = `
    <div class="p42-left-wrap">
      <aside class="p42-sidebar">
        <div class="p42-side-top">
          <div class="p42-avatar-ring">${avatarHtml}</div>
          <h1 class="p42-name">${escapeHtml(nameText)}</h1>
          ${info.jobTitle ? `<div class="p42-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        </div>
        <div class="p42-contacts">
          ${info.email ? `<div class="p42-c-row"><span class="p42-c-ico">✉</span><span>${escapeHtml(info.email)}</span></div>` : ""}
          ${info.phone ? `<div class="p42-c-row"><span class="p42-c-ico">☎</span><span>${escapeHtml(info.phone)}</span></div>` : ""}
          ${info.address ? `<div class="p42-c-row"><span class="p42-c-ico">⌖</span><span>${escapeHtml(info.address)}</span></div>` : ""}
          ${links[0] ? `<div class="p42-c-row"><span class="p42-c-ico">↗</span><span>${escapeHtml(links[0])}</span></div>` : ""}
        </div>
        ${skillMatrix ? `
          <div class="p42-side-sec">
            <h2 class="p42-side-h2">Skills</h2>
            ${skillMatrix}
          </div>` : ""}
        ${langMatrix ? `
          <div class="p42-side-sec">
            <h2 class="p42-side-h2">Languages</h2>
            ${langMatrix}
          </div>` : ""}
        ${footChips.length ? `
          <div class="p42-side-sec" style="margin-top:auto;">
            <h2 class="p42-side-h2">${escapeHtml(footTitle)}</h2>
            <div class="p42-hobby-wrap">${footChips.map((item) => `<span class="p42-hobby-pill">${escapeHtml(item)}</span>`).join("")}</div>
          </div>` : ""}
      </aside>
    </div>
    <main class="p42-main">
      ${data.summary ? `
        <section>
          <h2 class="p42-h2"><span class="p42-h2-ico">▤</span>About Me</h2>
          <p class="p42-summary">${escapeHtml(data.summary)}</p>
        </section>` : ""}
      ${eduHtml ? `
        <div class="p42-divider"></div>
        <section>
          <h2 class="p42-h2"><span class="p42-h2-ico">▲</span>Formal Education</h2>
          ${eduHtml}
        </section>` : ""}
      ${expHtml ? `
        <div class="p42-divider"></div>
        <section>
          <h2 class="p42-h2"><span class="p42-h2-ico">■</span>Professional Experience</h2>
          ${expHtml}
        </section>` : ""}
      ${projHtml ? `
        <div class="p42-divider"></div>
        <section>
          <h2 class="p42-h2"><span class="p42-h2-ico">◆</span>Key Projects</h2>
          ${projHtml}
        </section>` : ""}
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro42", css, content, options);
}
