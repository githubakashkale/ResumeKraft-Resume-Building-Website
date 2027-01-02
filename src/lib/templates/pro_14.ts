import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 14 — Scarlet Diagonal
 * High-contrast executive white resume sliced by bold crimson corner triangles,
 * crimson section icons, hollow-bordered skill bars, and hobby icon grid.
 */
export function renderPro14(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#D6242C";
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
    ? `<img class="p14-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p14-photo p14-monogram">${escapeHtml(initials)}</div>`;

  const eduHtml = (data.education ?? []).slice(0, 3).map((item) => `
    <article class="p14-entry">
      <h3>${escapeHtml(item.institution)} / ${escapeHtml(item.year)}</h3>
      <div class="p14-sub">${escapeHtml(item.degree)}</div>
      ${item.grade ? `<p class="p14-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const expHtml = (data.experience ?? []).slice(0, 3).map((item) => `
    <article class="p14-entry">
      <h3>${escapeHtml(item.company)} / ${escapeHtml(item.duration)}</h3>
      <div class="p14-sub">${escapeHtml(item.title)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</div>
      ${item.bullets?.length
        ? `<p class="p14-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>`
        : ""}
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).slice(0, 2).map((p) => `
    <article class="p14-entry">
      <h3>${escapeHtml(p.name)}</h3>
      ${p.technologies?.length ? `<div class="p14-sub">${p.technologies.map(escapeHtml).join(", ")}</div>` : ""}
      <p class="p14-desc">${escapeHtml(p.description)}</p>
    </article>
  `).join("");

  const certs = [...(data.certifications ?? []), ...(data.achievements ?? [])].slice(0, 4);

  const skillBars = skills.slice(0, 6).map((s, idx) => {
    const pct = Math.max(58, 92 - idx * 5);
    return `<div class="p14-skill-row"><span class="p14-skill-lbl">${escapeHtml(s)}</span><div class="p14-track"><span style="width:${pct}%"></span></div></div>`;
  }).join("");

  const langBars = (data.languages ?? []).slice(0, 4).map((l, idx) => {
    const pct = Math.max(60, 95 - idx * 10);
    return `<div class="p14-skill-row"><span class="p14-skill-lbl">${escapeHtml(l)}</span><div class="p14-track"><span style="width:${pct}%"></span></div></div>`;
  }).join("");

  const hobbies = (data.hobbies ?? []).slice(0, 6);
  const hobbyPath = (idx: number) => {
    const paths = [
      `<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 14-4-4 1.4-1.4L11 13.2l4.6-4.6L17 10l-6 6z"/>`,
      `<path d="M12 3a9 9 0 0 0-9 9v7h4v-7a5 5 0 0 1 10 0v7h4v-7a9 9 0 0 0-9-9z"/>`,
      `<path d="M4 6h16v12H4V6zm2 2v8h12V8H6z"/>`,
      `<path d="M12 2l3 6.5 7 .8-5.2 4.8L18.2 21 12 17.5 5.8 21l1.4-6.9L2 9.3l7-.8L12 2z"/>`,
      `<path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"/>`,
      `<path d="M18 2H6a2 2 0 0 0-2 2v16l8-4 8 4V4a2 2 0 0 0-2-2z"/>`,
    ];
    return paths[idx % paths.length];
  };

  const css = `
    body.tpl-pro14 .page {
      position: relative;
      background: #fff;
      font-family: var(--rk-font);
      color: #2f333a;
      font-size: 7.9pt;
      line-height: 1.42;
      padding: 8mm 10mm 10mm 9mm;
      overflow: hidden;
    }
    .p14-corner-tl {
      position: absolute;
      top: 0;
      left: 0;
      width: 58mm;
      height: 52mm;
      background: ${accent};
      clip-path: polygon(0 0, 100% 0, 0 100%);
      pointer-events: none;
    }
    .p14-corner-br {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 34mm;
      height: 30mm;
      background: ${accent};
      clip-path: polygon(100% 0, 100% 100%, 0 100%);
      pointer-events: none;
    }
    .p14-grid {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: 56% 44%;
      gap: 7mm;
    }
    .p14-left, .p14-right {
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
    }
    .p14-hero {
      display: flex;
      align-items: center;
      gap: 4.5mm;
      margin-bottom: 1mm;
    }
    .p14-photo {
      width: 38mm;
      height: 38mm;
      border-radius: 50%;
      object-fit: cover;
      border: 4px solid #fff;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.16);
      flex-shrink: 0;
      display: block;
    }
    .p14-monogram {
      background: #1f2937;
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24pt;
      font-weight: 700;
    }
    .p14-name {
      font-size: 21pt;
      font-weight: 800;
      text-transform: uppercase;
      color: #374151;
      line-height: 1.08;
    }
    .p14-target {
      margin-top: 1.4mm;
      font-size: 8.6pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #6b7280;
    }
    .p14-h2 {
      display: flex;
      align-items: center;
      gap: 2mm;
      font-size: 10.2pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #374151;
      margin-bottom: 2.2mm;
    }
    .p14-hico {
      width: 5mm;
      height: 5mm;
      color: ${accent};
      flex-shrink: 0;
    }
    .p14-hico svg { width: 100%; height: 100%; }
    .p14-entry {
      margin-bottom: 2.6mm;
    }
    .p14-entry:last-child { margin-bottom: 0; }
    .p14-entry h3 {
      font-size: 8.1pt;
      font-weight: 700;
      color: #1f2937;
    }
    .p14-sub {
      font-size: 7.5pt;
      font-weight: 600;
      color: ${accent};
      margin: 0.4mm 0 0.8mm 0;
    }
    .p14-desc {
      font-size: 7.7pt;
      color: #4b5563;
      line-height: 1.4;
    }
    .p14-meta {
      font-size: 7.7pt;
      color: #374151;
      margin-bottom: 1.6mm;
      word-break: break-word;
    }
    .p14-meta strong { color: #111827; }
    .p14-skill-list {
      display: flex;
      flex-direction: column;
      gap: 2mm;
    }
    .p14-skill-row {
      display: grid;
      grid-template-columns: 22mm 1fr;
      align-items: center;
      gap: 2.4mm;
    }
    .p14-skill-lbl {
      font-size: 7.4pt;
      font-weight: 700;
      color: #374151;
      text-transform: uppercase;
    }
    .p14-track {
      height: 2.6mm;
      border: 1px solid ${accent};
      background: #fff;
      padding: 0.35mm;
    }
    .p14-track span {
      display: block;
      height: 100%;
      background: ${accent};
    }
    .p14-cert-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 1.3mm;
      font-size: 7.6pt;
      color: #4b5563;
    }
    .p14-hobby-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2.8mm 2mm;
      text-align: center;
    }
    .p14-hobby-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.9mm;
      font-size: 7.1pt;
      color: #374151;
    }
    .p14-hobby-item svg {
      width: 5.5mm;
      height: 5.5mm;
      color: ${accent};
    }
  `;

  const content = `
    <div class="p14-corner-tl" aria-hidden="true"></div>
    <div class="p14-corner-br" aria-hidden="true"></div>
    <div class="p14-grid">
      <div class="p14-left">
        <header class="p14-hero">
          ${avatarHtml}
          <div>
            <h1 class="p14-name">${escapeHtml(nameText)}</h1>
            ${info.jobTitle ? `<div class="p14-target">Target: ${escapeHtml(info.jobTitle)}</div>` : ""}
          </div>
        </header>
        ${eduHtml
          ? `<section>
              <h2 class="p14-h2"><span class="p14-hico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/></svg></span>Education</h2>
              ${eduHtml}
            </section>`
          : ""}
        ${expHtml
          ? `<section>
              <h2 class="p14-h2"><span class="p14-hico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 4h4a2 2 0 0 1 2 2v2h4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h4V6a2 2 0 0 1 2-2zm4 4V6h-4v2h4z"/></svg></span>Experience</h2>
              ${expHtml}
            </section>`
          : ""}
        ${projHtml
          ? `<section>
              <h2 class="p14-h2"><span class="p14-hico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0 4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/></svg></span>Projects</h2>
              ${projHtml}
            </section>`
          : ""}
        ${certs.length
          ? `<section>
              <h2 class="p14-h2"><span class="p14-hico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-4 12.74V22l4-2 4 2v-7.26A7 7 0 0 0 12 2z"/></svg></span>Certificates</h2>
              <ul class="p14-cert-list">${certs.map((c) => `<li>• ${escapeHtml(c)}</li>`).join("")}</ul>
            </section>`
          : ""}
      </div>
      <div class="p14-right">
        <section>
          <h2 class="p14-h2"><span class="p14-hico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM8 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm4 7H4v-1c0-1.3 2.7-2 4-2s4 .7 4 2v1zm8-2h-6v-2h6v2zm0-4h-6V9h6v2z"/></svg></span>Get In Touch</h2>
          ${info.phone ? `<div class="p14-meta"><strong>Mobile:</strong> ${escapeHtml(info.phone)}</div>` : ""}
          ${info.email ? `<div class="p14-meta"><strong>E-mail:</strong> ${escapeHtml(info.email)}</div>` : ""}
          ${info.address ? `<div class="p14-meta"><strong>Location:</strong> ${escapeHtml(info.address)}</div>` : ""}
          ${(info.links ?? []).slice(0, 2).map((l) => `<div class="p14-meta"><strong>Link:</strong> ${escapeHtml(l)}</div>`).join("")}
        </section>
        ${data.summary
          ? `<section>
              <h2 class="p14-h2"><span class="p14-hico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 2v2l-4 9a6 6 0 0 0 5.5 8h3a6 6 0 0 0 5.5-8l-4-9V2H9z"/></svg></span>Special Profile</h2>
              <p class="p14-desc">${escapeHtml(data.summary)}</p>
            </section>`
          : ""}
        ${skillBars
          ? `<section>
              <h2 class="p14-h2"><span class="p14-hico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z"/></svg></span>Skills</h2>
              <div class="p14-skill-list">${skillBars}</div>
            </section>`
          : ""}
        ${langBars
          ? `<section>
              <h2 class="p14-h2"><span class="p14-hico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 17.9A8 8 0 0 1 4.1 13H8c.2 2.4.8 4.6 1.8 6.4l1.2.5z"/></svg></span>Languages</h2>
              <div class="p14-skill-list">${langBars}</div>
            </section>`
          : ""}
        ${hobbies.length
          ? `<section>
              <h2 class="p14-h2"><span class="p14-hico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 7.1-1.01L12 2z"/></svg></span>Hobbies</h2>
              <div class="p14-hobby-grid">${hobbies.map((h, i) => `<div class="p14-hobby-item"><svg viewBox="0 0 24 24" fill="currentColor">${hobbyPath(i)}</svg><span>${escapeHtml(h)}</span></div>`).join("")}</div>
            </section>`
          : ""}
      </div>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro14", css, content, options);
}
