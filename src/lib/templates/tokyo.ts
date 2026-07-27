import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import {
  buildBaseSections,
  escapeHtml,
  renderBulletList,
  renderDocument,
  renderInlineContact,
  renderSections,
  renderTextSection,
} from "./_shared";

export function renderTokyo(data: ResumeSection, options?: ResumeRenderOptions) {
  const technicalRows = [
    data.skills?.technical?.length ? ["Marketing Analysis", data.skills.technical.join(", ")] : null,
    data.skills?.tools?.length ? ["Content & Channel Management", data.skills.tools.join(", ")] : null,
    data.skills?.soft?.length ? ["Tools", data.skills.soft.join(", ")] : null,
  ].filter(Boolean) as [string, string][];

  const sections = {
    ...buildBaseSections(data),
    skills: technicalRows.length
      ? renderTextSection(
          "Technical Proficiencies",
          `<div class="tech-grid">${technicalRows
            .map(
              ([label, value]) => `<div class="tech-row"><div class="tech-label">${escapeHtml(label)}:</div><div>${escapeHtml(value)}</div></div>`
            )
            .join("")}</div>`,
          "line-section"
        )
      : "",
    experience: data.experience?.length
      ? renderTextSection(
          "Professional Experience",
          data.experience
            .map(
              (item) => `<article class="item">
                <div class="item-head item-head--split">
                  <div>
                    <h3>${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</h3>
                    <div class="item-subtitle">${escapeHtml(item.title)}</div>
                  </div>
                  <div class="item-date">${escapeHtml(item.duration)}</div>
                </div>
                <p class="item-summary">${escapeHtml(item.bullets[0] ?? "")}</p>
                ${item.bullets.length > 1 ? renderBulletList(item.bullets.slice(1)) : ""}
              </article>`
            )
            .join(""),
          "line-section"
        )
      : "",
  };

  return renderDocument(
    "Tokyo Resume",
    "rk-tokyo",
    `
    .rk-tokyo .page { padding: 2rem 2.1rem 1.8rem; }
    .rk-tokyo .hero { display: flex; justify-content: space-between; gap: 1rem; margin-bottom: 1.4rem; }
    .rk-tokyo h1 { font-size: 2rem; }
    .rk-tokyo .job-title { font-size: 1.5rem; margin-top: 0.45rem; }
    .rk-tokyo .contact { text-align: right; line-height: 1.7; }
    .rk-tokyo .intro { margin-bottom: 1.3rem; }
    .rk-tokyo .line-section + .line-section { margin-top: 1.7rem; }
    .rk-tokyo .line-section h2 { font-size: 1rem; border-bottom: 4px solid #111; padding-bottom: 0.35rem; margin-bottom: 0.8rem; }
    .rk-tokyo .tech-grid { display: grid; gap: 0.9rem; }
    .rk-tokyo .tech-row { display: grid; grid-template-columns: 1.25fr 6fr; gap: 1rem; }
    .rk-tokyo .tech-label { font-weight: 700; }
    .rk-tokyo .item + .item { margin-top: 1.3rem; }
    .rk-tokyo .item-summary { margin: 0.35rem 0 0.5rem; }
    `,
    `
    <header class="hero">
      <div>
        <h1>${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
        ${data.personal_info?.jobTitle ? `<div class="job-title">${escapeHtml(data.personal_info.jobTitle)}</div>` : ""}
      </div>
      <div class="contact">${renderInlineContact(data, "<br />")}</div>
    </header>
    ${data.summary ? `<div class="intro"><p>${escapeHtml(data.summary)}</p></div>` : ""}
    ${renderSections(sections, options?.sectionOrder)}
    `,
    options
  );
}
