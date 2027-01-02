import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 50 — Harbor Ring
 * Deep navy left sidebar with circular photo & stacked icons, white main column
 * with dashed dividers, 3-col skill bars, and SVG circular language rings.
 */
export function renderPro50(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#1F3347";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data).slice(0, 6);
  const initials = (info.name || "YN").split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="p50-photo-img" />`
    : `<div class="p50-photo-ph">${escapeHtml(initials)}</div>`;

  const ring = (label: string, pct: number) => {
    const r = 18;
    const c = 2 * Math.PI * r;
    const dash = (c * pct) / 100;
    return `<div class="p50-ring-wrap">
      <svg viewBox="0 0 46 46" class="p50-ring-svg">
        <circle cx="23" cy="23" r="${r}" fill="none" stroke="#e5e7eb" stroke-width="2.5"/>
        <circle cx="23" cy="23" r="${r}" fill="none" stroke="${accent}" stroke-width="2.8" stroke-dasharray="${dash.toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 23 23)"/>
        <text x="23" y="26" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1f2937">${pct}%</text>
      </svg>
      <div class="p50-ring-lbl">${escapeHtml(label)}</div>
    </div>`;
  };

  const eduHtml = (data.education ?? []).map((item) => `
    <article class="p50-item">
      <div class="p50-item-head"><strong>${escapeHtml(item.degree.toUpperCase())}</strong><span>${escapeHtml(item.year)}</span></div>
      <div class="p50-desc">${escapeHtml(item.institution)}${item.grade ? ` — Grade: ${escapeHtml(item.grade)}` : ""}</div>
    </article>
  `).join("");

  const expHtml = (data.experience ?? []).map((item) => `
    <article class="p50-item">
      <div class="p50-item-head"><strong>${escapeHtml(item.title)} at ${escapeHtml(item.company)}</strong><span>${escapeHtml(item.duration)}</span></div>
      ${item.bullets?.length ? `<p class="p50-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>` : ""}
    </article>
  `).join("");

  const langs = (data.languages?.length ? data.languages : ["English"]).slice(0, 4);

  const css = `
    body.tpl-pro50 .page { display: grid; grid-template-columns: 32% 68%; min-height: 297mm; background: #fff; font-family: var(--rk-font); color: #374151; }
    .p50-side { background: ${accent}; color: #e5e7eb; padding: 8mm 6.5mm; display: flex; flex-direction: column; gap: 6mm; border-left: 1mm solid #fff; }
    .p50-photo { width: 38mm; height: 38mm; border-radius: 50%; background: #e5e7eb; border: 1.2mm solid #fff; overflow: hidden; margin: 0 auto; }
    .p50-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .p50-photo-ph { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 22pt; font-weight: 700; color: #9ca3af; }
    .p50-side-name { text-align: center; font-size: 11pt; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #fff; margin-bottom: 2.5mm; }
    .p50-bio { font-size: 7.7pt; line-height: 1.5; color: #d1d5db; text-align: center; }
    .p50-side-rule { border: none; border-top: 0.3mm solid rgba(255,255,255,0.45); margin: 0; }
    .p50-side-h2 { text-align: center; font-size: 10.5pt; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #fff; margin-bottom: 3mm; }
    .p50-link-item { text-align: center; font-size: 7.6pt; color: #e5e7eb; margin-bottom: 2.6mm; word-break: break-word; }
    .p50-link-item strong { display: block; color: #fff; font-size: 7.8pt; }
    .p50-ci { text-align: center; margin-bottom: 3.2mm; font-size: 7.7pt; word-break: break-word; }
    .p50-cico { width: 8mm; height: 8mm; border-radius: 50%; border: 0.4mm solid #cbd5e1; display: inline-flex; align-items: center; justify-content: center; font-size: 9pt; color: #fff; margin-bottom: 1.2mm; }
    .p50-main { padding: 10mm 10mm 9mm 9mm; display: flex; flex-direction: column; gap: 5.5mm; }
    .p50-head { padding-bottom: 4mm; border-bottom: 1mm solid ${accent}; }
    .p50-name { font-size: 25pt; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: ${accent}; line-height: 1.05; }
    .p50-role { font-size: 10.5pt; letter-spacing: 0.08em; text-transform: uppercase; color: #374151; margin-top: 1.5mm; }
    .p50-sec { padding-bottom: 4.5mm; border-bottom: 0.35mm dashed #9ca3af; }
    .p50-sec:last-child { border-bottom: none; padding-bottom: 0; }
    .p50-h2 { font-size: 9.8pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #1f2937; margin-bottom: 3mm; }
    .p50-item { margin-bottom: 3.4mm; }
    .p50-item-head { display: flex; justify-content: space-between; align-items: baseline; gap: 3mm; font-size: 8.6pt; color: #1f2937; margin-bottom: 1mm; }
    .p50-item-head span { font-size: 7.7pt; font-weight: 600; color: #374151; white-space: nowrap; }
    .p50-desc { font-size: 7.8pt; line-height: 1.46; color: #6b7280; }
    .p50-skill-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3.5mm 5mm; }
    .p50-sk-lbl { font-size: 8pt; font-weight: 600; color: #1f2937; margin-bottom: 1.2mm; text-transform: uppercase; }
    .p50-track { height: 2mm; background: #e5e7eb; }
    .p50-track span { display: block; height: 100%; background: ${accent}; }
    .p50-rings { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4mm; text-align: center; }
    .p50-ring-svg { width: 17mm; height: 17mm; display: block; margin: 0 auto 1.2mm auto; }
    .p50-ring-lbl { font-size: 7.6pt; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: #1f2937; }
    .p50-proj { font-size: 7.9pt; color: #4b5563; margin-bottom: 2.2mm; }
    .p50-proj strong { color: ${accent}; }
  `;

  const content = `
    <aside class="p50-side">
      <div class="p50-photo">${photoHtml}</div>
      <div>
        <div class="p50-side-name">${escapeHtml(info.name || "Your Name")}</div>
        ${data.summary ? `<p class="p50-bio">${escapeHtml(data.summary)}</p>` : ""}
      </div>
      <hr class="p50-side-rule" />
      ${(info.links ?? []).length ? `<section><h2 class="p50-side-h2">Follow Me</h2>${(info.links ?? []).slice(0, 3).map((l, i) => `<div class="p50-link-item"><strong>Link ${i + 1}</strong>${escapeHtml(l)}</div>`).join("")}</section><hr class="p50-side-rule" />` : ""}
      <section>
        <h2 class="p50-side-h2">Contact Me</h2>
        ${info.phone ? `<div class="p50-ci"><div class="p50-cico">☎</div><div>${escapeHtml(info.phone)}</div></div>` : ""}
        ${info.email ? `<div class="p50-ci"><div class="p50-cico">✉</div><div>${escapeHtml(info.email)}</div></div>` : ""}
        ${info.address ? `<div class="p50-ci"><div class="p50-cico">⌖</div><div>${escapeHtml(info.address)}</div></div>` : ""}
      </section>
    </aside>
    <main class="p50-main">
      <header class="p50-head">
        <h1 class="p50-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p50-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </header>
      ${eduHtml ? `<section class="p50-sec"><h2 class="p50-h2">Education</h2>${eduHtml}</section>` : ""}
      ${skills.length ? `<section class="p50-sec"><h2 class="p50-h2">Skills</h2><div class="p50-skill-grid">${skills.map((s, idx) => `<div><div class="p50-sk-lbl">${escapeHtml(s)}</div><div class="p50-track"><span style="width:${Math.max(55, 92 - idx * 7)}%"></span></div></div>`).join("")}</div></section>` : ""}
      ${expHtml ? `<section class="p50-sec"><h2 class="p50-h2">Experience</h2>${expHtml}</section>` : ""}
      ${(data.projects ?? []).length ? `<section class="p50-sec"><h2 class="p50-h2">Projects</h2>${(data.projects ?? []).slice(0, 2).map((p) => `<div class="p50-proj"><strong>${escapeHtml(p.name)}:</strong> ${escapeHtml(p.description)}</div>`).join("")}</section>` : ""}
      <section class="p50-sec">
        <h2 class="p50-h2">Languages</h2>
        <div class="p50-rings">${langs.map((l, idx) => ring(l, Math.max(55, 100 - idx * 15))).join("")}</div>
      </section>
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro50", css, content, options);
}
