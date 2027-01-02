import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 09 — Petrol Slate
 * Split dark-petrol sidebar under a crisp white serif-named portrait header,
 * paired with a timeline-accented right column and dual-column flat skill bars.
 */
export function renderPro09(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#1D3C47";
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
    ? `<img class="p09-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p09-photo p09-monogram">${escapeHtml(initials)}</div>`;

  const contactRows = [
    info.phone
      ? `<div class="p09-crow"><span class="p09-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24 11.4 11.4 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.58 1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg></span><span>${escapeHtml(info.phone)}</span></div>`
      : "",
    info.email
      ? `<div class="p09-crow"><span class="p09-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg></span><span>${escapeHtml(info.email)}</span></div>`
      : "",
    info.address
      ? `<div class="p09-crow"><span class="p09-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg></span><span>${escapeHtml(info.address)}</span></div>`
      : "",
  ].filter(Boolean).join("");

  const linksRows = (info.links ?? []).slice(0, 3).map(
    (l) => `<div class="p09-crow"><span class="p09-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 17.9A8 8 0 0 1 4.1 13H8c.2 2.4.8 4.6 1.8 6.4l1.2.5z"/></svg></span><span>${escapeHtml(l)}</span></div>`
  ).join("");

  const specialList = [
    ...(data.certifications ?? []),
    ...(data.achievements ?? []),
  ].slice(0, 5);

  const expHtml = (data.experience ?? []).slice(0, 3).map((item) => `
    <article class="p09-tl-entry">
      <div class="p09-entry-head">
        <h3>${escapeHtml(item.company)} | ${escapeHtml(item.title)}</h3>
        <span class="p09-date">(${escapeHtml(item.duration)})</span>
      </div>
      ${item.location ? `<div class="p09-loc">${escapeHtml(item.location)}</div>` : ""}
      ${item.bullets?.length
        ? `<p class="p09-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>`
        : ""}
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).slice(0, 3).map((item) => `
    <article class="p09-tl-entry">
      <div class="p09-entry-head">
        <h3>${escapeHtml(item.institution)} | ${escapeHtml(item.degree)}</h3>
        <span class="p09-date">(${escapeHtml(item.year)})</span>
      </div>
      ${item.grade ? `<p class="p09-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).slice(0, 2).map((p) => `
    <article class="p09-tl-entry">
      <div class="p09-entry-head">
        <h3>${escapeHtml(p.name)}</h3>
        ${p.technologies?.length ? `<span class="p09-date">${p.technologies.slice(0, 3).map(escapeHtml).join(", ")}</span>` : ""}
      </div>
      <p class="p09-desc">${escapeHtml(p.description)}</p>
    </article>
  `).join("");

  const skillGrid = skills.slice(0, 8).map((s, idx) => {
    const pct = Math.max(52, 92 - idx * 5);
    return `<div class="p09-skill-row"><span class="p09-skill-lbl">${escapeHtml(s)}</span><div class="p09-track"><span style="width:${pct}%"></span></div></div>`;
  }).join("");

  const css = `
    body.tpl-pro09 .page {
      display: grid;
      grid-template-columns: 34% 66%;
      background: #fff;
      font-family: Georgia, "Times New Roman", serif;
      color: #2b3438;
      font-size: 7.9pt;
      line-height: 1.42;
    }
    .p09-sidebar {
      display: flex;
      flex-direction: column;
    }
    .p09-side-top {
      padding: 8mm 5mm 6mm 5mm;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      background: #fff;
    }
    .p09-photo {
      width: 40mm;
      height: 40mm;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid #e5e7eb;
      display: block;
    }
    .p09-monogram {
      background: ${accent};
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24pt;
      font-weight: 700;
    }
    .p09-name {
      margin-top: 3mm;
      font-size: 16.5pt;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: #111827;
    }
    .p09-obj {
      margin-top: 1.2mm;
      font-family: var(--rk-font);
      font-size: 7.8pt;
      color: #4b5563;
    }
    .p09-side-dark {
      flex: 1;
      background: ${accent};
      color: #fff;
      padding: 7mm 5.5mm 8mm 5.5mm;
      display: flex;
      flex-direction: column;
      gap: 5mm;
      font-family: var(--rk-font);
    }
    .p09-side-h2 {
      display: flex;
      align-items: center;
      gap: 2.2mm;
      font-family: Georgia, "Times New Roman", serif;
      font-size: 9.8pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      padding-bottom: 1.4mm;
      border-bottom: 1px solid rgba(255, 255, 255, 0.25);
      margin-bottom: 2.4mm;
    }
    .p09-hico {
      width: 5.2mm;
      height: 5.2mm;
      color: #fff;
      flex-shrink: 0;
    }
    .p09-hico svg { width: 100%; height: 100%; }
    .p09-crow {
      display: flex;
      align-items: center;
      gap: 2.2mm;
      font-size: 7.4pt;
      margin-bottom: 2mm;
      word-break: break-word;
    }
    .p09-cico {
      width: 5mm;
      height: 5mm;
      border-radius: 50%;
      background: #fff;
      color: ${accent};
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 1.1mm;
      flex-shrink: 0;
    }
    .p09-cico svg { width: 100%; height: 100%; }
    .p09-side-tl {
      border-left: 1px solid rgba(255, 255, 255, 0.55);
      padding-left: 3.4mm;
      margin-left: 1.8mm;
      display: flex;
      flex-direction: column;
      gap: 2mm;
      font-size: 7.5pt;
      opacity: 0.94;
    }
    .p09-side-item {
      position: relative;
    }
    .p09-side-item::before {
      content: "";
      position: absolute;
      left: -4.8mm;
      top: 1.2mm;
      width: 2.3mm;
      height: 2.3mm;
      border-radius: 50%;
      background: ${accent};
      border: 1px solid #fff;
    }
    .p09-main {
      padding: 8mm 8mm 8mm 7.5mm;
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
    }
    .p09-main-h2 {
      display: flex;
      align-items: center;
      gap: 2.4mm;
      font-family: Georgia, "Times New Roman", serif;
      font-size: 11.4pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: ${accent};
      margin-bottom: 2.2mm;
    }
    .p09-mico {
      width: 6mm;
      height: 6mm;
      color: ${accent};
      flex-shrink: 0;
    }
    .p09-mico svg { width: 100%; height: 100%; }
    .p09-tl {
      border-left: 1.2px solid #9ca3af;
      padding-left: 5mm;
      margin-left: 2.6mm;
      display: flex;
      flex-direction: column;
      gap: 2.8mm;
    }
    .p09-tl-entry {
      position: relative;
    }
    .p09-tl-entry::before {
      content: "";
      position: absolute;
      left: -6.4mm;
      top: 0.9mm;
      width: 2.5mm;
      height: 2.5mm;
      border-radius: 50%;
      background: #fff;
      border: 1.2px solid ${accent};
    }
    .p09-entry-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 3mm;
      margin-bottom: 0.6mm;
    }
    .p09-entry-head h3 {
      font-family: Georgia, "Times New Roman", serif;
      font-size: 8.6pt;
      font-weight: 700;
      color: #111827;
    }
    .p09-date {
      font-family: var(--rk-font);
      font-size: 7.4pt;
      color: #4b5563;
      white-space: nowrap;
    }
    .p09-loc {
      font-family: var(--rk-font);
      font-size: 7.3pt;
      color: #6b7280;
      margin-bottom: 0.6mm;
    }
    .p09-desc {
      font-family: Georgia, "Times New Roman", serif;
      font-size: 7.8pt;
      color: #374151;
      line-height: 1.42;
    }
    .p09-skills-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2.2mm 5mm;
      font-family: var(--rk-font);
    }
    .p09-skill-row {
      display: grid;
      grid-template-columns: 20mm 1fr;
      align-items: center;
      gap: 2mm;
    }
    .p09-skill-lbl {
      font-size: 7.4pt;
      color: #1f2937;
      font-weight: 600;
    }
    .p09-track {
      height: 2.4mm;
      border: 1px solid #9ca3af;
      background: #fff;
      padding: 0.4mm;
    }
    .p09-track span {
      display: block;
      height: 100%;
      background: ${accent};
    }
  `;

  const content = `
    <aside class="p09-sidebar">
      <div class="p09-side-top">
        ${avatarHtml}
        <h1 class="p09-name">${escapeHtml(nameText)}</h1>
        ${info.jobTitle ? `<div class="p09-obj">Objective: ${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      <div class="p09-side-dark">
        ${contactRows
          ? `<section>
              <h2 class="p09-side-h2"><span class="p09-hico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM8 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm4 7H4v-1c0-1.3 2.7-2 4-2s4 .7 4 2v1zm8-2h-6v-2h6v2zm0-4h-6V9h6v2z"/></svg></span>Contact Me</h2>
              ${contactRows}
            </section>`
          : ""}
        ${linksRows
          ? `<section>
              <h2 class="p09-side-h2"><span class="p09-hico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7a3.27 3.27 0 0 0 0-1.39l7.05-4.11a3 3 0 1 0-.96-1.75L8.04 9.56a3 3 0 1 0 0 4.88l7.12 4.16a2.9 2.9 0 1 0 2.84-2.52z"/></svg></span>Social</h2>
              ${linksRows}
            </section>`
          : ""}
        ${specialList.length
          ? `<section>
              <h2 class="p09-side-h2"><span class="p09-hico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 7.1-1.01L12 2z"/></svg></span>Special Skills</h2>
              <div class="p09-side-tl">${specialList.map((s) => `<div class="p09-side-item">${escapeHtml(s)}</div>`).join("")}</div>
            </section>`
          : ""}
        ${(data.languages ?? []).length
          ? `<section>
              <h2 class="p09-side-h2">Languages</h2>
              <div class="p09-side-tl">${(data.languages ?? []).slice(0, 5).map((l) => `<div class="p09-side-item">${escapeHtml(l)}</div>`).join("")}</div>
            </section>`
          : ""}
      </div>
    </aside>
    <main class="p09-main">
      ${data.summary
        ? `<section>
            <h2 class="p09-main-h2"><span class="p09-mico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-5 0-9 2.5-9 5.5V22h18v-2.5C21 16.5 17 14 12 14z"/></svg></span>Profile</h2>
            <div class="p09-tl"><div class="p09-tl-entry"><p class="p09-desc">${escapeHtml(data.summary)}</p></div></div>
          </section>`
        : ""}
      ${expHtml
        ? `<section>
            <h2 class="p09-main-h2"><span class="p09-mico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 4h4a2 2 0 0 1 2 2v2h4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h4V6a2 2 0 0 1 2-2zm4 4V6h-4v2h4z"/></svg></span>Experience</h2>
            <div class="p09-tl">${expHtml}</div>
          </section>`
        : ""}
      ${eduHtml
        ? `<section>
            <h2 class="p09-main-h2"><span class="p09-mico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/></svg></span>Education</h2>
            <div class="p09-tl">${eduHtml}</div>
          </section>`
        : ""}
      ${projHtml
        ? `<section>
            <h2 class="p09-main-h2"><span class="p09-mico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0 4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/></svg></span>Projects</h2>
            <div class="p09-tl">${projHtml}</div>
          </section>`
        : ""}
      ${skillGrid
        ? `<section>
            <h2 class="p09-main-h2"><span class="p09-mico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.7 19l-9.1-9.1a6 6 0 0 0-7.7-7.7L9.5 5.8 5.8 9.5 2.2 5.9a6 6 0 0 0 7.7 7.7L19 22.7a1 1 0 0 0 1.4 0l2.3-2.3a1 1 0 0 0 0-1.4z"/></svg></span>Skills</h2>
            <div class="p09-skills-grid">${skillGrid}</div>
          </section>`
        : ""}
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro09", css, content, options);
}
