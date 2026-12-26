import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * RK 02 — Ochre Split
 * Bold mustard-gold top-left sidebar with framed photo, dark charcoal lower
 * sidebar for personal/contact details, light-gray main column with gold bars.
 */
export function renderRk02(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#D8BD30";
  const dark = "#36373A";
  const mainBg = "#E9EAEC";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data);
  const softSkills = (data.skills?.soft?.length ? data.skills.soft : skills.slice(0, 4)).slice(0, 4);
  const techSkills = (data.skills?.technical?.length || data.skills?.tools?.length
    ? [...(data.skills?.technical ?? []), ...(data.skills?.tools ?? [])]
    : skills
  ).slice(0, 6);

  const initials = (info.name || "YN")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="rk02-photo-img" />`
    : `<div class="rk02-photo-placeholder">${escapeHtml(initials)}</div>`;

  const nameParts = (info.name || "Your Name").trim().split(/\s+/);
  const stackedName = nameParts.map((p) => `<div>${escapeHtml(p.toUpperCase())}</div>`).join("");

  const infoRows = [
    info.name ? `<div class="rk02-kv"><span>NAME</span><span>=</span><span>${escapeHtml(info.name)}</span></div>` : "",
    info.jobTitle ? `<div class="rk02-kv"><span>ROLE</span><span>=</span><span>${escapeHtml(info.jobTitle)}</span></div>` : "",
    data.languages?.length ? `<div class="rk02-kv"><span>LANGUAGE</span><span>=</span><span>${data.languages.map(escapeHtml).join(", ")}</span></div>` : "",
    data.certifications?.length ? `<div class="rk02-kv"><span>CERTS</span><span>=</span><span>${escapeHtml(data.certifications[0])}</span></div>` : "",
  ].filter(Boolean).join("");

  const contactRows = [
    info.phone ? `<div class="rk02-kv"><span>Phone</span><span>=</span><span>${escapeHtml(info.phone)}</span></div>` : "",
    info.email ? `<div class="rk02-kv"><span>Email</span><span>=</span><span>${escapeHtml(info.email)}</span></div>` : "",
    info.address ? `<div class="rk02-kv"><span>Address</span><span>=</span><span>${escapeHtml(info.address)}</span></div>` : "",
  ].filter(Boolean).join("");

  const socialHtml = (info.links ?? []).slice(0, 4).map((l) => `
    <div class="rk02-social-row"><span class="rk02-social-ico">in</span><span>${escapeHtml(l)}</span></div>
  `).join("");

  const softBars = softSkills.map((s, idx) => {
    const pct = Math.max(58, 92 - idx * 9);
    return `<div class="rk02-bar-row"><span class="rk02-bar-label">${escapeHtml(s)}</span><div class="rk02-bar-track"><span style="width:${pct}%"></span></div></div>`;
  }).join("");

  const techBars = techSkills.map((s, idx) => {
    const pct = Math.max(52, 95 - idx * 8);
    return `<div class="rk02-bar-row"><span class="rk02-bar-label">${escapeHtml(s)}</span><div class="rk02-bar-track-thin"><span style="width:${pct}%"></span></div></div>`;
  }).join("");

  const expHtml = (data.experience ?? []).map((item) => `
    <article class="rk02-item">
      <div class="rk02-item-head">
        <span class="rk02-sq"></span>
        <div>
          <h3 class="rk02-item-title">${escapeHtml(item.title.toUpperCase())} – ${escapeHtml(item.duration)}</h3>
          <div class="rk02-item-sub">${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</div>
        </div>
      </div>
      ${item.bullets?.length ? `<p class="rk02-item-body">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>` : ""}
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).map((item) => `
    <article class="rk02-item">
      <div class="rk02-item-head">
        <span class="rk02-sq"></span>
        <div>
          <h3 class="rk02-item-title">${escapeHtml(item.degree.toUpperCase())}</h3>
          <div class="rk02-item-sub">${escapeHtml(item.institution)} · ${escapeHtml(item.year)}</div>
        </div>
      </div>
      ${item.grade ? `<p class="rk02-item-body">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const projHtml = (data.projects ?? []).length
    ? `<section class="rk02-section">
        <h2 class="rk02-h2">Projects</h2>
        ${(data.projects ?? []).slice(0, 3).map((p) => `
          <article class="rk02-item">
            <div class="rk02-item-head">
              <span class="rk02-sq"></span>
              <div>
                <h3 class="rk02-item-title">${escapeHtml(p.name.toUpperCase())}</h3>
                ${p.technologies?.length ? `<div class="rk02-item-sub">${p.technologies.map(escapeHtml).join(", ")}</div>` : ""}
              </div>
            </div>
            <p class="rk02-item-body">${escapeHtml(p.description)}</p>
          </article>
        `).join("")}
      </section>`
    : "";

  const css = `
    body.tpl-rk02 .page {
      display: grid;
      grid-template-columns: 41% 59%;
      min-height: 297mm;
      background: ${mainBg};
      font-family: var(--rk-font);
    }
    .rk02-side {
      display: flex;
      flex-direction: column;
      min-height: 297mm;
    }
    .rk02-side-top {
      background: ${accent};
      padding: 10mm 9mm 9mm 9mm;
      color: #18181b;
    }
    .rk02-photo-frame {
      border: 1.5mm solid #36373a;
      background: #e5e7eb;
      aspect-ratio: 1 / 1;
      width: 100%;
      overflow: hidden;
      margin-bottom: 7mm;
    }
    .rk02-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .rk02-photo-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 32pt;
      font-weight: 800;
      color: #9ca3af;
      background: #ebebed;
    }
    .rk02-name {
      font-size: 24pt;
      font-weight: 800;
      line-height: 1.08;
      letter-spacing: 0.02em;
    }
    .rk02-role {
      font-size: 13pt;
      font-weight: 500;
      margin-top: 2.5mm;
      color: #27272a;
    }
    .rk02-side-tagline {
      font-size: 8.2pt;
      line-height: 1.45;
      margin-top: 3mm;
      color: #27272a;
    }
    .rk02-side-bottom {
      flex: 1;
      background: ${dark};
      color: #f3f4f6;
      padding: 8mm 9mm;
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .rk02-side-h3 {
      font-size: 9pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #fff;
      padding-bottom: 1.8mm;
      border-bottom: 0.7mm solid ${accent};
      margin-bottom: 3mm;
    }
    .rk02-kv {
      display: grid;
      grid-template-columns: 20mm 3mm 1fr;
      gap: 1.2mm;
      font-size: 7.9pt;
      line-height: 1.42;
      color: #e5e7eb;
      margin-bottom: 2mm;
      word-break: break-word;
    }
    .rk02-social-row {
      display: flex;
      align-items: center;
      gap: 2.2mm;
      font-size: 7.9pt;
      color: #e5e7eb;
      margin-bottom: 2.2mm;
      word-break: break-word;
    }
    .rk02-social-ico {
      width: 4.8mm;
      height: 4.8mm;
      border-radius: 1mm;
      background: ${accent};
      color: #18181b;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 6.5pt;
      font-weight: 800;
      flex-shrink: 0;
    }
    .rk02-main {
      padding: 8mm 10mm 8mm 9mm;
      background: ${mainBg};
      color: #27272a;
      display: flex;
      flex-direction: column;
      gap: 4.2mm;
    }
    .rk02-h2 {
      font-size: 10.5pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #27272a;
      padding-bottom: 1.6mm;
      border-bottom: 0.7mm solid ${accent};
      margin-bottom: 3.5mm;
    }
    .rk02-summary {
      font-size: 8.4pt;
      line-height: 1.45;
      color: #27272a;
      margin-bottom: 3mm;
    }
    .rk02-bar-row {
      display: grid;
      grid-template-columns: 28mm 1fr;
      align-items: center;
      gap: 3mm;
      margin-bottom: 2.6mm;
      font-size: 8.4pt;
      font-weight: 700;
    }
    .rk02-bar-track {
      height: 3mm;
      background: #b5b7bc;
      position: relative;
    }
    .rk02-bar-track span {
      position: absolute;
      inset: 0 auto 0 0;
      background: ${accent};
    }
    .rk02-bar-track-thin {
      height: 0.6mm;
      background: #36373a;
      position: relative;
      display: flex;
      align-items: center;
    }
    .rk02-bar-track-thin span {
      position: absolute;
      left: 0;
      height: 2.6mm;
      background: ${accent};
    }
    .rk02-item { margin-bottom: 2.6mm; }
    .rk02-item-head {
      display: flex;
      align-items: flex-start;
      gap: 2.8mm;
    }
    .rk02-sq {
      width: 3.2mm;
      height: 3.2mm;
      background: ${accent};
      margin-top: 1mm;
      flex-shrink: 0;
    }
    .rk02-item-title {
      font-size: 9.2pt;
      font-weight: 700;
      color: #27272a;
    }
    .rk02-item-sub {
      font-size: 8.4pt;
      font-style: italic;
      color: #71717a;
      margin-top: 0.5mm;
    }
    .rk02-item-body {
      font-size: 8.2pt;
      line-height: 1.45;
      color: #3f3f46;
      margin-top: 1.4mm;
      padding-left: 6mm;
    }
  `;

  const content = `
    <aside class="rk02-side">
      <div class="rk02-side-top">
        <div class="rk02-photo-frame">${photoHtml}</div>
        <h1 class="rk02-name">${stackedName}</h1>
        ${info.jobTitle ? `<div class="rk02-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        ${data.summary ? `<p class="rk02-side-tagline">${escapeHtml(data.summary.slice(0, 120))}${data.summary.length > 120 ? "…" : ""}</p>` : ""}
      </div>
      <div class="rk02-side-bottom">
        ${infoRows ? `<section><h3 class="rk02-side-h3">Personal Information</h3>${infoRows}</section>` : ""}
        ${contactRows ? `<section><h3 class="rk02-side-h3">Contact Information</h3>${contactRows}</section>` : ""}
        ${socialHtml ? `<section><h3 class="rk02-side-h3">Social Network</h3>${socialHtml}</section>` : ""}
      </div>
    </aside>
    <main class="rk02-main">
      <section class="rk02-section">
        <h2 class="rk02-h2">Career Objective</h2>
        ${data.summary ? `<p class="rk02-summary">${escapeHtml(data.summary)}</p>` : ""}
        ${softBars}
      </section>
      ${expHtml ? `<section class="rk02-section"><h2 class="rk02-h2">Working Experience</h2>${expHtml}</section>` : ""}
      ${eduHtml ? `<section class="rk02-section"><h2 class="rk02-h2">Educational Qualification</h2>${eduHtml}</section>` : ""}
      ${projHtml}
      ${techBars ? `<section class="rk02-section"><h2 class="rk02-h2">Technical Skill</h2>${techBars}</section>` : ""}
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-rk02", css, content, options);
}
