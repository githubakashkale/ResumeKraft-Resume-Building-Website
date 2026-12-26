import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * RK 03 — Midnight Gold
 * Full dark navy-charcoal canvas framed with a bold gold border, centered
 * header icon, photo + aligned details row, and crisp 2-column gold layout.
 */
export function renderRk03(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#D4A50B";
  const bg = "#1A242D";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data).slice(0, 6);

  const initials = (info.name || "YN")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="rk03-photo-img" />`
    : `<div class="rk03-photo-placeholder">${escapeHtml(initials)}</div>`;

  const infoRows = [
    info.name ? `<div class="rk03-kv"><span>Full Name</span><span>: ${escapeHtml(info.name)}</span></div>` : "",
    info.phone ? `<div class="rk03-kv"><span>Phone No.</span><span>: ${escapeHtml(info.phone)}</span></div>` : "",
    info.address ? `<div class="rk03-kv"><span>Location</span><span>: ${escapeHtml(info.address)}</span></div>` : "",
    info.email ? `<div class="rk03-kv"><span>Email</span><span class="rk03-gold-text">: ${escapeHtml(info.email)}</span></div>` : "",
    data.languages?.length ? `<div class="rk03-kv"><span>Languages</span><span>: ${data.languages.map(escapeHtml).join(", ")}</span></div>` : "",
    ...(info.links ?? []).slice(0, 2).map((l, i) => `<div class="rk03-kv"><span>Link ${i + 1}</span><span>: ${escapeHtml(l)}</span></div>`),
  ].filter(Boolean).join("");

  const eduHtml = (data.education ?? []).slice(0, 2).map((item) => `
    <div class="rk03-edu-col">
      <div class="rk03-big-year">${escapeHtml(item.year)}</div>
      <div class="rk03-edu-school">${escapeHtml(item.institution)}</div>
      <p class="rk03-muted">${escapeHtml(item.degree)}${item.grade ? ` (${escapeHtml(item.grade)})` : ""}</p>
    </div>
  `).join("");

  const skillBars = skills.map((s, idx) => {
    const pct = Math.max(52, 92 - idx * 8);
    return `<div class="rk03-skill-row"><div>${escapeHtml(s)}</div><div class="rk03-track"><span style="width:${pct}%"></span></div></div>`;
  }).join("");

  const expHtml = (data.experience ?? []).slice(0, 4).map((item) => `
    <div class="rk03-exp-row">
      <div class="rk03-exp-date">${escapeHtml(item.duration)}</div>
      <div class="rk03-exp-body">
        <strong>${escapeHtml(item.title)}</strong>
        <div class="rk03-gold-text small">${escapeHtml(item.company)}</div>
        ${item.bullets?.length ? `<ul class="rk03-bullets">${item.bullets.slice(0, 3).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
      </div>
    </div>
  `).join("");

  const interestList = (data.hobbies?.length ? data.hobbies : data.certifications ?? []).slice(0, 6);
  const quoteText = data.achievements?.[0]
    || (data.projects?.[0] ? `${data.projects[0].name} — ${data.projects[0].description}` : "")
    || data.summary
    || "Committed to continuous growth and delivering meaningful work.";

  const css = `
    body.tpl-rk03 .page {
      background: ${bg};
      color: #f3f4f6;
      border: 4.5mm solid ${accent};
      padding: 9mm 11mm;
      font-family: var(--rk-font);
      min-height: 297mm;
      display: flex;
      flex-direction: column;
    }
    .rk03-header {
      text-align: center;
      margin-bottom: 6mm;
    }
    .rk03-badge {
      display: inline-flex;
      width: 10mm;
      height: 12mm;
      border: 0.7mm solid ${accent};
      border-radius: 1.5mm;
      align-items: center;
      justify-content: center;
      color: ${accent};
      font-size: 13pt;
      margin-bottom: 2.5mm;
    }
    .rk03-name {
      font-size: 25pt;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #fff;
    }
    .rk03-role {
      font-size: 10.5pt;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: #cbd5e1;
      margin-top: 1.5mm;
    }
    .rk03-top-row {
      display: grid;
      grid-template-columns: 48% 52%;
      gap: 6mm;
      margin-bottom: 6mm;
      align-items: stretch;
    }
    .rk03-photo-frame {
      border: 0.6mm solid #cbd5e1;
      background: #e5e7eb;
      min-height: 36mm;
      overflow: hidden;
    }
    .rk03-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .rk03-photo-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 26pt;
      font-weight: 700;
      color: #94a3b8;
    }
    .rk03-kv {
      display: grid;
      grid-template-columns: 24mm 1fr;
      gap: 2mm;
      font-size: 8.1pt;
      line-height: 1.55;
      color: #e2e8f0;
    }
    .rk03-gold-text { color: ${accent}; }
    .rk03-body {
      flex: 1;
      display: grid;
      grid-template-columns: 47% 53%;
      border-top: 0.3mm solid rgba(255,255,255,0.2);
    }
    .rk03-left {
      padding-right: 6mm;
      border-right: 0.3mm solid rgba(255,255,255,0.2);
      display: flex;
      flex-direction: column;
    }
    .rk03-right {
      padding-left: 6mm;
      display: flex;
      flex-direction: column;
    }
    .rk03-section {
      padding: 5mm 0;
      border-bottom: 0.3mm solid rgba(255,255,255,0.2);
    }
    .rk03-section:last-child { border-bottom: none; }
    .rk03-h2 {
      font-size: 11.5pt;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      text-align: center;
      color: #fff;
      margin-bottom: 3.5mm;
    }
    .rk03-muted { font-size: 7.9pt; line-height: 1.48; color: #cbd5e1; }
    .rk03-edu-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; }
    .rk03-big-year { font-size: 17pt; font-weight: 600; color: #fff; line-height: 1.1; }
    .rk03-edu-school { font-size: 8.8pt; font-weight: 600; color: ${accent}; margin: 1mm 0; }
    .rk03-skill-row { font-size: 8.4pt; margin-bottom: 3mm; color: #f8fafc; }
    .rk03-track {
      height: 1.6mm;
      background: #9ca3af;
      margin-top: 1.2mm;
      position: relative;
    }
    .rk03-track span {
      position: absolute;
      inset: 0 auto 0 0;
      background: ${accent};
    }
    .rk03-exp-row {
      display: grid;
      grid-template-columns: 20mm 1fr;
      gap: 3mm;
      margin-bottom: 3.8mm;
      font-size: 8pt;
    }
    .rk03-exp-date {
      color: #e2e8f0;
      font-weight: 600;
      padding-right: 2mm;
      border-right: 0.3mm solid rgba(255,255,255,0.28);
    }
    .rk03-bullets { margin: 1.2mm 0 0 0; padding-left: 3.5mm; color: #cbd5e1; line-height: 1.4; }
    .rk03-tags { display: flex; flex-wrap: wrap; justify-content: center; gap: 2mm; }
    .rk03-tag {
      padding: 1.4mm 3mm;
      border: 0.35mm solid ${accent};
      border-radius: 999px;
      font-size: 7.8pt;
      color: #fff;
    }
    .rk03-quote {
      font-size: 10.5pt;
      line-height: 1.5;
      color: #f8fafc;
      padding: 4mm 2mm;
      font-style: italic;
      text-align: center;
    }
  `;

  const content = `
    <header class="rk03-header">
      <div class="rk03-badge">▤</div>
      <h1 class="rk03-name">${escapeHtml(info.name || "Your Name")}</h1>
      ${info.jobTitle ? `<div class="rk03-role">${escapeHtml(info.jobTitle)}</div>` : ""}
    </header>
    <div class="rk03-top-row">
      <div class="rk03-photo-frame">${photoHtml}</div>
      <div>${infoRows}</div>
    </div>
    <div class="rk03-body">
      <div class="rk03-left">
        ${data.summary ? `<section class="rk03-section"><h2 class="rk03-h2">Profile</h2><p class="rk03-muted">${escapeHtml(data.summary)}</p></section>` : ""}
        ${eduHtml ? `<section class="rk03-section"><h2 class="rk03-h2">Education</h2><div class="rk03-edu-grid">${eduHtml}</div></section>` : ""}
        ${skillBars ? `<section class="rk03-section"><h2 class="rk03-h2">Skills</h2>${skillBars}</section>` : ""}
      </div>
      <div class="rk03-right">
        ${expHtml ? `<section class="rk03-section"><h2 class="rk03-h2">Experience</h2>${expHtml}</section>` : ""}
        ${interestList.length ? `<section class="rk03-section"><h2 class="rk03-h2">${data.hobbies?.length ? "Interests" : "Certifications"}</h2><div class="rk03-tags">${interestList.map((i) => `<span class="rk03-tag">${escapeHtml(i)}</span>`).join("")}</div></section>` : ""}
        <section class="rk03-section"><p class="rk03-quote">“${escapeHtml(quoteText)}”</p></section>
      </div>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-rk03", css, content, options);
}
