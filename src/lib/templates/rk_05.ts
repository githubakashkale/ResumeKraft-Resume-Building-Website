import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * RK 05 — Frost Ribbon
 * Slanted pale ice-blue header ribbon with bold square photo card, crisp 2-col
 * body with crimson rules and hollow square bullets, slanted blue footer.
 */
export function renderRk05(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#BA4044";
  const ribbon = "#DCE4F2";
  const footerRibbon = "#B4C6E7";
  const info = data.personal_info ?? {};
  const skills = collectSkills(data).slice(0, 6);

  const initials = (info.name || "YN")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="rk05-photo-img" />`
    : `<div class="rk05-photo-placeholder">${escapeHtml(initials)}</div>`;

  const personalRows = [
    info.name ? `<div class="rk05-kv"><span>NAME</span><span>=</span><span>${escapeHtml(info.name)}</span></div>` : "",
    info.jobTitle ? `<div class="rk05-kv"><span>ROLE</span><span>=</span><span>${escapeHtml(info.jobTitle)}</span></div>` : "",
    data.languages?.length ? `<div class="rk05-kv"><span>LANGUAGE</span><span>=</span><span>${data.languages.map(escapeHtml).join(", ")}</span></div>` : "",
    data.certifications?.length ? `<div class="rk05-kv"><span>CERT</span><span>=</span><span>${escapeHtml(data.certifications[0])}</span></div>` : "",
  ].filter(Boolean).join("");

  const contactRows = [
    info.phone ? `<div class="rk05-kv"><span>Phone</span><span>=</span><span>${escapeHtml(info.phone)}</span></div>` : "",
    info.email ? `<div class="rk05-kv"><span>Email</span><span>=</span><span>${escapeHtml(info.email)}</span></div>` : "",
    info.address ? `<div class="rk05-kv"><span>Address</span><span>=</span><span>${escapeHtml(info.address)}</span></div>` : "",
  ].filter(Boolean).join("");

  const socialHtml = (info.links ?? []).slice(0, 4).map((l) => `
    <div class="rk05-social"><span class="rk05-sico">↗</span><span>${escapeHtml(l)}</span></div>
  `).join("");

  const expHtml = (data.experience ?? []).map((item) => `
    <article class="rk05-item">
      <div class="rk05-item-head">
        <span class="rk05-sq"></span>
        <div>
          <h3>${escapeHtml(item.title.toUpperCase())} – ${escapeHtml(item.duration)}</h3>
          <div class="rk05-sub">${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</div>
        </div>
      </div>
      ${item.bullets?.length ? `<p class="rk05-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>` : ""}
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).map((item) => `
    <article class="rk05-item">
      <div class="rk05-item-head">
        <span class="rk05-sq"></span>
        <div>
          <h3>${escapeHtml(item.degree.toUpperCase())}</h3>
          <div class="rk05-sub">${escapeHtml(item.institution)} (${escapeHtml(item.year)})</div>
        </div>
      </div>
      ${item.grade ? `<p class="rk05-desc">Grade: ${escapeHtml(item.grade)}</p>` : ""}
    </article>
  `).join("");

  const skillBars = skills.map((s, idx) => {
    const pct = Math.max(48, 92 - idx * 8);
    return `<div class="rk05-bar-row"><span>${escapeHtml(s)}</span><div class="rk05-track"><span style="width:${pct}%"></span></div></div>`;
  }).join("");

  const interestsOrProjects = data.projects?.length
    ? `<section><h2 class="rk05-h2">Projects</h2>${data.projects.slice(0, 3).map((p) => `<div class="rk05-proj"><strong>${escapeHtml(p.name)}</strong><p class="rk05-desc">${escapeHtml(p.description)}</p></div>`).join("")}</section>`
    : (data.hobbies?.length ? `<section><h2 class="rk05-h2">Interest</h2><div class="rk05-tags">${data.hobbies.map((h) => `<span class="rk05-tag">${escapeHtml(h)}</span>`).join("")}</div></section>` : "");

  const css = `
    body.tpl-rk05 .page {
      display: flex;
      flex-direction: column;
      background: #fff;
      min-height: 297mm;
      font-family: var(--rk-font);
      color: #27272a;
    }
    .rk05-header {
      background: ${ribbon};
      padding: 10mm 11mm 16mm 11mm;
      clip-path: polygon(0 0, 100% 0, 100% 100%, 0 82%);
      display: grid;
      grid-template-columns: 27% 34% 39%;
      gap: 5mm;
      align-items: start;
    }
    .rk05-photo-wrap {
      aspect-ratio: 1 / 1;
      background: #7f7f7f;
      box-shadow: 0 3mm 6mm rgba(15, 23, 42, 0.18);
      transform: perspective(400px) rotateY(4deg);
      overflow: hidden;
    }
    .rk05-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .rk05-photo-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 28pt;
      font-weight: 700;
      color: #f3f4f6;
    }
    .rk05-h-side {
      font-size: 8.6pt;
      font-weight: 800;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      margin-bottom: 2.5mm;
      color: #18181b;
    }
    .rk05-kv {
      display: grid;
      grid-template-columns: 16mm 2.5mm 1fr;
      gap: 1mm;
      font-size: 7.4pt;
      line-height: 1.48;
      margin-bottom: 1.2mm;
      word-break: break-word;
    }
    .rk05-social {
      display: flex;
      align-items: center;
      gap: 2mm;
      font-size: 7.8pt;
      margin-bottom: 1.6mm;
      word-break: break-word;
    }
    .rk05-sico {
      width: 4.5mm;
      height: 4.5mm;
      border-radius: 50%;
      background: #18181b;
      color: #fff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 6.5pt;
      flex-shrink: 0;
    }
    .rk05-main {
      flex: 1;
      padding: 6mm 11mm 8mm 11mm;
      display: flex;
      flex-direction: column;
      gap: 6mm;
    }
    .rk05-summary {
      font-size: 8.6pt;
      line-height: 1.5;
      color: #3f3f46;
      border-left: 0.9mm solid ${accent};
      padding-left: 4mm;
    }
    .rk05-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 7mm 9mm;
    }
    .rk05-h2 {
      font-size: 9.8pt;
      font-weight: 800;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #27272a;
      padding-bottom: 1.5mm;
      border-bottom: 0.45mm solid ${accent};
      margin-bottom: 3.5mm;
    }
    .rk05-item { margin-bottom: 3.8mm; }
    .rk05-item-head { display: flex; gap: 2.6mm; align-items: flex-start; }
    .rk05-sq {
      width: 3.4mm;
      height: 3.4mm;
      border: 0.45mm solid ${accent};
      margin-top: 0.8mm;
      flex-shrink: 0;
    }
    .rk05-item h3 { font-size: 9pt; font-weight: 700; color: #27272a; }
    .rk05-sub { font-size: 8.3pt; font-style: italic; color: #71717a; }
    .rk05-desc { font-size: 8pt; line-height: 1.45; color: #3f3f46; margin-top: 1.2mm; }
    .rk05-bar-row {
      display: grid;
      grid-template-columns: 26mm 1fr;
      align-items: center;
      gap: 3mm;
      margin-bottom: 2.6mm;
      font-size: 8.2pt;
      font-weight: 700;
    }
    .rk05-track {
      height: 0.4mm;
      background: #27272a;
      position: relative;
      display: flex;
      align-items: center;
    }
    .rk05-track span {
      position: absolute;
      left: 0;
      height: 2.4mm;
      background: #b8c5df;
    }
    .rk05-tags { display: flex; flex-wrap: wrap; gap: 2mm; }
    .rk05-tag {
      padding: 1.2mm 3mm;
      border: 0.4mm solid #93a7cc;
      color: #2f4d7d;
      border-radius: 999px;
      font-size: 7.9pt;
      font-weight: 600;
    }
    .rk05-proj { margin-bottom: 2.6mm; font-size: 8.2pt; }
    .rk05-footer {
      height: 18mm;
      background: ${footerRibbon};
      clip-path: polygon(0 0, 100% 42%, 100% 100%, 0 100%);
      margin-top: auto;
    }
  `;

  const content = `
    <header class="rk05-header">
      <div class="rk05-photo-wrap">${photoHtml}</div>
      <section>
        <div class="rk05-h-side">Personal Information</div>
        ${personalRows}
      </section>
      <section>
        <div class="rk05-h-side">Contact Information</div>
        ${contactRows}
        ${socialHtml ? `<div class="rk05-h-side" style="margin-top:4mm">Social Network</div>${socialHtml}` : ""}
      </section>
    </header>
    <main class="rk05-main">
      ${data.summary ? `<p class="rk05-summary">${escapeHtml(data.summary)}</p>` : ""}
      <div class="rk05-grid">
        ${expHtml ? `<section><h2 class="rk05-h2">Working Experience</h2>${expHtml}</section>` : ""}
        ${eduHtml ? `<section><h2 class="rk05-h2">Educational Qualification</h2>${eduHtml}</section>` : ""}
        ${interestsOrProjects}
        ${skillBars ? `<section><h2 class="rk05-h2">Technical Skill</h2>${skillBars}</section>` : ""}
      </div>
    </main>
    <footer class="rk05-footer"></footer>
  `;

  return renderDocument(info.name || "Resume", "tpl-rk05", css, content, options);
}
