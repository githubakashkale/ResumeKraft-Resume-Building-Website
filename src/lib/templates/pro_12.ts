import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 12 — Mint Ribbon
 * Fresh single-column layout anchored by a vibrant mint left edge strip with
 * protruding section tabs and a tilted pastel frame behind the portrait photo.
 */
export function renderPro12(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#36C296";
  const sky = "#55A6E0";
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
    ? `<img class="p12-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p12-photo p12-monogram">${escapeHtml(initials)}</div>`;

  const contactRows = [
    info.phone
      ? `<div class="p12-crow"><span class="p12-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24 11.4 11.4 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.58 1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg></span><span>Mobile: ${escapeHtml(info.phone)}</span></div>`
      : "",
    info.address
      ? `<div class="p12-crow"><span class="p12-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg></span><span>Address: ${escapeHtml(info.address)}</span></div>`
      : "",
    info.email
      ? `<div class="p12-crow"><span class="p12-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg></span><span>E-mail: ${escapeHtml(info.email)}</span></div>`
      : "",
    ...(info.links ?? []).slice(0, 1).map(
      (l) => `<div class="p12-crow"><span class="p12-cico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.9 12a5 5 0 0 1 5-5h4v2h-4a3 3 0 1 0 0 6h4v2h-4a5 5 0 0 1-5-5zm6-1h4.2v2H9.9v-2zm5.2-4h-4v2h4a3 3 0 1 1 0 6h-4v2h4a5 5 0 0 0 0-10z"/></svg></span><span>${escapeHtml(l)}</span></div>`
    ),
  ].filter(Boolean).join("");

  const eduHtml = (data.education ?? []).slice(0, 3).map((item) => `
    <article class="p12-entry">
      <div class="p12-meta-row">
        <span>${escapeHtml(item.year)}</span>
        <span class="p12-bold">${escapeHtml(item.institution)}</span>
        <span>${escapeHtml(item.degree)}</span>
      </div>
      ${item.grade ? `<p class="p12-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const expHtml = (data.experience ?? []).slice(0, 4).map((item) => `
    <article class="p12-entry">
      <div class="p12-meta-row">
        <span>${escapeHtml(item.duration)}</span>
        <span class="p12-bold">${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</span>
        <span>${escapeHtml(item.title)}</span>
      </div>
      ${item.bullets?.length
        ? item.bullets.slice(0, 3).map((b) => `<p class="p12-desc">• ${escapeHtml(b)}</p>`).join("")
        : ""}
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).slice(0, 3).map((p) => `
    <article class="p12-entry">
      <div class="p12-meta-row">
        <span class="p12-bold">${escapeHtml(p.name)}</span>
        <span>${p.technologies?.length ? p.technologies.map(escapeHtml).join(", ") : ""}</span>
        <span>${p.link ? escapeHtml(p.link) : ""}</span>
      </div>
      <p class="p12-desc">${escapeHtml(p.description)}</p>
    </article>
  `).join("");

  const awards = [...(data.achievements ?? []), ...(data.certifications ?? [])].slice(0, 4);

  const css = `
    body.tpl-pro12 .page {
      position: relative;
      background: #fff;
      font-family: var(--rk-font);
      color: #374151;
      font-size: 8.1pt;
      line-height: 1.44;
      padding: 8mm 12mm 9mm 14mm;
      display: flex;
      flex-direction: column;
      gap: 4.5mm;
    }
    .p12-edge {
      position: absolute;
      top: 0;
      left: 4.5mm;
      bottom: 0;
      width: 5.5mm;
      background: ${accent};
    }
    .p12-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 6mm;
      padding-left: 5mm;
      padding-bottom: 2mm;
    }
    .p12-name {
      font-size: 24pt;
      font-weight: 500;
      color: ${sky};
      letter-spacing: 0.04em;
      line-height: 1.1;
    }
    .p12-role {
      font-size: 9.2pt;
      color: ${accent};
      font-weight: 600;
      margin-top: 1mm;
    }
    .p12-contact {
      display: flex;
      flex-direction: column;
      gap: 2mm;
      margin-top: 3mm;
    }
    .p12-crow {
      display: flex;
      align-items: center;
      gap: 2.6mm;
      font-size: 8.4pt;
      color: ${sky};
      font-weight: 500;
    }
    .p12-cico {
      width: 5.4mm;
      height: 5.4mm;
      border-radius: 1.2mm;
      background: ${sky};
      color: #fff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 1.1mm;
      flex-shrink: 0;
    }
    .p12-cico svg { width: 100%; height: 100%; }
    .p12-photo-stack {
      position: relative;
      padding: 3mm 3mm 0 0;
      flex-shrink: 0;
    }
    .p12-photo-bg {
      position: absolute;
      inset: 0 0 4mm 4mm;
      background: ${sky};
      opacity: 0.28;
      transform: rotate(7deg);
      border-radius: 1mm;
    }
    .p12-photo {
      position: relative;
      width: 28mm;
      height: 36mm;
      object-fit: cover;
      display: block;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14);
    }
    .p12-monogram {
      background: ${accent};
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20pt;
      font-weight: 700;
    }
    .p12-sec {
      display: flex;
      flex-direction: column;
      gap: 2.4mm;
    }
    .p12-tab {
      position: relative;
      display: inline-block;
      align-self: flex-start;
      background: ${accent};
      color: #fff;
      font-size: 11pt;
      font-weight: 600;
      padding: 1.4mm 6mm 1.4mm 5mm;
      margin-left: -9.5mm;
      letter-spacing: 0.02em;
    }
    .p12-sec-body {
      padding-left: 5mm;
      display: flex;
      flex-direction: column;
      gap: 2.6mm;
    }
    .p12-meta-row {
      display: grid;
      grid-template-columns: 24% 44% 32%;
      gap: 3mm;
      font-size: 8.4pt;
      color: ${accent};
      margin-bottom: 0.8mm;
    }
    .p12-bold { font-weight: 700; }
    .p12-desc {
      font-size: 8pt;
      color: #4b5563;
      line-height: 1.44;
    }
    .p12-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 1.8mm;
    }
    .p12-tag {
      background: rgba(54, 194, 150, 0.1);
      border: 1px solid ${accent};
      color: #1f2937;
      padding: 0.8mm 2.8mm;
      border-radius: 1.2mm;
      font-size: 7.6pt;
      font-weight: 600;
    }
  `;

  const content = `
    <div class="p12-edge" aria-hidden="true"></div>
    <header class="p12-header">
      <div>
        <h1 class="p12-name">${escapeHtml(nameText)}</h1>
        ${info.jobTitle ? `<div class="p12-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        <div class="p12-contact">${contactRows}</div>
      </div>
      <div class="p12-photo-stack">
        <div class="p12-photo-bg"></div>
        ${avatarHtml}
      </div>
    </header>

    ${data.summary
      ? `<section class="p12-sec">
          <h2 class="p12-tab">Summary</h2>
          <div class="p12-sec-body"><p class="p12-desc">${escapeHtml(data.summary)}</p></div>
        </section>`
      : ""}

    ${eduHtml
      ? `<section class="p12-sec">
          <h2 class="p12-tab">Education</h2>
          <div class="p12-sec-body">${eduHtml}</div>
        </section>`
      : ""}

    ${expHtml
      ? `<section class="p12-sec">
          <h2 class="p12-tab">Experience</h2>
          <div class="p12-sec-body">${expHtml}</div>
        </section>`
      : ""}

    ${projHtml
      ? `<section class="p12-sec">
          <h2 class="p12-tab">Projects</h2>
          <div class="p12-sec-body">${projHtml}</div>
        </section>`
      : ""}

    ${awards.length
      ? `<section class="p12-sec">
          <h2 class="p12-tab">Honors &amp; Awards</h2>
          <div class="p12-sec-body">${awards.map((a) => `<p class="p12-desc">• ${escapeHtml(a)}</p>`).join("")}</div>
        </section>`
      : ""}

    ${skills.length || (data.languages ?? []).length
      ? `<section class="p12-sec">
          <h2 class="p12-tab">Skills &amp; Languages</h2>
          <div class="p12-sec-body">
            <div class="p12-tags">
              ${skills.slice(0, 10).map((s) => `<span class="p12-tag">${escapeHtml(s)}</span>`).join("")}
              ${(data.languages ?? []).slice(0, 4).map((l) => `<span class="p12-tag">${escapeHtml(l)}</span>`).join("")}
            </div>
          </div>
        </section>`
      : ""}
  `;

  return renderDocument(info.name || "Resume", "tpl-pro12", css, content, options);
}
