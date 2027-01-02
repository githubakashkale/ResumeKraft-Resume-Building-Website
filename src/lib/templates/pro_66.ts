import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 66 — Blush Script
 * Romantic warm-blush body canvas beneath a crisp white header strip with
 * square photo, italic rose-taupe serif script headings, crisp white vertical
 * column divider, and 5-dot skill/language rating meters.
 */
export function renderPro66(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#B99988";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const experience = data.experience ?? [];
  const education = data.education ?? [];
  const projects = data.projects ?? [];
  const languages = data.languages ?? [];
  const certifications = data.certifications ?? [];

  const initials =
    (info.name || "YN")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase() || "YN";

  const photoHtml = info.photoUrl
    ? `<img class="p66-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Profile")}" />`
    : `<div class="p66-photo p66-photo--monogram">${escapeHtml(initials)}</div>`;

  const dotsFor = (filled: number) => {
    const out = [];
    for (let i = 0; i < 5; i += 1) {
      out.push(`<span class="p66-dot${i < filled ? " p66-dot--on" : ""}"></span>`);
    }
    return `<span class="p66-dots">${out.join("")}</span>`;
  };

  const expHtml = experience
    .slice(0, 3)
    .map(
      (item) => `
      <article class="p66-item">
        <div class="p66-item-head">${escapeHtml(item.title)} <span class="p66-slash">///</span> ${escapeHtml(item.duration)}</div>
        <div class="p66-item-sub">${escapeHtml(item.company)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</div>
        ${
          item.bullets?.length
            ? `<p class="p66-item-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>`
            : ""
        }
      </article>`
    )
    .join("");

  const eduHtml = education
    .slice(0, 3)
    .map(
      (item) => `
      <article class="p66-item">
        <div class="p66-item-head">${escapeHtml(item.degree)} <span class="p66-slash">///</span> ${escapeHtml(item.year)}</div>
        <div class="p66-item-desc">${escapeHtml(item.institution)}${item.grade ? ` — ${escapeHtml(item.grade)}` : ""}</div>
      </article>`
    )
    .join("");

  const projHtml = projects.length
    ? `<section class="p66-sec">
        <h2 class="p66-script-h2">Projects</h2>
        ${projects
          .slice(0, 2)
          .map(
            (p) => `
          <article class="p66-item">
            <div class="p66-item-head">${escapeHtml(p.name)}${p.technologies?.length ? ` <span class="p66-slash">///</span> ${escapeHtml(p.technologies.slice(0, 2).join(", "))}` : ""}</div>
            <p class="p66-item-desc">${escapeHtml(p.description)}</p>
          </article>`
          )
          .join("")}
      </section>`
    : "";

  const skillsHtml = skills
    .slice(0, 7)
    .map((s, idx) => {
      const level = idx < 2 ? 5 : idx < 5 ? 4 : 3;
      return `<div class="p66-meter-row"><span class="p66-meter-label">${escapeHtml(s)}</span>${dotsFor(level)}</div>`;
    })
    .join("");

  const langsHtml = languages
    .slice(0, 4)
    .map((l, idx) => {
      const level = idx === 0 ? 5 : idx === 1 ? 4 : 3;
      return `<div class="p66-meter-row"><span class="p66-meter-label">${escapeHtml(l)}</span>${dotsFor(level)}</div>`;
    })
    .join("");

  const certsHtml = certifications.length
    ? `<section class="p66-sec">
        <h2 class="p66-script-h2">Awards</h2>
        <ul class="p66-cert-list">${certifications.slice(0, 3).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>
      </section>`
    : "";

  const css = `
    body.tpl-pro66 .page {
      background: #ffffff;
      color: #544e4a;
      font-family: var(--rk-font);
      font-size: 8pt;
      line-height: 1.5;
      display: flex;
      flex-direction: column;
      min-height: 297mm;
    }
    .p66-top {
      display: grid;
      grid-template-columns: 58mm 1fr;
      gap: 8mm;
      align-items: center;
      padding: 12mm 12mm 0 13mm;
      background: #ffffff;
    }
    .p66-photo {
      width: 54mm;
      height: 44mm;
      object-fit: cover;
      display: block;
      margin-bottom: -6mm;
      position: relative;
      z-index: 2;
    }
    .p66-photo--monogram {
      display: flex;
      align-items: center;
      justify-content: center;
      background: #fcebe2;
      background: color-mix(in srgb, ${accent} 24%, #ffffff);
      color: ${accent};
      font-family: Georgia, "Times New Roman", serif;
      font-style: italic;
      font-size: 28pt;
      font-weight: 700;
    }
    .p66-name-box {
      text-align: center;
      padding-bottom: 5mm;
    }
    .p66-name {
      font-family: Georgia, "Times New Roman", serif;
      font-style: italic;
      font-size: 31pt;
      font-weight: 700;
      color: ${accent};
      line-height: 1.05;
    }
    .p66-job {
      font-size: 8pt;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #8c827b;
      margin-top: 1.5mm;
    }
    .p66-contact {
      margin-top: 3mm;
      font-size: 8pt;
      color: #8c827b;
      line-height: 1.65;
    }
    .p66-canvas {
      flex: 1;
      background: #fcede5;
      background: color-mix(in srgb, ${accent} 16%, #ffffff);
      padding: 15mm 11mm 11mm 12mm;
      display: grid;
      grid-template-columns: 1.35fr 1fr;
      gap: 0;
    }
    .p66-left {
      padding-right: 8mm;
      border-right: 1.5px solid #ffffff;
      display: flex;
      flex-direction: column;
      gap: 7mm;
    }
    .p66-right {
      padding-left: 8mm;
      display: flex;
      flex-direction: column;
      gap: 7mm;
    }
    .p66-sec {
      display: flex;
      flex-direction: column;
      gap: 3.4mm;
    }
    .p66-script-h2 {
      font-family: Georgia, "Times New Roman", serif;
      font-style: italic;
      font-size: 20pt;
      font-weight: 700;
      color: ${accent};
      line-height: 1.1;
    }
    .p66-right .p66-script-h2 {
      text-align: center;
    }
    .p66-item + .p66-item {
      margin-top: 1.6mm;
    }
    .p66-item-head {
      font-size: 9.6pt;
      font-weight: 500;
      color: #5c544e;
    }
    .p66-slash {
      color: ${accent};
      font-weight: 700;
      padding: 0 1mm;
    }
    .p66-item-sub {
      font-size: 7.7pt;
      color: #7d746d;
      font-style: italic;
      margin-top: 0.4mm;
    }
    .p66-item-desc {
      font-size: 7.9pt;
      color: #635b55;
      margin-top: 1mm;
      line-height: 1.48;
    }
    .p66-summary {
      font-size: 7.9pt;
      color: #635b55;
      line-height: 1.56;
    }
    .p66-meter-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 3mm;
      padding: 0.6mm 0;
    }
    .p66-meter-label {
      font-size: 8.1pt;
      color: #5c544e;
    }
    .p66-dots {
      display: inline-flex;
      gap: 1.2mm;
      flex-shrink: 0;
    }
    .p66-dot {
      width: 3.1mm;
      height: 3.1mm;
      border-radius: 50%;
      background: #d8d2ce;
    }
    .p66-dot--on {
      background: #7f7975;
      background: color-mix(in srgb, ${accent} 65%, #525252);
    }
    .p66-cert-list {
      margin: 0;
      padding-left: 4mm;
      font-size: 7.8pt;
      color: #5c544e;
    }
    .p66-cert-list li + li { margin-top: 1.2mm; }
  `;

  const content = `
    <header class="p66-top">
      ${photoHtml}
      <div class="p66-name-box">
        <h1 class="p66-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p66-job">${escapeHtml(info.jobTitle)}</div>` : ""}
        <div class="p66-contact">
          ${info.address ? `<div>${escapeHtml(info.address)}</div>` : ""}
          ${info.email || info.phone ? `<div>${[info.email, info.phone].filter(Boolean).map(escapeHtml).join("  ·  ")}</div>` : ""}
        </div>
      </div>
    </header>
    <div class="p66-canvas">
      <main class="p66-left">
        ${expHtml ? `<section class="p66-sec"><h2 class="p66-script-h2">Work Experience</h2>${expHtml}</section>` : ""}
        ${eduHtml ? `<section class="p66-sec"><h2 class="p66-script-h2">Education</h2>${eduHtml}</section>` : ""}
        ${projHtml}
      </main>
      <aside class="p66-right">
        ${data.summary ? `<section class="p66-sec"><h2 class="p66-script-h2">Profile</h2><p class="p66-summary">${escapeHtml(data.summary)}</p></section>` : ""}
        ${skillsHtml ? `<section class="p66-sec"><h2 class="p66-script-h2">Skills</h2><div>${skillsHtml}</div></section>` : ""}
        ${langsHtml ? `<section class="p66-sec"><h2 class="p66-script-h2">Languages</h2><div>${langsHtml}</div></section>` : ""}
        ${certsHtml}
      </aside>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro66", css, content, options);
}
