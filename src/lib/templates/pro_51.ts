import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { collectSkills, escapeHtml, renderDocument } from "./_shared";

/**
 * Pro 51 — Solar Hive
 * Bright yellow left sidebar with subtle honeycomb pattern, circular photo &
 * stacked contact icons; crisp off-white main column with yellow dot ratings.
 */
export function renderPro51(data: ResumeSection, options?: ResumeRenderOptions) {
  const accent = options?.accentColor ?? "#F2D600";
  const info = data.personal_info ?? {};
  const hard = (data.skills?.technical?.length || data.skills?.tools?.length
    ? [...(data.skills?.technical ?? []), ...(data.skills?.tools ?? [])]
    : collectSkills(data)
  ).slice(0, 6);
  const soft = (data.skills?.soft?.length ? data.skills.soft : collectSkills(data).slice(2)).slice(0, 4);
  const nameWords = (info.name || "Your Name").trim().split(/\s+/);
  const firstName = nameWords[0] ?? "";
  const restName = nameWords.slice(1).join(" ");
  const initials = nameWords.slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");

  const photoHtml = info.photoUrl
    ? `<img src="${escapeHtml(info.photoUrl)}" alt="${escapeHtml(info.name || "Photo")}" class="p51-photo-img" />`
    : `<div class="p51-photo-ph">${escapeHtml(initials)}</div>`;

  const dots = (n: number) => Array.from({ length: 6 }, (_, i) => `<span class="p51-dot${i < n ? " on" : ""}"></span>`).join("");

  const expHtml = (data.experience ?? []).map((item) => `
    <article class="p51-item">
      <div class="p51-item-head"><strong>• ${escapeHtml(item.title)}</strong><span>| ${escapeHtml(item.duration)}</span></div>
      <div class="p51-sub">${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</div>
      ${item.bullets?.length ? `<p class="p51-desc">${item.bullets.slice(0, 3).map(escapeHtml).join(" ")}</p>` : ""}
    </article>
  `).join("");

  const eduHtml = (data.education ?? []).map((item) => `
    <div class="p51-edu-item">
      <div class="p51-edu-deg">• ${escapeHtml(item.degree.toUpperCase())}</div>
      <div class="p51-sub">${escapeHtml(item.institution)}</div>
      <div class="p51-desc">${escapeHtml(item.year)}${item.grade ? ` · ${escapeHtml(item.grade)}` : ""}</div>
    </div>
  `).join("");

  const css = `
    body.tpl-pro51 .page { display: grid; grid-template-columns: 33% 67%; min-height: 297mm; background: #FAFAFA; font-family: var(--rk-font); color: #1f2937; }
    .p51-side { background: #F4F4F2; display: flex; flex-direction: column; min-height: 297mm; }
    .p51-side-top { background: ${accent}; padding: 9mm 7mm 8mm 7mm; text-align: center; clip-path: polygon(0 0, 100% 0, 100% 94%, 50% 100%, 0 94%); }
    .p51-name { font-size: 20pt; font-weight: 800; color: #111827; line-height: 1.05; text-transform: uppercase; }
    .p51-name span { display: block; font-size: 16pt; font-weight: 500; text-transform: none; }
    .p51-photo { width: 36mm; height: 36mm; border-radius: 50%; background: #e5e7eb; border: 1.4mm solid rgba(255,255,255,0.85); overflow: hidden; margin: 4mm auto; }
    .p51-photo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .p51-photo-ph { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 20pt; font-weight: 700; color: #9ca3af; }
    .p51-role { font-size: 10.5pt; font-weight: 700; color: #111827; margin-bottom: 3mm; }
    .p51-bio { font-size: 7.7pt; line-height: 1.5; color: #1f2937; }
    .p51-contact { padding: 8mm 6mm; text-align: center; display: flex; flex-direction: column; gap: 4.5mm; }
    .p51-ch { font-size: 15pt; font-weight: 400; color: #111827; text-transform: lowercase; }
    .p51-ci { font-size: 8pt; color: #111827; font-weight: 600; word-break: break-word; }
    .p51-cico { width: 9mm; height: 9mm; border-radius: 50%; background: #1f2937; color: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 10pt; margin-bottom: 1.4mm; }
    .p51-main { padding: 10mm 11mm 9mm 9mm; display: flex; flex-direction: column; gap: 6mm; position: relative; }
    .p51-corner-tr { position: absolute; top: 0; right: 0; width: 22mm; height: 18mm; background: ${accent}; clip-path: polygon(0 0, 100% 0, 100% 100%); }
    .p51-corner-br { position: absolute; bottom: 0; right: 0; width: 22mm; height: 18mm; background: ${accent}; clip-path: polygon(100% 0, 100% 100%, 0 100%); }
    .p51-sec-h { display: flex; align-items: center; gap: 3mm; margin-bottom: 3.5mm; }
    .p51-sico { width: 9mm; height: 9mm; border-radius: 50%; background: ${accent}; color: #111827; display: inline-flex; align-items: center; justify-content: center; font-size: 10pt; flex-shrink: 0; }
    .p51-h2 { font-size: 14pt; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: #374151; }
    .p51-item { margin-bottom: 3.6mm; }
    .p51-item-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2mm; font-size: 9.2pt; color: #111827; }
    .p51-item-head span { font-size: 8.2pt; color: #6b7280; font-weight: 600; }
    .p51-sub { font-size: 8.5pt; color: #6b7280; margin: 0.6mm 0 1mm 3mm; font-weight: 600; }
    .p51-desc { font-size: 7.9pt; line-height: 1.46; color: #374151; margin-left: 3mm; }
    .p51-skill-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 6mm; }
    .p51-skill-cat { font-size: 9pt; font-weight: 800; text-transform: uppercase; color: #374151; margin-bottom: 2.5mm; }
    .p51-dot-row { display: grid; grid-template-columns: 24mm 1fr; align-items: center; gap: 2mm; margin-bottom: 2.2mm; font-size: 7.8pt; color: #374151; }
    .p51-dots { display: flex; gap: 1.2mm; }
    .p51-dot { width: 2.8mm; height: 2.8mm; border-radius: 50%; background: #d4d4d8; }
    .p51-dot.on { background: ${accent}; }
    .p51-edu-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm 6mm; }
    .p51-edu-deg { font-size: 8.6pt; font-weight: 700; color: #374151; }
  `;

  const content = `
    <aside class="p51-side">
      <div class="p51-side-top">
        <h1 class="p51-name">${escapeHtml(firstName)}${restName ? `<span>${escapeHtml(restName)}</span>` : ""}</h1>
        <div class="p51-photo">${photoHtml}</div>
        ${info.jobTitle ? `<div class="p51-role">${escapeHtml(info.jobTitle)}</div>` : ""}
        ${data.summary ? `<p class="p51-bio">${escapeHtml(data.summary)}</p>` : ""}
      </div>
      <div class="p51-contact">
        <div class="p51-ch">contact</div>
        ${info.address ? `<div class="p51-ci"><div class="p51-cico">⌖</div><div>${escapeHtml(info.address)}</div></div>` : ""}
        ${info.phone ? `<div class="p51-ci"><div class="p51-cico">☎</div><div>${escapeHtml(info.phone)}</div></div>` : ""}
        ${info.email ? `<div class="p51-ci"><div class="p51-cico">✉</div><div>${escapeHtml(info.email)}</div></div>` : ""}
        ${(info.links ?? []).slice(0, 2).map((l) => `<div class="p51-ci">${escapeHtml(l)}</div>`).join("")}
      </div>
    </aside>
    <main class="p51-main">
      <div class="p51-corner-tr"></div>
      <div class="p51-corner-br"></div>
      ${expHtml ? `<section><div class="p51-sec-h"><span class="p51-sico">■</span><h2 class="p51-h2">Experience</h2></div>${expHtml}</section>` : ""}
      <section>
        <div class="p51-sec-h"><span class="p51-sico">⚙</span><h2 class="p51-h2">Skill</h2></div>
        <div class="p51-skill-cols">
          <div>
            <div class="p51-skill-cat">• Hard</div>
            ${hard.map((s, idx) => `<div class="p51-dot-row"><span>${escapeHtml(s)}</span><div class="p51-dots">${dots(Math.max(4, 6 - Math.floor(idx / 2)))}</div></div>`).join("")}
          </div>
          <div>
            <div class="p51-skill-cat">• Soft</div>
            ${soft.map((s, idx) => `<div class="p51-dot-row"><span>${escapeHtml(s)}</span><div class="p51-dots">${dots(Math.max(4, 6 - Math.floor(idx / 2)))}</div></div>`).join("")}
          </div>
        </div>
      </section>
      ${eduHtml ? `<section><div class="p51-sec-h"><span class="p51-sico">▲</span><h2 class="p51-h2">Education</h2></div><div class="p51-edu-grid">${eduHtml}</div></section>` : ""}
      ${(data.projects ?? []).length ? `<section><div class="p51-sec-h"><span class="p51-sico">◆</span><h2 class="p51-h2">Projects</h2></div>${(data.projects ?? []).slice(0, 2).map((p) => `<div class="p51-item"><strong>• ${escapeHtml(p.name)}</strong><div class="p51-desc">${escapeHtml(p.description)}</div></div>`).join("")}</section>` : ""}
    </main>
  `;

  return renderDocument(info.name || "Resume", "tpl-pro51", css, content, options);
}
