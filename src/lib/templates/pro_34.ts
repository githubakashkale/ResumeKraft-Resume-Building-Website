import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 34 — Tangerine Clean
 * Crisp minimalist white layout divided by a vertical dot-capped hairline rule,
 * warm tangerine boxed section headers, flat accent icon badges, and editorial hierarchy.
 */
export function renderPro34(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#EF7D49";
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
    ? `<img class="p34-avatar-img" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p34-avatar-mono">${escapeHtml(initials)}</div>`;

  const expList = data.experience ?? [];
  const eduList = data.education ?? [];
  const projList = data.projects ?? [];
  const certList = data.certifications ?? [];
  const langList = data.languages ?? [];
  const links = info.links ?? [];

  const expHtml = expList.slice(0, 4).map((item) => `
    <article class="p34-entry">
      <div class="p34-entry-top">
        <strong>${escapeHtml(item.title)}</strong>
        <span class="p34-date">${escapeHtml(item.duration)}</span>
      </div>
      <div class="p34-entry-sub">${escapeHtml(item.company)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</div>
      ${item.bullets?.length
        ? `<ul class="p34-bullets">${item.bullets.slice(0, 3).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
        : ""}
    </article>
  `).join("");

  const eduHtml = eduList.slice(0, 3).map((item) => `
    <article class="p34-entry">
      <div class="p34-entry-top">
        <strong>${escapeHtml(item.degree)}</strong>
        <span class="p34-date">${escapeHtml(item.year)}</span>
      </div>
      <div class="p34-entry-sub">${escapeHtml(item.institution)}${item.grade ? ` — Grade: ${escapeHtml(item.grade)}` : ""}</div>
    </article>
  `).join("");

  const projHtml = projList.slice(0, 2).map((item) => `
    <article class="p34-entry">
      <div class="p34-entry-top"><strong>${escapeHtml(item.name)}</strong></div>
      <p class="p34-p">${escapeHtml(item.description)}</p>
      ${item.technologies?.length ? `<div class="p34-tech">${item.technologies.map(escapeHtml).join(" · ")}</div>` : ""}
    </article>
  `).join("");

  const contactRows = [
    info.address ? `<div><strong class="p34-lbl">A.</strong> ${escapeHtml(info.address)}</div>` : "",
    info.email ? `<div><strong class="p34-lbl">M.</strong> ${escapeHtml(info.email)}</div>` : "",
    info.phone ? `<div><strong class="p34-lbl">T.</strong> ${escapeHtml(info.phone)}</div>` : "",
    links[0] ? `<div><strong class="p34-lbl">W.</strong> ${escapeHtml(links[0])}</div>` : "",
  ].filter(Boolean).join("");

  const skillHtml = skills.slice(0, 10).map((s) => `<span class="p34-pill">${escapeHtml(s)}</span>`).join("");

  const css = `
    body.tpl-pro34 .page {
      background: #ffffff;
      color: #44474c;
      font-family: var(--rk-font);
      padding: 13mm 13mm 11mm;
      display: grid;
      grid-template-columns: 56mm 1fr;
      gap: 0;
    }
    .p34-sidebar {
      padding-right: 7mm;
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: 5.5mm;
    }
    .p34-avatar-ring {
      width: 28mm;
      height: 28mm;
      border-radius: 50%;
      border: 1.5pt solid #d4d6da;
      padding: 1.3mm;
      margin: 0 auto 2.5mm;
    }
    .p34-avatar-img {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      object-fit: cover;
      display: block;
      filter: grayscale(100%);
    }
    .p34-avatar-mono {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: ${accent};
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16pt;
      font-weight: 800;
    }
    .p34-name {
      font-size: 16.5pt;
      font-weight: 900;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: #141518;
      line-height: 1.15;
    }
    .p34-role {
      margin-top: 1.8mm;
      font-size: 8.6pt;
      font-weight: 600;
      color: ${accent};
      line-height: 1.3;
    }
    .p34-icon-top {
      font-size: 14pt;
      color: ${accent};
      margin-bottom: 1.8mm;
      line-height: 1;
    }
    .p34-box-title {
      border: 1pt solid ${accent};
      color: ${accent};
      font-size: 7.8pt;
      font-weight: 800;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      padding: 1.3mm 3.5mm;
      margin: 0 auto 2.8mm;
      display: inline-block;
      min-width: 34mm;
    }
    .p34-summary {
      font-size: 7.7pt;
      line-height: 1.52;
      color: #5b6068;
      text-align: left;
    }
    .p34-contact-list {
      font-size: 7.5pt;
      line-height: 1.65;
      color: #4b5563;
      text-align: left;
      word-break: break-word;
    }
    .p34-lbl {
      color: #111827;
      margin-right: 1mm;
    }
    .p34-pill-wrap {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 1.6mm;
    }
    .p34-pill {
      font-size: 7.2pt;
      color: #374151;
      border: 0.8pt solid #d1d5db;
      padding: 0.8mm 2mm;
      border-radius: 2px;
    }
    .p34-links-list {
      font-size: 7.3pt;
      color: #4b5563;
      text-align: left;
      line-height: 1.6;
      word-break: break-word;
    }
    .p34-link-dot {
      color: ${accent};
      font-weight: 800;
      margin-right: 1.5mm;
    }
    .p34-main {
      padding-left: 8mm;
      border-left: 0.9pt solid #8a8f98;
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 5.5mm;
    }
    .p34-main::before, .p34-main::after {
      content: "";
      position: absolute;
      left: -1.6mm;
      width: 2.8mm;
      height: 2.8mm;
      border-radius: 50%;
      background: ${accent};
    }
    .p34-main::before { top: 0; }
    .p34-main::after { bottom: 0; }
    .p34-main-head {
      text-align: center;
      margin-bottom: 1mm;
    }
    .p34-entry {
      margin-bottom: 3.6mm;
    }
    .p34-entry:last-child { margin-bottom: 0; }
    .p34-entry-top {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 3mm;
      font-size: 8.5pt;
      color: #111827;
    }
    .p34-date {
      font-size: 7.4pt;
      font-weight: 700;
      color: ${accent};
      white-space: nowrap;
    }
    .p34-entry-sub {
      font-size: 7.8pt;
      font-weight: 600;
      color: #5b6068;
      margin: 0.5mm 0 1.2mm;
    }
    .p34-bullets {
      list-style: none;
      padding-left: 0;
      margin: 0;
    }
    .p34-bullets li {
      position: relative;
      padding-left: 4mm;
      font-size: 7.85pt;
      line-height: 1.48;
      color: #374151;
      margin-bottom: 1mm;
    }
    .p34-bullets li::before {
      content: "+";
      position: absolute;
      left: 0;
      top: 0;
      color: ${accent};
      font-weight: 900;
    }
    .p34-p {
      font-size: 7.8pt;
      line-height: 1.48;
      color: #4b5563;
      margin-top: 0.6mm;
    }
    .p34-tech {
      margin-top: 0.6mm;
      font-size: 7.2pt;
      font-weight: 700;
      color: ${accent};
    }
  `;

  const content = `
    <aside class="p34-sidebar">
      <div>
        <div class="p34-avatar-ring">${avatarHtml}</div>
        <h1 class="p34-name">${escapeHtml(nameText)}</h1>
        ${info.jobTitle ? `<div class="p34-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      ${data.summary ? `
        <section>
          <div class="p34-icon-top">■</div>
          <div class="p34-box-title">Profile</div>
          <p class="p34-summary">${escapeHtml(data.summary)}</p>
        </section>` : ""}
      ${contactRows ? `
        <section>
          <div class="p34-icon-top">✉</div>
          <div class="p34-box-title">Contact Me</div>
          <div class="p34-contact-list">${contactRows}</div>
        </section>` : ""}
      ${skillHtml ? `
        <section>
          <div class="p34-icon-top">★</div>
          <div class="p34-box-title">Skills</div>
          <div class="p34-pill-wrap">${skillHtml}</div>
        </section>` : ""}
      ${(links.length > 1 || langList.length) ? `
        <section>
          <div class="p34-icon-top">◎</div>
          <div class="p34-box-title">${langList.length ? "Languages" : "Links"}</div>
          <div class="p34-links-list">
            ${langList.map((l) => `<div><span class="p34-link-dot">▸</span>${escapeHtml(l)}</div>`).join("")}
            ${links.slice(1, 3).map((l) => `<div><span class="p34-link-dot">▸</span>${escapeHtml(l)}</div>`).join("")}
          </div>
        </section>` : ""}
    </aside>
    <main class="p34-main">
      ${expHtml ? `
        <section>
          <div class="p34-main-head">
            <div class="p34-icon-top">▤</div>
            <div class="p34-box-title">Experience</div>
          </div>
          ${expHtml}
        </section>` : ""}
      ${eduHtml ? `
        <section>
          <div class="p34-main-head">
            <div class="p34-icon-top">▲</div>
            <div class="p34-box-title">Education</div>
          </div>
          ${eduHtml}
        </section>` : ""}
      ${projHtml ? `
        <section>
          <div class="p34-main-head">
            <div class="p34-icon-top">◆</div>
            <div class="p34-box-title">Projects</div>
          </div>
          ${projHtml}
        </section>` : ""}
      ${certList.length ? `
        <section>
          <div class="p34-main-head">
            <div class="p34-icon-top">✦</div>
            <div class="p34-box-title">Certifications</div>
          </div>
          <ul class="p34-bullets">${certList.slice(0, 4).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>
        </section>` : ""}
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro34", css, content, options);
}
