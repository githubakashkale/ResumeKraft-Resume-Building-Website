import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 56 — Harbor Ice
 * Ultra-clean executive resume with slate-blue typography, crisp top-right
 * contact block, portrait photo, and cool ice-blue sidebar for awards/skills.
 */
export function renderPro56(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#4C627D";
  const sideBg = "#E4EDF6";
  const info = data.personal_info ?? {};
  const soft = (data.skills?.soft?.length ? data.skills.soft : collectSkills(data).slice(0, 4)).slice(0, 5);
  const tech = (data.skills?.technical?.length || data.skills?.tools?.length
    ? [...(data.skills?.technical ?? []), ...(data.skills?.tools ?? [])]
    : collectSkills(data)
  ).slice(0, 5);
  const initials = (info.name || "YN").split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="p56-photo-img" />`
    : `<div class="p56-photo-ph">${escapeHtml(initials)}</div>`;

  const expHtml = (data.experience ?? []).map((item) => `
    <article class="p56-row">
      <div class="p56-date">${escapeHtml(item.duration)}</div>
      <div>
        <div class="p56-job">${escapeHtml(item.title.toUpperCase())}</div>
        <div class="p56-comp">${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</div>
        ${item.bullets?.length ? `<p class="p56-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>` : ""}
      </div>
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).map((item) => `
    <article class="p56-row">
      <div class="p56-date">${escapeHtml(item.year)}</div>
      <div>
        <div class="p56-job">${escapeHtml(item.degree)}</div>
        <div class="p56-comp-blue">${escapeHtml(item.institution)}${item.grade ? ` · ${escapeHtml(item.grade)}` : ""}</div>
      </div>
    </article>
  `).join("");

  const awards = [...(data.achievements ?? []), ...(data.certifications ?? [])].slice(0, 5);

  const css = `
    body.tpl-pro56 .page { display: grid; grid-template-columns: 68% 32%; min-height: 297mm; background: #fff; font-family: var(--rk-font); color: #27272a; }
    .p56-main { padding: 10mm 9mm 10mm 11mm; display: flex; flex-direction: column; gap: 6mm; }
    .p56-head { display: grid; grid-template-columns: 1fr 26mm; gap: 5mm; align-items: end; }
    .p56-name { font-size: 27pt; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: ${accent}; line-height: 1.02; }
    .p56-role { font-size: 10.5pt; color: #64748b; margin-top: 1.5mm; font-weight: 600; }
    .p56-photo { width: 26mm; height: 32mm; background: #e5e7eb; overflow: hidden; }
    .p56-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .p56-photo-ph { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 18pt; font-weight: 700; color: #9ca3af; }
    .p56-h2 { font-size: 10.5pt; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: #111827; padding-bottom: 1.4mm; border-bottom: 0.45mm solid #111827; margin-bottom: 3.5mm; }
    .p56-summary { font-size: 8.2pt; line-height: 1.52; color: #374151; }
    .p56-row { display: grid; grid-template-columns: 26mm 1fr; gap: 4mm; margin-bottom: 4.5mm; align-items: start; }
    .p56-date { font-size: 8.5pt; font-weight: 600; color: #6b93b8; }
    .p56-job { font-size: 9pt; font-weight: 800; color: #111827; margin-bottom: 0.6mm; }
    .p56-comp { font-size: 8.2pt; color: #374151; margin-bottom: 1.4mm; font-weight: 600; }
    .p56-comp-blue { font-size: 8pt; color: #6b93b8; }
    .p56-desc { font-size: 7.9pt; line-height: 1.48; color: #4b5563; }
    .p56-side { background: ${sideBg}; padding: 10mm 7mm; display: flex; flex-direction: column; gap: 5.5mm; }
    .p56-hcontact { text-align: right; font-size: 8pt; line-height: 1.65; color: #27272a; margin-bottom: 3mm; word-break: break-word; }
    .p56-s-h2 { font-size: 10.2pt; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: #111827; padding-bottom: 1.4mm; border-bottom: 0.45mm solid #111827; margin-bottom: 2.8mm; }
    .p56-s-cat { font-size: 8.4pt; font-weight: 700; color: #111827; margin: 2.2mm 0 1.2mm 0; }
    .p56-s-list { list-style: none; padding: 0; margin: 0; font-size: 7.9pt; line-height: 1.62; color: #374151; }
  `;

  const content = `
    <main class="p56-main">
      <header class="p56-head">
        <div>
          <h1 class="p56-name">${escapeHtml(info.name || "Your Name")}</h1>
          ${info.jobTitle ? `<div class="p56-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        </div>
        <div class="p56-photo">${photoHtml}</div>
      </header>
      ${data.summary ? `<section><h2 class="p56-h2">Summary</h2><p class="p56-summary">${escapeHtml(data.summary)}</p></section>` : ""}
      ${expHtml ? `<section><h2 class="p56-h2">Work Experience</h2>${expHtml}</section>` : ""}
      ${eduHtml ? `<section><h2 class="p56-h2">Education</h2>${eduHtml}</section>` : ""}
      ${(data.projects ?? []).length ? `<section><h2 class="p56-h2">Projects</h2>${(data.projects ?? []).slice(0, 2).map((p) => `<div class="p56-row"><div class="p56-date">Project</div><div><div class="p56-job">${escapeHtml(p.name)}</div><p class="p56-desc">${escapeHtml(p.description)}</p></div></div>`).join("")}</section>` : ""}
    </main>
    <aside class="p56-side">
      <div class="p56-hcontact">
        ${info.phone ? `<div>${escapeHtml(info.phone)}</div>` : ""}
        ${info.email ? `<div>${escapeHtml(info.email)}</div>` : ""}
        ${info.address ? `<div>${escapeHtml(info.address)}</div>` : ""}
        ${(info.links ?? []).slice(0, 1).map((l) => `<div>${escapeHtml(l)}</div>`).join("")}
      </div>
      ${awards.length ? `<section><h2 class="p56-s-h2">Awards</h2><ul class="p56-s-list">${awards.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul></section>` : ""}
      <section>
        <h2 class="p56-s-h2">Skills</h2>
        ${soft.length ? `<div class="p56-s-cat">★ Personal</div><ul class="p56-s-list">${soft.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>` : ""}
        ${tech.length ? `<div class="p56-s-cat">★ Technical</div><ul class="p56-s-list">${tech.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>` : ""}
        ${data.languages?.length ? `<div class="p56-s-cat">★ Languages</div><ul class="p56-s-list">${data.languages.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}</ul>` : ""}
      </section>
      ${data.hobbies?.length ? `<section><h2 class="p56-s-h2">Interests</h2><ul class="p56-s-list">${data.hobbies.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul></section>` : ""}
    </aside>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro56", css, content, options);
}
