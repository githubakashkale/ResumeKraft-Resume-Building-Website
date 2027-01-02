import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 13 — Cerulean Metrics
 * Full-bleed soft-grey canvas featuring pill section tabs on a left rail,
 * 8-dot horizontal rating matrices, and circular percentage radial skill badges.
 */
export function renderPro13(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#5C93C4";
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
    ? `<img class="p13-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p13-photo p13-monogram">${escapeHtml(initials)}</div>`;

  const contactBits = [info.phone, info.email, info.address, ...(info.links ?? []).slice(0, 1)]
    .filter(Boolean)
    .map((item) => `<span class="p13-cpill">${escapeHtml(item)}</span>`)
    .join("");

  const eduHtml = (data.education ?? []).slice(0, 3).map((item) => `
    <article class="p13-entry">
      <h3>${escapeHtml(item.year)} | ${escapeHtml(item.institution)} | ${escapeHtml(item.degree)}</h3>
      ${item.grade ? `<p class="p13-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const expHtml = (data.experience ?? []).slice(0, 3).map((item) => `
    <article class="p13-entry">
      <h3>${escapeHtml(item.duration)} | ${escapeHtml(item.company)} | ${escapeHtml(item.title)}</h3>
      ${item.bullets?.length
        ? item.bullets.slice(0, 2).map((b) => `<p class="p13-desc">${escapeHtml(b)}</p>`).join("")
        : ""}
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).slice(0, 2).map((p) => `
    <article class="p13-entry">
      <h3>${escapeHtml(p.name)}${p.technologies?.length ? ` · ${p.technologies.slice(0, 3).map(escapeHtml).join(", ")}` : ""}</h3>
      <p class="p13-desc">${escapeHtml(p.description)}</p>
    </article>
  `).join("");

  const dotRows = skills.slice(0, 4).map((s, idx) => {
    const filled = Math.max(4, 7 - idx);
    const dots = [1, 2, 3, 4, 5, 6, 7, 8]
      .map((n) => `<span class="p13-dot${n <= filled ? " p13-dot--on" : ""}"></span>`)
      .join("");
    return `<div class="p13-dot-row"><span class="p13-dot-lbl">${escapeHtml(s)}</span><span class="p13-dots">${dots}</span></div>`;
  }).join("");

  const pctList = [90, 85, 80, 78, 75, 70];
  const circleSkills = skills.slice(0, 6).map((s, idx) => {
    const pct = pctList[idx % pctList.length];
    return `<div class="p13-ring-card">
      <div class="p13-ring" style="background:conic-gradient(${accent} ${pct}%, #cfd6de 0);">
        <span class="p13-ring-inner">${pct}%</span>
      </div>
      <div class="p13-ring-lbl">${escapeHtml(s)}</div>
    </div>`;
  }).join("");

  const css = `
    body.tpl-pro13 .page {
      background: #e9eaec;
      font-family: var(--rk-font);
      color: #374151;
      font-size: 8pt;
      line-height: 1.42;
      padding: 8mm 10mm 9mm 8mm;
      display: flex;
      flex-direction: column;
      gap: 4.8mm;
    }
    .p13-header {
      display: flex;
      align-items: center;
      gap: 6mm;
      padding-bottom: 4mm;
      border-bottom: 1.2px dashed #c4c8cf;
    }
    .p13-photo {
      width: 34mm;
      height: 34mm;
      border-radius: 50%;
      object-fit: cover;
      border: 3px solid #fff;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
      flex-shrink: 0;
      display: block;
    }
    .p13-monogram {
      background: ${accent};
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22pt;
      font-weight: 700;
    }
    .p13-id {
      flex: 1;
    }
    .p13-name {
      font-size: 21pt;
      font-weight: 800;
      color: #1f2937;
      letter-spacing: 0.03em;
      line-height: 1.1;
    }
    .p13-role {
      font-size: 9.2pt;
      font-weight: 700;
      color: ${accent};
      margin-top: 1mm;
    }
    .p13-contacts {
      display: flex;
      flex-wrap: wrap;
      gap: 1.8mm;
      margin-top: 2.8mm;
    }
    .p13-cpill {
      background: #fff;
      color: #374151;
      font-size: 7.4pt;
      font-weight: 600;
      padding: 0.9mm 2.8mm;
      border-radius: 999px;
      border: 1px solid #d5d9e0;
    }
    .p13-band {
      display: grid;
      grid-template-columns: 22% 78%;
      gap: 5mm;
      align-items: flex-start;
    }
    .p13-pill {
      background: ${accent};
      color: #fff;
      font-size: 8.6pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      text-align: center;
      padding: 1.8mm 3mm;
      border-radius: 999px;
    }
    .p13-band-body {
      display: flex;
      flex-direction: column;
      gap: 2.8mm;
    }
    .p13-entry {
      padding-bottom: 2.4mm;
      border-bottom: 1px dashed #c4c8cf;
    }
    .p13-entry:last-child {
      padding-bottom: 0;
      border-bottom: 0;
    }
    .p13-entry h3 {
      font-size: 8.3pt;
      font-weight: 700;
      color: #1f2937;
      margin-bottom: 0.7mm;
    }
    .p13-desc {
      font-size: 7.7pt;
      color: #4b5563;
      line-height: 1.4;
      margin-top: 0.6mm;
    }
    .p13-skills-split {
      display: grid;
      grid-template-columns: 48% 52%;
      gap: 5mm;
      align-items: center;
    }
    .p13-dot-list {
      display: flex;
      flex-direction: column;
      gap: 2.8mm;
    }
    .p13-dot-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 2mm;
    }
    .p13-dot-lbl {
      font-size: 7.3pt;
      font-weight: 700;
      text-transform: uppercase;
      color: #374151;
    }
    .p13-dots {
      display: inline-flex;
      gap: 1.1mm;
      flex-shrink: 0;
    }
    .p13-dot {
      width: 2.6mm;
      height: 2.6mm;
      border-radius: 50%;
      background: #c8d0da;
    }
    .p13-dot--on {
      background: ${accent};
    }
    .p13-ring-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 3mm 2mm;
      text-align: center;
    }
    .p13-ring-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1mm;
    }
    .p13-ring {
      width: 15mm;
      height: 15mm;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .p13-ring-inner {
      width: 11.4mm;
      height: 11.4mm;
      border-radius: 50%;
      background: ${accent};
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 7.2pt;
      font-weight: 700;
      border: 1.5px solid #e9eaec;
    }
    .p13-ring-lbl {
      font-size: 7pt;
      font-weight: 700;
      color: #374151;
    }
    .p13-extra-row {
      font-size: 7.7pt;
      color: #374151;
    }
  `;

  const content = `
    <header class="p13-header">
      ${avatarHtml}
      <div class="p13-id">
        <h1 class="p13-name">${escapeHtml(nameText)}</h1>
        ${info.jobTitle ? `<div class="p13-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        ${contactBits ? `<div class="p13-contacts">${contactBits}</div>` : ""}
      </div>
    </header>

    ${eduHtml
      ? `<section class="p13-band">
          <div class="p13-pill">Education</div>
          <div class="p13-band-body">${eduHtml}</div>
        </section>`
      : ""}

    ${expHtml
      ? `<section class="p13-band">
          <div class="p13-pill">Experience</div>
          <div class="p13-band-body">${expHtml}</div>
        </section>`
      : ""}

    ${projHtml
      ? `<section class="p13-band">
          <div class="p13-pill">Projects</div>
          <div class="p13-band-body">${projHtml}</div>
        </section>`
      : ""}

    ${dotRows || circleSkills
      ? `<section class="p13-band">
          <div class="p13-pill">Skills</div>
          <div class="p13-skills-split">
            <div class="p13-dot-list">${dotRows}</div>
            <div class="p13-ring-grid">${circleSkills}</div>
          </div>
        </section>`
      : ""}

    ${data.summary || (data.languages ?? []).length || (data.certifications ?? []).length
      ? `<section class="p13-band">
          <div class="p13-pill">Profile</div>
          <div class="p13-band-body">
            ${data.summary ? `<p class="p13-desc">${escapeHtml(data.summary)}</p>` : ""}
            ${(data.languages ?? []).length ? `<p class="p13-extra-row"><strong>Languages:</strong> ${(data.languages ?? []).slice(0, 5).map(escapeHtml).join(" · ")}</p>` : ""}
            ${(data.certifications ?? []).length ? `<p class="p13-extra-row"><strong>Certifications:</strong> ${(data.certifications ?? []).slice(0, 4).map(escapeHtml).join(" · ")}</p>` : ""}
          </div>
        </section>`
      : ""}
  `;

  return renderDocument(info.name || "Resume", "tpl-pro13", css, content, options);
}
