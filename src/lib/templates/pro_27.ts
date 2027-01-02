import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 27 — Teal Capsule
 * Soft aqua-teal top header banner with circular photo & pill-capsule headings
 * on white main column; light-gray right sidebar with framed teal box headings.
 */
export function renderPro27(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#64B7C2";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data).slice(0, 5);
  const initials = (info.name || "YN").split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="p27-photo-img" />`
    : `<div class="p27-photo-ph">${escapeHtml(initials)}</div>`;

  const eduHtml = (data.education ?? []).map((item) => `
    <div class="p27-row">
      <div class="p27-date">${escapeHtml(item.year)}</div>
      <div>
        <strong>${escapeHtml(item.institution)} | ${escapeHtml(item.degree)}</strong>
        ${item.grade ? `<p class="p27-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
      </div>
    </div>
  `).join("");

  const expHtml = (data.experience ?? []).map((item) => `
    <div class="p27-row">
      <div class="p27-date">${escapeHtml(item.duration)}</div>
      <div>
        <strong>${escapeHtml(item.company)} | ${escapeHtml(item.title)}</strong>
        ${item.bullets?.length ? `<p class="p27-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>` : ""}
      </div>
    </div>
  `).join("");

  const css = `
    body.tpl-pro27 .page { min-height: 297mm; background: #fff; font-family: var(--rk-font); color: #374151; display: flex; flex-direction: column; }
    .p27-head { background: ${accent}; padding: 8mm 11mm; display: grid; grid-template-columns: 36mm 1fr; gap: 6mm; align-items: center; }
    .p27-photo { width: 34mm; height: 34mm; border-radius: 50%; background: #e5e7eb; border: 1.2mm solid #fff; overflow: hidden; }
    .p27-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .p27-photo-ph { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 20pt; font-weight: 700; color: #9ca3af; }
    .p27-banner-pill { background: rgba(255,255,255,0.28); border-radius: 999px; padding: 3.5mm 9mm; color: #fff; }
    .p27-name { font-size: 21pt; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; }
    .p27-role { display: inline-block; margin-top: 1.5mm; background: #52525b; color: #fff; font-size: 8.5pt; font-weight: 600; padding: 1mm 4mm; letter-spacing: 0.04em; }
    .p27-body { flex: 1; display: grid; grid-template-columns: 62% 38%; }
    .p27-main { padding: 8mm 8mm 8mm 0; display: flex; flex-direction: column; gap: 6mm; }
    .p27-capsule { background: ${accent}; color: #fff; font-size: 9.5pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 2mm 9mm; border-radius: 0 999px 999px 0; display: inline-block; width: 92%; margin-bottom: 3.5mm; }
    .p27-row { display: grid; grid-template-columns: 20mm 1fr; gap: 3.5mm; padding: 0 2mm 0 8mm; margin-bottom: 3.8mm; font-size: 8pt; }
    .p27-date { font-size: 7.6pt; font-weight: 700; color: #374151; }
    .p27-desc { font-size: 7.8pt; line-height: 1.46; color: #6b7280; margin-top: 1mm; }
    .p27-list { margin: 0; padding: 0 4mm 0 12mm; font-size: 7.9pt; color: #4b5563; line-height: 1.58; }
    .p27-side { background: #f3f4f6; padding: 7mm 7mm 8mm 7mm; display: flex; flex-direction: column; gap: 5.5mm; }
    .p27-box-h2 { border: 0.6mm solid ${accent}; color: ${accent}; font-size: 9.5pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; text-align: center; padding: 1.6mm 3mm; margin-bottom: 3mm; }
    .p27-bio { font-size: 7.9pt; line-height: 1.52; color: #4b5563; }
    .p27-bar-row { margin-bottom: 2.8mm; }
    .p27-bar-lbl { font-size: 7.8pt; font-weight: 600; color: #4b5563; margin-bottom: 1mm; }
    .p27-track { height: 2.2mm; border: 0.35mm solid ${accent}; border-radius: 999px; overflow: hidden; }
    .p27-track span { display: block; height: 100%; background: ${accent}; }
    .p27-ci { display: flex; align-items: center; gap: 2.5mm; font-size: 7.8pt; color: #374151; margin-bottom: 2.8mm; word-break: break-word; }
    .p27-cico { width: 6.5mm; height: 6.5mm; border-radius: 50%; border: 0.4mm solid ${accent}; color: ${accent}; display: inline-flex; align-items: center; justify-content: center; font-size: 8pt; flex-shrink: 0; }
  `;

  const content = `
    <header class="p27-head">
      <div class="p27-photo">${photoHtml}</div>
      <div class="p27-banner-pill">
        <h1 class="p27-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p27-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
    </header>
    <div class="p27-body">
      <main class="p27-main">
        ${eduHtml ? `<section><h2 class="p27-capsule">Education</h2>${eduHtml}</section>` : ""}
        ${expHtml ? `<section><h2 class="p27-capsule">Experience</h2>${expHtml}</section>` : ""}
        ${(data.projects ?? []).length ? `<section><h2 class="p27-capsule">Projects</h2><ul class="p27-list">${(data.projects ?? []).slice(0, 3).map((p) => `<li><strong>${escapeHtml(p.name)}</strong> — ${escapeHtml(p.description)}</li>`).join("")}</ul></section>` : ""}
        ${(data.certifications ?? []).length ? `<section><h2 class="p27-capsule">Certifications</h2><ul class="p27-list">${(data.certifications ?? []).slice(0, 3).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul></section>` : ""}
      </main>
      <aside class="p27-side">
        ${data.summary ? `<section><h2 class="p27-box-h2">Profile</h2><p class="p27-bio">${escapeHtml(data.summary)}</p></section>` : ""}
        ${skills.length ? `<section><h2 class="p27-box-h2">Skills</h2>${skills.map((s, idx) => `<div class="p27-bar-row"><div class="p27-bar-lbl">${escapeHtml(s)}</div><div class="p27-track"><span style="width:${Math.max(52, 92 - idx * 8)}%"></span></div></div>`).join("")}</section>` : ""}
        <section>
          <h2 class="p27-box-h2">Information</h2>
          ${info.phone ? `<div class="p27-ci"><span class="p27-cico">☎</span><span>${escapeHtml(info.phone)}</span></div>` : ""}
          ${info.email ? `<div class="p27-ci"><span class="p27-cico">✉</span><span>${escapeHtml(info.email)}</span></div>` : ""}
          ${info.address ? `<div class="p27-ci"><span class="p27-cico">⌖</span><span>${escapeHtml(info.address)}</span></div>` : ""}
          ${data.languages?.length ? `<div class="p27-ci"><span class="p27-cico">文</span><span>${data.languages.map(escapeHtml).join(", ")}</span></div>` : ""}
        </section>
      </aside>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro27", css, content, options);
}
