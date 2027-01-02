import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 05 — Periwinkle Crest
 * Cool alabaster canvas topped with a shallow V-cut periwinkle banner,
 * overlapping circular portrait, and balanced two-column divider layout.
 */
export function renderPro05(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#7B9CD6";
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
    ? `<img class="p05-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p05-photo p05-monogram">${escapeHtml(initials)}</div>`;

  const eduHtml = (data.education ?? []).slice(0, 3).map((item) => `
    <article class="p05-entry">
      <div class="p05-entry-title">${escapeHtml(item.institution)} / ${escapeHtml(item.year)}</div>
      <div class="p05-entry-sub">${escapeHtml(item.degree)}</div>
      ${item.grade ? `<p class="p05-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const expHtml = (data.experience ?? []).slice(0, 3).map((item) => `
    <article class="p05-entry">
      <div class="p05-entry-title">${escapeHtml(item.company)} / ${escapeHtml(item.duration)}</div>
      <div class="p05-entry-sub">${escapeHtml(item.title)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</div>
      ${item.bullets?.length
        ? `<p class="p05-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>`
        : ""}
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).slice(0, 2).map((p) => `
    <article class="p05-entry">
      <div class="p05-entry-title">${escapeHtml(p.name)}</div>
      ${p.technologies?.length ? `<div class="p05-entry-sub">${p.technologies.map(escapeHtml).join(", ")}</div>` : ""}
      <p class="p05-desc">${escapeHtml(p.description)}</p>
    </article>
  `).join("");

  const contactRows = [
    info.phone ? `<div class="p05-meta"><strong>Mobile:</strong> ${escapeHtml(info.phone)}</div>` : "",
    info.email ? `<div class="p05-meta"><strong>E-mail:</strong> ${escapeHtml(info.email)}</div>` : "",
    info.address ? `<div class="p05-meta"><strong>Location:</strong> ${escapeHtml(info.address)}</div>` : "",
    ...(info.links ?? []).slice(0, 2).map((l) => `<div class="p05-meta"><strong>Link:</strong> ${escapeHtml(l)}</div>`),
  ].filter(Boolean).join("");

  const skillBars = skills.slice(0, 6).map((s, idx) => {
    const pct = Math.max(55, 92 - idx * 6);
    return `<div class="p05-skill-row"><span class="p05-skill-lbl">${escapeHtml(s)}</span><div class="p05-track"><span style="width:${pct}%"></span></div></div>`;
  }).join("");

  const hobbyIcons = (data.hobbies?.length ? data.hobbies : data.languages ?? []).slice(0, 6);
  const hobbyTitle = data.hobbies?.length ? "HOBBIES" : "LANGUAGES";
  const hobbySvg = (idx: number) => {
    const paths = [
      `<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 14-4-4 1.4-1.4L11 13.2l4.6-4.6L17 10l-6 6z"/>`,
      `<path d="M12 3a9 9 0 0 0-9 9v7h4v-7a5 5 0 0 1 10 0v7h4v-7a9 9 0 0 0-9-9z"/>`,
      `<path d="M4 6h16v12H4V6zm2 2v8h12V8H6z"/>`,
      `<path d="M12 2l3 6.5 7 .8-5.2 4.8L18.2 21 12 17.5 5.8 21l1.4-6.9L2 9.3l7-.8L12 2z"/>`,
      `<path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>`,
      `<path d="M18 2H6a2 2 0 0 0-2 2v16l8-4 8 4V4a2 2 0 0 0-2-2z"/>`,
    ];
    return paths[idx % paths.length];
  };

  const css = `
    body.tpl-pro05 .page {
      background: #f2f3f5;
      font-family: var(--rk-font);
      color: #4b5563;
      font-size: 8pt;
      line-height: 1.42;
      display: flex;
      flex-direction: column;
    }
    .p05-banner {
      background: ${accent};
      height: 24mm;
      clip-path: polygon(0 0, 100% 0, 100% 72%, 50% 100%, 0 72%);
    }
    .p05-hero {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-top: -19mm;
      padding-bottom: 5mm;
    }
    .p05-photo {
      width: 34mm;
      height: 34mm;
      border-radius: 50%;
      object-fit: cover;
      border: 4px solid #fff;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
      background: #fff;
      display: block;
    }
    .p05-monogram {
      background: ${accent};
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22pt;
      font-weight: 700;
    }
    .p05-name {
      margin-top: 3mm;
      font-size: 20pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #374151;
    }
    .p05-target {
      margin-top: 1.4mm;
      font-size: 8.6pt;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #4b5563;
      font-weight: 600;
    }
    .p05-target::before, .p05-target::after {
      content: "—";
      margin: 0 2mm;
      color: ${accent};
    }
    .p05-grid {
      flex: 1;
      display: grid;
      grid-template-columns: 54% 46%;
      padding: 4mm 9mm 9mm 9mm;
    }
    .p05-col-left {
      padding-right: 6.5mm;
      border-right: 1px solid #c9cdd4;
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
    }
    .p05-col-right {
      padding-left: 6.5mm;
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
    }
    .p05-h2 {
      font-size: 10pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #374151;
      margin-bottom: 2.4mm;
      padding-bottom: 1mm;
      border-bottom: 1.4px solid ${accent};
    }
    .p05-entry {
      padding-bottom: 2.8mm;
      margin-bottom: 2.8mm;
      border-bottom: 1px solid #d5d9df;
    }
    .p05-entry:last-child {
      padding-bottom: 0;
      margin-bottom: 0;
      border-bottom: 0;
    }
    .p05-entry-title {
      font-size: 8.2pt;
      font-weight: 700;
      color: #1f2937;
    }
    .p05-entry-sub {
      font-size: 7.7pt;
      font-weight: 600;
      color: ${accent};
      margin: 0.6mm 0 1mm 0;
    }
    .p05-desc {
      font-size: 7.8pt;
      color: #4b5563;
      line-height: 1.42;
    }
    .p05-meta {
      font-size: 7.8pt;
      color: #374151;
      margin-bottom: 1.5mm;
      word-break: break-word;
    }
    .p05-meta strong { color: #1f2937; }
    .p05-skill-list {
      display: flex;
      flex-direction: column;
      gap: 2.1mm;
    }
    .p05-skill-row {
      display: grid;
      grid-template-columns: 26mm 1fr;
      align-items: center;
      gap: 2.5mm;
    }
    .p05-skill-lbl {
      font-size: 7.5pt;
      font-weight: 600;
      color: #374151;
      text-transform: uppercase;
    }
    .p05-track {
      height: 1.8mm;
      background: #d8dce3;
      position: relative;
    }
    .p05-track span {
      position: absolute;
      inset: 0 auto 0 0;
      background: #2f333a;
    }
    .p05-hobby-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 3mm 2mm;
      text-align: center;
    }
    .p05-hobby-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1mm;
      font-size: 7.3pt;
      color: #374151;
    }
    .p05-hobby-item svg {
      width: 5.5mm;
      height: 5.5mm;
      color: #374151;
    }
    .p05-cert-list {
      list-style: none;
      margin: 0;
      padding: 0;
      font-size: 7.7pt;
      display: flex;
      flex-direction: column;
      gap: 1.2mm;
    }
  `;

  const content = `
    <div class="p05-banner"></div>
    <header class="p05-hero">
      ${avatarHtml}
      <h1 class="p05-name">${escapeHtml(nameText)}</h1>
      ${info.jobTitle ? `<div class="p05-target">Target: ${escapeHtml(info.jobTitle)}</div>` : ""}
    </header>
    <div class="p05-grid">
      <div class="p05-col-left">
        ${eduHtml
          ? `<section>
              <h2 class="p05-h2">Education</h2>
              ${eduHtml}
            </section>`
          : ""}
        ${expHtml
          ? `<section>
              <h2 class="p05-h2">Experience</h2>
              ${expHtml}
            </section>`
          : ""}
        ${projHtml
          ? `<section>
              <h2 class="p05-h2">Projects</h2>
              ${projHtml}
            </section>`
          : ""}
      </div>
      <div class="p05-col-right">
        ${contactRows
          ? `<section>
              <h2 class="p05-h2">Get In Touch</h2>
              ${contactRows}
            </section>`
          : ""}
        ${data.summary
          ? `<section>
              <h2 class="p05-h2">About Me</h2>
              <p class="p05-desc">${escapeHtml(data.summary)}</p>
            </section>`
          : ""}
        ${(data.certifications ?? []).length || (data.achievements ?? []).length
          ? `<section>
              <h2 class="p05-h2">Special Highlights</h2>
              <ul class="p05-cert-list">${[...(data.certifications ?? []), ...(data.achievements ?? [])].slice(0, 4).map((c) => `<li>• ${escapeHtml(c)}</li>`).join("")}</ul>
            </section>`
          : ""}
        ${hobbyIcons.length
          ? `<section>
              <h2 class="p05-h2">★ ${escapeHtml(hobbyTitle)}</h2>
              <div class="p05-hobby-grid">${hobbyIcons.map((h, i) => `<div class="p05-hobby-item"><svg viewBox="0 0 24 24" fill="currentColor">${hobbySvg(i)}</svg><span>${escapeHtml(h)}</span></div>`).join("")}</div>
            </section>`
          : ""}
        ${skillBars
          ? `<section>
              <h2 class="p05-h2">Skills</h2>
              <div class="p05-skill-list">${skillBars}</div>
            </section>`
          : ""}
      </div>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro05", css, content, options);
}
