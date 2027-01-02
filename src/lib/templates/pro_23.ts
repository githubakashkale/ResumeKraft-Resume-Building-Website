import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 23 — Rose Navy Rail
 * Deep slate-navy header & footer, blush-pink sidebar with circular photo &
 * dark rounded skill bars, crisp white main column with icon timeline rail.
 */
export function renderPro23(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#364559";
  const blush = "#F2E2E4";
  const info = data.personal_info ?? {};
  const tech = (data.skills?.technical?.length || data.skills?.tools?.length
    ? [...(data.skills?.technical ?? []), ...(data.skills?.tools ?? [])]
    : collectSkills(data)
  ).slice(0, 5);
  const soft = (data.skills?.soft?.length ? data.skills.soft : collectSkills(data).slice(2)).slice(0, 4);
  const initials = (info.name || "YN").split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="p23-photo-img" />`
    : `<div class="p23-photo-ph">${escapeHtml(initials)}</div>`;

  const expHtml = (data.experience ?? []).map((item) => `
    <article class="p23-row">
      <div class="p23-date">${escapeHtml(item.duration)}</div>
      <div class="p23-rail-c"><span class="p23-dot"></span></div>
      <div class="p23-entry">
        <h3>${escapeHtml(item.company)} — ${escapeHtml(item.title)}</h3>
        ${item.bullets?.length ? `<p class="p23-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>` : ""}
      </div>
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).map((item) => `
    <article class="p23-row">
      <div class="p23-date">${escapeHtml(item.year)}</div>
      <div class="p23-rail-c"><span class="p23-dot"></span></div>
      <div class="p23-entry">
        <h3>${escapeHtml(item.institution)}</h3>
        <div class="p23-sub">${escapeHtml(item.degree)}${item.grade ? ` · ${escapeHtml(item.grade)}` : ""}</div>
      </div>
    </article>
  `).join("");

  const css = `
    body.tpl-pro23 .page { min-height: 297mm; background: #fff; font-family: var(--rk-font); color: #374151; display: flex; flex-direction: column; }
    .p23-top { display: grid; grid-template-columns: 34% 66%; background: ${accent}; color: #fff; }
    .p23-top-left { padding: 8mm 6mm 6mm 8mm; }
    .p23-name { font-size: 20pt; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase; line-height: 1.1; }
    .p23-role { font-size: 8.5pt; letter-spacing: 0.06em; text-transform: uppercase; color: #dbe4f0; margin-top: 1.4mm; }
    .p23-top-right { background: #fff; color: #1f2937; margin-top: 5mm; border-top-left-radius: 8mm; padding: 4.5mm 8mm; display: flex; flex-wrap: wrap; align-items: center; gap: 3mm 6mm; font-size: 8pt; border-bottom: 0.5mm solid ${accent}; }
    .p23-ci { display: inline-flex; align-items: center; gap: 1.8mm; }
    .p23-cico { width: 5mm; height: 5mm; border-radius: 50%; background: ${accent}; color: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 6.5pt; }
    .p23-body { flex: 1; display: grid; grid-template-columns: 34% 66%; }
    .p23-side { background: ${blush}; padding: 6mm 7mm 8mm 7mm; display: flex; flex-direction: column; gap: 5.5mm; }
    .p23-photo { width: 38mm; height: 38mm; border-radius: 50%; background: #e5e7eb; border: 1mm solid #fff; overflow: hidden; margin: 0 auto; }
    .p23-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .p23-photo-ph { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 22pt; font-weight: 700; color: #9ca3af; }
    .p23-s-ico { width: 6.5mm; height: 6.5mm; border-radius: 50%; background: ${accent}; color: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 7.5pt; margin-right: 2mm; }
    .p23-s-h2 { display: flex; align-items: center; font-size: 9.2pt; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${accent}; padding-bottom: 1.6mm; border-bottom: 0.45mm solid ${accent}; margin-bottom: 2.8mm; }
    .p23-bio { font-size: 7.9pt; line-height: 1.5; color: #4b5563; }
    .p23-bar-row { display: grid; grid-template-columns: 20mm 1fr; align-items: center; gap: 2mm; margin-bottom: 2.2mm; font-size: 7.4pt; font-weight: 700; color: #374151; }
    .p23-track { height: 2.6mm; background: #d6c5c8; border-radius: 1.3mm; overflow: hidden; }
    .p23-track span { display: block; height: 100%; background: ${accent}; border-radius: 1.3mm; }
    .p23-main { padding: 6mm 9mm 8mm 8mm; display: flex; flex-direction: column; gap: 5mm; }
    .p23-tl { position: relative; }
    .p23-tl::before { content: ""; position: absolute; left: 22.8mm; top: 4mm; bottom: 4mm; width: 0.4mm; background: ${accent}; }
    .p23-sec-h { display: flex; align-items: center; gap: 2.5mm; margin-bottom: 3mm; }
    .p23-m-ico { width: 8mm; height: 8mm; border-radius: 50%; background: ${accent}; color: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 9.5pt; flex-shrink: 0; }
    .p23-m-title { font-size: 10.5pt; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${accent}; border-bottom: 0.5mm solid ${accent}; padding-bottom: 0.8mm; flex: 1; }
    .p23-row { display: grid; grid-template-columns: 20mm 6mm 1fr; gap: 1.5mm; margin-bottom: 3.8mm; align-items: start; }
    .p23-date { font-size: 7.3pt; font-weight: 700; color: #374151; text-align: right; padding-top: 0.6mm; }
    .p23-rail-c { display: flex; justify-content: center; padding-top: 1.2mm; z-index: 1; }
    .p23-dot { width: 2.4mm; height: 2.4mm; border-radius: 50%; background: ${accent}; }
    .p23-entry h3 { font-size: 8.6pt; font-weight: 700; color: #1f2937; margin-bottom: 0.8mm; }
    .p23-sub { font-size: 7.9pt; color: #4b5563; }
    .p23-desc { font-size: 7.8pt; line-height: 1.45; color: #6b7280; }
    .p23-sp-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm 6mm; font-size: 7.9pt; }
    .p23-sp-row strong { display: block; color: ${accent}; font-size: 8pt; margin-bottom: 0.6mm; }
    .p23-footer { background: ${accent}; color: #e5e7eb; text-align: center; font-size: 7.8pt; padding: 2.8mm 6mm; margin-top: auto; }
  `;

  const content = `
    <header class="p23-top">
      <div class="p23-top-left">
        <h1 class="p23-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p23-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      <div class="p23-top-right">
        ${info.phone ? `<span class="p23-ci"><span class="p23-cico">☎</span>${escapeHtml(info.phone)}</span>` : ""}
        ${info.email ? `<span class="p23-ci"><span class="p23-cico">✉</span>${escapeHtml(info.email)}</span>` : ""}
        ${info.address ? `<span class="p23-ci"><span class="p23-cico">⌖</span>${escapeHtml(info.address)}</span>` : ""}
      </div>
    </header>
    <div class="p23-body">
      <aside class="p23-side">
        <div class="p23-photo">${photoHtml}</div>
        ${data.summary ? `<section><h2 class="p23-s-h2"><span class="p23-s-ico">✎</span>Profile</h2><p class="p23-bio">${escapeHtml(data.summary)}</p></section>` : ""}
        ${tech.length ? `<section><h2 class="p23-s-h2"><span class="p23-s-ico">⚙</span>Special Skills</h2>${tech.map((s, idx) => `<div class="p23-bar-row"><span>${escapeHtml(s)}</span><div class="p23-track"><span style="width:${Math.max(52, 92 - idx * 9)}%"></span></div></div>`).join("")}</section>` : ""}
        ${soft.length ? `<section><h2 class="p23-s-h2"><span class="p23-s-ico">★</span>Core Skills</h2>${soft.map((s, idx) => `<div class="p23-bar-row"><span>${escapeHtml(s)}</span><div class="p23-track"><span style="width:${Math.max(56, 90 - idx * 9)}%"></span></div></div>`).join("")}</section>` : ""}
      </aside>
      <main class="p23-main">
        <div class="p23-tl">
          ${expHtml ? `<section style="margin-bottom:5mm"><div class="p23-sec-h"><span class="p23-m-ico">■</span><h2 class="p23-m-title">Experience</h2></div>${expHtml}</section>` : ""}
          ${eduHtml ? `<section style="margin-bottom:5mm"><div class="p23-sec-h"><span class="p23-m-ico">▲</span><h2 class="p23-m-title">Education</h2></div>${eduHtml}</section>` : ""}
        </div>
        <section>
          <div class="p23-sec-h"><span class="p23-m-ico">◆</span><h2 class="p23-m-title">Highlights</h2></div>
          <div class="p23-sp-grid">
            ${(data.projects ?? []).length ? `<div class="p23-sp-row"><strong>Projects</strong>${(data.projects ?? []).slice(0, 2).map((p) => `<div>${escapeHtml(p.name)}: ${escapeHtml(p.description)}</div>`).join("")}</div>` : ""}
            ${data.languages?.length ? `<div class="p23-sp-row"><strong>Languages</strong><div>${data.languages.map(escapeHtml).join(", ")}</div></div>` : ""}
            ${data.certifications?.length ? `<div class="p23-sp-row"><strong>Certifications</strong><div>${data.certifications.slice(0, 3).map(escapeHtml).join(" · ")}</div></div>` : ""}
            ${data.achievements?.length ? `<div class="p23-sp-row"><strong>Achievements</strong><div>${data.achievements.slice(0, 2).map(escapeHtml).join(" · ")}</div></div>` : ""}
          </div>
        </section>
      </main>
    </div>
    <footer class="p23-footer">Thank you for taking the time to review my resume</footer>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro23", css, content, options);
}
