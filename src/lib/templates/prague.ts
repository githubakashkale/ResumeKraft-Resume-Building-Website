import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import {
  buildBaseSections,
  collectSkills,
  escapeHtml,
  renderBulletList,
  renderDocument,
  renderInlineContact,
  renderSections,
  renderTextSection,
} from "./_shared";

export function renderPrague(data: ResumeSection, options?: ResumeRenderOptions) {
  const skills = collectSkills(data);
  const sections = {
    ...buildBaseSections(data),
    experience: data.experience?.length
      ? renderTextSection(
          "Career Experience",
          data.experience
            .map(
              (item) => `<article class="item">
                <div class="item-head item-head--split">
                  <div>
                    <div class="item-company">${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</div>
                    <h3>${escapeHtml(item.title)}</h3>
                  </div>
                  <div class="item-date">${escapeHtml(item.duration)}</div>
                </div>
                ${renderBulletList(item.bullets)}
              </article>`
            )
            .join(""),
          "section-prague"
        )
      : "",
    skills: skills.length
      ? renderTextSection(
          "Technical Proficiencies",
          `<div>${skills.map((skill) => `<div class="skill-row">${escapeHtml(skill)}</div>`).join("")}</div>`,
          "section-prague"
        )
      : "",
  };

  return renderDocument(
    "Prague Resume",
    "rk-prague",
    `
    .rk-prague .page { padding: 2.6rem 2.5rem 1.8rem; }
    .rk-prague .hero { display: flex; justify-content: space-between; gap: 1rem; margin-bottom: 1.8rem; color: #b26c38; }
    .rk-prague h1 { font-family: Georgia, "Times New Roman", serif; font-size: 2.3rem; font-weight: 500; margin-bottom: 0.25rem; }
    .rk-prague .job-title, .rk-prague .contact { color: #b26c38; }
    .rk-prague .contact { text-align: right; line-height: 1.35; }
    .rk-prague .section-prague + .section-prague { margin-top: 1.75rem; }
    .rk-prague .section-prague h2 { color: #b26c38; font-size: 1.1rem; font-weight: 500; margin-bottom: 0.8rem; }
    .rk-prague .item + .item { margin-top: 1rem; padding-top: 0.9rem; border-top: 1px solid #e5e7eb; }
    .rk-prague .item-company, .rk-prague .item-date { color: #b26c38; }
    .rk-prague .skill-row { padding: 0.6rem 0; border-bottom: 1px solid #e5e7eb; }
    `,
    `
    <header class="hero">
      <div>
        <h1>${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
        ${data.personal_info?.jobTitle ? `<div class="job-title">${escapeHtml(data.personal_info.jobTitle)}</div>` : ""}
      </div>
      <div class="contact">${renderInlineContact(data, "<br />")}</div>
    </header>
    ${data.summary ? `<section class="section-prague"><p>${escapeHtml(data.summary)}</p></section>` : ""}
    ${renderSections(sections, options?.sectionOrder)}
    `,
    options
  );
}
