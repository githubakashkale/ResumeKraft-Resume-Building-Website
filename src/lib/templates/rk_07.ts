import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * RK 07 — Sage Studio
 * Crisp white main left column with circular photo, two-tone sage-green name,
 * green square bullets & icon headers; light-gray right sidebar with
 * segmented 10-block green skill & language meters.
 */
export function renderRk07(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#6E9B47";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data).slice(0, 6);
  const nameWords = (info.name || "Your Name").trim().split(/\s+/);
  const firstName = nameWords[0] ?? "";
  const restName = nameWords.slice(1).join(" ");

  const initials = nameWords
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="rk07-photo-img" />`
    : `<div class="rk07-photo-placeholder">${escapeHtml(initials)}</div>`;

  const meter = (filled: number) =>
    `<div class="rk07-meter">${Array.from({ length: 10 }, (_, i) => `<span class="rk07-seg${i < filled ? " is-on" : ""}"></span>`).join("")}</div>`;

  const expHtml = (data.experience ?? []).map((item) => `
    <article class="rk07-item">
      <div class="rk07-item-head">
        <span class="rk07-sq"></span>
        <div>
          <h3>${escapeHtml(item.title)} – ${escapeHtml(item.duration)}</h3>
          <div class="rk07-sub">${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</div>
        </div>
      </div>
      ${item.bullets?.length ? `<p class="rk07-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>` : ""}
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).map((item) => `
    <article class="rk07-item">
      <div class="rk07-item-head">
        <span class="rk07-sq"></span>
        <div>
          <h3>${escapeHtml(item.degree.toUpperCase())} (${escapeHtml(item.year)})</h3>
          <div class="rk07-sub">${escapeHtml(item.institution)}</div>
        </div>
      </div>
      ${item.grade ? `<p class="rk07-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const awardsList = (data.achievements?.length ? data.achievements : data.certifications ?? []).slice(0, 4);
  const awardsHtml = awardsList.map((a) => `
    <div class="rk07-award"><strong>${escapeHtml(a)}</strong></div>
  `).join("");

  const projHtml = (data.projects ?? []).length
    ? `<section class="rk07-section">
        <h2 class="rk07-h2"><span class="rk07-ico">◆</span>Projects</h2>
        ${(data.projects ?? []).slice(0, 3).map((p) => `
          <div class="rk07-proj">
            <strong class="rk07-green">${escapeHtml(p.name)}</strong>
            <div class="rk07-desc-plain">${escapeHtml(p.description)}</div>
          </div>
        `).join("")}
      </section>`
    : "";

  const contactRows = [
    info.email ? `<div class="rk07-contact-row"><span>✉</span><span>${escapeHtml(info.email)}</span></div>` : "",
    info.phone ? `<div class="rk07-contact-row"><span>☎</span><span>${escapeHtml(info.phone)}</span></div>` : "",
    info.address ? `<div class="rk07-contact-row"><span>⌖</span><span>${escapeHtml(info.address)}</span></div>` : "",
    ...(info.links ?? []).slice(0, 2).map((l) => `<div class="rk07-contact-row"><span>↗</span><span>${escapeHtml(l)}</span></div>`),
  ].filter(Boolean).join("");

  const css = `
    body.tpl-rk07 .page {
      display: grid;
      grid-template-columns: 62% 38%;
      min-height: 297mm;
      background: #fff;
      font-family: var(--rk-font);
      color: #27272a;
    }
    .rk07-main {
      padding: 10mm 9mm 10mm 11mm;
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .rk07-hero {
      display: flex;
      align-items: center;
      gap: 6mm;
      margin-bottom: 2mm;
    }
    .rk07-photo {
      width: 34mm;
      height: 34mm;
      border-radius: 50%;
      background: #e5e7eb;
      overflow: hidden;
      flex-shrink: 0;
    }
    .rk07-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .rk07-photo-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20pt;
      font-weight: 700;
      color: #9ca3af;
    }
    .rk07-name {
      font-size: 22pt;
      font-weight: 600;
      line-height: 1.08;
      text-transform: uppercase;
      color: ${accent};
    }
    .rk07-name span { display: block; color: #18181b; }
    .rk07-role { font-size: 11pt; color: #3f3f46; margin-top: 1.5mm; }
    .rk07-h2 {
      font-size: 10.5pt;
      font-weight: 800;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: #18181b;
      display: flex;
      align-items: center;
      gap: 2.5mm;
      margin-bottom: 3.5mm;
    }
    .rk07-ico { font-size: 10pt; color: #18181b; }
    .rk07-item { margin-bottom: 3.8mm; }
    .rk07-item-head { display: flex; align-items: flex-start; gap: 2.5mm; }
    .rk07-sq { width: 3.2mm; height: 3.2mm; background: ${accent}; margin-top: 0.8mm; flex-shrink: 0; }
    .rk07-item h3 { font-size: 9pt; font-weight: 700; color: #27272a; }
    .rk07-sub { font-size: 8.2pt; font-style: italic; color: #71717a; }
    .rk07-desc { font-size: 8pt; line-height: 1.44; color: #3f3f46; margin-top: 1.2mm; padding-left: 5.7mm; }
    .rk07-desc-plain { font-size: 8pt; line-height: 1.44; color: #3f3f46; }
    .rk07-green { color: ${accent}; font-size: 8.8pt; }
    .rk07-proj { margin-bottom: 2.8mm; }
    .rk07-side {
      background: #ECEEEF;
      padding: 11mm 9mm;
      display: flex;
      flex-direction: column;
      gap: 7mm;
    }
    .rk07-contact-row {
      display: grid;
      grid-template-columns: 6mm 1fr;
      gap: 2mm;
      font-size: 8.3pt;
      line-height: 1.45;
      color: #27272a;
      margin-bottom: 3mm;
      word-break: break-word;
    }
    .rk07-who-title {
      font-size: 18pt;
      font-weight: 500;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: ${accent};
      padding-bottom: 2mm;
      border-bottom: 1.2mm solid #fff;
      margin-bottom: 3.5mm;
    }
    .rk07-who-text { font-size: 8pt; line-height: 1.5; color: #27272a; }
    .rk07-award { font-size: 8.2pt; line-height: 1.4; color: #3f3f46; margin-bottom: 2.4mm; padding-left: 2.5mm; border-left: 0.7mm solid ${accent}; }
    .rk07-bar-row { margin-bottom: 3mm; }
    .rk07-bar-label { font-size: 8.2pt; font-weight: 600; margin-bottom: 1.2mm; color: #27272a; }
    .rk07-meter { display: grid; grid-template-columns: repeat(10, 1fr); gap: 0.7mm; }
    .rk07-seg { height: 2mm; background: #c3d5b2; }
    .rk07-seg.is-on { background: ${accent}; }
  `;

  const content = `
    <main class="rk07-main">
      <header class="rk07-hero">
        <div class="rk07-photo">${photoHtml}</div>
        <div>
          <h1 class="rk07-name">${escapeHtml(firstName)}${restName ? `<span>${escapeHtml(restName)}</span>` : ""}</h1>
          ${info.jobTitle ? `<div class="rk07-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        </div>
      </header>
      ${expHtml ? `<section class="rk07-section"><h2 class="rk07-h2"><span class="rk07-ico">■</span>Work Experience</h2>${expHtml}</section>` : ""}
      ${eduHtml ? `<section class="rk07-section"><h2 class="rk07-h2"><span class="rk07-ico">▲</span>Education</h2>${eduHtml}</section>` : ""}
      ${projHtml}
    </main>
    <aside class="rk07-side">
      ${contactRows ? `<section>${contactRows}</section>` : ""}
      ${data.summary ? `<section><h2 class="rk07-who-title">Who Am I</h2><p class="rk07-who-text">${escapeHtml(data.summary)}</p></section>` : ""}
      ${awardsHtml ? `<section><h2 class="rk07-h2"><span class="rk07-ico">★</span>Awards &amp; Recognition</h2>${awardsHtml}</section>` : ""}
      ${skills.length ? `<section><h2 class="rk07-h2"><span class="rk07-ico">⚙</span>Skills</h2>${skills.map((s, idx) => `<div class="rk07-bar-row"><div class="rk07-bar-label">${escapeHtml(s)}</div>${meter(Math.max(5, 9 - Math.floor(idx / 2)))}</div>`).join("")}</section>` : ""}
      ${data.languages?.length ? `<section><h2 class="rk07-h2"><span class="rk07-ico">●</span>Language</h2>${data.languages.slice(0, 4).map((l, idx) => `<div class="rk07-bar-row"><div class="rk07-bar-label">${escapeHtml(l)}</div>${meter(Math.max(6, 10 - idx))}</div>`).join("")}</section>` : ""}
    </aside>
  `;

  return renderDocument(info.name || "Resume", "tpl-rk07", css, content, options);
}
