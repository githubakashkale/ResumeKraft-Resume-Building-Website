import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * RK 04 — Cobalt Timeline
 * Off-white main left column with cobalt circle-check timeline nodes;
 * right sidebar with soft-gray photo block and solid cobalt profile panel.
 */
export function renderRk04(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#1B6CA8";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data).slice(0, 7);

  const initials = (info.name || "YN")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="rk04-photo-img" />`
    : `<div class="rk04-photo-placeholder">${escapeHtml(initials)}</div>`;

  const expHtml = (data.experience ?? []).map((item) => `
    <article class="rk04-tl-item">
      <div class="rk04-tl-node">✓</div>
      <div class="rk04-tl-body">
        <h3 class="rk04-tl-title">${escapeHtml(item.title)}</h3>
        <div class="rk04-tl-sub"><strong>${escapeHtml(item.company)}</strong> / <span>${escapeHtml(item.duration)}</span></div>
        ${item.bullets?.length ? `<p class="rk04-tl-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>` : ""}
      </div>
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).map((item) => `
    <article class="rk04-edu-item">
      <div class="rk04-edu-title"><strong>${escapeHtml(item.institution)}</strong> / <span>${escapeHtml(item.year)}</span></div>
      <div class="rk04-tl-desc">${escapeHtml(item.degree)}${item.grade ? ` — Grade: ${escapeHtml(item.grade)}` : ""}</div>
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).length
    ? `<section class="rk04-section">
        <h2 class="rk04-h2">Projects</h2>
        ${(data.projects ?? []).slice(0, 3).map((p) => `
          <article class="rk04-edu-item">
            <div class="rk04-edu-title"><strong>${escapeHtml(p.name)}</strong>${p.technologies?.length ? ` / <span>${p.technologies.map(escapeHtml).join(", ")}</span>` : ""}</div>
            <div class="rk04-tl-desc">${escapeHtml(p.description)}</div>
          </article>
        `).join("")}
      </section>`
    : "";

  const interestsHtml = (data.hobbies?.length ? data.hobbies : data.certifications ?? []).slice(0, 5);

  const sideContact = [
    info.phone ? `<div class="rk04-contact-row"><span>☎</span><span>${escapeHtml(info.phone)}</span></div>` : "",
    info.address ? `<div class="rk04-contact-row"><span>⌂</span><span>${escapeHtml(info.address)}</span></div>` : "",
    info.email ? `<div class="rk04-contact-row"><span>✉</span><span>${escapeHtml(info.email)}</span></div>` : "",
    ...(info.links ?? []).slice(0, 2).map((l) => `<div class="rk04-contact-row"><span>↗</span><span>${escapeHtml(l)}</span></div>`),
  ].filter(Boolean).join("");

  const css = `
    body.tpl-rk04 .page {
      display: grid;
      grid-template-columns: 64% 36%;
      min-height: 297mm;
      background: #F6F1F5;
      font-family: var(--rk-font);
      color: #4b5563;
    }
    .rk04-main {
      padding: 12mm 10mm 10mm 11mm;
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .rk04-name {
      font-size: 22pt;
      font-weight: 500;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: #52525b;
    }
    .rk04-role {
      font-size: 11pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: ${accent};
      margin-top: 1mm;
      padding-bottom: 3mm;
      border-bottom: 0.7mm solid #52525b;
    }
    .rk04-h2 {
      font-size: 13pt;
      font-weight: 500;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: ${accent};
      padding-bottom: 1.5mm;
      border-bottom: 0.7mm solid #52525b;
      margin-bottom: 4mm;
    }
    .rk04-timeline {
      position: relative;
      padding-left: 14mm;
    }
    .rk04-timeline::before {
      content: "";
      position: absolute;
      left: 5mm;
      top: 2mm;
      bottom: 2mm;
      width: 0.4mm;
      background: #93c5fd;
    }
    .rk04-tl-item {
      position: relative;
      margin-bottom: 5.5mm;
    }
    .rk04-tl-node {
      position: absolute;
      left: -14mm;
      top: 0;
      width: 10mm;
      height: 10mm;
      border-radius: 50%;
      background: ${accent};
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11pt;
      font-weight: 700;
    }
    .rk04-tl-title {
      font-size: 10pt;
      font-weight: 700;
      text-transform: uppercase;
      color: ${accent};
    }
    .rk04-tl-sub {
      font-size: 8.6pt;
      color: #3f3f46;
      margin: 1mm 0;
    }
    .rk04-tl-sub span { color: #9ca3af; font-style: italic; }
    .rk04-tl-desc {
      font-size: 8pt;
      line-height: 1.48;
      color: #52525b;
    }
    .rk04-edu-item {
      padding-bottom: 3.2mm;
      margin-bottom: 3.2mm;
      border-bottom: 0.3mm solid #d1d5db;
    }
    .rk04-edu-title {
      font-size: 8.8pt;
      color: #18181b;
      margin-bottom: 1mm;
    }
    .rk04-edu-title span { color: #9ca3af; font-style: italic; }
    .rk04-interests {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 2mm 3mm;
    }
    .rk04-interest-chip {
      padding: 1.2mm 3mm;
      border: 0.4mm solid ${accent};
      border-radius: 999px;
      color: ${accent};
      font-size: 7.8pt;
      font-weight: 600;
    }
    .rk04-side {
      display: flex;
      flex-direction: column;
      min-height: 297mm;
    }
    .rk04-photo-box {
      height: 36%;
      background: #e5e7eb;
      overflow: hidden;
    }
    .rk04-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .rk04-photo-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 32pt;
      font-weight: 700;
      color: #9ca3af;
    }
    .rk04-side-panel {
      flex: 1;
      background: ${accent};
      color: #fff;
      padding: 9mm 8mm;
      display: flex;
      flex-direction: column;
      gap: 7mm;
    }
    .rk04-side-h2-lg {
      font-size: 16pt;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding-bottom: 2.2mm;
      border-bottom: 1.1mm solid #fff;
      margin-bottom: 3.5mm;
    }
    .rk04-side-h3 {
      font-size: 10.5pt;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding-bottom: 1.6mm;
      border-bottom: 0.35mm solid rgba(255,255,255,0.75);
      margin-bottom: 3mm;
    }
    .rk04-side-text { font-size: 8.1pt; line-height: 1.55; color: #eef6fc; }
    .rk04-check-list { list-style: none; padding: 0; margin: 0; }
    .rk04-check-list li {
      font-size: 8.8pt;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 2.5mm;
      margin-bottom: 2.4mm;
    }
    .rk04-contact-row {
      display: grid;
      grid-template-columns: 5mm 1fr;
      gap: 2mm;
      font-size: 8.1pt;
      line-height: 1.45;
      margin-bottom: 2.6mm;
      word-break: break-word;
    }
  `;

  const content = `
    <main class="rk04-main">
      <header>
        <h1 class="rk04-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="rk04-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </header>
      ${expHtml ? `<section class="rk04-section"><h2 class="rk04-h2">Work Experience</h2><div class="rk04-timeline">${expHtml}</div></section>` : ""}
      ${eduHtml ? `<section class="rk04-section"><h2 class="rk04-h2">Education</h2>${eduHtml}</section>` : ""}
      ${projHtml}
      ${interestsHtml.length ? `<section class="rk04-section"><div class="rk04-interests"><h2 class="rk04-h2" style="border:none;margin:0;padding:0">Interests</h2>${interestsHtml.map((i) => `<span class="rk04-interest-chip">${escapeHtml(i)}</span>`).join("")}</div></section>` : ""}
    </main>
    <aside class="rk04-side">
      <div class="rk04-photo-box">${photoHtml}</div>
      <div class="rk04-side-panel">
        ${data.summary ? `<section><h2 class="rk04-side-h2-lg">Who Am I</h2><p class="rk04-side-text">${escapeHtml(data.summary)}</p></section>` : ""}
        ${skills.length ? `<section><h3 class="rk04-side-h3">Skill Highlights</h3><ul class="rk04-check-list">${skills.map((s) => `<li><span>✓</span><span>${escapeHtml(s)}</span></li>`).join("")}</ul></section>` : ""}
        ${sideContact ? `<section><h3 class="rk04-side-h3">Contact Me</h3>${sideContact}</section>` : ""}
      </div>
    </aside>
  `;

  return renderDocument(info.name || "Resume", "tpl-rk04", css, content, options);
}
