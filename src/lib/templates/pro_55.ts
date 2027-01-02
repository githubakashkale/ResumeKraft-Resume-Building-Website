import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 55 — Electric Stripe
 * Sleek dark charcoal left margin rail, bright electric-blue name, full-width
 * dark section bars with right-aligned black date pill tags, and cyan bars.
 */
export function renderPro55(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#00AEEF";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data).slice(0, 6);
  const initials = (info.name || "YN").split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="p55-photo-img" />`
    : `<div class="p55-photo-ph">${escapeHtml(initials)}</div>`;

  const meter = (n: number) => `<div class="p55-meter">${Array.from({ length: 5 }, (_, i) => `<span class="p55-mseg${i < n ? " on" : ""}"></span>`).join("")}</div>`;

  const expHtml = (data.experience ?? []).map((item) => `
    <article class="p55-row">
      <div class="p55-row-left">
        <div class="p55-role">${escapeHtml(item.title.toUpperCase())}</div>
        <div class="p55-comp">${escapeHtml(item.company.toUpperCase())}</div>
      </div>
      <div class="p55-row-right">
        ${item.bullets?.length ? `<p class="p55-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>` : ""}
        <div class="p55-pills"><span class="p55-pill">${escapeHtml(item.duration)}</span>${item.location ? `<span class="p55-pill">${escapeHtml(item.location.toUpperCase())}</span>` : ""}</div>
      </div>
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).map((item) => `
    <article class="p55-row">
      <div class="p55-row-left">
        <div class="p55-role">${escapeHtml(item.degree.toUpperCase())}</div>
        <div class="p55-comp">${escapeHtml(item.institution.toUpperCase())}</div>
      </div>
      <div class="p55-row-right">
        <p class="p55-desc">${item.grade ? `Grade / CGPA: ${escapeHtml(item.grade)}` : "Completed academic program with strong foundational coursework."}</p>
        <div class="p55-pills"><span class="p55-pill">${escapeHtml(item.year)}</span></div>
      </div>
    </article>
  `).join("");

  const css = `
    body.tpl-pro55 .page { display: grid; grid-template-columns: 11mm 26% 1fr; min-height: 297mm; background: #fff; font-family: var(--rk-font); color: #374151; }
    .p55-stripe { background: #3b3b3b; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; padding: 6mm 0; gap: 3mm; }
    .p55-st-ico { width: 5mm; height: 5mm; border-radius: 50%; background: ${accent}; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 6.5pt; }
    .p55-left { padding: 12mm 6mm 8mm 5mm; display: flex; flex-direction: column; gap: 5mm; }
    .p55-name { font-size: 16pt; font-weight: 800; color: ${accent}; letter-spacing: 0.03em; text-transform: uppercase; line-height: 1.1; }
    .p55-title { font-size: 8.5pt; font-weight: 600; color: #52525b; margin-top: 1mm; }
    .p55-photo { width: 100%; aspect-ratio: 1 / 1; background: #e5e7eb; overflow: hidden; }
    .p55-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .p55-photo-ph { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 22pt; font-weight: 700; color: #9ca3af; }
    .p55-bio { font-size: 7.7pt; line-height: 1.5; color: #52525b; }
    .p55-contact { font-size: 7.5pt; color: #374151; line-height: 1.65; word-break: break-word; border-top: 0.35mm solid #d4d4d8; padding-top: 3mm; }
    .p55-main { padding: 9mm 9mm 8mm 5mm; display: flex; flex-direction: column; gap: 5mm; }
    .p55-bar { background: #3b3b3b; color: #fff; font-size: 8.6pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 1.4mm 3.5mm; margin-bottom: 3mm; }
    .p55-row { display: grid; grid-template-columns: 30% 70%; gap: 3mm; padding-bottom: 3.4mm; margin-bottom: 3.4mm; border-bottom: 0.25mm solid #e5e7eb; }
    .p55-row:last-child { border-bottom: none; margin-bottom: 0; }
    .p55-role { font-size: 7.8pt; font-weight: 700; color: ${accent}; margin-bottom: 0.8mm; }
    .p55-comp { font-size: 7.3pt; font-weight: 700; color: #18181b; }
    .p55-desc { font-size: 7.6pt; line-height: 1.45; color: #4b5563; }
    .p55-pills { display: flex; justify-content: flex-end; gap: 1mm; margin-top: 1.8mm; }
    .p55-pill { background: #27272a; color: #fff; font-size: 6.7pt; font-weight: 700; padding: 0.6mm 2.2mm; }
    .p55-proj-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; }
    .p55-proj-card { border-left: 0.8mm solid ${accent}; padding-left: 2.8mm; }
    .p55-skills-grid { display: grid; grid-template-columns: 60% 40%; gap: 6mm; }
    .p55-sk-row { display: grid; grid-template-columns: 1fr 22mm; align-items: center; gap: 2mm; font-size: 7.4pt; font-weight: 700; text-transform: uppercase; margin-bottom: 2mm; color: #27272a; }
    .p55-meter { display: grid; grid-template-columns: repeat(5, 1fr); gap: 1mm; }
    .p55-mseg { height: 1.6mm; background: #e5e7eb; }
    .p55-mseg.on { background: ${accent}; }
  `;

  const content = `
    <div class="p55-stripe">
      <span class="p55-st-ico">☎</span>
      <span class="p55-st-ico">✉</span>
      <span class="p55-st-ico">↗</span>
    </div>
    <aside class="p55-left">
      <div>
        <h1 class="p55-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p55-title">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      <div class="p55-photo">${photoHtml}</div>
      ${data.summary ? `<p class="p55-bio">${escapeHtml(data.summary)}</p>` : ""}
      <div class="p55-contact">
        ${info.phone ? `<div><strong>P:</strong> ${escapeHtml(info.phone)}</div>` : ""}
        ${info.email ? `<div><strong>E:</strong> ${escapeHtml(info.email)}</div>` : ""}
        ${info.address ? `<div><strong>A:</strong> ${escapeHtml(info.address)}</div>` : ""}
        ${(info.links ?? []).slice(0, 2).map((l) => `<div>${escapeHtml(l)}</div>`).join("")}
      </div>
    </aside>
    <main class="p55-main">
      ${expHtml ? `<section><div class="p55-bar">Work Experience</div>${expHtml}</section>` : ""}
      ${eduHtml ? `<section><div class="p55-bar">Education &amp; Awards</div>${eduHtml}</section>` : ""}
      ${(data.projects ?? []).length ? `<section><div class="p55-bar">Projects</div><div class="p55-proj-grid">${(data.projects ?? []).slice(0, 2).map((p) => `<div class="p55-proj-card"><div class="p55-role">${escapeHtml(p.name)}</div><div class="p55-desc">${escapeHtml(p.description)}</div></div>`).join("")}</div></section>` : ""}
      <section>
        <div class="p55-bar">Professional Skills &amp; Languages</div>
        <div class="p55-skills-grid">
          <div>${skills.map((s, idx) => `<div class="p55-sk-row">${meter(Math.max(3, 5 - Math.floor(idx / 2)))}<span>${escapeHtml(s)}</span></div>`).join("")}</div>
          <div>${(data.languages?.length ? data.languages : ["English"]).slice(0, 4).map((l, idx) => `<div class="p55-sk-row"><span>${escapeHtml(l)}</span>${meter(Math.max(3, 5 - Math.floor(idx / 2)))}</div>`).join("")}</div>
        </div>
      </section>
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro55", css, content, options);
}
