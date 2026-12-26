import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * RK 10 — Prism Polygon
 * Geometric low-poly prism SVG banner with overlapping circular photo,
 * centered uppercase name, olive-green square bullets, and segmented meters.
 */
export function renderRk10(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#7BA348";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data).slice(0, 6);

  const initials = (info.name || "YN")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="rk10-photo-img" />`
    : `<div class="rk10-photo-placeholder">${escapeHtml(initials)}</div>`;

  const meter = (filled: number) =>
    `<div class="rk10-meter">${Array.from({ length: 10 }, (_, i) => `<span class="rk10-seg${i < filled ? " is-on" : ""}"></span>`).join("")}</div>`;

  const expHtml = (data.experience ?? []).map((item) => `
    <article class="rk10-item">
      <div class="rk10-item-head">
        <span class="rk10-sq"></span>
        <div>
          <h3>${escapeHtml(item.title)} – ${escapeHtml(item.duration)}</h3>
          <div class="rk10-sub">${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</div>
        </div>
      </div>
      ${item.bullets?.length ? `<p class="rk10-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>` : ""}
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).map((item) => `
    <article class="rk10-item">
      <div class="rk10-item-head">
        <span class="rk10-sq"></span>
        <div>
          <h3>${escapeHtml(item.degree)} (${escapeHtml(item.year)})</h3>
          <div class="rk10-sub">${escapeHtml(item.institution)}</div>
        </div>
      </div>
      ${item.grade ? `<p class="rk10-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).length
    ? `<section>
        <h2 class="rk10-h2"><span>◆</span>Projects</h2>
        ${(data.projects ?? []).slice(0, 3).map((p) => `
          <div class="rk10-proj">
            <strong class="rk10-green">${escapeHtml(p.name)}</strong>
            <p class="rk10-desc-plain">${escapeHtml(p.description)}</p>
          </div>
        `).join("")}
      </section>`
    : "";

  const awardsList = (data.achievements?.length ? data.achievements : data.certifications ?? []).slice(0, 4);

  const contactRows = [
    info.email ? `<div class="rk10-contact-row"><span>✉</span><span>${escapeHtml(info.email)}</span></div>` : "",
    info.phone ? `<div class="rk10-contact-row"><span>☎</span><span>${escapeHtml(info.phone)}</span></div>` : "",
    info.address ? `<div class="rk10-contact-row"><span>⌖</span><span>${escapeHtml(info.address)}</span></div>` : "",
    ...(info.links ?? []).slice(0, 2).map((l) => `<div class="rk10-contact-row"><span>↗</span><span>${escapeHtml(l)}</span></div>`),
  ].filter(Boolean).join("");

  const bannerSvg = `<svg viewBox="0 0 800 180" preserveAspectRatio="none" class="rk10-banner-svg" xmlns="http://www.w3.org/2000/svg">
    <polygon points="0,0 130,0 75,95 0,70" fill="#5e4b2b"/>
    <polygon points="0,70 75,95 0,180" fill="#2c3e2c"/>
    <polygon points="75,95 160,150 0,180" fill="#4f3524"/>
    <polygon points="130,0 245,0 190,85 75,95" fill="#1b4332"/>
    <polygon points="75,95 190,85 160,150" fill="#2d6a4f"/>
    <polygon points="160,150 285,120 220,180 0,180" fill="#212e2c"/>
    <polygon points="245,0 380,0 320,90 190,85" fill="#1f4e46"/>
    <polygon points="190,85 320,90 285,120 160,150" fill="#3a5a40"/>
    <polygon points="380,0 500,0 440,100 320,90" fill="#1d3533"/>
    <polygon points="320,90 440,100 400,150 285,120" fill="#344e41"/>
    <polygon points="500,0 620,0 560,90 440,100" fill="#7f4f24"/>
    <polygon points="440,100 560,90 540,155 400,150" fill="#3d3a2f"/>
    <polygon points="620,0 730,0 675,95 560,90" fill="#b0892e"/>
    <polygon points="560,90 675,95 660,155 540,155" fill="#9c4a21"/>
    <polygon points="730,0 800,0 800,85 675,95" fill="#9c6644"/>
    <polygon points="675,95 800,85 800,180 660,155" fill="#5e2a18"/>
    <polygon points="0,180 180,150 400,100 620,150 800,180" fill="#ffffff"/>
  </svg>`;

  const css = `
    body.tpl-rk10 .page {
      background: #fff;
      min-height: 297mm;
      font-family: var(--rk-font);
      color: #27272a;
      display: flex;
      flex-direction: column;
    }
    .rk10-banner {
      position: relative;
      height: 44mm;
      overflow: visible;
    }
    .rk10-banner-svg { width: 100%; height: 100%; display: block; }
    .rk10-photo {
      position: absolute;
      left: 50%;
      bottom: -4mm;
      transform: translateX(-50%);
      width: 34mm;
      height: 34mm;
      border-radius: 50%;
      background: #e5e7eb;
      border: 1.5mm solid #fff;
      overflow: hidden;
      box-shadow: 0 2mm 6mm rgba(0,0,0,0.14);
    }
    .rk10-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .rk10-photo-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20pt;
      font-weight: 700;
      color: #9ca3af;
    }
    .rk10-identity {
      text-align: center;
      padding: 7mm 12mm 5mm 12mm;
    }
    .rk10-name {
      font-size: 16pt;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #18181b;
    }
    .rk10-role { font-size: 9.5pt; color: ${accent}; font-weight: 600; margin-top: 1mm; }
    .rk10-summary {
      font-size: 8.2pt;
      line-height: 1.48;
      color: #52525b;
      max-width: 150mm;
      margin: 2.5mm auto 0 auto;
    }
    .rk10-grid {
      flex: 1;
      padding: 4mm 11mm 10mm 11mm;
      display: grid;
      grid-template-columns: 60% 40%;
      gap: 7mm 10mm;
    }
    .rk10-left, .rk10-right {
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .rk10-h2 {
      font-size: 10.5pt;
      font-weight: 800;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: #18181b;
      display: flex;
      align-items: center;
      gap: 2.4mm;
      margin-bottom: 3.5mm;
    }
    .rk10-item { margin-bottom: 3.8mm; }
    .rk10-item-head { display: flex; gap: 2.5mm; align-items: flex-start; }
    .rk10-sq { width: 3.2mm; height: 3.2mm; background: ${accent}; margin-top: 0.8mm; flex-shrink: 0; }
    .rk10-item h3 { font-size: 9pt; font-weight: 700; color: #27272a; }
    .rk10-sub { font-size: 8.2pt; font-style: italic; color: #71717a; }
    .rk10-desc { font-size: 8pt; line-height: 1.45; color: #3f3f46; margin-top: 1.2mm; padding-left: 5.7mm; }
    .rk10-desc-plain { font-size: 8pt; line-height: 1.45; color: #3f3f46; }
    .rk10-green { color: ${accent}; font-size: 8.8pt; }
    .rk10-proj { margin-bottom: 2.8mm; }
    .rk10-contact-row {
      display: grid;
      grid-template-columns: 6mm 1fr;
      gap: 2mm;
      font-size: 8.3pt;
      line-height: 1.45;
      margin-bottom: 2.8mm;
      word-break: break-word;
    }
    .rk10-award {
      display: flex;
      gap: 2.4mm;
      align-items: flex-start;
      font-size: 8.2pt;
      color: #3f3f46;
      margin-bottom: 2.6mm;
    }
    .rk10-bar-row { margin-bottom: 3mm; }
    .rk10-bar-label { font-size: 8.1pt; font-weight: 600; margin-bottom: 1.2mm; }
    .rk10-meter { display: grid; grid-template-columns: repeat(10, 1fr); gap: 0.7mm; }
    .rk10-seg { height: 2mm; background: #c3d5b2; }
    .rk10-seg.is-on { background: ${accent}; }
  `;

  const content = `
    <div class="rk10-banner">
      ${bannerSvg}
      <div class="rk10-photo">${photoHtml}</div>
    </div>
    <header class="rk10-identity">
      <h1 class="rk10-name">${escapeHtml(info.name || "Your Name")}</h1>
      ${info.jobTitle ? `<div class="rk10-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      ${data.summary ? `<p class="rk10-summary">${escapeHtml(data.summary)}</p>` : ""}
    </header>
    <main class="rk10-grid">
      <div class="rk10-left">
        ${expHtml ? `<section><h2 class="rk10-h2"><span>■</span>Work Experience</h2>${expHtml}</section>` : ""}
        ${eduHtml ? `<section><h2 class="rk10-h2"><span>▲</span>Education</h2>${eduHtml}</section>` : ""}
        ${projHtml}
      </div>
      <aside class="rk10-right">
        ${contactRows ? `<section>${contactRows}</section>` : ""}
        ${awardsList.length ? `<section><h2 class="rk10-h2"><span>★</span>Awards &amp; Recognition</h2>${awardsList.map((a) => `<div class="rk10-award"><span class="rk10-sq"></span><span>${escapeHtml(a)}</span></div>`).join("")}</section>` : ""}
        ${skills.length ? `<section><h2 class="rk10-h2"><span>⚙</span>Skills</h2>${skills.map((s, idx) => `<div class="rk10-bar-row"><div class="rk10-bar-label">${escapeHtml(s)}</div>${meter(Math.max(5, 9 - Math.floor(idx / 2)))}</div>`).join("")}</section>` : ""}
        ${data.languages?.length ? `<section><h2 class="rk10-h2"><span>●</span>Language</h2>${data.languages.slice(0, 4).map((l, idx) => `<div class="rk10-bar-row"><div class="rk10-bar-label">${escapeHtml(l)}</div>${meter(Math.max(6, 10 - idx))}</div>`).join("")}</section>` : ""}
      </aside>
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-rk10", css, content, options);
}
