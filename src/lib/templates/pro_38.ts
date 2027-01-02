import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 38 — Crimson Facet
 * Bold angled brick-crimson banner with circular portrait and stacked contact icons,
 * overlapping dark charcoal profile block, dual light-gray bordered cards, and rounded
 * crimson software skill pills.
 */
export function renderPro38(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#C93B43";
  const charcoal = "#26272a";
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
    ? `<img class="p38-avatar-img" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p38-avatar-mono">${escapeHtml(initials)}</div>`;

  const expList = data.experience ?? [];
  const eduList = data.education ?? [];
  const projList = data.projects ?? [];
  const certList = data.certifications ?? [];
  const achList = data.achievements ?? [];
  const langList = data.languages ?? [];
  const hobbyList = data.hobbies ?? [];

  const expHtml = expList.slice(0, 3).map((item) => `
    <article class="p38-entry">
      <div class="p38-entry-head"><strong>${escapeHtml(item.company)} | ${escapeHtml(item.title)}</strong><span>${escapeHtml(item.duration)}</span></div>
      ${item.bullets?.length
        ? `<p class="p38-desc">${item.bullets.slice(0, 2).map(escapeHtml).join(" ")}</p>`
        : ""}
    </article>
  `).join("");

  const eduHtml = eduList.slice(0, 2).map((item) => `
    <article class="p38-entry">
      <div class="p38-entry-head"><strong>${escapeHtml(item.institution)} | ${escapeHtml(item.degree)}</strong><span>${escapeHtml(item.year)}</span></div>
      ${item.grade ? `<p class="p38-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const barSkills = skills.slice(0, 5).map((skill, idx) => {
    const pct = Math.max(50, 92 - idx * 8);
    return `<div class="p38-sbar">
      <span class="p38-sbar-lbl">${escapeHtml(skill)}</span>
      <div class="p38-sbar-track"><span style="width:${pct}%"></span></div>
    </div>`;
  }).join("");

  const extraLeft = projList.length
    ? projList.slice(0, 2).map((p) => `<div class="p38-mini-block"><strong>${escapeHtml(p.name)}</strong><p class="p38-desc">${escapeHtml(p.description)}</p></div>`).join("")
    : (langList.length ? `<div class="p38-desc">${langList.map(escapeHtml).join(" · ")}</div>` : "");

  const certs = certList.concat(achList).slice(0, 3).map((c) => `<div class="p38-desc">• ${escapeHtml(c)}</div>`).join("");

  const footChips = (hobbyList.length ? hobbyList : langList).slice(0, 4);
  const footGlyphs = ["◈", "◉", "★", "✦"];

  const css = `
    body.tpl-pro38 .page {
      background:
        linear-gradient(166deg, ${accent} 0%, ${accent} 44%, #d3d5d8 44.2%, #d3d5d8 100%);
      color: #2f333a;
      font-family: var(--rk-font);
      display: flex;
      flex-direction: column;
      padding: 8mm 10mm 8mm;
    }
    .p38-hero {
      display: flex;
      align-items: center;
      gap: 8mm;
      padding: 2mm 4mm 6mm 6mm;
      color: #ffffff;
    }
    .p38-avatar-ring {
      width: 30mm;
      height: 30mm;
      border-radius: 50%;
      border: 2pt solid #ffffff;
      overflow: hidden;
      flex-shrink: 0;
      background: rgba(255,255,255,0.2);
    }
    .p38-avatar-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      filter: grayscale(100%);
    }
    .p38-avatar-mono {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18pt;
      font-weight: 800;
      color: #ffffff;
    }
    .p38-name {
      font-size: 20pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #ffffff;
      line-height: 1.1;
    }
    .p38-role {
      font-size: 8.6pt;
      font-weight: 600;
      color: rgba(255,255,255,0.92);
      margin-top: 1mm;
    }
    .p38-contact-stack {
      margin-top: 2.5mm;
      display: flex;
      flex-direction: column;
      gap: 1.4mm;
    }
    .p38-c-row {
      display: flex;
      align-items: center;
      gap: 2.4mm;
      font-size: 7.5pt;
      color: rgba(255,255,255,0.95);
    }
    .p38-c-ico {
      width: 4.8mm;
      height: 4.8mm;
      border-radius: 50%;
      border: 0.9pt solid #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 6.5pt;
      flex-shrink: 0;
    }
    .p38-grid {
      flex: 1;
      display: grid;
      grid-template-columns: 0.94fr 1.06fr;
      gap: 3mm;
      align-items: stretch;
    }
    .p38-card-l {
      border: 1pt solid ${charcoal};
      background: #dcdfe3;
      display: flex;
      flex-direction: column;
    }
    .p38-profile-box {
      background: ${charcoal};
      color: #e5e7eb;
      padding: 4.5mm 5mm 5mm;
    }
    .p38-profile-h2 {
      font-size: 12pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #ffffff;
      margin-bottom: 2.5mm;
    }
    .p38-profile-p {
      font-size: 7.7pt;
      line-height: 1.5;
      color: #d1d5db;
    }
    .p38-l-inner {
      padding: 4.5mm 5mm;
      display: flex;
      flex-direction: column;
      gap: 5mm;
      flex: 1;
    }
    .p38-card-r {
      border: 1pt solid #6b7280;
      background: #e9ebee;
      padding: 5mm 5.5mm;
      display: flex;
      flex-direction: column;
      gap: 5mm;
    }
    .p38-h2 {
      display: flex;
      align-items: center;
      gap: 2.4mm;
      font-size: 9.6pt;
      font-weight: 800;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: ${accent};
      margin-bottom: 2.8mm;
    }
    .p38-badge {
      width: 6.8mm;
      height: 6.8mm;
      border-radius: 50%;
      background: ${charcoal};
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 8pt;
      flex-shrink: 0;
    }
    .p38-entry {
      margin-bottom: 3.2mm;
    }
    .p38-entry:last-child { margin-bottom: 0; }
    .p38-entry-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 2.5mm;
      font-size: 7.8pt;
      color: #111827;
      margin-bottom: 0.8mm;
    }
    .p38-entry-head span {
      font-size: 7.2pt;
      font-weight: 700;
      color: #374151;
      white-space: nowrap;
    }
    .p38-desc {
      font-size: 7.45pt;
      line-height: 1.46;
      color: #3f444c;
      margin-bottom: 1mm;
    }
    .p38-mini-block {
      margin-bottom: 2.2mm;
      font-size: 7.6pt;
    }
    .p38-mini-block strong {
      display: block;
      color: #111827;
      margin-bottom: 0.5mm;
    }
    .p38-sbar {
      display: grid;
      grid-template-columns: 24mm 1fr;
      align-items: center;
      gap: 2.5mm;
      margin-bottom: 2.6mm;
    }
    .p38-sbar-lbl {
      font-size: 7.5pt;
      font-weight: 600;
      color: #2f333a;
    }
    .p38-sbar-track {
      height: 2.4mm;
      background: #c8cbd0;
      border-radius: 999px;
      overflow: hidden;
    }
    .p38-sbar-track span {
      display: block;
      height: 100%;
      background: ${accent};
      border-radius: 999px;
    }
    .p38-hobbies {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 2mm;
    }
    .p38-h-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 1mm;
      font-size: 7pt;
      font-weight: 700;
      color: #1f2937;
    }
    .p38-h-ico {
      font-size: 13pt;
      color: ${charcoal};
    }
  `;

  const content = `
    <header class="p38-hero">
      <div class="p38-avatar-ring">${avatarHtml}</div>
      <div>
        <h1 class="p38-name">${escapeHtml(nameText)}</h1>
        ${info.jobTitle ? `<div class="p38-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        <div class="p38-contact-stack">
          ${info.phone ? `<div class="p38-c-row"><span class="p38-c-ico">☎</span><span>Phone: ${escapeHtml(info.phone)}</span></div>` : ""}
          ${info.email ? `<div class="p38-c-row"><span class="p38-c-ico">✉</span><span>E-mail: ${escapeHtml(info.email)}</span></div>` : ""}
          ${info.address ? `<div class="p38-c-row"><span class="p38-c-ico">⌖</span><span>Address: ${escapeHtml(info.address)}</span></div>` : ""}
        </div>
      </div>
    </header>
    <div class="p38-grid">
      <aside class="p38-card-l">
        <div class="p38-profile-box">
          <h2 class="p38-profile-h2">Profile</h2>
          ${data.summary ? `<p class="p38-profile-p">${escapeHtml(data.summary)}</p>` : ""}
        </div>
        <div class="p38-l-inner">
          ${expHtml ? `
            <section>
              <h2 class="p38-h2"><span class="p38-badge">■</span>Work Experience</h2>
              ${expHtml}
            </section>` : ""}
          ${extraLeft ? `
            <section>
              <h2 class="p38-h2"><span class="p38-badge">★</span>${projList.length ? "Key Projects" : "Languages"}</h2>
              ${extraLeft}
            </section>` : ""}
        </div>
      </aside>
      <main class="p38-card-r">
        ${eduHtml ? `
          <section>
            <h2 class="p38-h2"><span class="p38-badge">▲</span>Education</h2>
            ${eduHtml}
          </section>` : ""}
        ${certs ? `
          <section>
            <h2 class="p38-h2"><span class="p38-badge">✦</span>Awards &amp; Certificates</h2>
            ${certs}
          </section>` : ""}
        ${barSkills ? `
          <section>
            <h2 class="p38-h2"><span class="p38-badge">≡</span>Software &amp; Skills</h2>
            ${barSkills}
          </section>` : ""}
        ${footChips.length ? `
          <section style="margin-top:auto;">
            <h2 class="p38-h2"><span class="p38-badge">◈</span>${hobbyList.length ? "Hobbies" : "Languages"}</h2>
            <div class="p38-hobbies">
              ${footChips.map((item, idx) => `<div class="p38-h-item"><span class="p38-h-ico">${footGlyphs[idx % footGlyphs.length]}</span><span>${escapeHtml(item)}</span></div>`).join("")}
            </div>
          </section>` : ""}
      </main>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro38", css, content, options);
}
