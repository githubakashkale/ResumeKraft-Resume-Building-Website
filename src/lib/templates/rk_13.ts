import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * RK 13 — Framed Classic
 * Minimal executive white layout with bold black rectangular name box,
 * optional centered circular photo, symmetric 2-column grid divided by a
 * crisp vertical hairline, and centered footer section.
 */
export function renderRk13(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#111827";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data).slice(0, 6);

  const initials = (info.name || "YN")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="rk13-photo-img" />`
    : `<div class="rk13-photo-placeholder">${escapeHtml(initials)}</div>`;

  const expHtml = (data.experience ?? []).map((item) => `
    <article class="rk13-item rk13-right-align">
      <h3>${escapeHtml(item.title)} <span>(${escapeHtml(item.duration)})</span></h3>
      <div class="rk13-sub">${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</div>
      ${item.bullets?.length ? `<p class="rk13-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>` : ""}
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).map((item) => `
    <article class="rk13-item">
      <h3>${escapeHtml(item.degree)} <span>(${escapeHtml(item.year)})</span></h3>
      <div class="rk13-sub">${escapeHtml(item.institution)}</div>
      ${item.grade ? `<p class="rk13-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const footerItems = (data.projects ?? []).length
    ? (data.projects ?? []).slice(0, 2).map((p) => `${p.name} — ${p.description}`)
    : [...(data.certifications ?? []), ...(data.achievements ?? [])].slice(0, 3);
  const footerHeading = data.projects?.length ? "Projects" : data.certifications?.length ? "Certifications" : "Highlights";

  const css = `
    body.tpl-rk13 .page {
      min-height: 297mm;
      background: #fff;
      font-family: var(--rk-font);
      color: #27272a;
      padding: 15mm 14mm 12mm 14mm;
      display: flex;
      flex-direction: column;
    }
    .rk13-header {
      text-align: center;
      margin-bottom: 7mm;
    }
    .rk13-name-box {
      display: inline-block;
      border: 0.9mm solid ${accent};
      padding: 3.5mm 14mm;
      margin-bottom: 3.5mm;
    }
    .rk13-name {
      font-size: 20pt;
      font-weight: 500;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: ${accent};
    }
    .rk13-role {
      font-size: 9.8pt;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #27272a;
      margin-bottom: 4mm;
    }
    .rk13-photo {
      width: 28mm;
      height: 28mm;
      border-radius: 50%;
      background: #e5e7eb;
      overflow: hidden;
      margin: 0 auto 3mm auto;
    }
    .rk13-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .rk13-photo-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16pt;
      font-weight: 700;
      color: #9ca3af;
    }
    .rk13-summary {
      font-size: 8.3pt;
      line-height: 1.5;
      color: #52525b;
      max-width: 145mm;
      margin: 0 auto;
    }
    .rk13-grid {
      flex: 1;
      display: grid;
      grid-template-columns: 1fr 1fr;
    }
    .rk13-left {
      padding-right: 7mm;
      border-right: 0.3mm solid #cbd5e1;
      display: flex;
      flex-direction: column;
      gap: 6mm;
      text-align: right;
    }
    .rk13-right {
      padding-left: 7mm;
      display: flex;
      flex-direction: column;
      gap: 6mm;
      text-align: left;
    }
    .rk13-h2 {
      font-size: 11.5pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #18181b;
      margin-bottom: 3.5mm;
    }
    .rk13-item { margin-bottom: 4mm; }
    .rk13-item h3 { font-size: 9pt; font-weight: 700; color: #18181b; }
    .rk13-item h3 span { font-style: italic; font-weight: 600; color: #3f3f46; }
    .rk13-sub { font-size: 8.3pt; font-style: italic; color: #71717a; margin: 0.6mm 0 1.2mm 0; }
    .rk13-desc { font-size: 8pt; line-height: 1.48; color: #52525b; }
    .rk13-info-item { margin-bottom: 3.2mm; font-size: 8.2pt; word-break: break-word; }
    .rk13-info-label { font-weight: 700; color: #18181b; margin-bottom: 0.4mm; }
    .rk13-bar-row {
      display: grid;
      grid-template-columns: 28mm 1fr;
      align-items: center;
      gap: 3mm;
      margin-bottom: 2.8mm;
      font-size: 8.4pt;
      font-weight: 600;
      color: #27272a;
    }
    .rk13-track { height: 2.3mm; background: #d4d4d8; position: relative; }
    .rk13-track span { position: absolute; inset: 0 auto 0 0; background: #6b7280; }
    .rk13-footer {
      border-top: 0.35mm solid #cbd5e1;
      margin-top: 8mm;
      padding-top: 5mm;
      text-align: center;
    }
    .rk13-foot-item { font-size: 8.1pt; color: #52525b; line-height: 1.5; }
    .rk13-foot-item + .rk13-foot-item { margin-top: 1.2mm; }
  `;

  const content = `
    <header class="rk13-header">
      <div class="rk13-name-box"><h1 class="rk13-name">${escapeHtml(info.name || "Your Name")}</h1></div>
      ${info.jobTitle ? `<div class="rk13-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      <div class="rk13-photo">${photoHtml}</div>
      ${data.summary ? `<p class="rk13-summary">${escapeHtml(data.summary)}</p>` : ""}
    </header>
    <main class="rk13-grid">
      <div class="rk13-left">
        ${expHtml ? `<section><h2 class="rk13-h2">Experience</h2>${expHtml}</section>` : ""}
        <section>
          <h2 class="rk13-h2">Personal Info</h2>
          ${info.address ? `<div class="rk13-info-item"><div class="rk13-info-label">Address</div><div>${escapeHtml(info.address)}</div></div>` : ""}
          ${info.phone ? `<div class="rk13-info-item"><div class="rk13-info-label">Phone</div><div>${escapeHtml(info.phone)}</div></div>` : ""}
          ${info.email ? `<div class="rk13-info-item"><div class="rk13-info-label">Email</div><div>${escapeHtml(info.email)}</div></div>` : ""}
          ${(info.links ?? []).slice(0, 2).map((l) => `<div class="rk13-info-item"><div class="rk13-info-label">Link</div><div>${escapeHtml(l)}</div></div>`).join("")}
        </section>
      </div>
      <div class="rk13-right">
        ${eduHtml ? `<section><h2 class="rk13-h2">Education</h2>${eduHtml}</section>` : ""}
        ${skills.length ? `<section><h2 class="rk13-h2">Skills</h2>${skills.map((s, idx) => `<div class="rk13-bar-row"><span>${escapeHtml(s)}</span><div class="rk13-track"><span style="width:${Math.max(55, 92 - idx * 7)}%"></span></div></div>`).join("")}</section>` : ""}
        ${data.languages?.length ? `<section><h2 class="rk13-h2">Language</h2>${data.languages.slice(0, 4).map((l, idx) => `<div class="rk13-bar-row"><span>${escapeHtml(l)}</span><div class="rk13-track"><span style="width:${Math.max(52, 94 - idx * 12)}%"></span></div></div>`).join("")}</section>` : ""}
      </div>
    </main>
    ${footerItems.length ? `<footer class="rk13-footer"><h2 class="rk13-h2" style="margin-bottom:2.5mm">${escapeHtml(footerHeading)}</h2>${footerItems.map((f) => `<div class="rk13-foot-item">${escapeHtml(f)}</div>`).join("")}</footer>` : ""}
  `;

  return renderDocument(info.name || "Resume", "tpl-rk13", css, content, options);
}
