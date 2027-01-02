import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 24 — Azure Diagonal
 * Dynamic diagonal azure-blue corner shape with white right-aligned contact
 * info, square left photo, crisp 2-col layout with blue dot headers & icons.
 */
export function renderPro24(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#0099E5";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data).slice(0, 6);
  const initials = (info.name || "YN").split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="p24-photo-img" />`
    : `<div class="p24-photo-ph">${escapeHtml(initials)}</div>`;

  const expHtml = (data.experience ?? []).map((item) => `
    <article class="p24-item">
      <div class="p24-item-head"><span class="p24-dot"></span><strong>${escapeHtml(item.company)}</strong><span class="p24-date">${escapeHtml(item.duration)}</span></div>
      <div class="p24-sub">${escapeHtml(item.title)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</div>
      ${item.bullets?.length ? `<p class="p24-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>` : ""}
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).map((item) => `
    <article class="p24-item">
      <div class="p24-item-head"><span class="p24-dot"></span><strong>${escapeHtml(item.institution)}</strong><span class="p24-date">${escapeHtml(item.year)}</span></div>
      <div class="p24-sub">${escapeHtml(item.degree)}</div>
      ${item.grade ? `<p class="p24-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const css = `
    body.tpl-pro24 .page { min-height: 297mm; background: #fff; font-family: var(--rk-font); color: #374151; }
    .p24-head { position: relative; min-height: 44mm; padding: 8mm 10mm 6mm 10mm; display: grid; grid-template-columns: 32mm 1fr 78mm; gap: 6mm; align-items: center; overflow: hidden; }
    .p24-head-bg { position: absolute; top: 0; right: 0; width: 48%; height: 100%; background: ${accent}; clip-path: polygon(22% 0, 100% 0, 100% 100%, 0 100%); z-index: 0; }
    .p24-head-bg::before { content: ""; position: absolute; left: 2%; top: 0; width: 5%; height: 100%; background: rgba(255,255,255,0.45); transform: skewX(-18deg); }
    .p24-photo { position: relative; z-index: 1; width: 32mm; height: 34mm; background: #e5e7eb; overflow: hidden; box-shadow: 0 2mm 5mm rgba(0,0,0,0.1); }
    .p24-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .p24-photo-ph { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 20pt; font-weight: 700; color: #9ca3af; }
    .p24-id { position: relative; z-index: 1; }
    .p24-name { font-size: 20pt; font-weight: 700; color: ${accent}; letter-spacing: 0.03em; text-transform: uppercase; }
    .p24-role { font-size: 9.5pt; font-weight: 600; color: ${accent}; margin-top: 2mm; }
    .p24-hcontact { position: relative; z-index: 1; color: #fff; text-align: right; font-size: 8pt; line-height: 1.75; }
    .p24-hc-row { display: flex; justify-content: flex-end; align-items: center; gap: 2mm; word-break: break-word; }
    .p24-hc-ico { width: 4.5mm; height: 4.5mm; border-radius: 50%; background: #003a5d; color: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 6.2pt; flex-shrink: 0; }
    .p24-body { display: grid; grid-template-columns: 36% 64%; gap: 8mm; padding: 6mm 10mm 10mm 10mm; }
    .p24-side, .p24-main { display: flex; flex-direction: column; gap: 5.5mm; }
    .p24-h2 { font-size: 10pt; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase; color: #004e7c; display: flex; align-items: center; gap: 2mm; margin-bottom: 3mm; }
    .p24-h2-ico { color: ${accent}; font-size: 10.5pt; }
    .p24-bio { font-size: 8pt; line-height: 1.5; color: #4b5563; }
    .p24-bar-row { margin-bottom: 2.6mm; }
    .p24-bar-lbl { display: flex; align-items: center; gap: 2mm; font-size: 8pt; font-weight: 600; color: #1f2937; margin-bottom: 1mm; }
    .p24-dot { width: 2.2mm; height: 2.2mm; border-radius: 50%; background: #004e7c; flex-shrink: 0; display: inline-block; }
    .p24-track { height: 2.2mm; background: #e5e7eb; overflow: hidden; }
    .p24-track span { display: block; height: 100%; background: ${accent}; }
    .p24-list { margin: 0; padding: 0; list-style: none; font-size: 7.9pt; color: #4b5563; line-height: 1.6; }
    .p24-item { margin-bottom: 3.6mm; }
    .p24-item-head { display: flex; align-items: center; gap: 2.2mm; font-size: 8.8pt; color: #111827; }
    .p24-date { margin-left: auto; font-size: 7.8pt; font-weight: 700; color: #1f2937; }
    .p24-sub { display: inline-block; font-size: 7.8pt; color: ${accent}; font-weight: 600; margin: 1mm 0 1.2mm 4.4mm; background: #f0f9ff; padding: 0.6mm 2.2mm; border-radius: 0.8mm; }
    .p24-desc { font-size: 7.9pt; line-height: 1.46; color: #4b5563; padding-left: 4.4mm; }
    .p24-hobbies { display: flex; flex-wrap: wrap; gap: 2mm; }
    .p24-hobby { padding: 1.2mm 3mm; border: 0.35mm solid ${accent}; border-radius: 999px; font-size: 7.6pt; font-weight: 600; color: #004e7c; }
  `;

  const content = `
    <header class="p24-head">
      <div class="p24-head-bg"></div>
      <div class="p24-photo">${photoHtml}</div>
      <div class="p24-id">
        <h1 class="p24-name">${escapeHtml(info.name || "Your Name")}</h1>
        ${info.jobTitle ? `<div class="p24-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      <div class="p24-hcontact">
        ${info.phone ? `<div class="p24-hc-row"><span>${escapeHtml(info.phone)}</span><span class="p24-hc-ico">☎</span></div>` : ""}
        ${info.email ? `<div class="p24-hc-row"><span>${escapeHtml(info.email)}</span><span class="p24-hc-ico">✉</span></div>` : ""}
        ${info.address ? `<div class="p24-hc-row"><span>${escapeHtml(info.address)}</span><span class="p24-hc-ico">⌖</span></div>` : ""}
        ${(info.links ?? []).slice(0, 1).map((l) => `<div class="p24-hc-row"><span>${escapeHtml(l)}</span><span class="p24-hc-ico">↗</span></div>`).join("")}
      </div>
    </header>
    <div class="p24-body">
      <aside class="p24-side">
        ${data.summary ? `<section><h2 class="p24-h2"><span class="p24-h2-ico">●</span>About Me</h2><p class="p24-bio">${escapeHtml(data.summary)}</p></section>` : ""}
        ${skills.length ? `<section><h2 class="p24-h2"><span class="p24-h2-ico">⚙</span>Master Software</h2>${skills.map((s, idx) => `<div class="p24-bar-row"><div class="p24-bar-lbl"><span class="p24-dot"></span><span>${escapeHtml(s)}</span></div><div class="p24-track"><span style="width:${Math.max(48, 92 - idx * 8)}%"></span></div></div>`).join("")}</section>` : ""}
        ${(data.certifications ?? []).length ? `<section><h2 class="p24-h2"><span class="p24-h2-ico">★</span>Certificates</h2><ul class="p24-list">${(data.certifications ?? []).slice(0, 4).map((c) => `<li>• ${escapeHtml(c)}</li>`).join("")}</ul></section>` : ""}
        ${data.languages?.length ? `<section><h2 class="p24-h2"><span class="p24-h2-ico">文</span>Languages</h2><p class="p24-bio">${data.languages.map(escapeHtml).join(", ")}</p></section>` : ""}
      </aside>
      <main class="p24-main">
        ${eduHtml ? `<section><h2 class="p24-h2"><span class="p24-h2-ico">▲</span>Education</h2>${eduHtml}</section>` : ""}
        ${expHtml ? `<section><h2 class="p24-h2"><span class="p24-h2-ico">■</span>Job Experience</h2>${expHtml}</section>` : ""}
        ${(data.projects ?? []).length ? `<section><h2 class="p24-h2"><span class="p24-h2-ico">◆</span>Projects</h2>${(data.projects ?? []).slice(0, 2).map((p) => `<div class="p24-item"><div class="p24-item-head"><span class="p24-dot"></span><strong>${escapeHtml(p.name)}</strong></div><p class="p24-desc">${escapeHtml(p.description)}</p></div>`).join("")}</section>` : ""}
        ${data.hobbies?.length ? `<section><h2 class="p24-h2"><span class="p24-h2-ico">♥</span>Hobbies</h2><div class="p24-hobbies">${data.hobbies.map((h) => `<span class="p24-hobby">${escapeHtml(h)}</span>`).join("")}</div></section>` : ""}
      </main>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro24", css, content, options);
}
