import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 43 — Indigo Rail
 * Deep indigo right sidebar with square framed portrait and segmented skill
 * meters paired with a white left column anchored by a diamond timeline rail.
 */
export function renderPro43(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#1B223C";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const links = info.links ?? [];

  const nameParts = (info.name || "Your Name").trim().split(/\s+/).filter(Boolean);
  const initials = nameParts.length >= 2
    ? (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase()
    : (nameParts[0] ? nameParts[0].slice(0, 2).toUpperCase() : "CV");

  const photoHtml = info.photoUrl
    ? `<img class="p43-photo-img" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Portrait")}" />`
    : `<div class="p43-photo-mono">${escapeHtml(initials)}</div>`;

  const contactRows = [
    links[0] ? `<div class="p43-c-row"><span class="p43-c-lbl">Website:</span><span class="p43-c-val">${escapeHtml(links[0])}</span></div>` : "",
    info.phone ? `<div class="p43-c-row"><span class="p43-c-lbl">Mobile:</span><span class="p43-c-val">${escapeHtml(info.phone)}</span></div>` : "",
    info.email ? `<div class="p43-c-row"><span class="p43-c-lbl">Email:</span><span class="p43-c-val">${escapeHtml(info.email)}</span></div>` : "",
    info.address ? `<div class="p43-c-row"><span class="p43-c-lbl">Address:</span><span class="p43-c-val">${escapeHtml(info.address)}</span></div>` : "",
  ].filter(Boolean).join("");

  const expHtml = (data.experience ?? []).slice(0, 4).map((item) => `
    <article class="p43-entry">
      <div class="p43-entry-head">
        <strong>${escapeHtml(item.title)}</strong>
        ${item.duration ? `<span class="p43-pipe">|</span><span class="p43-date">${escapeHtml(item.duration)}</span>` : ""}
      </div>
      ${item.company ? `<div class="p43-sub">${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</div>` : ""}
      ${item.bullets?.length
        ? `<p class="p43-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>`
        : ""}
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).slice(0, 3).map((item) => `
    <article class="p43-edu-entry">
      <div class="p43-edu-line">
        <strong>${escapeHtml(item.degree)}</strong>
        ${item.year ? `<span class="p43-date"> ${escapeHtml(item.year)}</span>` : ""}
      </div>
      <div class="p43-sub">${escapeHtml(item.institution)}${item.grade ? ` — ${escapeHtml(item.grade)}` : ""}</div>
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).length
    ? `<section class="p43-sec">
        <div class="p43-sec-head"><span class="p43-diamond"></span><h2>Projects</h2></div>
        <div class="p43-sec-body">
          ${(data.projects ?? []).slice(0, 2).map((p) => `
            <article class="p43-entry">
              <div class="p43-entry-head">
                <strong>${escapeHtml(p.name)}</strong>
                ${p.link ? `<span class="p43-pipe">|</span><span class="p43-date">${escapeHtml(p.link)}</span>` : ""}
              </div>
              <p class="p43-desc">${escapeHtml(p.description)}</p>
              ${p.technologies?.length ? `<div class="p43-tech">${p.technologies.slice(0, 5).map(escapeHtml).join(" · ")}</div>` : ""}
            </article>
          `).join("")}
        </div>
      </section>`
    : "";

  const skillHtml = skills.slice(0, 9).map((s, idx) => {
    const level = Math.max(4, 10 - (idx % 4));
    const useOutline = idx === 3;
    const blocks = [];
    for (let i = 0; i < 10; i++) {
      blocks.push(`<span class="p43-blk${i < level ? " p43-blk--on" : ""}${useOutline ? " p43-blk--out" : ""}"></span>`);
    }
    return `
      <div class="p43-skill-row">
        <div class="p43-skill-name">${escapeHtml(s)}</div>
        <div class="p43-skill-meter">${blocks.join("")}</div>
      </div>
    `;
  }).join("");

  const langItems = (data.languages ?? []).slice(0, 4);
  const langHtml = langItems.length
    ? `<div class="p43-side-block">
        <div class="p43-side-pill">Languages</div>
        <div class="p43-lang-list">
          ${langItems.map((l) => `<div class="p43-lang-item">${escapeHtml(l)}</div>`).join("")}
        </div>
      </div>`
    : "";

  const certItems = (data.certifications ?? []).length ? data.certifications : (data.achievements ?? []);
  const certHtml = certItems.length
    ? `<div class="p43-side-block">
        <div class="p43-side-pill">${(data.certifications ?? []).length ? "Certifications" : "Awards"}</div>
        <ul class="p43-side-list">
          ${certItems.slice(0, 4).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
        </ul>
      </div>`
    : "";

  const css = `
    body.tpl-pro43 .page {
      display: grid;
      grid-template-columns: 1fr 62mm;
      background: #ffffff;
      color: #374151;
      font-size: 8.2pt;
      line-height: 1.42;
      min-height: 297mm;
    }
    .p43-main {
      padding: 13mm 10mm 11mm 15mm;
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .p43-rail {
      position: absolute;
      left: 8.5mm;
      top: 15mm;
      bottom: 12mm;
      width: 1px;
      background: ${accent};
      opacity: 0.55;
    }
    .p43-sec {
      position: relative;
    }
    .p43-sec-head {
      display: flex;
      align-items: center;
      position: relative;
      margin-bottom: 3.4mm;
    }
    .p43-diamond {
      position: absolute;
      left: -8.6mm;
      top: 50%;
      width: 4.2mm;
      height: 4.2mm;
      background: ${accent};
      transform: translateY(-50%) rotate(45deg);
    }
    .p43-sec-head h2 {
      background: ${accent};
      color: #ffffff;
      font-size: 9.8pt;
      font-weight: 500;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 1.5mm 4.5mm;
      width: 100%;
    }
    .p43-sec-body {
      padding-left: 0.8mm;
    }
    .p43-c-row {
      margin-bottom: 1.4mm;
      font-size: 8.3pt;
      line-height: 1.32;
    }
    .p43-c-lbl {
      display: block;
      font-weight: 700;
      color: #1f2937;
      font-size: 7.8pt;
    }
    .p43-c-val {
      color: #4b5563;
      word-break: break-word;
    }
    .p43-summary {
      margin-top: 3.5mm;
      font-size: 8pt;
      line-height: 1.46;
      color: #4b5563;
    }
    .p43-entry {
      margin-bottom: 3.8mm;
    }
    .p43-entry:last-child { margin-bottom: 0; }
    .p43-entry-head {
      font-size: 8.8pt;
      color: #111827;
      line-height: 1.3;
    }
    .p43-entry-head strong {
      font-weight: 700;
    }
    .p43-pipe {
      margin: 0 1.8mm;
      color: #9ca3af;
    }
    .p43-date {
      color: #4b5563;
      font-weight: 500;
      font-size: 8.1pt;
    }
    .p43-sub {
      font-size: 7.9pt;
      color: #6b7280;
      font-weight: 600;
      margin-top: 0.4mm;
    }
    .p43-desc {
      margin-top: 1.1mm;
      font-size: 7.9pt;
      color: #4b5563;
      line-height: 1.42;
    }
    .p43-tech {
      margin-top: 0.9mm;
      font-size: 7.4pt;
      font-weight: 600;
      color: ${accent};
    }
    .p43-edu-entry {
      margin-bottom: 2.6mm;
    }
    .p43-edu-entry:last-child { margin-bottom: 0; }
    .p43-edu-line {
      font-size: 8.4pt;
      color: #111827;
    }
    .p43-side {
      background: ${accent};
      color: #ffffff;
      padding: 13mm 7.5mm 10mm 7.5mm;
      display: flex;
      flex-direction: column;
      gap: 5.5mm;
    }
    .p43-photo-frame {
      width: 39mm;
      height: 44mm;
      border: 2.2px solid #ffffff;
      overflow: hidden;
      background: rgba(255,255,255,0.12);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .p43-photo-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .p43-photo-mono {
      font-size: 24pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: #ffffff;
    }
    .p43-id {
      margin-top: 1mm;
    }
    .p43-name {
      font-size: 16pt;
      font-weight: 400;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      line-height: 1.15;
      color: #ffffff;
    }
    .p43-role {
      font-size: 8pt;
      font-weight: 700;
      color: #e5e7eb;
      margin-top: 1.6mm;
      line-height: 1.3;
    }
    .p43-side-pill {
      background: #ffffff;
      color: ${accent};
      font-size: 9.2pt;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 1.4mm 3.5mm;
      margin-bottom: 3.5mm;
    }
    .p43-skill-row {
      margin-bottom: 3mm;
    }
    .p43-skill-name {
      font-size: 8pt;
      font-weight: 500;
      color: #f3f4f6;
      margin-bottom: 1.2mm;
    }
    .p43-skill-meter {
      display: grid;
      grid-template-columns: repeat(10, 1fr);
      gap: 1mm;
    }
    .p43-blk {
      height: 1.8mm;
      background: rgba(255,255,255,0.22);
    }
    .p43-blk--on {
      background: #ffffff;
    }
    .p43-blk--out {
      background: transparent;
      border: 1px solid #ffffff;
    }
    .p43-blk--out.p43-blk--on {
      background: #ffffff;
    }
    .p43-lang-list {
      display: flex;
      flex-direction: column;
      gap: 1.6mm;
      font-size: 8pt;
      color: #e5e7eb;
    }
    .p43-side-list {
      list-style: none;
      padding: 0;
      margin: 0;
      font-size: 7.7pt;
      color: #e5e7eb;
    }
    .p43-side-list li + li {
      margin-top: 1.6mm;
    }
  `;

  const content = `
    <main class="p43-main">
      <div class="p43-rail"></div>
      <section class="p43-sec">
        <div class="p43-sec-head"><span class="p43-diamond"></span><h2>Contact Details</h2></div>
        <div class="p43-sec-body">
          ${contactRows}
          ${data.summary ? `<p class="p43-summary">${escapeHtml(data.summary)}</p>` : ""}
        </div>
      </section>
      ${(data.experience ?? []).length ? `
        <section class="p43-sec">
          <div class="p43-sec-head"><span class="p43-diamond"></span><h2>Experience</h2></div>
          <div class="p43-sec-body">${expHtml}</div>
        </section>` : ""}
      ${projHtml}
      ${(data.education ?? []).length ? `
        <section class="p43-sec">
          <div class="p43-sec-head"><span class="p43-diamond"></span><h2>Education</h2></div>
          <div class="p43-sec-body">${eduHtml}</div>
        </section>` : ""}
    </main>
    <aside class="p43-side">
      <div class="p43-photo-frame">${photoHtml}</div>
      <div class="p43-id">
        <h1 class="p43-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p43-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      ${skills.length ? `
        <div class="p43-side-block">
          <div class="p43-side-pill">Skill</div>
          ${skillHtml}
        </div>` : ""}
      ${langHtml}
      ${certHtml}
    </aside>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro43", css, content, options);
}
