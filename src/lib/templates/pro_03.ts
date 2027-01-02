import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 03 — Petal Studio
 * Right-hand dusty-rose sidebar with circular framed portrait, italic serif
 * name, solid charcoal role badge, and 5-dot skill rating meters.
 */
export function renderPro03(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#B88B8E";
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
    ? `<img class="p03-photo" src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(nameText)}" />`
    : `<div class="p03-photo p03-monogram">${escapeHtml(initials)}</div>`;

  const dotMeter = (label: string, filled: number) => {
    const dots = [1, 2, 3, 4, 5]
      .map((n) => `<span class="p03-dot${n <= filled ? " p03-dot--on" : ""}"></span>`)
      .join("");
    return `<div class="p03-meter-row"><span class="p03-meter-lbl">${escapeHtml(label)}</span><span class="p03-dots">${dots}</span></div>`;
  };

  const skillRows = skills.slice(0, 8).map((s, idx) => dotMeter(s, idx < 3 ? 5 : idx < 6 ? 4 : 3)).join("");
  const langRows = (data.languages ?? []).slice(0, 4).map((l, idx) => dotMeter(l, idx === 0 ? 5 : 4)).join("");

  const expHtml = (data.experience ?? []).slice(0, 4).map((item) => `
    <article class="p03-entry">
      <h3>${escapeHtml(item.title)} - ${escapeHtml(item.company)} (${escapeHtml(item.duration)})</h3>
      ${item.location ? `<div class="p03-loc">${escapeHtml(item.location)}</div>` : ""}
      ${item.bullets?.length
        ? `<p class="p03-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>`
        : ""}
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).slice(0, 3).map((item) => `
    <article class="p03-entry">
      <h3>${escapeHtml(item.degree)} (${escapeHtml(item.year)})</h3>
      <p class="p03-desc">${escapeHtml(item.institution)}${item.grade ? ` — Grade: ${escapeHtml(item.grade)}` : ""}</p>
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).slice(0, 3).map((p) => `
    <article class="p03-entry">
      <h3>${escapeHtml(p.name)}</h3>
      <p class="p03-desc">${escapeHtml(p.description)}${p.technologies?.length ? ` · ${p.technologies.map(escapeHtml).join(", ")}` : ""}</p>
    </article>
  `).join("");

  const certList = [...(data.certifications ?? []), ...(data.achievements ?? [])].slice(0, 4);

  const css = `
    body.tpl-pro03 .page {
      display: grid;
      grid-template-columns: 64% 36%;
      background: #fff;
      font-family: var(--rk-font);
      color: #4b4748;
      font-size: 8.2pt;
      line-height: 1.44;
    }
    .p03-main {
      padding: 11mm 9mm 10mm 10mm;
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .p03-sec-h2 {
      font-size: 11.4pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: ${accent};
      margin-bottom: 2.8mm;
    }
    .p03-entry {
      margin-bottom: 3.6mm;
    }
    .p03-entry:last-child { margin-bottom: 0; }
    .p03-entry h3 {
      font-size: 9pt;
      font-weight: 700;
      color: #2f2d2e;
      margin-bottom: 0.8mm;
    }
    .p03-loc {
      font-size: 7.6pt;
      color: ${accent};
      margin-bottom: 0.8mm;
    }
    .p03-desc {
      font-size: 8pt;
      color: #524d4e;
      line-height: 1.44;
    }
    .p03-sidebar {
      background: #efe1e2;
      border-left: 3px solid #fff;
      padding: 10mm 6.5mm 9mm 6.5mm;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 5.5mm;
      text-align: center;
    }
    .p03-photo {
      width: 44mm;
      height: 44mm;
      border-radius: 50%;
      object-fit: cover;
      border: 2.2px solid #2f2d2e;
      display: block;
    }
    .p03-monogram {
      background: ${accent};
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 26pt;
      font-family: Georgia, "Times New Roman", serif;
      font-style: italic;
    }
    .p03-name {
      font-family: Georgia, "Times New Roman", serif;
      font-style: italic;
      font-size: 20pt;
      font-weight: 700;
      color: #2b2728;
      line-height: 1.15;
    }
    .p03-role-box {
      width: 100%;
      background: #2f2d2e;
      color: #fff;
      padding: 2.6mm 3mm;
      font-size: 8.4pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.12em;
    }
    .p03-contact {
      display: flex;
      flex-direction: column;
      gap: 1.4mm;
      font-size: 7.9pt;
      color: #524d4e;
      word-break: break-word;
    }
    .p03-side-sec {
      width: 100%;
      border-top: 1px solid rgba(47, 45, 46, 0.18);
      padding-top: 4.5mm;
    }
    .p03-side-h2 {
      font-size: 10pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: #2f2d2e;
      margin-bottom: 3mm;
    }
    .p03-meter-list {
      display: flex;
      flex-direction: column;
      gap: 2.1mm;
      text-align: left;
    }
    .p03-meter-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 2mm;
    }
    .p03-meter-lbl {
      font-size: 7.8pt;
      color: #4b4748;
      font-weight: 600;
    }
    .p03-dots {
      display: inline-flex;
      gap: 1.1mm;
      flex-shrink: 0;
    }
    .p03-dot {
      width: 2.5mm;
      height: 2.5mm;
      border-radius: 50%;
      background: #d8c8c9;
    }
    .p03-dot--on {
      background: ${accent};
    }
    .p03-side-tags {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 1.5mm;
    }
    .p03-tag {
      background: #fff;
      border: 1px solid #d5c1c3;
      color: #3f393a;
      font-size: 7.3pt;
      padding: 0.9mm 2.2mm;
      border-radius: 999px;
    }
  `;

  const content = `
    <main class="p03-main">
      ${data.summary
        ? `<section>
            <h2 class="p03-sec-h2">About Me</h2>
            <p class="p03-desc">${escapeHtml(data.summary)}</p>
          </section>`
        : ""}
      ${expHtml
        ? `<section>
            <h2 class="p03-sec-h2">Work Experience</h2>
            ${expHtml}
          </section>`
        : ""}
      ${eduHtml
        ? `<section>
            <h2 class="p03-sec-h2">Education</h2>
            ${eduHtml}
          </section>`
        : ""}
      ${projHtml
        ? `<section>
            <h2 class="p03-sec-h2">Projects</h2>
            ${projHtml}
          </section>`
        : ""}
      ${certList.length
        ? `<section>
            <h2 class="p03-sec-h2">Highlights</h2>
            <p class="p03-desc">${certList.map(escapeHtml).join(" · ")}</p>
          </section>`
        : ""}
    </main>
    <aside class="p03-sidebar">
      ${avatarHtml}
      <h1 class="p03-name">${escapeHtml(nameText)}</h1>
      ${info.jobTitle ? `<div class="p03-role-box">${escapeHtml(info.jobTitle)}</div>` : ""}
      <div class="p03-contact">
        ${info.address ? `<div>${escapeHtml(info.address)}</div>` : ""}
        ${info.phone ? `<div>${escapeHtml(info.phone)}</div>` : ""}
        ${info.email ? `<div>${escapeHtml(info.email)}</div>` : ""}
        ${(info.links ?? []).slice(0, 2).map((l) => `<div>${escapeHtml(l)}</div>`).join("")}
      </div>
      ${skillRows
        ? `<section class="p03-side-sec">
            <h2 class="p03-side-h2">Professional</h2>
            <div class="p03-meter-list">${skillRows}</div>
          </section>`
        : ""}
      ${langRows
        ? `<section class="p03-side-sec">
            <h2 class="p03-side-h2">Languages</h2>
            <div class="p03-meter-list">${langRows}</div>
          </section>`
        : ""}
      ${(data.hobbies ?? []).length
        ? `<section class="p03-side-sec">
            <h2 class="p03-side-h2">Interests</h2>
            <div class="p03-side-tags">${(data.hobbies ?? []).slice(0, 6).map((h) => `<span class="p03-tag">${escapeHtml(h)}</span>`).join("")}</div>
          </section>`
        : ""}
    </aside>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro03", css, content, options);
}
