import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 30 — Slate Ribbon
 * Clean light-gray horizontal bands with crisp dark slate section ribbon tabs,
 * square grayscale portrait header, and balanced 2-column content grids.
 */
export function renderPro30(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#4F5661";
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
    ? `<img class="p30-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p30-mono">${escapeHtml(initials)}</div>`;

  const eduList = data.education ?? [];
  const expList = data.experience ?? [];
  const projList = data.projects ?? [];
  const certList = data.certifications ?? [];
  const langList = data.languages ?? [];
  const links = info.links ?? [];

  const eduHtml = eduList.slice(0, 4).map((item) => `
    <article class="p30-item">
      <div class="p30-item-head">
        <span class="p30-bullet">●</span>
        <strong>${escapeHtml(item.institution)}</strong>
        ${item.year ? `<span class="p30-year">(${escapeHtml(item.year)})</span>` : ""}
      </div>
      <div class="p30-sub">${escapeHtml(item.degree)}</div>
      ${item.grade ? `<p class="p30-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const expHtml = expList.slice(0, 4).map((item) => `
    <article class="p30-item">
      <div class="p30-item-head">
        <span class="p30-bullet">●</span>
        <strong>${escapeHtml(item.company)}</strong>
        ${item.duration ? `<span class="p30-year">(${escapeHtml(item.duration)})</span>` : ""}
      </div>
      <div class="p30-sub">${escapeHtml(item.title)}${item.location ? ` — ${escapeHtml(item.location)}` : ""}</div>
      ${item.bullets?.length
        ? `<p class="p30-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>`
        : ""}
    </article>
  `).join("");

  const projHtml = projList.slice(0, 2).map((item) => `
    <article class="p30-item">
      <div class="p30-item-head">
        <span class="p30-bullet">●</span>
        <strong>${escapeHtml(item.name)}</strong>
      </div>
      <p class="p30-desc">${escapeHtml(item.description)}</p>
      ${item.technologies?.length ? `<div class="p30-meta">${item.technologies.map(escapeHtml).join(" · ")}</div>` : ""}
    </article>
  `).join("");

  const skillChips = skills.slice(0, 12).map((s) => `<span class="p30-chip">${escapeHtml(s)}</span>`).join("");

  const extraLeft = certList.length
    ? `<div><div class="p30-sub-label">Certifications</div>${certList.slice(0, 3).map((c) => `<div class="p30-desc">• ${escapeHtml(c)}</div>`).join("")}</div>`
    : "";
  const extraRight = langList.length
    ? `<div><div class="p30-sub-label">Languages</div><div class="p30-desc">${langList.map(escapeHtml).join(" · ")}</div></div>`
    : "";

  const contactLeft = [
    info.phone ? `<div class="p30-contact-line">${escapeHtml(info.phone)}</div>` : "",
    info.address ? `<div class="p30-contact-line">${escapeHtml(info.address)}</div>` : "",
    links[0] ? `<div class="p30-contact-line">${escapeHtml(links[0])}</div>` : "",
  ].filter(Boolean).join("");

  const contactRight = [
    info.email ? `<div class="p30-contact-line">${escapeHtml(info.email)}</div>` : "",
    links[1] ? `<div class="p30-contact-line">${escapeHtml(links[1])}</div>` : "",
    links[2] ? `<div class="p30-contact-line">${escapeHtml(links[2])}</div>` : "",
  ].filter(Boolean).join("");

  const css = `
    body.tpl-pro30 .page {
      background: #ffffff;
      color: #20242a;
      font-family: var(--rk-font);
      display: flex;
      flex-direction: column;
    }
    .p30-header {
      background: #ebedf0;
      padding: 10mm 14mm 9mm;
      display: flex;
      align-items: center;
      gap: 9mm;
    }
    .p30-photo-wrap {
      width: 30mm;
      height: 30mm;
      flex-shrink: 0;
      background: #d9dde2;
      overflow: hidden;
    }
    .p30-photo {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      filter: grayscale(100%);
    }
    .p30-mono {
      width: 100%;
      height: 100%;
      background: ${accent};
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20pt;
      font-weight: 800;
      letter-spacing: 0.06em;
    }
    .p30-head-text {
      flex: 1;
    }
    .p30-name {
      font-size: 21pt;
      font-weight: 800;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      color: #0e1116;
      line-height: 1.1;
    }
    .p30-role {
      font-size: 9pt;
      font-weight: 600;
      color: ${accent};
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin-top: 1.2mm;
    }
    .p30-summary {
      margin-top: 2.5mm;
      font-size: 8.2pt;
      line-height: 1.5;
      color: #2f3540;
      max-width: 96%;
    }
    .p30-band {
      background: #ebedf0;
      padding-left: 5mm;
      display: flex;
      align-items: stretch;
    }
    .p30-ribbon {
      background: ${accent};
      color: #ffffff;
      font-size: 10.5pt;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 2.2mm 8mm;
      min-width: 50mm;
    }
    .p30-body-pad {
      padding: 5.5mm 14mm 6mm;
    }
    .p30-grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4.5mm 9mm;
    }
    .p30-item-head {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 1.8mm;
      font-size: 8.4pt;
      color: #111827;
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }
    .p30-bullet {
      font-size: 6.5pt;
      color: #111827;
    }
    .p30-year {
      font-size: 7.4pt;
      font-weight: 500;
      color: #4b5563;
      text-transform: none;
    }
    .p30-sub {
      padding-left: 4.2mm;
      font-size: 7.9pt;
      font-weight: 700;
      text-transform: uppercase;
      color: ${accent};
      margin: 0.8mm 0 1mm;
      letter-spacing: 0.03em;
    }
    .p30-desc {
      padding-left: 4.2mm;
      font-size: 7.8pt;
      line-height: 1.45;
      color: #374151;
    }
    .p30-meta {
      padding-left: 4.2mm;
      margin-top: 0.8mm;
      font-size: 7.3pt;
      color: ${accent};
      font-weight: 600;
    }
    .p30-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 1.8mm 2.2mm;
      margin-bottom: 3mm;
    }
    .p30-chip {
      font-size: 7.6pt;
      font-weight: 600;
      color: #1f2937;
      background: #f3f4f6;
      border-left: 2pt solid ${accent};
      padding: 1mm 2.5mm;
    }
    .p30-sub-label {
      font-size: 7.8pt;
      font-weight: 700;
      text-transform: uppercase;
      color: ${accent};
      letter-spacing: 0.05em;
      margin-bottom: 1mm;
    }
    .p30-contact-line {
      font-size: 8pt;
      color: #20242a;
      margin-bottom: 1.8mm;
    }
    .p30-grow { flex: 1; }
  `;

  const content = `
    <header class="p30-header">
      <div class="p30-photo-wrap">${avatarHtml}</div>
      <div class="p30-head-text">
        <h1 class="p30-name">${escapeHtml(nameText)}</h1>
        ${info.jobTitle ? `<div class="p30-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        ${data.summary ? `<p class="p30-summary">${escapeHtml(data.summary)}</p>` : ""}
      </div>
    </header>

    ${eduHtml ? `
      <div class="p30-band"><div class="p30-ribbon">Education</div></div>
      <section class="p30-body-pad"><div class="p30-grid-2">${eduHtml}</div></section>` : ""}

    ${expHtml ? `
      <div class="p30-band"><div class="p30-ribbon">Experience</div></div>
      <section class="p30-body-pad"><div class="p30-grid-2">${expHtml}</div></section>` : ""}

    ${projHtml ? `
      <div class="p30-band"><div class="p30-ribbon">Projects</div></div>
      <section class="p30-body-pad"><div class="p30-grid-2">${projHtml}</div></section>` : ""}

    ${(skillChips || extraLeft || extraRight) ? `
      <div class="p30-band"><div class="p30-ribbon">Skills &amp; More</div></div>
      <section class="p30-body-pad">
        ${skillChips ? `<div class="p30-chips">${skillChips}</div>` : ""}
        ${(extraLeft || extraRight) ? `<div class="p30-grid-2">${extraLeft}${extraRight}</div>` : ""}
      </section>` : ""}

    <div class="p30-grow"></div>
    ${(contactLeft || contactRight) ? `
      <div class="p30-band"><div class="p30-ribbon">Contact</div></div>
      <footer class="p30-body-pad">
        <div class="p30-grid-2">
          <div>${contactLeft}</div>
          <div>${contactRight}</div>
        </div>
      </footer>` : ""}
  `;

  return renderDocument(info.name || "Resume", "tpl-pro30", css, content, options);
}
