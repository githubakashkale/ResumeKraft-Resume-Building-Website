import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 44 — Slate Circle
 * Dark slate left sidebar with ringed portrait and flanking divider rules
 * paired with a soft warm-gray main column, dot meters, and overlapping
 * circular topic bubbles.
 */
export function renderPro44(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#2D3F4E";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const links = info.links ?? [];

  const nameParts = (info.name || "Your Name").trim().split(/\s+/).filter(Boolean);
  const initials = nameParts.length >= 2
    ? (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase()
    : (nameParts[0] ? nameParts[0].slice(0, 2).toUpperCase() : "CV");

  const photoHtml = info.photoUrl
    ? `<img class="p44-photo-img" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Portrait")}" />`
    : `<div class="p44-photo-mono">${escapeHtml(initials)}</div>`;

  const contactRows = [
    info.address ? `<div class="p44-c-line"><strong>Address :</strong> ${escapeHtml(info.address)}</div>` : "",
    info.phone ? `<div class="p44-c-line"><strong>Phone :</strong> ${escapeHtml(info.phone)}</div>` : "",
    info.email ? `<div class="p44-c-line"><strong>Email :</strong> ${escapeHtml(info.email)}</div>` : "",
    links[0] ? `<div class="p44-c-line"><strong>Site :</strong> ${escapeHtml(links[0])}</div>` : "",
  ].filter(Boolean).join("");

  const awardItems = (data.achievements ?? []).length ? (data.achievements ?? []) : (data.certifications ?? []);
  const awardTitle = (data.achievements ?? []).length ? "Awards" : "Certifications";
  const awardsHtml = awardItems.length
    ? `<section class="p44-side-sec">
        <div class="p44-side-head"><span></span><h2>${escapeHtml(awardTitle)}</h2><span></span></div>
        ${awardItems.slice(0, 3).map((a) => `<div class="p44-award-item">${escapeHtml(a)}</div>`).join("")}
      </section>`
    : "";

  const langHtml = (data.languages ?? []).length
    ? `<section class="p44-side-sec">
        <div class="p44-side-head"><span></span><h2>Languages</h2><span></span></div>
        <div class="p44-lang-grid">
          ${(data.languages ?? []).slice(0, 4).map((l) => `<span>${escapeHtml(l)}</span>`).join("")}
        </div>
      </section>`
    : "";

  const expHtml = (data.experience ?? []).slice(0, 3).map((item) => `
    <article class="p44-item">
      <div class="p44-item-top">
        <h3>${escapeHtml(item.title)}</h3>
        ${item.duration ? `<span class="p44-dur">${escapeHtml(item.duration)}</span>` : ""}
      </div>
      ${item.company ? `<div class="p44-sub">${escapeHtml(item.company)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</div>` : ""}
      ${item.bullets?.length
        ? `<p class="p44-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>`
        : ""}
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).slice(0, 3).map((item) => `
    <article class="p44-item">
      <div class="p44-item-top">
        <h3>${escapeHtml(item.degree)}</h3>
        ${item.year ? `<span class="p44-dur">${escapeHtml(item.year)}</span>` : ""}
      </div>
      <div class="p44-sub">${escapeHtml(item.institution)}</div>
      ${item.grade ? `<p class="p44-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).length
    ? `<section class="p44-main-sec">
        <div class="p44-main-head"><span></span><h2>Projects</h2><span></span></div>
        ${(data.projects ?? []).slice(0, 2).map((p) => `
          <article class="p44-item">
            <h3>${escapeHtml(p.name)}</h3>
            <p class="p44-desc">${escapeHtml(p.description)}</p>
            ${p.technologies?.length ? `<div class="p44-tech">${p.technologies.slice(0, 5).map(escapeHtml).join(" • ")}</div>` : ""}
          </article>
        `).join("")}
      </section>`
    : "";

  const dotSkills = skills.slice(0, 4).map((s, idx) => {
    const filled = Math.max(5, 9 - idx);
    const dots = [];
    for (let i = 0; i < 10; i++) {
      dots.push(`<span class="p44-dot${i < filled ? " p44-dot--on" : ""}"></span>`);
    }
    return `
      <div class="p44-skill-row">
        <div class="p44-skill-lbl">${escapeHtml(s)}</div>
        <div class="p44-dots">${dots.join("")}</div>
      </div>
    `;
  }).join("");

  const bubbleSource = (data.hobbies ?? []).length
    ? data.hobbies ?? []
    : skills.slice(4, 9).length
      ? skills.slice(4, 9)
      : skills.slice(0, 5);
  const bLabels = bubbleSource.slice(0, 5);
  const bubblesHtml = bLabels.length
    ? `<div class="p44-bubbles">
        ${bLabels.map((lbl, idx) => `<div class="p44-bub p44-bub-${idx + 1}"><span>${escapeHtml(lbl)}</span></div>`).join("")}
      </div>`
    : "";

  const css = `
    body.tpl-pro44 .page {
      display: grid;
      grid-template-columns: 73mm 1fr;
      background: #eaebed;
      color: #2b2f34;
      font-size: 8.1pt;
      line-height: 1.44;
      min-height: 297mm;
    }
    .p44-side {
      background: ${accent};
      color: #f3f4f6;
      padding: 12mm 7.5mm 10mm 7.5mm;
      display: flex;
      flex-direction: column;
      gap: 6.5mm;
    }
    .p44-profile {
      text-align: center;
    }
    .p44-photo-ring {
      width: 39mm;
      height: 39mm;
      border-radius: 50%;
      border: 2.5px solid #e5e7eb;
      overflow: hidden;
      margin: 0 auto 4.5mm auto;
      background: rgba(255,255,255,0.12);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .p44-photo-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .p44-photo-mono {
      font-size: 24pt;
      font-weight: 600;
      letter-spacing: 0.08em;
      color: #ffffff;
    }
    .p44-name {
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 16pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #ffffff;
      line-height: 1.16;
    }
    .p44-role {
      font-size: 7.2pt;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #d1d5db;
      margin-top: 1.5mm;
    }
    .p44-side-head {
      display: flex;
      align-items: center;
      gap: 3mm;
      margin-bottom: 3.4mm;
    }
    .p44-side-head span {
      flex: 1;
      height: 1px;
      background: rgba(255,255,255,0.55);
    }
    .p44-side-head h2 {
      font-size: 9.8pt;
      font-weight: 400;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #ffffff;
      white-space: nowrap;
    }
    .p44-about {
      font-size: 8.1pt;
      line-height: 1.52;
      color: #e5e7eb;
    }
    .p44-c-line {
      font-size: 8pt;
      line-height: 1.48;
      color: #e5e7eb;
      margin-bottom: 1.4mm;
      word-break: break-word;
    }
    .p44-c-line strong {
      color: #ffffff;
    }
    .p44-award-item {
      font-size: 7.9pt;
      font-weight: 600;
      color: #f3f4f6;
      padding-bottom: 2.2mm;
      margin-bottom: 2.2mm;
      border-bottom: 1px solid rgba(255,255,255,0.14);
    }
    .p44-award-item:last-child {
      border-bottom: 0;
      margin-bottom: 0;
      padding-bottom: 0;
    }
    .p44-lang-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 2mm;
      justify-content: center;
    }
    .p44-lang-grid span {
      font-size: 7.6pt;
      padding: 1mm 2.8mm;
      border: 1px solid rgba(255,255,255,0.35);
      border-radius: 999px;
      color: #f3f4f6;
    }
    .p44-main {
      padding: 11mm 10mm 9mm 10mm;
      display: flex;
      flex-direction: column;
      gap: 5.5mm;
    }
    .p44-main-head {
      display: flex;
      align-items: center;
      gap: 3.5mm;
      margin-bottom: 3.5mm;
    }
    .p44-main-head span {
      flex: 1;
      height: 1px;
      background: #9ca3af;
    }
    .p44-main-head h2 {
      font-size: 10.2pt;
      font-weight: 400;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #4b5563;
      white-space: nowrap;
    }
    .p44-item {
      margin-bottom: 3.6mm;
    }
    .p44-item:last-child { margin-bottom: 0; }
    .p44-item-top {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 3mm;
    }
    .p44-item h3 {
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 8.8pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      color: #1f2937;
    }
    .p44-dur {
      font-size: 7.5pt;
      font-weight: 600;
      color: ${accent};
      white-space: nowrap;
    }
    .p44-sub {
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 8pt;
      color: #4b5563;
      margin: 0.5mm 0 0.8mm 0;
    }
    .p44-desc {
      font-size: 7.8pt;
      color: #374151;
      line-height: 1.4;
    }
    .p44-tech {
      font-size: 7.3pt;
      font-weight: 600;
      color: ${accent};
      margin-top: 0.8mm;
    }
    .p44-skills-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3mm 6mm;
    }
    .p44-skill-lbl {
      font-size: 7.2pt;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #4b5563;
      margin-bottom: 1.2mm;
    }
    .p44-dots {
      display: flex;
      gap: 1.2mm;
    }
    .p44-dot {
      width: 2.5mm;
      height: 2.5mm;
      border-radius: 50%;
      background: #c5cbd2;
    }
    .p44-dot--on {
      background: ${accent};
    }
    .p44-bubbles {
      position: relative;
      height: 44mm;
      margin-top: 4mm;
    }
    .p44-bub {
      position: absolute;
      border-radius: 50%;
      background: ${accent};
      opacity: 0.86;
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 2mm;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 7.3pt;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      line-height: 1.15;
    }
    .p44-bub-1 { width: 21mm; height: 21mm; left: 6%; top: 14%; opacity: 0.9; }
    .p44-bub-2 { width: 28mm; height: 28mm; left: 20%; top: 28%; opacity: 0.82; }
    .p44-bub-3 { width: 22mm; height: 22mm; left: 45%; top: 10%; opacity: 0.88; }
    .p44-bub-4 { width: 21mm; height: 21mm; left: 47%; top: 48%; opacity: 0.78; }
    .p44-bub-5 { width: 32mm; height: 32mm; right: 5%; top: 18%; opacity: 0.92; }
  `;

  const content = `
    <aside class="p44-side">
      <div class="p44-profile">
        <div class="p44-photo-ring">${photoHtml}</div>
        <h1 class="p44-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p44-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      ${data.summary ? `
        <section class="p44-side-sec">
          <div class="p44-side-head"><span></span><h2>About</h2><span></span></div>
          <p class="p44-about">${escapeHtml(data.summary)}</p>
        </section>` : ""}
      ${contactRows ? `
        <section class="p44-side-sec">
          <div class="p44-side-head"><span></span><h2>Contact</h2><span></span></div>
          ${contactRows}
        </section>` : ""}
      ${awardsHtml}
      ${langHtml}
    </aside>
    <main class="p44-main">
      ${(data.experience ?? []).length ? `
        <section class="p44-main-sec">
          <div class="p44-main-head"><span></span><h2>Work Experience</h2><span></span></div>
          ${expHtml}
        </section>` : ""}
      ${(data.education ?? []).length ? `
        <section class="p44-main-sec">
          <div class="p44-main-head"><span></span><h2>Education</h2><span></span></div>
          ${eduHtml}
        </section>` : ""}
      ${projHtml}
      ${skills.length ? `
        <section class="p44-main-sec">
          <div class="p44-main-head"><span></span><h2>Proficiency &amp; Skills</h2><span></span></div>
          <div class="p44-skills-grid">${dotSkills}</div>
          ${bubblesHtml}
        </section>` : ""}
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro44", css, content, options);
}
