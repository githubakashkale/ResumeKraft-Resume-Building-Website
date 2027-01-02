import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 31 — Navy Timeline
 * Deep midnight-navy left sidebar with circular ringed portrait and slim skill bars,
 * paired with a light-gray main panel, continuous hollow-node timeline, and framed right edge.
 */
export function renderPro31(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#162130";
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
    ? `<img class="p31-avatar-img" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p31-avatar-mono">${escapeHtml(initials)}</div>`;

  const expList = data.experience ?? [];
  const eduList = data.education ?? [];
  const projList = data.projects ?? [];
  const certList = data.certifications ?? [];
  const langList = data.languages ?? [];
  const hobbyList = data.hobbies ?? [];

  const barSkills = skills.slice(0, 5).map((skill, idx) => {
    const pct = Math.max(48, 92 - idx * 9);
    return `<div class="p31-bar-row">
      <div class="p31-bar-label">${escapeHtml(skill)}</div>
      <div class="p31-bar-track"><span style="width:${pct}%"></span></div>
    </div>`;
  }).join("");

  const contacts = [
    info.phone ? { icon: "☎", value: info.phone, label: "Mobile" } : null,
    info.email ? { icon: "✉", value: info.email, label: "Email" } : null,
    info.address ? { icon: "⌖", value: info.address, label: "Location" } : null,
    ...(info.links ?? []).slice(0, 1).map((l) => ({ icon: "↗", value: l, label: "Link" })),
  ].filter((item): item is { icon: string; value: string; label: string } => Boolean(item));

  const contactHtml = contacts.map((c) => `
    <div class="p31-contact-item">
      <span class="p31-s-icon">${c.icon}</span>
      <div>
        <div class="p31-c-val">${escapeHtml(c.value)}</div>
        <div class="p31-c-lbl">${escapeHtml(c.label)}</div>
      </div>
    </div>
  `).join("");

  const eduTimeline = eduList.slice(0, 3).map((item) => `
    <div class="p31-tl-item">
      <span class="p31-tl-dot"></span>
      <div class="p31-tl-title">${escapeHtml(item.institution)} <span class="p31-muted">| ${escapeHtml(item.degree)}</span></div>
      ${item.grade ? `<div class="p31-tl-desc">Grade: ${escapeHtml(item.grade)}</div>` : ""}
      <div class="p31-tl-date">${escapeHtml(item.year)}</div>
    </div>
  `).join("");

  const expTimeline = expList.slice(0, 3).map((item) => `
    <div class="p31-tl-item">
      <span class="p31-tl-dot"></span>
      <div class="p31-tl-title">${escapeHtml(item.company)} <span class="p31-muted">| ${escapeHtml(item.title)}</span></div>
      ${item.bullets?.length
        ? `<div class="p31-tl-desc">${item.bullets.slice(0, 2).map(escapeHtml).join(" ")}</div>`
        : ""}
      <div class="p31-tl-date">${escapeHtml(item.duration)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</div>
    </div>
  `).join("");

  const proItems = projList.slice(0, 2).map((p) => `
    <div class="p31-pro-item">
      <strong>${escapeHtml(p.name)}:</strong> ${escapeHtml(p.description)}
      ${p.technologies?.length ? `<span class="p31-tech">(${p.technologies.map(escapeHtml).join(", ")})</span>` : ""}
    </div>
  `).join("");

  const certItems = certList.slice(0, 3).map((c) => `<div class="p31-pro-item">• ${escapeHtml(c)}</div>`).join("");

  const footChips = (hobbyList.length ? hobbyList : langList).slice(0, 5);
  const footTitle = hobbyList.length ? "HOBBIES & INTERESTS" : "LANGUAGES";
  const footGlyphs = ["◈", "◉", "◎", "★", "✦"];
  const footHtml = footChips.map((item, idx) => `
    <div class="p31-hobby-item">
      <span class="p31-hobby-icon">${footGlyphs[idx % footGlyphs.length]}</span>
      <span>${escapeHtml(item)}</span>
    </div>
  `).join("");

  const css = `
    body.tpl-pro31 .page {
      display: grid;
      grid-template-columns: 73mm 1fr 4.5mm;
      min-height: 297mm;
      font-family: var(--rk-font);
      background: ${accent};
    }
    .p31-sidebar {
      background: ${accent};
      color: #dbe3ee;
      padding: 12mm 8mm 10mm 9mm;
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .p31-avatar-wrap {
      width: 28mm;
      height: 28mm;
      margin: 0 auto 2mm;
      border-radius: 50%;
      padding: 1.4mm;
      border: 1.5pt solid #ffffff;
    }
    .p31-avatar-img {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      object-fit: cover;
      display: block;
      filter: grayscale(100%);
    }
    .p31-avatar-mono {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: rgba(255,255,255,0.12);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16pt;
      font-weight: 800;
      letter-spacing: 0.05em;
    }
    .p31-name {
      text-align: center;
      font-size: 14.5pt;
      font-weight: 800;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #ffffff;
      line-height: 1.15;
    }
    .p31-role {
      text-align: center;
      font-size: 7.7pt;
      color: rgba(255,255,255,0.78);
      margin-top: 1.2mm;
      letter-spacing: 0.05em;
    }
    .p31-side-block {
      display: flex;
      flex-direction: column;
      gap: 2.5mm;
    }
    .p31-profile-row {
      display: flex;
      gap: 2.8mm;
      align-items: flex-start;
    }
    .p31-s-icon {
      width: 6.2mm;
      height: 6.2mm;
      border-radius: 50%;
      border: 1pt solid rgba(255,255,255,0.75);
      color: #fff;
      font-size: 7.5pt;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 0.3mm;
    }
    .p31-summary {
      font-size: 7.6pt;
      line-height: 1.5;
      color: #c8d2e0;
    }
    .p31-contact-item {
      display: flex;
      gap: 2.8mm;
      align-items: flex-start;
      margin-bottom: 1.6mm;
    }
    .p31-c-val {
      font-size: 7.6pt;
      color: #f3f6fb;
      word-break: break-word;
    }
    .p31-c-lbl {
      font-size: 6.8pt;
      color: rgba(255,255,255,0.58);
    }
    .p31-side-h2 {
      display: flex;
      align-items: center;
      gap: 2.5mm;
      font-size: 8.6pt;
      font-weight: 700;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: #ffffff;
      margin-bottom: 1.5mm;
    }
    .p31-bar-row {
      margin-bottom: 2.6mm;
    }
    .p31-bar-label {
      font-size: 7.5pt;
      color: #e5ebf3;
      margin-bottom: 1mm;
    }
    .p31-bar-track {
      height: 2.2px;
      background: rgba(255,255,255,0.22);
      position: relative;
    }
    .p31-bar-track span {
      position: absolute;
      inset: 0 auto 0 0;
      background: #ffffff;
      height: 100%;
    }
    .p31-main-outer {
      padding: 8mm 0 0 8mm;
      background: ${accent};
      display: flex;
    }
    .p31-main {
      background: #eceff2;
      color: #1f2937;
      flex: 1;
      padding: 8mm 9mm 8mm 9mm;
      display: flex;
      flex-direction: column;
      gap: 5.5mm;
    }
    .p31-edge {
      background: ${accent};
    }
    .p31-h2 {
      display: flex;
      align-items: center;
      gap: 2.8mm;
      font-size: 10pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: ${accent};
      margin-bottom: 3mm;
    }
    .p31-h-badge {
      width: 6.8mm;
      height: 6.8mm;
      border-radius: 50%;
      border: 1.2pt solid ${accent};
      color: ${accent};
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 8pt;
      flex-shrink: 0;
    }
    .p31-timeline {
      position: relative;
      padding-left: 7mm;
      margin-left: 3.2mm;
      border-left: 1.5pt solid ${accent};
    }
    .p31-tl-item {
      position: relative;
      padding-bottom: 4mm;
    }
    .p31-tl-item:last-child { padding-bottom: 0; }
    .p31-tl-dot {
      position: absolute;
      left: -9.15mm;
      top: 0.7mm;
      width: 3.6mm;
      height: 3.6mm;
      border-radius: 50%;
      border: 1.5pt solid ${accent};
      background: #eceff2;
    }
    .p31-tl-title {
      font-size: 8.3pt;
      font-weight: 800;
      color: #111827;
      line-height: 1.3;
    }
    .p31-muted { font-weight: 600; color: #374151; }
    .p31-tl-desc {
      margin-top: 1mm;
      font-size: 7.7pt;
      line-height: 1.48;
      color: #4b5563;
    }
    .p31-tl-date {
      margin-top: 1mm;
      font-size: 7.5pt;
      font-weight: 700;
      color: ${accent};
    }
    .p31-pro-item {
      font-size: 7.8pt;
      line-height: 1.48;
      color: #374151;
      margin-bottom: 2mm;
      padding-left: 1mm;
    }
    .p31-tech {
      font-size: 7.2pt;
      color: ${accent};
      font-weight: 600;
      margin-left: 1mm;
    }
    .p31-hobbies {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 2mm;
      margin-top: 1mm;
    }
    .p31-hobby-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 1.2mm;
      font-size: 7pt;
      color: #374151;
    }
    .p31-hobby-icon {
      width: 7mm;
      height: 7mm;
      border-radius: 50%;
      background: ${accent};
      color: #fff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 8.5pt;
    }
    .p31-lang-line {
      font-size: 7.6pt;
      color: #c8d2e0;
      line-height: 1.5;
    }
  `;

  const content = `
    <aside class="p31-sidebar">
      <div>
        <div class="p31-avatar-wrap">${avatarHtml}</div>
        <h1 class="p31-name">${escapeHtml(nameText)}</h1>
        ${info.jobTitle ? `<div class="p31-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      ${data.summary ? `
        <div class="p31-profile-row">
          <span class="p31-s-icon">●</span>
          <p class="p31-summary">${escapeHtml(data.summary)}</p>
        </div>` : ""}
      ${contactHtml ? `<div class="p31-side-block">${contactHtml}</div>` : ""}
      ${barSkills ? `
        <div class="p31-side-block">
          <div class="p31-side-h2"><span class="p31-s-icon">≡</span><span>Key Skills</span></div>
          ${barSkills}
        </div>` : ""}
      ${hobbyList.length && langList.length ? `
        <div class="p31-side-block">
          <div class="p31-side-h2"><span class="p31-s-icon">◎</span><span>Languages</span></div>
          <div class="p31-lang-line">${langList.map(escapeHtml).join(" · ")}</div>
        </div>` : ""}
    </aside>
    <div class="p31-main-outer">
      <main class="p31-main">
        ${eduTimeline ? `
          <section>
            <h2 class="p31-h2"><span class="p31-h-badge">▲</span>Education</h2>
            <div class="p31-timeline">${eduTimeline}</div>
          </section>` : ""}
        ${expTimeline ? `
          <section>
            <h2 class="p31-h2"><span class="p31-h-badge">■</span>Experience</h2>
            <div class="p31-timeline">${expTimeline}</div>
          </section>` : ""}
        ${(proItems || certItems) ? `
          <section>
            <h2 class="p31-h2"><span class="p31-h-badge">✦</span>${proItems ? "Projects &amp; Certifications" : "Certifications"}</h2>
            ${proItems}${certItems}
          </section>` : ""}
        ${footHtml ? `
          <section style="margin-top:auto;">
            <h2 class="p31-h2"><span class="p31-h-badge">★</span>${escapeHtml(footTitle)}</h2>
            <div class="p31-hobbies">${footHtml}</div>
          </section>` : ""}
      </main>
    </div>
    <div class="p31-edge"></div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro31", css, content, options);
}
