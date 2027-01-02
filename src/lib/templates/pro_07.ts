import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 07 — Graphite Folio
 * Asymmetric warm-grey right sidebar with circular photo and centered summary,
 * paired with a left timeline-rail layout using minus node markers.
 */
export function renderPro07(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#333333";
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
    ? `<img class="p07-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p07-photo p07-monogram">${escapeHtml(initials)}</div>`;

  const eduHtml = (data.education ?? []).slice(0, 3).map((item) => `
    <article class="p07-tl-item">
      <span class="p07-tl-node">−</span>
      <div class="p07-tl-body">
        <div class="p07-tl-date">${escapeHtml(item.year)}</div>
        <div class="p07-tl-org">${escapeHtml(item.institution)}</div>
        <div class="p07-tl-title">${escapeHtml(item.degree)}</div>
        ${item.grade ? `<p class="p07-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
      </div>
    </article>
  `).join("");

  const expHtml = (data.experience ?? []).slice(0, 3).map((item) => `
    <article class="p07-tl-item p07-exp-grid">
      <span class="p07-tl-node">−</span>
      <div class="p07-exp-left">
        <div class="p07-tl-date">${escapeHtml(item.duration)}</div>
        <div class="p07-tl-org">${escapeHtml(item.company)}</div>
        ${item.location ? `<div class="p07-loc">${escapeHtml(item.location)}</div>` : ""}
      </div>
      <div class="p07-exp-right">
        <div class="p07-tl-title">${escapeHtml(item.title)}</div>
        ${item.bullets?.length
          ? `<p class="p07-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>`
          : ""}
      </div>
    </article>
  `).join("");

  const skillBars = skills.slice(0, 5).map((s, idx) => {
    const pct = Math.max(48, 86 - idx * 8);
    return `<div class="p07-skill-row"><div class="p07-skill-lbl">${escapeHtml(s)}</div><div class="p07-track"><span style="width:${pct}%"></span></div></div>`;
  }).join("");

  const awards = [...(data.achievements ?? []), ...(data.certifications ?? [])].slice(0, 3);
  const awardHtml = awards.map((a) => `
    <article class="p07-tl-item">
      <span class="p07-tl-node">−</span>
      <div class="p07-tl-body">
        <div class="p07-tl-title">${escapeHtml(a)}</div>
      </div>
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).slice(0, 2).map((p) => `
    <div class="p07-side-item">
      <div class="p07-side-sub">${escapeHtml(p.name)}</div>
      <p class="p07-side-desc">${escapeHtml(p.description)}</p>
    </div>
  `).join("");

  const css = `
    body.tpl-pro07 .page {
      display: grid;
      grid-template-columns: 65% 35%;
      background: #fff;
      font-family: var(--rk-font);
      color: #2b2b2b;
      font-size: 8pt;
      line-height: 1.42;
    }
    .p07-main {
      padding: 10mm 8mm 9mm 9mm;
      display: flex;
      flex-direction: column;
      gap: 4.8mm;
    }
    .p07-h2 {
      font-size: 11pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: ${accent};
      border-bottom: 1.2px solid #d1d5db;
      padding-bottom: 1.4mm;
      margin-bottom: 2.6mm;
    }
    .p07-who {
      font-size: 7.9pt;
      color: #4b5563;
      line-height: 1.45;
    }
    .p07-tl {
      position: relative;
      padding-left: 5.5mm;
      border-left: 1.2px solid ${accent};
      margin-left: 2mm;
      display: flex;
      flex-direction: column;
      gap: 3mm;
    }
    .p07-tl-item {
      position: relative;
    }
    .p07-tl-node {
      position: absolute;
      left: -7.6mm;
      top: 0.5mm;
      width: 4mm;
      height: 4mm;
      border-radius: 50%;
      background: ${accent};
      color: #fff;
      font-size: 9pt;
      font-weight: 700;
      line-height: 3.6mm;
      text-align: center;
    }
    .p07-exp-grid {
      display: grid;
      grid-template-columns: 32% 68%;
      gap: 3.5mm;
    }
    .p07-tl-date {
      font-size: 7.7pt;
      font-weight: 700;
      color: #374151;
    }
    .p07-tl-org {
      font-size: 7.9pt;
      font-weight: 600;
      color: #1f2937;
    }
    .p07-loc {
      font-size: 7.3pt;
      color: #6b7280;
    }
    .p07-tl-title {
      font-size: 8.2pt;
      font-weight: 700;
      color: #111827;
      margin-bottom: 0.6mm;
    }
    .p07-desc {
      font-size: 7.7pt;
      color: #4b5563;
      line-height: 1.4;
    }
    .p07-qual-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2mm 6mm;
      margin-bottom: 2.5mm;
    }
    .p07-qual-lbl {
      font-size: 7.8pt;
      font-weight: 700;
      color: #1f2937;
    }
    .p07-qual-val {
      font-size: 7.6pt;
      color: #4b5563;
    }
    .p07-skill-list {
      display: flex;
      flex-direction: column;
      gap: 2mm;
    }
    .p07-skill-lbl {
      font-size: 7.7pt;
      font-weight: 700;
      color: #1f2937;
      margin-bottom: 0.8mm;
    }
    .p07-track {
      height: 2.6mm;
      background: #e5e7eb;
      position: relative;
    }
    .p07-track span {
      position: absolute;
      inset: 0 auto 0 0;
      background: #757575;
    }
    .p07-sidebar {
      background: #efefef;
      padding: 10mm 7mm 9mm 7mm;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 4.5mm;
    }
    .p07-photo {
      width: 42mm;
      height: 42mm;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid ${accent};
      display: block;
    }
    .p07-monogram {
      background: #757575;
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24pt;
      font-weight: 700;
    }
    .p07-divider-bar {
      width: 1mm;
      height: 7mm;
      background: #111827;
      margin: -2mm auto 0 auto;
    }
    .p07-name {
      font-size: 18pt;
      font-weight: 700;
      color: #111827;
      line-height: 1.15;
    }
    .p07-role {
      font-size: 8.6pt;
      font-weight: 600;
      color: #555;
      margin-top: 0.8mm;
    }
    .p07-contact {
      display: flex;
      flex-direction: column;
      gap: 1.6mm;
      font-size: 8pt;
      font-weight: 600;
      color: #1f2937;
      word-break: break-word;
    }
    .p07-side-sec {
      width: 100%;
      border-top: 1px solid #d1d5db;
      padding-top: 4mm;
      display: flex;
      flex-direction: column;
      gap: 2.8mm;
    }
    .p07-side-h2 {
      font-size: 10pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #111827;
    }
    .p07-side-sub {
      font-size: 7.9pt;
      font-weight: 700;
      text-transform: uppercase;
      color: #374151;
      margin-bottom: 0.8mm;
    }
    .p07-side-desc {
      font-size: 7.7pt;
      color: #4b5563;
      line-height: 1.42;
    }
    .p07-side-item + .p07-side-item { margin-top: 2mm; }
  `;

  const content = `
    <main class="p07-main">
      ${data.summary
        ? `<section>
            <h2 class="p07-h2">Who Am I</h2>
            <p class="p07-who">${escapeHtml(data.summary)}</p>
          </section>`
        : ""}
      ${eduHtml
        ? `<section>
            <h2 class="p07-h2">Education</h2>
            <div class="p07-tl">${eduHtml}</div>
          </section>`
        : ""}
      ${expHtml
        ? `<section>
            <h2 class="p07-h2">Experience</h2>
            <div class="p07-tl">${expHtml}</div>
          </section>`
        : ""}
      ${skillBars || (data.languages ?? []).length
        ? `<section>
            <h2 class="p07-h2">Personal Qualities</h2>
            ${(data.languages ?? []).length
              ? `<div class="p07-qual-grid">
                  <div>
                    <div class="p07-qual-lbl">Languages</div>
                    <div class="p07-qual-val">${(data.languages ?? []).slice(0, 4).map(escapeHtml).join(" · ")}</div>
                  </div>
                  ${skills.length ? `<div><div class="p07-qual-lbl">Core Focus</div><div class="p07-qual-val">${skills.slice(0, 3).map(escapeHtml).join(", ")}</div></div>` : ""}
                </div>`
              : ""}
            <div class="p07-skill-list">${skillBars}</div>
          </section>`
        : ""}
      ${awardHtml
        ? `<section>
            <h2 class="p07-h2">Recognition</h2>
            <div class="p07-tl">${awardHtml}</div>
          </section>`
        : ""}
    </main>
    <aside class="p07-sidebar">
      ${avatarHtml}
      <div class="p07-divider-bar"></div>
      <div>
        <h1 class="p07-name">${escapeHtml(nameText)}</h1>
        ${info.jobTitle ? `<div class="p07-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      <div class="p07-contact">
        ${info.phone ? `<div>${escapeHtml(info.phone)}</div>` : ""}
        ${info.email ? `<div>${escapeHtml(info.email)}</div>` : ""}
        ${info.address ? `<div>${escapeHtml(info.address)}</div>` : ""}
        ${(info.links ?? []).slice(0, 2).map((l) => `<div>${escapeHtml(l)}</div>`).join("")}
      </div>
      ${data.summary
        ? `<section class="p07-side-sec">
            <h2 class="p07-side-h2">Summary</h2>
            <p class="p07-side-desc">${escapeHtml(data.summary)}</p>
          </section>`
        : ""}
      ${projHtml
        ? `<section class="p07-side-sec">
            <h2 class="p07-side-h2">Key Projects</h2>
            ${projHtml}
          </section>`
        : ""}
      ${(data.hobbies ?? []).length
        ? `<section class="p07-side-sec">
            <h2 class="p07-side-h2">Interests</h2>
            <p class="p07-side-desc">${(data.hobbies ?? []).slice(0, 5).map(escapeHtml).join(" · ")}</p>
          </section>`
        : ""}
    </aside>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro07", css, content, options);
}
