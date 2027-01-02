import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 11 — Coral Marquee
 * Coral-salmon hero banner with framed nameplate and charcoal role badge,
 * dashed-box light-grey sidebar, chevron entries, and pill language level tags.
 */
export function renderPro11(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#E49590";
  const charcoal = "#444243";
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
    ? `<img class="p11-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p11-photo p11-monogram">${escapeHtml(initials)}</div>`;

  const skillBars = skills.slice(0, 6).map((s, idx) => {
    const pct = Math.max(54, 92 - idx * 6);
    return `<div class="p11-skill-item"><div class="p11-skill-lbl">${escapeHtml(s)}</div><div class="p11-track"><span style="width:${pct}%"></span></div></div>`;
  }).join("");

  const expHtml = (data.experience ?? []).slice(0, 4).map((item) => `
    <article class="p11-row">
      <div class="p11-row-left">
        <span class="p11-chev">➤</span>
        <div>
          <div class="p11-date">${escapeHtml(item.duration)}</div>
          <div class="p11-org">${escapeHtml(item.company)}</div>
        </div>
      </div>
      <div class="p11-row-right">
        <h3>${escapeHtml(item.title)}</h3>
        ${item.bullets?.length
          ? `<p class="p11-desc">${item.bullets.slice(0, 2).map(escapeHtml).join(" ")}</p>`
          : ""}
      </div>
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).slice(0, 4).map((item) => `
    <article class="p11-row">
      <div class="p11-row-left">
        <span class="p11-chev">➤</span>
        <div>
          <div class="p11-date">${escapeHtml(item.year)}</div>
          <div class="p11-org">${escapeHtml(item.institution)}</div>
        </div>
      </div>
      <div class="p11-row-right">
        <h3>${escapeHtml(item.degree)}</h3>
        ${item.grade ? `<p class="p11-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
      </div>
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).slice(0, 2).map((p) => `
    <article class="p11-row">
      <div class="p11-row-left">
        <span class="p11-chev">➤</span>
        <div class="p11-date">${escapeHtml(p.technologies?.slice(0, 2).join(", ") || "Project")}</div>
      </div>
      <div class="p11-row-right">
        <h3>${escapeHtml(p.name)}</h3>
        <p class="p11-desc">${escapeHtml(p.description)}</p>
      </div>
    </article>
  `).join("");

  const langLevels = ["C2", "C1", "B2", "B1", "A2"];
  const langPills = (data.languages ?? []).slice(0, 3).map((lang, idx) => `
    <div class="p11-lang-pill">
      <span class="p11-lang-lvl">${langLevels[idx % langLevels.length]}</span>
      <span class="p11-lang-name">${escapeHtml(lang)}</span>
    </div>
  `).join("");

  const css = `
    body.tpl-pro11 .page {
      background: #fff;
      font-family: var(--rk-font);
      color: #2f2d2e;
      font-size: 8pt;
      line-height: 1.4;
      display: flex;
      flex-direction: column;
    }
    .p11-banner {
      background: ${accent};
      padding: 8mm 10mm 8mm 9mm;
      display: grid;
      grid-template-columns: 32% 68%;
      align-items: center;
      gap: 6mm;
    }
    .p11-photo-wrap { display: flex; justify-content: center; }
    .p11-photo {
      width: 34mm;
      height: 34mm;
      border-radius: 50%;
      object-fit: cover;
      border: 3px solid #fff;
      display: block;
    }
    .p11-monogram {
      background: ${charcoal};
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22pt;
      font-weight: 700;
    }
    .p11-marquee {
      position: relative;
      border: 1.6px solid #fff;
      padding: 4.5mm 6mm 6.5mm 6mm;
      text-align: center;
    }
    .p11-name {
      font-size: 21pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #fff;
      line-height: 1.1;
    }
    .p11-role-ribbon {
      position: absolute;
      left: 50%;
      bottom: -3.8mm;
      transform: translateX(-50%);
      background: ${charcoal};
      color: #fff;
      font-size: 8.8pt;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      padding: 1.4mm 8mm;
      white-space: nowrap;
    }
    .p11-body {
      flex: 1;
      display: grid;
      grid-template-columns: 31% 69%;
    }
    .p11-sidebar {
      background: #ededed;
      padding: 7mm 5mm 7mm 5mm;
      display: flex;
      flex-direction: column;
      gap: 4.8mm;
    }
    .p11-dash-box {
      border: 1.2px dashed ${accent};
      color: ${charcoal};
      text-align: center;
      font-size: 9pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 1.2mm 2mm;
      margin-bottom: 2.4mm;
    }
    .p11-profile {
      font-size: 7.5pt;
      color: #374151;
      line-height: 1.42;
      text-align: left;
    }
    .p11-contact {
      display: flex;
      flex-direction: column;
      gap: 1.5mm;
      text-align: center;
      font-size: 7.8pt;
      font-weight: 600;
      color: #1f2937;
      word-break: break-word;
    }
    .p11-skill-list {
      display: flex;
      flex-direction: column;
      gap: 2.2mm;
    }
    .p11-skill-lbl {
      font-size: 7.5pt;
      font-weight: 700;
      text-transform: uppercase;
      text-align: center;
      color: #374151;
      margin-bottom: 0.8mm;
    }
    .p11-track {
      height: 3mm;
      border-radius: 999px;
      background: #d4d4d8;
      overflow: hidden;
    }
    .p11-track span {
      display: block;
      height: 100%;
      border-radius: 999px;
      background: ${accent};
    }
    .p11-social {
      display: flex;
      flex-direction: column;
      gap: 1.4mm;
      text-align: center;
      font-size: 7.2pt;
      color: #374151;
      word-break: break-word;
    }
    .p11-main {
      padding: 7mm 8mm 7mm 7mm;
      display: flex;
      flex-direction: column;
      gap: 5mm;
    }
    .p11-h2-box {
      display: inline-flex;
      align-items: center;
      gap: 2mm;
      background: ${charcoal};
      color: #fff;
      font-size: 9.2pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 1.7mm 6mm;
      margin: 0 auto 3.5mm auto;
    }
    .p11-sec {
      display: flex;
      flex-direction: column;
    }
    .p11-row {
      display: grid;
      grid-template-columns: 33% 67%;
      gap: 3.5mm;
      margin-bottom: 2.8mm;
    }
    .p11-row:last-child { margin-bottom: 0; }
    .p11-row-left {
      display: flex;
      align-items: flex-start;
      gap: 1.6mm;
    }
    .p11-chev {
      font-size: 7.5pt;
      color: ${accent};
      margin-top: 0.4mm;
    }
    .p11-date {
      font-size: 7.9pt;
      font-weight: 700;
      color: #1f2937;
    }
    .p11-org {
      font-size: 6.9pt;
      font-weight: 600;
      text-transform: uppercase;
      color: #6b7280;
    }
    .p11-row-right h3 {
      font-size: 8.6pt;
      font-weight: 700;
      text-transform: uppercase;
      color: #111827;
      margin-bottom: 0.6mm;
    }
    .p11-desc {
      font-size: 7.6pt;
      color: #4b5563;
      line-height: 1.4;
    }
    .p11-lang-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 3mm;
    }
    .p11-lang-pill {
      background: ${accent};
      color: #fff;
      border-radius: 999px;
      display: flex;
      align-items: center;
      gap: 2mm;
      padding: 0.9mm 3mm 0.9mm 1mm;
    }
    .p11-lang-lvl {
      width: 5.8mm;
      height: 5.8mm;
      border-radius: 50%;
      background: #fff;
      color: ${accent};
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 6.8pt;
      font-weight: 800;
      flex-shrink: 0;
    }
    .p11-lang-name {
      font-size: 7.7pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
  `;

  const content = `
    <header class="p11-banner">
      <div class="p11-photo-wrap">${avatarHtml}</div>
      <div class="p11-marquee">
        <h1 class="p11-name">${escapeHtml(nameText)}</h1>
        ${info.jobTitle ? `<div class="p11-role-ribbon">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
    </header>
    <div class="p11-body">
      <aside class="p11-sidebar">
        ${data.summary
          ? `<section>
              <div class="p11-dash-box">Profile</div>
              <p class="p11-profile">${escapeHtml(data.summary)}</p>
            </section>`
          : ""}
        <section>
          <div class="p11-dash-box">Contact</div>
          <div class="p11-contact">
            ${info.phone ? `<div>${escapeHtml(info.phone)}</div>` : ""}
            ${info.email ? `<div>${escapeHtml(info.email)}</div>` : ""}
            ${info.address ? `<div>${escapeHtml(info.address)}</div>` : ""}
          </div>
        </section>
        ${skillBars
          ? `<section>
              <div class="p11-dash-box">Skills</div>
              <div class="p11-skill-list">${skillBars}</div>
            </section>`
          : ""}
        ${(info.links ?? []).length || (data.certifications ?? []).length
          ? `<section>
              <div class="p11-dash-box">${(info.links ?? []).length ? "Social" : "Certs"}</div>
              <div class="p11-social">${((info.links ?? []).length ? info.links ?? [] : data.certifications ?? []).slice(0, 4).map((l) => `<div>${escapeHtml(l)}</div>`).join("")}</div>
            </section>`
          : ""}
      </aside>
      <main class="p11-main">
        ${expHtml
          ? `<section class="p11-sec">
              <div class="p11-h2-box">• Work Experience •</div>
              ${expHtml}
            </section>`
          : ""}
        ${eduHtml
          ? `<section class="p11-sec">
              <div class="p11-h2-box">• Education •</div>
              ${eduHtml}
            </section>`
          : ""}
        ${projHtml
          ? `<section class="p11-sec">
              <div class="p11-h2-box">• Projects •</div>
              ${projHtml}
            </section>`
          : ""}
        ${langPills
          ? `<section class="p11-sec">
              <div class="p11-h2-box">• Languages •</div>
              <div class="p11-lang-grid">${langPills}</div>
            </section>`
          : ""}
      </main>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro11", css, content, options);
}
