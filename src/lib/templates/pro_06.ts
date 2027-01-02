import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 06 — Botanical Frame
 * Crisp single-column editorial resume framed in deep botanical green with
 * subtle inline SVG tropical foliage accents and oval portrait header.
 */
export function renderPro06(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#2D6E2E";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const nameText = info.name || "Your Name";
  const initials = nameText
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("") || "YN";

  const avatarHtml = info.photoUrl
    ? `<img class="p06-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p06-photo p06-monogram">${escapeHtml(initials)}</div>`;

  const contactLine = [info.address, info.phone, info.email, ...(info.links ?? []).slice(0, 1)]
    .filter(Boolean)
    .map(escapeHtml)
    .join(" · ");

  const projHtml = (data.projects ?? []).slice(0, 2).map((p) => `
    <div class="p06-block">
      <div class="p06-sub-title">${escapeHtml(p.name)}${p.technologies?.length ? ` (${p.technologies.map(escapeHtml).join(", ")})` : ""}</div>
      <ul class="p06-bullets"><li>${escapeHtml(p.description)}</li></ul>
    </div>
  `).join("");

  const expTable = (data.experience ?? []).slice(0, 4).map((item) => `
    <div class="p06-exp-row">
      <span class="p06-exp-date">${escapeHtml(item.duration)}</span>
      <span class="p06-exp-role">${escapeHtml(item.title)}</span>
      <span class="p06-exp-org">${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</span>
    </div>
    ${item.bullets?.length
      ? `<ul class="p06-bullets p06-exp-bul">${item.bullets.slice(0, 2).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
      : ""}
  `).join("");

  const eduHtml = (data.education ?? []).slice(0, 3).map((item) => `
    <div class="p06-edu-row">
      <strong>${escapeHtml(item.degree)}</strong> — ${escapeHtml(item.institution)} (${escapeHtml(item.year)})${item.grade ? ` · ${escapeHtml(item.grade)}` : ""}
    </div>
  `).join("");

  const certs = [...(data.certifications ?? []), ...(data.achievements ?? [])].slice(0, 4);

  const css = `
    body.tpl-pro06 .page {
      position: relative;
      background: #fff;
      font-family: var(--rk-font);
      color: #1f2937;
      padding: 4.5mm;
      font-size: 8.2pt;
      line-height: 1.44;
    }
    .p06-frame {
      border: 1.8px solid ${accent};
      min-height: 288mm;
      padding: 10mm 12mm 24mm 12mm;
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 4.6mm;
      background: #fff;
    }
    .p06-leaf-tl {
      position: absolute;
      top: -2mm;
      left: -2mm;
      width: 28mm;
      height: 30mm;
      pointer-events: none;
      z-index: 2;
    }
    .p06-leaf-bottom {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 22mm;
      pointer-events: none;
      z-index: 2;
    }
    .p06-header {
      position: relative;
      text-align: center;
      padding: 2mm 28mm 4mm 20mm;
    }
    .p06-photo-pos {
      position: absolute;
      top: -2mm;
      right: -2mm;
    }
    .p06-photo {
      width: 26mm;
      height: 32mm;
      border-radius: 50%;
      object-fit: cover;
      border: 2.5px solid ${accent};
      box-shadow: 0 0 0 3px rgba(45, 110, 46, 0.12);
      display: block;
    }
    .p06-monogram {
      background: ${accent};
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18pt;
      font-weight: 700;
    }
    .p06-name {
      font-size: 20pt;
      font-weight: 700;
      color: #111827;
      letter-spacing: 0.02em;
    }
    .p06-contact {
      margin-top: 1.8mm;
      font-size: 8pt;
      color: #374151;
    }
    .p06-rule {
      border: 0;
      border-top: 1.2px dotted ${accent};
      margin: 0;
    }
    .p06-sec {
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: 2.2mm;
    }
    .p06-h2 {
      font-size: 10.6pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #111827;
    }
    .p06-summary {
      font-size: 8.2pt;
      color: #374151;
      max-width: 158mm;
      margin: 0 auto;
    }
    .p06-block {
      text-align: left;
      padding: 0 8mm;
    }
    .p06-sub-title {
      font-size: 8.6pt;
      font-weight: 700;
      color: ${accent};
      margin-bottom: 1.1mm;
    }
    .p06-bullets {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 1mm;
      text-align: left;
    }
    .p06-bullets li {
      position: relative;
      padding-left: 4mm;
      font-size: 8pt;
      color: #1f2937;
    }
    .p06-bullets li::before {
      content: "";
      position: absolute;
      left: 0.8mm;
      top: 1.8mm;
      width: 1.4mm;
      height: 1.4mm;
      border-radius: 50%;
      background: ${accent};
    }
    .p06-exp-list {
      padding: 0 6mm;
      display: flex;
      flex-direction: column;
      gap: 1.4mm;
    }
    .p06-exp-row {
      display: grid;
      grid-template-columns: 26% 36% 38%;
      gap: 3mm;
      text-align: left;
      font-size: 8.4pt;
      font-weight: 700;
      color: #111827;
      padding-top: 1.4mm;
    }
    .p06-exp-date { color: ${accent}; }
    .p06-exp-bul { padding-left: 2mm; margin-bottom: 1.2mm; }
    .p06-edu-row {
      font-size: 8.1pt;
      color: #1f2937;
    }
    .p06-tags {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 1.8mm;
    }
    .p06-tag {
      border: 1px solid ${accent};
      color: ${accent};
      padding: 0.8mm 2.8mm;
      border-radius: 999px;
      font-size: 7.5pt;
      font-weight: 600;
    }
  `;

  const content = `
    <div class="p06-frame">
      <svg class="p06-leaf-tl" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <path d="M18 12 C48 4, 82 22, 92 62 C68 88, 28 96, 10 66 C4 44, 6 24, 18 12Z" fill="${accent}" fill-opacity="0.88"/>
        <path d="M18 14 Q52 40 78 72" stroke="#ffffff" stroke-width="2" stroke-opacity="0.7"/>
        <path d="M36 28 Q26 42 18 52 M48 40 Q36 56 26 68 M62 54 Q52 68 42 78 M42 26 Q58 24 72 28 M54 40 Q70 38 82 44" stroke="#ffffff" stroke-width="2" stroke-opacity="0.7"/>
      </svg>

      <header class="p06-header">
        <h1 class="p06-name">${escapeHtml(nameText)}</h1>
        ${contactLine ? `<div class="p06-contact">${contactLine}</div>` : ""}
        <div class="p06-photo-pos">${avatarHtml}</div>
      </header>

      <hr class="p06-rule" />

      <section class="p06-sec">
        <h2 class="p06-h2">${escapeHtml(info.jobTitle || "Professional Profile")}</h2>
        ${data.summary ? `<p class="p06-summary">${escapeHtml(data.summary)}</p>` : ""}
      </section>

      <hr class="p06-rule" />

      ${projHtml
        ? `<section class="p06-sec">
            <h2 class="p06-h2">Key Projects &amp; Accomplishments</h2>
            ${projHtml}
          </section>
          <hr class="p06-rule" />`
        : ""}

      ${expTable
        ? `<section class="p06-sec">
            <h2 class="p06-h2">Employment History</h2>
            <div class="p06-exp-list">${expTable}</div>
          </section>
          <hr class="p06-rule" />`
        : ""}

      ${eduHtml
        ? `<section class="p06-sec">
            <h2 class="p06-h2">Professional Training &amp; Education</h2>
            ${eduHtml}
            ${certs.length ? `<div class="p06-edu-row">${certs.map(escapeHtml).join(" · ")}</div>` : ""}
          </section>`
        : ""}

      ${skills.length
        ? `<section class="p06-sec">
            <h2 class="p06-h2">Core Skills${(data.languages ?? []).length ? " &amp; Languages" : ""}</h2>
            <div class="p06-tags">
              ${skills.slice(0, 10).map((s) => `<span class="p06-tag">${escapeHtml(s)}</span>`).join("")}
              ${(data.languages ?? []).slice(0, 4).map((l) => `<span class="p06-tag">${escapeHtml(l)}</span>`).join("")}
            </div>
          </section>`
        : ""}

      <svg class="p06-leaf-bottom" viewBox="0 0 800 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M20 90 C30 48, 66 20, 118 28 C126 56, 104 82, 74 90Z" fill="${accent}" fill-opacity="0.82"/>
        <path d="M165 90 C172 60, 198 44, 224 52 C226 70, 210 86, 192 90Z" fill="${accent}" fill-opacity="0.62"/>
        <path d="M285 90 C295 40, 338 14, 386 24 C394 56, 368 82, 336 90Z" fill="${accent}" fill-opacity="0.86"/>
        <path d="M448 90 C464 56, 496 34, 536 42 C536 68, 514 86, 488 90Z" fill="${accent}" fill-opacity="0.58"/>
        <path d="M600 90 C618 42, 662 18, 708 32 C704 62, 676 84, 646 90Z" fill="${accent}" fill-opacity="0.84"/>
        <path d="M726 90 C738 60, 764 40, 792 46 C790 68, 774 84, 756 90Z" fill="${accent}" fill-opacity="0.64"/>
      </svg>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro06", css, content, options);
}
