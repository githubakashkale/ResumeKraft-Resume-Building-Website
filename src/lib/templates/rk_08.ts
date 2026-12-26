import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * RK 08 — Buttercup Timeline
 * Full-height warm cream sidebar with circular photo, thick black rule,
 * gold language bars & contact icons; crisp white main column with
 * golden circle-check vertical timeline nodes.
 */
export function renderRk08(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#F5B800";
  const sideBg = "#FBF1CC";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data).slice(0, 8);
  const nameWords = (info.name || "Your Name").trim().split(/\s+/);

  const initials = nameWords
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="rk08-photo-img" />`
    : `<div class="rk08-photo-placeholder">${escapeHtml(initials)}</div>`;

  const stackedName = nameWords.map((w) => `<div>${escapeHtml(w)}</div>`).join("");

  const langHtml = (data.languages?.length ? data.languages : ["English"]).slice(0, 4).map((lang, idx) => {
    const pct = Math.max(58, 100 - idx * 14);
    return `<div class="rk08-lang-row"><span>${escapeHtml(lang)}</span><div class="rk08-lang-track"><span style="width:${pct}%"></span></div></div>`;
  }).join("");

  const contactRows = [
    info.phone ? `<div class="rk08-contact-row"><span>☎</span><span>${escapeHtml(info.phone)}</span></div>` : "",
    info.address ? `<div class="rk08-contact-row"><span>⌖</span><span>${escapeHtml(info.address)}</span></div>` : "",
    info.email ? `<div class="rk08-contact-row"><span>✉</span><span>${escapeHtml(info.email)}</span></div>` : "",
    ...(info.links ?? []).slice(0, 2).map((l) => `<div class="rk08-contact-row"><span>↗</span><span>${escapeHtml(l)}</span></div>`),
  ].filter(Boolean).join("");

  const expTimeline = (data.experience ?? []).map((item) => `
    <article class="rk08-tl-item">
      <div class="rk08-tl-node">✓</div>
      <h3 class="rk08-tl-title">${escapeHtml(item.company.toUpperCase())}</h3>
      <div class="rk08-tl-sub"><strong>${escapeHtml(item.title)}</strong> / <span>${escapeHtml(item.duration)}</span></div>
      ${item.bullets?.length ? `<ul class="rk08-bullets">${item.bullets.slice(0, 3).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
    </article>
  `).join("");

  const eduTimeline = (data.education ?? []).map((item) => `
    <article class="rk08-tl-item">
      <div class="rk08-tl-node">✓</div>
      <h3 class="rk08-tl-title">${escapeHtml(item.institution.toUpperCase())}</h3>
      <div class="rk08-tl-sub"><strong>${escapeHtml(item.degree)}</strong> / <span>${escapeHtml(item.year)}</span></div>
      ${item.grade ? `<ul class="rk08-bullets"><li>Grade: ${escapeHtml(item.grade)}</li></ul>` : ""}
    </article>
  `).join("");

  const activities = [
    ...(data.projects ?? []).map((p) => ({ label: p.name, meta: p.description })),
    ...(data.achievements ?? []).map((a) => ({ label: a, meta: "" })),
    ...(data.certifications ?? []).map((c) => ({ label: c, meta: "" })),
  ].slice(0, 4);

  const css = `
    body.tpl-rk08 .page {
      display: grid;
      grid-template-columns: 36% 64%;
      min-height: 297mm;
      background: #fff;
      font-family: var(--rk-font);
      color: #27272a;
    }
    .rk08-side {
      background: ${sideBg};
      padding: 10mm 8mm;
      display: flex;
      flex-direction: column;
      gap: 6.5mm;
    }
    .rk08-photo {
      width: 44mm;
      height: 44mm;
      border-radius: 50%;
      background: #d4d4d8;
      overflow: hidden;
      margin: 0 auto;
    }
    .rk08-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .rk08-photo-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 28pt;
      font-weight: 700;
      color: #6b7280;
    }
    .rk08-name {
      font-size: 23pt;
      font-weight: 600;
      line-height: 1.12;
      color: #18181b;
    }
    .rk08-role { font-size: 10pt; font-weight: 600; color: #52525b; margin-top: 1.5mm; }
    .rk08-black-rule { height: 1.6mm; background: #0a0a0c; margin-top: 2mm; }
    .rk08-bio { font-size: 8.1pt; line-height: 1.5; color: #18181b; }
    .rk08-side-h3 {
      font-size: 10.5pt;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #27272a;
      padding-bottom: 1.5mm;
      border-bottom: 0.35mm solid #52525b;
      margin-bottom: 3mm;
    }
    .rk08-lang-row {
      display: grid;
      grid-template-columns: 18mm 1fr;
      align-items: center;
      gap: 2mm;
      font-size: 8.3pt;
      font-weight: 600;
      margin-bottom: 2.5mm;
    }
    .rk08-lang-track {
      height: 2.3mm;
      background: #a1a1aa;
      position: relative;
    }
    .rk08-lang-track span {
      position: absolute;
      inset: 0 auto 0 0;
      background: #d4aa21;
    }
    .rk08-contact-row {
      display: grid;
      grid-template-columns: 5.5mm 1fr;
      gap: 2mm;
      font-size: 8.2pt;
      line-height: 1.48;
      margin-bottom: 2.8mm;
      word-break: break-word;
    }
    .rk08-skill-tags { display: flex; flex-wrap: wrap; gap: 1.6mm; }
    .rk08-skill-tag {
      padding: 1mm 2.4mm;
      background: rgba(255,255,255,0.7);
      border: 0.3mm solid #d4aa21;
      border-radius: 999px;
      font-size: 7.4pt;
      font-weight: 600;
      color: #27272a;
    }
    .rk08-main {
      padding: 11mm 11mm 10mm 10mm;
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .rk08-h2 {
      font-size: 11pt;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #27272a;
      padding-bottom: 1.5mm;
      border-bottom: 0.35mm solid #71717a;
      margin-bottom: 4mm;
      display: inline-block;
      min-width: 44mm;
    }
    .rk08-timeline {
      position: relative;
      padding-left: 14mm;
    }
    .rk08-timeline::before {
      content: "";
      position: absolute;
      left: 5mm;
      top: 2mm;
      bottom: 2mm;
      width: 0.35mm;
      background: #71717a;
    }
    .rk08-tl-item {
      position: relative;
      margin-bottom: 5mm;
    }
    .rk08-tl-node {
      position: absolute;
      left: -14mm;
      top: 0;
      width: 10mm;
      height: 10mm;
      border-radius: 50%;
      background: ${accent};
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11pt;
      font-weight: 700;
    }
    .rk08-tl-title { font-size: 10.2pt; font-weight: 800; color: #18181b; }
    .rk08-tl-sub { font-size: 8.6pt; color: #3f3f46; margin: 0.8mm 0; }
    .rk08-tl-sub span { color: #9ca3af; font-style: italic; }
    .rk08-bullets { margin: 1.2mm 0 0 0; padding-left: 4.5mm; font-size: 8pt; color: #52525b; line-height: 1.45; }
    .rk08-act-item {
      padding: 2.8mm 0;
      border-bottom: 0.3mm solid #d4d4d8;
    }
    .rk08-act-title { font-size: 9pt; font-weight: 700; color: #18181b; }
    .rk08-act-meta { font-size: 8pt; color: #52525b; margin-top: 0.8mm; }
  `;

  const content = `
    <aside class="rk08-side">
      <div class="rk08-photo">${photoHtml}</div>
      <div>
        <h1 class="rk08-name">${stackedName}</h1>
        ${info.jobTitle ? `<div class="rk08-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        <div class="rk08-black-rule"></div>
      </div>
      ${data.summary ? `<p class="rk08-bio">${escapeHtml(data.summary)}</p>` : ""}
      ${langHtml ? `<section><h3 class="rk08-side-h3">Languages</h3>${langHtml}</section>` : ""}
      ${skills.length ? `<section><h3 class="rk08-side-h3">Core Skills</h3><div class="rk08-skill-tags">${skills.map((s) => `<span class="rk08-skill-tag">${escapeHtml(s)}</span>`).join("")}</div></section>` : ""}
      ${contactRows ? `<section><h3 class="rk08-side-h3">Contact Me</h3>${contactRows}</section>` : ""}
    </aside>
    <main class="rk08-main">
      ${expTimeline ? `<section><h2 class="rk08-h2">Experience</h2><div class="rk08-timeline">${expTimeline}</div></section>` : ""}
      ${eduTimeline ? `<section><h2 class="rk08-h2">Education</h2><div class="rk08-timeline">${eduTimeline}</div></section>` : ""}
      ${activities.length ? `<section><h2 class="rk08-h2" style="width:100%">Projects &amp; Highlights</h2>${activities.map((a) => `<div class="rk08-act-item"><div class="rk08-act-title">${escapeHtml(a.label)}</div>${a.meta ? `<div class="rk08-act-meta">${escapeHtml(a.meta)}</div>` : ""}</div>`).join("")}</section>` : ""}
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-rk08", css, content, options);
}
