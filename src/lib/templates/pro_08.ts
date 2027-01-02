import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 08 — Berry Pulse
 * Framed white card layout with rose-pink left sidebar, 5-segment dash skill
 * meters, and signature rounded gradient pill section banners with speed bars.
 */
export function renderPro08(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#E94E77";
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
    ? `<img class="p08-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p08-photo p08-monogram">${escapeHtml(initials)}</div>`;

  const dashSkill = (label: string, filled: number) => {
    const segs = [1, 2, 3, 4, 5]
      .map((n) => `<span class="p08-seg${n <= filled ? " p08-seg--on" : ""}"></span>`)
      .join("");
    return `<div class="p08-skill-row"><div class="p08-skill-lbl">${escapeHtml(label)}</div><div class="p08-segs">${segs}</div></div>`;
  };

  const banner = (label: string) => `
    <div class="p08-banner-wrap">
      <div class="p08-pill">${escapeHtml(label)}</div>
      <div class="p08-pulse" aria-hidden="true">
        <span style="width:14mm"></span>
        <span style="width:9mm"></span>
        <span style="width:16mm"></span>
        <span style="width:11mm"></span>
        <span style="width:6mm"></span>
      </div>
    </div>
  `;

  const contactItems = [
    info.address
      ? `<div class="p08-crow"><span class="p08-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg></span><div><div class="p08-clbl">Address</div><div class="p08-cval">${escapeHtml(info.address)}</div></div></div>`
      : "",
    info.phone
      ? `<div class="p08-crow"><span class="p08-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24 11.4 11.4 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.58 1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg></span><div><div class="p08-clbl">Phone</div><div class="p08-cval">${escapeHtml(info.phone)}</div></div></div>`
      : "",
    info.email
      ? `<div class="p08-crow"><span class="p08-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg></span><div><div class="p08-clbl">Email</div><div class="p08-cval">${escapeHtml(info.email)}</div></div></div>`
      : "",
    ...(info.links ?? []).slice(0, 2).map(
      (l) => `<div class="p08-crow"><span class="p08-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.9 12a5 5 0 0 1 5-5h4v2h-4a3 3 0 1 0 0 6h4v2h-4a5 5 0 0 1-5-5zm6-1h4.2v2H9.9v-2zm5.2-4h-4v2h4a3 3 0 1 1 0 6h-4v2h4a5 5 0 0 0 0-10z"/></svg></span><div><div class="p08-clbl">Link</div><div class="p08-cval">${escapeHtml(l)}</div></div></div>`
    ),
  ].filter(Boolean).join("");

  const eduHtml = (data.education ?? []).slice(0, 3).map((item) => `
    <article class="p08-entry">
      <div class="p08-entry-head"><span class="p08-accent-title">${escapeHtml(item.degree)}</span> <span class="p08-date">(${escapeHtml(item.year)})</span></div>
      <div class="p08-org">${escapeHtml(item.institution)}</div>
      ${item.grade ? `<p class="p08-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const expHtml = (data.experience ?? []).slice(0, 4).map((item) => `
    <article class="p08-entry">
      <div class="p08-entry-head"><span class="p08-accent-title">${escapeHtml(item.title)}</span> <span class="p08-date">(${escapeHtml(item.duration)})</span></div>
      <div class="p08-org">${escapeHtml(item.company)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</div>
      ${item.bullets?.length
        ? `<ul class="p08-list">${item.bullets.slice(0, 3).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
        : ""}
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).slice(0, 2).map((p) => `
    <article class="p08-entry">
      <div class="p08-entry-head"><span class="p08-accent-title">${escapeHtml(p.name)}</span></div>
      ${p.technologies?.length ? `<div class="p08-org">${p.technologies.map(escapeHtml).join(" · ")}</div>` : ""}
      <p class="p08-desc">${escapeHtml(p.description)}</p>
    </article>
  `).join("");

  const awards = [...(data.achievements ?? []), ...(data.certifications ?? [])].slice(0, 4);

  const css = `
    body.tpl-pro08 .page {
      background: #f5f5f5;
      padding: 6mm;
      font-family: var(--rk-font);
      color: #374151;
      font-size: 8pt;
      line-height: 1.42;
    }
    .p08-sheet {
      display: grid;
      grid-template-columns: 35% 65%;
      background: #fff;
      min-height: 285mm;
      border: 1px solid #e5e7eb;
    }
    .p08-sidebar {
      padding: 9mm 6mm 8mm 6mm;
      border-right: 1px solid #e5e7eb;
      display: flex;
      flex-direction: column;
      gap: 5mm;
    }
    .p08-photo-wrap { display: flex; justify-content: center; }
    .p08-photo {
      width: 34mm;
      height: 38mm;
      object-fit: cover;
      border: 1px solid #e5e7eb;
      display: block;
    }
    .p08-monogram {
      background: ${accent};
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24pt;
      font-weight: 700;
    }
    .p08-name {
      font-size: 19pt;
      font-weight: 700;
      text-align: center;
      color: ${accent};
      line-height: 1.12;
      margin-top: 2mm;
    }
    .p08-role {
      font-size: 8.4pt;
      font-weight: 700;
      text-align: center;
      color: #1f2937;
      margin-top: 1.4mm;
    }
    .p08-side-h2 {
      font-size: 10.6pt;
      font-weight: 700;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: ${accent};
      margin-bottom: 2.8mm;
    }
    .p08-contact-list {
      display: flex;
      flex-direction: column;
      gap: 3mm;
    }
    .p08-crow {
      display: flex;
      align-items: flex-start;
      gap: 2.4mm;
    }
    .p08-cico {
      width: 4.5mm;
      height: 4.5mm;
      color: ${accent};
      flex-shrink: 0;
      margin-top: 0.4mm;
    }
    .p08-cico svg { width: 100%; height: 100%; }
    .p08-clbl {
      font-size: 7.7pt;
      font-weight: 700;
      color: #1f2937;
    }
    .p08-cval {
      font-size: 7.5pt;
      color: #4b5563;
      word-break: break-word;
    }
    .p08-skill-list {
      display: flex;
      flex-direction: column;
      gap: 2.6mm;
    }
    .p08-skill-lbl {
      font-size: 7.8pt;
      font-weight: 600;
      color: #374151;
      margin-bottom: 1mm;
    }
    .p08-segs {
      display: flex;
      gap: 1.4mm;
    }
    .p08-seg {
      flex: 1;
      height: 2mm;
      background: #d1d5db;
    }
    .p08-seg--on {
      background: ${accent};
    }
    .p08-langs {
      display: flex;
      flex-wrap: wrap;
      gap: 1.5mm;
    }
    .p08-lang {
      font-size: 7.3pt;
      font-weight: 600;
      color: ${accent};
      border: 1px solid ${accent};
      padding: 0.7mm 2.2mm;
      border-radius: 999px;
    }
    .p08-main {
      padding: 8mm 8mm 8mm 7.5mm;
      display: flex;
      flex-direction: column;
      gap: 4.6mm;
    }
    .p08-banner-wrap {
      display: flex;
      align-items: center;
      margin-bottom: 2.8mm;
    }
    .p08-pill {
      background: linear-gradient(90deg, ${accent} 0%, #f27457 100%);
      color: #fff;
      font-size: 9.8pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      padding: 1.9mm 8mm 1.9mm 5.5mm;
      border-radius: 999px;
      flex-shrink: 0;
    }
    .p08-pulse {
      display: flex;
      flex-direction: column;
      gap: 0.7mm;
      margin-left: -3mm;
    }
    .p08-pulse span {
      display: block;
      height: 0.9mm;
      border-radius: 999px;
      background: ${accent};
      opacity: 0.72;
    }
    .p08-entry { margin-bottom: 2.8mm; }
    .p08-entry:last-child { margin-bottom: 0; }
    .p08-entry-head {
      font-size: 8.5pt;
      line-height: 1.3;
    }
    .p08-accent-title {
      color: ${accent};
      font-weight: 700;
    }
    .p08-date {
      color: #4b5563;
      font-weight: 600;
      font-size: 7.9pt;
    }
    .p08-org {
      font-size: 8pt;
      font-weight: 700;
      color: #1f2937;
      margin: 0.5mm 0 1mm 0;
    }
    .p08-desc {
      font-size: 7.8pt;
      color: #4b5563;
      line-height: 1.4;
    }
    .p08-list {
      margin: 0;
      padding-left: 4mm;
      display: flex;
      flex-direction: column;
      gap: 0.8mm;
      font-size: 7.8pt;
      color: #4b5563;
    }
  `;

  const content = `
    <div class="p08-sheet">
      <aside class="p08-sidebar">
        <div>
          <div class="p08-photo-wrap">${avatarHtml}</div>
          <h1 class="p08-name">${escapeHtml(nameText)}</h1>
          ${info.jobTitle ? `<div class="p08-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        </div>
        ${contactItems
          ? `<section>
              <h2 class="p08-side-h2">Contact</h2>
              <div class="p08-contact-list">${contactItems}</div>
            </section>`
          : ""}
        ${skills.length
          ? `<section>
              <h2 class="p08-side-h2">Skill Levels</h2>
              <div class="p08-skill-list">${skills.slice(0, 7).map((s, idx) => dashSkill(s, idx < 3 ? 4 : 3)).join("")}</div>
            </section>`
          : ""}
        ${(data.languages ?? []).length
          ? `<section>
              <h2 class="p08-side-h2">Languages</h2>
              <div class="p08-langs">${(data.languages ?? []).slice(0, 5).map((l) => `<span class="p08-lang">${escapeHtml(l)}</span>`).join("")}</div>
            </section>`
          : ""}
      </aside>
      <main class="p08-main">
        ${eduHtml
          ? `<section>${banner("Education")}${eduHtml}</section>`
          : ""}
        ${expHtml
          ? `<section>${banner("Experience")}${expHtml}</section>`
          : ""}
        ${projHtml
          ? `<section>${banner("Projects")}${projHtml}</section>`
          : ""}
        ${awards.length
          ? `<section>${banner("Awards")}<ul class="p08-list">${awards.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul></section>`
          : ""}
        ${data.summary
          ? `<section>${banner("About Me")}<p class="p08-desc">${escapeHtml(data.summary)}</p></section>`
          : ""}
      </main>
    </div>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro08", css, content, options);
}
