import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 63 — Slate Medallion
 * Centered circular photo straddling a thick slate-navy header rule,
 * icon-badge contact row, pill-boxed section headings with circular icon
 * medallions, timeline markers, and crisp outlined progress bars.
 */
export function renderPro63(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#364657";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const links = info.links ?? [];
  const experience = data.experience ?? [];
  const education = data.education ?? [];
  const projects = data.projects ?? [];
  const languages = data.languages ?? [];

  const initials =
    (info.name || "YN")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase() || "YN";

  const photoHtml = info.photoUrl
    ? `<img class="p63-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Profile")}" />`
    : `<div class="p63-photo p63-photo--monogram">${escapeHtml(initials)}</div>`;

  const eduHtml = education
    .slice(0, 3)
    .map(
      (item) => `
      <div class="p63-tl-item">
        <div class="p63-tl-marker">
          <span class="p63-ring-dot"></span>
          <span class="p63-stem"></span>
        </div>
        <div>
          <h3 class="p63-item-title">${escapeHtml(item.degree)}</h3>
          <div class="p63-item-sub">${escapeHtml(item.institution)} | ${escapeHtml(item.year)}</div>
          ${item.grade ? `<p class="p63-item-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
        </div>
      </div>`
    )
    .join("");

  const expHtml = experience
    .slice(0, 3)
    .map(
      (item) => `
      <div class="p63-tl-item">
        <div class="p63-tl-marker">
          <span class="p63-ring-dot"></span>
          <span class="p63-stem"></span>
        </div>
        <div>
          <h3 class="p63-item-title">${escapeHtml(item.title)}</h3>
          <div class="p63-item-sub">${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""} | ${escapeHtml(item.duration)}</div>
          ${
            item.bullets?.length
              ? `<p class="p63-item-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>`
              : ""
          }
        </div>
      </div>`
    )
    .join("");

  const projHtml = projects.length
    ? `<section class="p63-sec">
        <div class="p63-sec-head">
          <span class="p63-medallion">★</span>
          <h2 class="p63-pill-title">Projects</h2>
        </div>
        ${projects
          .slice(0, 2)
          .map(
            (p) => `
          <div class="p63-tl-item">
            <div class="p63-tl-marker">
              <span class="p63-ring-dot"></span>
              <span class="p63-stem"></span>
            </div>
            <div>
              <h3 class="p63-item-title">${escapeHtml(p.name)}</h3>
              ${p.technologies?.length ? `<div class="p63-item-sub">${p.technologies.slice(0, 5).map(escapeHtml).join(" · ")}</div>` : ""}
              <p class="p63-item-desc">${escapeHtml(p.description)}</p>
            </div>
          </div>`
          )
          .join("")}
      </section>`
    : "";

  const langBars = languages
    .slice(0, 4)
    .map((l, idx) => {
      const pct = Math.max(54, 92 - idx * 11);
      return `<div class="p63-bar-row">
        <span class="p63-mini-dot"></span>
        <span class="p63-bar-label">${escapeHtml(l)}</span>
        <div class="p63-bar-track"><span class="p63-bar-fill" style="width:${pct}%"></span></div>
      </div>`;
    })
    .join("");

  const skillBars = skills
    .slice(0, 6)
    .map((s, idx) => {
      const pct = Math.max(52, 92 - idx * 7);
      return `<div class="p63-bar-row">
        <span class="p63-mini-dot"></span>
        <span class="p63-bar-label">${escapeHtml(s)}</span>
        <div class="p63-bar-track"><span class="p63-bar-fill" style="width:${pct}%"></span></div>
      </div>`;
    })
    .join("");

  const css = `
    body.tpl-pro63 .page {
      background: #ffffff;
      color: #374151;
      font-family: var(--rk-font);
      font-size: 7.9pt;
      line-height: 1.44;
      padding: 8mm 12mm 9mm 12mm;
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
    }
    .p63-header {
      position: relative;
      padding-top: 8mm;
      padding-bottom: 2mm;
    }
    .p63-header-row {
      display: grid;
      grid-template-columns: 1fr 38mm 1fr;
      align-items: center;
      border-bottom: 2.8px solid ${accent};
      padding-bottom: 4mm;
    }
    .p63-name {
      font-size: 16pt;
      font-weight: 700;
      color: #374151;
      text-align: center;
    }
    .p63-job {
      font-size: 11.5pt;
      font-weight: 600;
      color: #374151;
      text-align: center;
    }
    .p63-photo-wrap {
      display: flex;
      justify-content: center;
      margin-top: -10mm;
      margin-bottom: -11mm;
      position: relative;
      z-index: 2;
    }
    .p63-photo {
      width: 31mm;
      height: 31mm;
      border-radius: 50%;
      object-fit: cover;
      border: 3.5px solid ${accent};
      background: #ffffff;
      display: block;
    }
    .p63-photo--monogram {
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f1f5f9;
      color: ${accent};
      font-size: 19pt;
      font-weight: 700;
    }
    .p63-contact-bar {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 4mm;
      padding: 4.5mm 2mm 4mm 2mm;
      border-bottom: 1px solid #cbd5e1;
      margin-top: 2mm;
    }
    .p63-contact-item {
      display: flex;
      align-items: center;
      gap: 2.2mm;
      font-size: 7.4pt;
      color: #374151;
      word-break: break-word;
    }
    .p63-cbadge {
      width: 8mm;
      height: 8mm;
      border-radius: 50%;
      border: 1.5px solid ${accent};
      background: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .p63-cbadge-in {
      width: 6mm;
      height: 6mm;
      border-radius: 50%;
      background: ${accent};
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 6.8pt;
    }
    .p63-grid {
      display: grid;
      grid-template-columns: 1.18fr 0.82fr;
      gap: 10mm;
      flex: 1;
      align-items: start;
      padding-top: 2mm;
    }
    .p63-col {
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .p63-sec-head {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2.6mm;
      margin-bottom: 3.4mm;
    }
    .p63-medallion {
      width: 10mm;
      height: 10mm;
      border-radius: 50%;
      background: ${accent};
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 11pt;
    }
    .p63-pill-title {
      width: 86%;
      border: 1.6px solid ${accent};
      border-radius: 999px;
      padding: 1.1mm 4mm;
      text-align: center;
      font-size: 8.6pt;
      font-weight: 700;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: ${accent};
    }
    .p63-tl-item {
      display: grid;
      grid-template-columns: 5mm 1fr;
      gap: 2.5mm;
      margin-bottom: 3.4mm;
    }
    .p63-tl-marker {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding-top: 1.1mm;
    }
    .p63-ring-dot {
      width: 2.8mm;
      height: 2.8mm;
      border-radius: 50%;
      border: 1.2px solid ${accent};
      background: radial-gradient(circle, ${accent} 38%, #ffffff 42%);
    }
    .p63-stem {
      width: 1.4px;
      flex: 1;
      min-height: 7mm;
      background: ${accent};
      margin-top: 1mm;
      opacity: 0.65;
    }
    .p63-item-title {
      font-size: 8pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #374151;
    }
    .p63-item-sub {
      font-size: 7.4pt;
      color: #64748b;
      margin-top: 0.5mm;
    }
    .p63-item-desc {
      font-size: 7.5pt;
      color: #52525b;
      margin-top: 0.7mm;
      line-height: 1.44;
    }
    .p63-summary {
      font-size: 7.7pt;
      color: #475569;
      line-height: 1.52;
    }
    .p63-bars {
      display: flex;
      flex-direction: column;
      gap: 2.8mm;
    }
    .p63-bar-row {
      display: grid;
      grid-template-columns: 3.5mm 27mm 1fr;
      gap: 2mm;
      align-items: center;
    }
    .p63-mini-dot {
      width: 2.4mm;
      height: 2.4mm;
      border-radius: 50%;
      border: 1px solid ${accent};
      background: radial-gradient(circle, ${accent} 36%, #ffffff 40%);
    }
    .p63-bar-label {
      font-size: 7.5pt;
      color: #334155;
      font-weight: 500;
    }
    .p63-bar-track {
      height: 2.3mm;
      border: 1.3px solid ${accent};
      border-radius: 1.5px;
      background: #ffffff;
    }
    .p63-bar-fill {
      display: block;
      height: 100%;
      background: #94a3b8;
      background: color-mix(in srgb, ${accent} 58%, #ffffff);
    }
  `;

  const content = `
    <header class="p63-header">
      <div class="p63-header-row">
        <h1 class="p63-name">${escapeHtml(info.name || "Your Name")}</h1>
        <div class="p63-photo-wrap">${photoHtml}</div>
        <div class="p63-job">${escapeHtml(info.jobTitle || "")}</div>
      </div>
    </header>
    <div class="p63-contact-bar">
      <div class="p63-contact-item"><span class="p63-cbadge"><span class="p63-cbadge-in">☎</span></span><span>${escapeHtml(info.phone || "")}</span></div>
      <div class="p63-contact-item"><span class="p63-cbadge"><span class="p63-cbadge-in">✉</span></span><span>${escapeHtml(info.email || links[0] || "")}</span></div>
      <div class="p63-contact-item"><span class="p63-cbadge"><span class="p63-cbadge-in">⌂</span></span><span>${escapeHtml(info.address || "")}</span></div>
    </div>
    <div class="p63-grid">
      <div class="p63-col">
        ${eduHtml ? `<section class="p63-sec"><div class="p63-sec-head"><span class="p63-medallion">▲</span><h2 class="p63-pill-title">Education</h2></div>${eduHtml}</section>` : ""}
        ${expHtml ? `<section class="p63-sec"><div class="p63-sec-head"><span class="p63-medallion">■</span><h2 class="p63-pill-title">Experience</h2></div>${expHtml}</section>` : ""}
        ${projHtml}
      </div>
      <div class="p63-col">
        ${data.summary ? `<section class="p63-sec"><div class="p63-sec-head"><span class="p63-medallion">●</span><h2 class="p63-pill-title">Profile</h2></div><p class="p63-summary">${escapeHtml(data.summary)}</p></section>` : ""}
        ${langBars ? `<section class="p63-sec"><div class="p63-sec-head"><span class="p63-medallion">◐</span><h2 class="p63-pill-title">Languages</h2></div><div class="p63-bars">${langBars}</div></section>` : ""}
        ${skillBars ? `<section class="p63-sec"><div class="p63-sec-head"><span class="p63-medallion">◆</span><h2 class="p63-pill-title">Skills</h2></div><div class="p63-bars">${skillBars}</div></section>` : ""}
      </div>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro63", css, content, options);
}
