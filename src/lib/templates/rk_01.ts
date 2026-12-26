import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * RK 01 — Crimson Angle
 * Slanted black header, circular objective badge, gold-accented 2-col body,
 * and vibrant crimson-pink slanted footer band.
 */
export function renderRk01(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#E62A5D";
  const gold = "#E5B73B";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const links = info.links ?? [];

  const contactItems = [
    info.phone ? `<span><i class="rk01-dot">☎</i>${escapeHtml(info.phone)}</span>` : "",
    info.email ? `<span><i class="rk01-dot">✉</i>${escapeHtml(info.email)}</span>` : "",
    info.address ? `<span><i class="rk01-dot">⌂</i>${escapeHtml(info.address)}</span>` : "",
  ].filter(Boolean).join("");

  const expHtml = (data.experience ?? []).slice(0, 4).map((item) => `
    <article class="rk01-exp-item">
      <h3 class="rk01-gold">${escapeHtml(item.company || item.title)}</h3>
      <div class="rk01-role">${escapeHtml(item.title)}</div>
      <div class="rk01-duration">${escapeHtml(item.duration)}</div>
      ${item.bullets?.length
        ? `<p class="rk01-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>`
        : ""}
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).slice(0, 4).map((item) => `
    <article class="rk01-edu-item">
      <div class="rk01-big-year">${escapeHtml(item.year)}</div>
      <h3 class="rk01-gold">${escapeHtml(item.institution)}</h3>
      <div class="rk01-desc">${escapeHtml(item.degree)}${item.grade ? ` — ${escapeHtml(item.grade)}` : ""}</div>
    </article>
  `).join("");

  const skillBadges = skills.slice(0, 9).map((s) => `
    <span class="rk01-skill-pill">${escapeHtml(s)}</span>
  `).join("");

  const langItems = (data.languages ?? []).slice(0, 4);
  const langHtml = langItems.length
    ? langItems.map((lang, idx) => {
        const pct = Math.max(45, 92 - idx * 16);
        return `<div class="rk01-lang-row"><span>${escapeHtml(lang)}</span><div class="rk01-lang-track"><span style="width:${pct}%"></span></div></div>`;
      }).join("")
    : `<div class="rk01-foot-empty">English</div>`;

  const midItems = (data.hobbies?.length ? data.hobbies : data.achievements ?? data.certifications ?? []).slice(0, 4);
  const midTitle = data.hobbies?.length ? "Interests" : data.achievements?.length ? "Achievements" : "Certifications";
  const midHtml = midItems.length
    ? `<ul class="rk01-foot-list">${midItems.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>`
    : `<div class="rk01-foot-empty">${escapeHtml((data.projects ?? []).slice(0, 2).map((p) => p.name).join(" • ") || "Problem Solving • Learning")}</div>`;

  const projectsBlock = (data.projects ?? []).length
    ? `<section class="rk01-projects">
        <h2 class="rk01-h2">Projects</h2>
        <div class="rk01-proj-grid">
          ${(data.projects ?? []).slice(0, 2).map((p) => `
            <div>
              <strong class="rk01-gold">${escapeHtml(p.name)}</strong>
              <p class="rk01-desc">${escapeHtml(p.description)}</p>
            </div>
          `).join("")}
        </div>
      </section>`
    : "";

  const followHtml = links.length
    ? links.slice(0, 4).map((l) => `<div class="rk01-follow-row"><span class="rk01-follow-ico">↗</span><span>${escapeHtml(l)}</span></div>`).join("")
    : [info.email ? `<div class="rk01-follow-row"><span class="rk01-follow-ico">@</span><span>${escapeHtml(info.email)}</span></div>` : "", info.phone ? `<div class="rk01-follow-row"><span class="rk01-follow-ico">☎</span><span>${escapeHtml(info.phone)}</span></div>` : ""].filter(Boolean).join("");

  const css = `
    body.tpl-rk01 .page {
      display: flex;
      flex-direction: column;
      background: #fff;
      font-family: var(--rk-font);
      color: #343537;
    }
    .rk01-header {
      background: #0a0a0c;
      color: #fff;
      padding: 16mm 14mm 20mm 14mm;
      display: flex;
      justify-content: flex-end;
      clip-path: polygon(0 0, 100% 0, 100% 82%, 0 100%);
    }
    .rk01-head-inner {
      width: 62%;
    }
    .rk01-name {
      font-size: 27pt;
      font-weight: 800;
      letter-spacing: -0.01em;
      line-height: 1.08;
    }
    .rk01-title {
      font-size: 13pt;
      font-weight: 400;
      color: #e5e7eb;
      margin-top: 2mm;
    }
    .rk01-contact {
      display: flex;
      flex-wrap: wrap;
      gap: 2.5mm 5mm;
      margin-top: 4mm;
      font-size: 8.2pt;
      color: #d1d5db;
    }
    .rk01-contact span { display: inline-flex; align-items: center; gap: 1.6mm; }
    .rk01-dot {
      font-style: normal;
      display: inline-flex;
      width: 4.5mm;
      height: 4.5mm;
      border-radius: 50%;
      background: #fff;
      color: #0a0a0c;
      align-items: center;
      justify-content: center;
      font-size: 6.5pt;
    }
    .rk01-main {
      flex: 1;
      padding: 6mm 12mm 8mm 12mm;
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .rk01-top-grid {
      display: grid;
      grid-template-columns: 33% 1fr;
      gap: 8mm;
      padding-bottom: 6mm;
      border-bottom: 1px solid #d4d4d8;
    }
    .rk01-bottom-grid {
      display: grid;
      grid-template-columns: 33% 1fr;
      gap: 8mm;
    }
    .rk01-bottom-left {
      border-right: 1px solid #d4d4d8;
      padding-right: 6mm;
    }
    .rk01-h2 {
      font-size: 11.5pt;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: #5d585c;
      text-align: center;
      margin-bottom: 4mm;
    }
    .rk01-objective-circle {
      width: 100%;
      aspect-ratio: 1 / 1;
      border-radius: 50%;
      background: #ededee;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 7mm;
      text-align: center;
      font-size: 8.1pt;
      line-height: 1.45;
      color: #27272a;
    }
    .rk01-exp-grid, .rk01-edu-grid, .rk01-proj-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4.5mm 6mm;
    }
    .rk01-gold {
      color: ${gold};
      font-size: 12pt;
      font-weight: 700;
      line-height: 1.2;
    }
    .rk01-role {
      font-size: 10pt;
      font-weight: 700;
      color: #343537;
      margin-top: 1mm;
    }
    .rk01-duration {
      font-size: 8.5pt;
      font-weight: 600;
      color: #52525b;
      margin: 0.8mm 0 1.4mm 0;
    }
    .rk01-desc {
      font-size: 8pt;
      line-height: 1.42;
      color: #4b5563;
    }
    .rk01-big-year {
      font-size: 18pt;
      font-weight: 300;
      color: #b4b4b8;
      line-height: 1.05;
      margin-bottom: 1.2mm;
    }
    .rk01-skills-wrap {
      display: flex;
      flex-wrap: wrap;
      gap: 2mm;
      justify-content: center;
    }
    .rk01-skill-pill {
      padding: 1.4mm 2.8mm;
      border: 1.2px solid #d4d4d8;
      border-radius: 2mm;
      font-size: 7.8pt;
      font-weight: 600;
      color: #27272a;
      background: #fafafa;
    }
    .rk01-projects {
      padding-top: 4mm;
      border-top: 1px solid #e4e4e7;
    }
    .rk01-footer {
      background: ${accent};
      color: #fff;
      padding: 16mm 12mm 10mm 12mm;
      clip-path: polygon(0 18%, 100% 0, 100% 100%, 0 100%);
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 7mm;
      margin-top: auto;
    }
    .rk01-foot-h2 {
      font-size: 11pt;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      text-align: center;
      margin-bottom: 3.5mm;
      color: #fff;
    }
    .rk01-lang-row {
      display: grid;
      grid-template-columns: 20mm 1fr;
      align-items: center;
      gap: 2mm;
      font-size: 8.3pt;
      margin-bottom: 2.6mm;
    }
    .rk01-lang-track {
      height: 2.8mm;
      background: rgba(255,255,255,0.92);
      position: relative;
    }
    .rk01-lang-track span {
      position: absolute;
      inset: 0 auto 0 0;
      background: #9ca3af;
    }
    .rk01-foot-list {
      list-style: none;
      padding: 0;
      margin: 0;
      font-size: 8.3pt;
      text-align: center;
    }
    .rk01-foot-list li + li { margin-top: 1.5mm; }
    .rk01-foot-empty { font-size: 8.3pt; text-align: center; opacity: 0.92; }
    .rk01-follow-row {
      display: flex;
      align-items: center;
      gap: 2mm;
      font-size: 7.8pt;
      margin-bottom: 2mm;
      word-break: break-word;
    }
    .rk01-follow-ico {
      width: 4.5mm;
      height: 4.5mm;
      border-radius: 50%;
      background: rgba(255,255,255,0.28);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 6.8pt;
      flex-shrink: 0;
    }
  `;

  const content = `
    <header class="rk01-header">
      <div class="rk01-head-inner">
        <h1 class="rk01-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="rk01-title">${escapeHtml(info.jobTitle)}</div>` : ""}
        <div class="rk01-contact">${contactItems}</div>
      </div>
    </header>
    <main class="rk01-main">
      <div class="rk01-top-grid">
        <section>
          <h2 class="rk01-h2">Objective</h2>
          <div class="rk01-objective-circle">${escapeHtml(data.summary || "Results-driven professional seeking to contribute skills and grow within a collaborative team.")}</div>
        </section>
        <section>
          <h2 class="rk01-h2">Experiences</h2>
          <div class="rk01-exp-grid">${expHtml}</div>
        </section>
      </div>
      <div class="rk01-bottom-grid">
        <section class="rk01-bottom-left">
          <h2 class="rk01-h2">Skills</h2>
          <div class="rk01-skills-wrap">${skillBadges}</div>
        </section>
        <section>
          <h2 class="rk01-h2">Education</h2>
          <div class="rk01-edu-grid">${eduHtml}</div>
        </section>
      </div>
      ${projectsBlock}
    </main>
    <footer class="rk01-footer">
      <section>
        <h2 class="rk01-foot-h2">Language</h2>
        ${langHtml}
      </section>
      <section>
        <h2 class="rk01-foot-h2">${escapeHtml(midTitle)}</h2>
        ${midHtml}
      </section>
      <section>
        <h2 class="rk01-foot-h2">Follow Me</h2>
        ${followHtml}
      </section>
    </footer>
  `;

  return renderDocument(info.name || "Resume", "tpl-rk01", css, content, options);
}
