import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * RK 06 — Sunset Gradient
 * Dark charcoal hero with gradient-ring circular photo, orange-pink-violet
 * contact banner, light-gray 2-col body with gradient underlines & dot ratings.
 */
export function renderRk06(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#D93870";
  const grad = `linear-gradient(90deg, #F5A623 0%, ${accent} 52%, #6B2CF5 100%)`;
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
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="rk06-photo-img" />`
    : `<div class="rk06-photo-placeholder">${escapeHtml(initials)}</div>`;

  const dots = (filled: number) =>
    Array.from({ length: 5 }, (_, i) => `<span class="rk06-dot${i < filled ? " is-on" : ""}"></span>`).join("");

  const expHtml = (data.experience ?? []).map((item) => `
    <article class="rk06-item">
      <div class="rk06-item-head">
        <span class="rk06-sq"></span>
        <div>
          <h3>${escapeHtml(item.title)} – ${escapeHtml(item.duration)}</h3>
          <div class="rk06-sub">${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</div>
        </div>
      </div>
      ${item.bullets?.length ? `<p class="rk06-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>` : ""}
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).map((item) => `
    <article class="rk06-item">
      <div class="rk06-item-head">
        <span class="rk06-sq"></span>
        <div>
          <h3>${escapeHtml(item.degree.toUpperCase())}</h3>
          <div class="rk06-sub">${escapeHtml(item.institution)} (${escapeHtml(item.year)})</div>
        </div>
      </div>
      ${item.grade ? `<p class="rk06-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const skillGrid = skills.map((s, idx) => `
    <div class="rk06-dot-item">
      <div class="rk06-dot-label">${escapeHtml(s)}</div>
      <div class="rk06-dots">${dots(Math.max(3, 5 - Math.floor(idx / 2)))}</div>
    </div>
  `).join("");

  const langRows = (data.languages?.length ? data.languages : ["English"]).slice(0, 4).map((l, idx) => `
    <div class="rk06-lang-row"><span>${escapeHtml(l)}</span><div class="rk06-dots">${dots(Math.max(3, 5 - Math.floor(idx / 2)))}</div></div>
  `).join("");

  const rightBottomItems = (data.hobbies?.length ? data.hobbies : data.projects?.map((p) => p.name) ?? data.certifications ?? []).slice(0, 5);
  const rightBottomTitle = data.hobbies?.length ? "Interest" : data.projects?.length ? "Projects" : "Certifications";

  const css = `
    body.tpl-rk06 .page {
      display: flex;
      flex-direction: column;
      background: #ECEEEF;
      min-height: 297mm;
      font-family: var(--rk-font);
      color: #27272a;
    }
    .rk06-top-stripe { height: 2.2mm; background: ${grad}; }
    .rk06-hero {
      background: #292A2E;
      color: #fff;
      padding: 9mm 11mm;
      display: grid;
      grid-template-columns: 34% 66%;
      gap: 7mm;
      align-items: center;
    }
    .rk06-photo-ring {
      width: 44mm;
      height: 44mm;
      border-radius: 50%;
      padding: 1.6mm;
      background: ${grad};
      margin: 0 auto;
    }
    .rk06-photo-inner {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      overflow: hidden;
      background: #e5e7eb;
    }
    .rk06-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .rk06-photo-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24pt;
      font-weight: 800;
      color: #9ca3af;
    }
    .rk06-name {
      font-size: 23pt;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      line-height: 1.1;
    }
    .rk06-name span { color: #8fa6d4; }
    .rk06-role { font-size: 13pt; color: #e5e7eb; margin-top: 1.5mm; }
    .rk06-rule { height: 1mm; background: ${grad}; margin: 3.5mm 0; }
    .rk06-summary { font-size: 8.1pt; line-height: 1.48; color: #e2e8f0; }
    .rk06-banner {
      background: ${grad};
      color: #fff;
      padding: 6mm 10mm;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 5mm;
    }
    .rk06-ban-col {
      display: flex;
      align-items: center;
      gap: 3mm;
      font-size: 7.7pt;
      line-height: 1.45;
      word-break: break-word;
    }
    .rk06-ban-ico {
      width: 10mm;
      height: 10mm;
      border-radius: 50%;
      border: 0.5mm solid rgba(255,255,255,0.85);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11pt;
      flex-shrink: 0;
    }
    .rk06-ban-title { font-weight: 700; text-transform: uppercase; font-size: 8pt; letter-spacing: 0.05em; }
    .rk06-main {
      flex: 1;
      padding: 9mm 11mm;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 7mm 9mm;
      align-content: start;
    }
    .rk06-h2 {
      font-size: 10.5pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #27272a;
      margin-bottom: 1.8mm;
    }
    .rk06-h2-rule { height: 1.1mm; background: ${grad}; margin-bottom: 4mm; }
    .rk06-item { margin-bottom: 4mm; }
    .rk06-item-head { display: flex; gap: 2.5mm; align-items: flex-start; }
    .rk06-sq { width: 3.3mm; height: 3.3mm; background: #d4d4d8; margin-top: 0.9mm; flex-shrink: 0; }
    .rk06-item h3 { font-size: 9pt; font-weight: 700; color: #3f3f46; }
    .rk06-sub { font-size: 8.2pt; font-style: italic; color: #71717a; }
    .rk06-desc { font-size: 8pt; line-height: 1.44; color: #3f3f46; margin-top: 1.2mm; padding-left: 5.8mm; }
    .rk06-dot-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3.5mm 5mm; }
    .rk06-dot-label { font-size: 8.8pt; font-weight: 700; margin-bottom: 1.4mm; }
    .rk06-dots { display: flex; gap: 1.6mm; }
    .rk06-dot { width: 3.2mm; height: 3.2mm; border-radius: 50%; background: #c4c7cb; }
    .rk06-dot.is-on { background: #00A8E8; }
    .rk06-lang-row {
      display: grid;
      grid-template-columns: 24mm 1fr;
      align-items: center;
      margin-bottom: 2.8mm;
      font-size: 8.8pt;
      font-weight: 600;
    }
    .rk06-tags { display: flex; flex-wrap: wrap; gap: 2mm; }
    .rk06-tag {
      padding: 1.3mm 3mm;
      border-radius: 999px;
      background: #fff;
      border: 0.35mm solid #cbd5e1;
      font-size: 8pt;
      font-weight: 600;
      color: #1e3a8a;
    }
    .rk06-bottom-stripe { height: 4mm; background: ${grad}; margin-top: auto; }
  `;

  const content = `
    <div class="rk06-top-stripe"></div>
    <header class="rk06-hero">
      <div class="rk06-photo-ring"><div class="rk06-photo-inner">${photoHtml}</div></div>
      <div>
        <h1 class="rk06-name">${escapeHtml(firstName)} ${restName ? `<span>${escapeHtml(restName)}</span>` : ""}</h1>
        ${info.jobTitle ? `<div class="rk06-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        <div class="rk06-rule"></div>
        ${data.summary ? `<p class="rk06-summary">${escapeHtml(data.summary)}</p>` : ""}
      </div>
    </header>
    <div class="rk06-banner">
      <div class="rk06-ban-col">
        <div class="rk06-ban-ico">☎</div>
        <div>
          <div class="rk06-ban-title">Contact Me</div>
          ${info.email ? `<div>${escapeHtml(info.email)}</div>` : ""}
          ${info.phone ? `<div>${escapeHtml(info.phone)}</div>` : ""}
        </div>
      </div>
      <div class="rk06-ban-col">
        <div class="rk06-ban-ico">↗</div>
        <div>
          <div class="rk06-ban-title">Links</div>
          ${(info.links ?? []).slice(0, 2).map((l) => `<div>${escapeHtml(l)}</div>`).join("") || `<div>${escapeHtml(info.name || "")}</div>`}
        </div>
      </div>
      <div class="rk06-ban-col">
        <div class="rk06-ban-ico">⌖</div>
        <div>
          <div class="rk06-ban-title">Address</div>
          <div>${escapeHtml(info.address || "Available Worldwide")}</div>
        </div>
      </div>
    </div>
    <main class="rk06-main">
      <div>
        ${expHtml ? `<section style="margin-bottom:7mm"><h2 class="rk06-h2">Working Experience</h2><div class="rk06-h2-rule"></div>${expHtml}</section>` : ""}
        ${langRows ? `<section><h2 class="rk06-h2">Language</h2><div class="rk06-h2-rule"></div>${langRows}</section>` : ""}
      </div>
      <div>
        ${skillGrid ? `<section style="margin-bottom:7mm"><h2 class="rk06-h2">Skills</h2><div class="rk06-h2-rule"></div><div class="rk06-dot-grid">${skillGrid}</div></section>` : ""}
        ${eduHtml ? `<section style="margin-bottom:7mm"><h2 class="rk06-h2">Educational Qualification</h2><div class="rk06-h2-rule"></div>${eduHtml}</section>` : ""}
        ${rightBottomItems.length ? `<section><h2 class="rk06-h2">${escapeHtml(rightBottomTitle)}</h2><div class="rk06-h2-rule"></div><div class="rk06-tags">${rightBottomItems.map((i) => `<span class="rk06-tag">${escapeHtml(i)}</span>`).join("")}</div></section>` : ""}
      </div>
    </main>
    <div class="rk06-bottom-stripe"></div>
  `;

  return renderDocument(info.name || "Resume", "tpl-rk06", css, content, options);
}
