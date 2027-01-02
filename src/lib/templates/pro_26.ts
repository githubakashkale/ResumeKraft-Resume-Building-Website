import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 26 — Mint Gradient
 * Crisp white 2-col layout with circular mint-bordered photo, horizontal mint
 * rule, gradient teal section header bars, and pill-outlined skill meters.
 */
export function renderPro26(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#55B89E";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data).slice(0, 6);
  const initials = (info.name || "YN").split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="p26-photo-img" />`
    : `<div class="p26-photo-ph">${escapeHtml(initials)}</div>`;

  const barHead = (title: string) => `<h2 class="p26-bar-h2">${escapeHtml(title)}</h2>`;

  const eduHtml = (data.education ?? []).map((item) => `
    <div class="p26-item">
      <div class="p26-date">${escapeHtml(item.year)}</div>
      <div class="p26-row-head"><strong>${escapeHtml(item.institution)}</strong><span>${escapeHtml(item.degree)}</span></div>
      ${item.grade ? `<p class="p26-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </div>
  `).join("");

  const expHtml = (data.experience ?? []).map((item) => `
    <div class="p26-item">
      <div class="p26-date">${escapeHtml(item.duration)}</div>
      <div class="p26-row-head"><strong>${escapeHtml(item.company)}</strong><span>${escapeHtml(item.title)}</span></div>
      ${item.bullets?.length ? `<ul class="p26-bullets">${item.bullets.slice(0, 3).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
    </div>
  `).join("");

  const css = `
    body.tpl-pro26 .page { min-height: 297mm; background: #fff; font-family: var(--rk-font); color: #374151; padding: 9mm 11mm 10mm 11mm; }
    .p26-head { display: grid; grid-template-columns: 34mm 1fr; gap: 6mm; align-items: center; margin-bottom: 6mm; position: relative; }
    .p26-photo { width: 32mm; height: 32mm; border-radius: 50%; border: 1.1mm solid ${accent}; background: #e5e7eb; padding: 1mm; overflow: hidden; }
    .p26-photo-img { width: 100%; height: 100%; object-fit: cover; border-radius: 50%; display: block; }
    .p26-photo-ph { width: 100%; height: 100%; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 20pt; font-weight: 700; color: #9ca3af; background: #f3f4f6; }
    .p26-name-row { display: flex; align-items: baseline; justify-content: space-between; gap: 4mm; padding-bottom: 2mm; border-bottom: 1.4mm solid ${accent}; margin-bottom: 2.5mm; }
    .p26-name { font-size: 22pt; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: ${accent}; }
    .p26-role { font-size: 8.8pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: ${accent}; }
    .p26-summary { font-size: 8pt; line-height: 1.48; color: #4b5563; }
    .p26-contact { display: flex; flex-wrap: wrap; gap: 1.5mm 4mm; margin-top: 2mm; font-size: 7.7pt; color: #6b7280; }
    .p26-grid { display: grid; grid-template-columns: 44% 56%; gap: 7mm 9mm; }
    .p26-col { display: flex; flex-direction: column; gap: 5.5mm; }
    .p26-bar-h2 { font-size: 10.2pt; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: #fff; background: linear-gradient(90deg, ${accent} 0%, rgba(85,184,158,0.12) 100%); padding: 1.6mm 3.5mm; margin-bottom: 3mm; }
    .p26-item { margin-bottom: 3.8mm; }
    .p26-date { font-size: 8pt; font-weight: 800; color: #111827; margin-bottom: 0.8mm; }
    .p26-row-head { display: flex; justify-content: space-between; gap: 3mm; font-size: 8.4pt; font-weight: 700; color: #111827; margin-bottom: 1.2mm; }
    .p26-row-head span { font-weight: 600; color: #374151; }
    .p26-desc { font-size: 7.8pt; line-height: 1.46; color: #6b7280; }
    .p26-bullets { margin: 0; padding-left: 4mm; font-size: 7.8pt; line-height: 1.46; color: #6b7280; }
    .p26-bullets li { margin-bottom: 0.9mm; }
    .p26-list { margin: 0; padding: 0; list-style: none; font-size: 7.9pt; color: #6b7280; line-height: 1.6; }
    .p26-bar-row { display: grid; grid-template-columns: 24mm 1fr; align-items: center; gap: 2.5mm; margin-bottom: 2.8mm; font-size: 7.8pt; color: #6b7280; }
    .p26-pill-track { height: 2.4mm; border: 0.35mm solid ${accent}; border-radius: 999px; overflow: hidden; padding: 0.2mm; }
    .p26-pill-track span { display: block; height: 100%; background: ${accent}; border-radius: 999px; }
    .p26-hobbies { display: flex; flex-wrap: wrap; gap: 2mm; }
    .p26-hobby { padding: 1mm 2.8mm; border: 0.35mm solid ${accent}; border-radius: 999px; font-size: 7.6pt; color: ${accent}; font-weight: 600; }
  `;

  const content = `
    <header class="p26-head">
      <div class="p26-photo">${photoHtml}</div>
      <div>
        <div class="p26-name-row">
          <h1 class="p26-name">${escapeHtml(info.name || "Your Name")}</h1>
          ${info.jobTitle ? `<div class="p26-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        </div>
        ${data.summary ? `<p class="p26-summary">${escapeHtml(data.summary)}</p>` : ""}
        <div class="p26-contact">
          ${info.email ? `<span>✉ ${escapeHtml(info.email)}</span>` : ""}
          ${info.phone ? `<span>☎ ${escapeHtml(info.phone)}</span>` : ""}
          ${info.address ? `<span>⌖ ${escapeHtml(info.address)}</span>` : ""}
        </div>
      </div>
    </header>
    <main class="p26-grid">
      <div class="p26-col">
        ${eduHtml ? `<section>${barHead("Education")}${eduHtml}</section>` : ""}
        ${(data.certifications ?? []).length ? `<section>${barHead("Certificate")}<ul class="p26-list">${(data.certifications ?? []).slice(0, 4).map((c) => `<li>• ${escapeHtml(c)}</li>`).join("")}</ul></section>` : ""}
        ${(data.projects ?? []).length ? `<section>${barHead("Selected Projects")}${(data.projects ?? []).slice(0, 2).map((p) => `<div class="p26-item"><div class="p26-date">${escapeHtml(p.name)}</div><p class="p26-desc">${escapeHtml(p.description)}</p></div>`).join("")}</section>` : ""}
        ${data.hobbies?.length ? `<section>${barHead("Hobbies")}<div class="p26-hobbies">${data.hobbies.map((h) => `<span class="p26-hobby">${escapeHtml(h)}</span>`).join("")}</div></section>` : ""}
      </div>
      <div class="p26-col">
        ${expHtml ? `<section>${barHead("Experience")}${expHtml}</section>` : ""}
        ${skills.length ? `<section>${barHead("Skills")}${skills.map((s, idx) => `<div class="p26-bar-row"><span>${escapeHtml(s)}</span><div class="p26-pill-track"><span style="width:${Math.max(54, 92 - idx * 8)}%"></span></div></div>`).join("")}</section>` : ""}
        ${(data.achievements ?? []).length ? `<section>${barHead("Honors")}<ul class="p26-list">${(data.achievements ?? []).slice(0, 3).map((a) => `<li>• ${escapeHtml(a)}</li>`).join("")}</ul></section>` : ""}
        ${data.languages?.length ? `<section>${barHead("Languages")}<p class="p26-desc">${data.languages.map(escapeHtml).join(" · ")}</p></section>` : ""}
      </div>
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro26", css, content, options);
}
