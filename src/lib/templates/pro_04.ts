import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 04 — Lagoon Rings
 * Deep teal sidebar featuring white-ringed circular portrait, profile summary,
 * 10-ring skill meters, and crisp circular icon headers on the main panel.
 */
export function renderPro04(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#1D8A8A";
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
    ? `<img class="p04-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p04-photo p04-monogram">${escapeHtml(initials)}</div>`;

  const ringMeter = (label: string, filled: number) => {
    const rings = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      .map((n) => `<span class="p04-ring${n <= filled ? " p04-ring--on" : ""}"></span>`)
      .join("");
    return `<div class="p04-skill-row"><div class="p04-skill-lbl">${escapeHtml(label)}</div><div class="p04-rings">${rings}</div></div>`;
  };

  const skillMeters = skills.slice(0, 7).map((s, idx) => ringMeter(s, Math.max(5, 9 - Math.floor(idx / 2)))).join("");

  const contactItems = [
    info.phone
      ? `<div class="p04-crow"><span class="p04-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24 11.4 11.4 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.58 1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg></span><span>${escapeHtml(info.phone)}</span></div>`
      : "",
    info.email
      ? `<div class="p04-crow"><span class="p04-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg></span><span>${escapeHtml(info.email)}</span></div>`
      : "",
    info.address
      ? `<div class="p04-crow"><span class="p04-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg></span><span>${escapeHtml(info.address)}</span></div>`
      : "",
    ...(info.links ?? []).slice(0, 2).map(
      (l) => `<div class="p04-crow"><span class="p04-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.9 12a5 5 0 0 1 5-5h4v2h-4a3 3 0 1 0 0 6h4v2h-4a5 5 0 0 1-5-5zm6-1h4.2v2H9.9v-2zm5.2-4h-4v2h4a3 3 0 1 1 0 6h-4v2h4a5 5 0 0 0 0-10z"/></svg></span><span>${escapeHtml(l)}</span></div>`
    ),
  ].filter(Boolean).join("");

  const eduHtml = (data.education ?? []).slice(0, 3).map((item) => `
    <article class="p04-entry">
      <div class="p04-entry-head">
        <h3>${escapeHtml(item.degree)}</h3>
        <span class="p04-date">${escapeHtml(item.year)}</span>
      </div>
      <p class="p04-desc">${escapeHtml(item.institution)}${item.grade ? ` — Grade: ${escapeHtml(item.grade)}` : ""}</p>
    </article>
  `).join("");

  const expHtml = (data.experience ?? []).slice(0, 4).map((item) => `
    <article class="p04-entry">
      <div class="p04-entry-head">
        <h3>${escapeHtml(item.title)} · ${escapeHtml(item.company)}</h3>
        <span class="p04-date">${escapeHtml(item.duration)}</span>
      </div>
      ${item.location ? `<div class="p04-loc">${escapeHtml(item.location)}</div>` : ""}
      ${item.bullets?.length
        ? `<p class="p04-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>`
        : ""}
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).slice(0, 3).map((p) => `
    <article class="p04-entry">
      <div class="p04-entry-head">
        <h3>${escapeHtml(p.name)}</h3>
        ${p.technologies?.length ? `<span class="p04-date">${p.technologies.slice(0, 3).map(escapeHtml).join(" / ")}</span>` : ""}
      </div>
      <p class="p04-desc">${escapeHtml(p.description)}</p>
    </article>
  `).join("");

  const awards = [...(data.certifications ?? []), ...(data.achievements ?? [])].slice(0, 4);

  const css = `
    body.tpl-pro04 .page {
      display: grid;
      grid-template-columns: 37% 63%;
      background: #fff;
      font-family: var(--rk-font);
      color: #2b2f33;
      font-size: 8.1pt;
      line-height: 1.42;
    }
    .p04-sidebar {
      background: ${accent};
      color: #fff;
      padding: 9mm 6.5mm 8mm 6.5mm;
      display: flex;
      flex-direction: column;
      gap: 4.8mm;
    }
    .p04-photo-wrap { display: flex; justify-content: center; }
    .p04-photo {
      width: 44mm;
      height: 44mm;
      border-radius: 50%;
      object-fit: cover;
      border: 3px solid rgba(255, 255, 255, 0.9);
      display: block;
    }
    .p04-monogram {
      background: rgba(255, 255, 255, 0.16);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 26pt;
      font-weight: 700;
      letter-spacing: 0.05em;
    }
    .p04-name {
      font-size: 17.5pt;
      font-weight: 700;
      text-transform: uppercase;
      text-align: center;
      letter-spacing: 0.04em;
      line-height: 1.12;
    }
    .p04-role {
      font-size: 9pt;
      text-transform: uppercase;
      text-align: center;
      letter-spacing: 0.12em;
      opacity: 0.92;
      margin-top: 1.2mm;
    }
    .p04-side-h2 {
      display: flex;
      align-items: center;
      gap: 2.2mm;
      font-size: 10pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      border-bottom: 1px solid rgba(255, 255, 255, 0.65);
      padding-bottom: 1.4mm;
      margin-bottom: 2.4mm;
    }
    .p04-sico {
      width: 6.2mm;
      height: 6.2mm;
      border-radius: 50%;
      border: 1.2px solid #fff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 1.2mm;
      flex-shrink: 0;
    }
    .p04-sico svg { width: 100%; height: 100%; }
    .p04-profile {
      font-size: 7.9pt;
      line-height: 1.46;
      opacity: 0.95;
    }
    .p04-contact-list {
      display: flex;
      flex-direction: column;
      gap: 2.2mm;
    }
    .p04-crow {
      display: flex;
      align-items: center;
      gap: 2.4mm;
      font-size: 7.7pt;
      word-break: break-word;
    }
    .p04-cico {
      width: 6mm;
      height: 6mm;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.28);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 1.3mm;
      flex-shrink: 0;
    }
    .p04-cico svg { width: 100%; height: 100%; }
    .p04-skill-list {
      display: flex;
      flex-direction: column;
      gap: 2.4mm;
    }
    .p04-skill-lbl {
      font-size: 7.8pt;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      font-weight: 600;
      margin-bottom: 0.9mm;
    }
    .p04-rings {
      display: flex;
      gap: 1.2mm;
    }
    .p04-ring {
      width: 3.6mm;
      height: 3.6mm;
      border-radius: 50%;
      border: 1.4px solid #fff;
      background: transparent;
    }
    .p04-ring--on {
      background: #fff;
      box-shadow: inset 0 0 0 1px ${accent};
    }
    .p04-lang-wrap {
      display: flex;
      flex-wrap: wrap;
      gap: 1.5mm;
    }
    .p04-lang-pill {
      font-size: 7.4pt;
      border: 1px solid rgba(255, 255, 255, 0.7);
      padding: 0.8mm 2.4mm;
      border-radius: 999px;
    }
    .p04-main {
      padding: 9mm 8mm 8mm 8mm;
      display: flex;
      flex-direction: column;
      gap: 5.2mm;
    }
    .p04-main-h2 {
      display: flex;
      align-items: center;
      gap: 2.4mm;
      font-size: 10.6pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      color: #374151;
      border-bottom: 1.2px solid #9ca3af;
      padding-bottom: 1.5mm;
      margin-bottom: 2.8mm;
    }
    .p04-mico {
      width: 6.8mm;
      height: 6.8mm;
      border-radius: 50%;
      background: ${accent};
      color: #fff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 1.4mm;
      flex-shrink: 0;
    }
    .p04-mico svg { width: 100%; height: 100%; }
    .p04-entry { margin-bottom: 3mm; }
    .p04-entry:last-child { margin-bottom: 0; }
    .p04-entry-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 3mm;
      margin-bottom: 0.6mm;
    }
    .p04-entry-head h3 {
      font-size: 8.8pt;
      font-weight: 700;
      text-transform: uppercase;
      color: ${accent};
      letter-spacing: 0.02em;
    }
    .p04-date {
      font-size: 7.7pt;
      color: #6b7280;
      white-space: nowrap;
      font-weight: 600;
    }
    .p04-loc {
      font-size: 7.4pt;
      color: #6b7280;
      margin-bottom: 0.6mm;
    }
    .p04-desc {
      font-size: 7.9pt;
      color: #374151;
      line-height: 1.42;
    }
    .p04-awards-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2.2mm 4mm;
    }
    .p04-award-item {
      font-size: 7.9pt;
      color: #374151;
      padding-left: 3mm;
      border-left: 2px solid ${accent};
    }
  `;

  const content = `
    <aside class="p04-sidebar">
      <div>
        <div class="p04-photo-wrap">${avatarHtml}</div>
        <h1 class="p04-name">${escapeHtml(nameText)}</h1>
        ${info.jobTitle ? `<div class="p04-role">${escapeHtml(info.jobTitle)}</div>` : ""}
      </div>
      ${data.summary
        ? `<section>
            <h2 class="p04-side-h2"><span class="p04-sico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-5 0-9 2.5-9 5.5V22h18v-2.5C21 16.5 17 14 12 14z"/></svg></span>Profile</h2>
            <p class="p04-profile">${escapeHtml(data.summary)}</p>
          </section>`
        : ""}
      ${contactItems ? `<section class="p04-contact-list">${contactItems}</section>` : ""}
      ${skillMeters
        ? `<section>
            <h2 class="p04-side-h2"><span class="p04-sico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M11 2v20c-5.07-.5-9-4.79-9-10s3.93-9.5 9-10zm2 0v8.99h9c-.47-4.72-4.28-8.52-9-8.99zm0 11v9c4.72-.47 8.53-4.28 9-9h-9z"/></svg></span>Skills</h2>
            <div class="p04-skill-list">${skillMeters}</div>
          </section>`
        : ""}
      ${(data.languages ?? []).length
        ? `<section>
            <h2 class="p04-side-h2">Languages</h2>
            <div class="p04-lang-wrap">${(data.languages ?? []).slice(0, 5).map((l) => `<span class="p04-lang-pill">${escapeHtml(l)}</span>`).join("")}</div>
          </section>`
        : ""}
    </aside>
    <main class="p04-main">
      ${eduHtml
        ? `<section>
            <h2 class="p04-main-h2"><span class="p04-mico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/></svg></span>Education</h2>
            ${eduHtml}
          </section>`
        : ""}
      ${expHtml
        ? `<section>
            <h2 class="p04-main-h2"><span class="p04-mico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 4h4a2 2 0 0 1 2 2v2h4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h4V6a2 2 0 0 1 2-2zm4 4V6h-4v2h4z"/></svg></span>Work Experience</h2>
            ${expHtml}
          </section>`
        : ""}
      ${projHtml
        ? `<section>
            <h2 class="p04-main-h2"><span class="p04-mico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0 4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/></svg></span>Key Projects</h2>
            ${projHtml}
          </section>`
        : ""}
      ${awards.length
        ? `<section>
            <h2 class="p04-main-h2"><span class="p04-mico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-4 12.74V22l4-2 4 2v-7.26A7 7 0 0 0 12 2z"/></svg></span>Certificates &amp; Awards</h2>
            <div class="p04-awards-grid">${awards.map((a) => `<div class="p04-award-item">${escapeHtml(a)}</div>`).join("")}</div>
          </section>`
        : ""}
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro04", css, content, options);
}
