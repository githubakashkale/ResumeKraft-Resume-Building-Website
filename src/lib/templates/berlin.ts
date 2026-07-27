import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import {
  buildBaseSections,
  collectSkills,
  contactParts,
  escapeHtml,
  renderDocument,
  renderExperienceStandard,
  renderSections,
  renderSkillBars,
  renderTextSection,
} from "./_shared";

export function renderBerlin(data: ResumeSection, options?: ResumeRenderOptions) {
  const skills = collectSkills(data);
  const sidebar = `
    ${renderTextSection("Info", `<div class="contact-grid">${contactParts(data).map((item) => `<div>${escapeHtml(item)}</div>`).join("")}</div>`, "side-section")}
    ${skills.length ? renderTextSection("Skills", renderSkillBars(skills.slice(0, 5), 90), "side-section") : ""}
    ${data.languages?.length ? renderTextSection("Languages", renderSkillBars(data.languages, 62), "side-section") : ""}
  `;
  const sections = {
    ...buildBaseSections(data),
    summary: data.summary ? renderTextSection("Profile", `<p>${escapeHtml(data.summary)}</p>`, "main-section") : "",
    experience: data.experience?.length ? renderTextSection("Employment History", renderExperienceStandard(data.experience, { dateRight: false }), "main-section") : "",
  };

  return renderDocument(
    "Berlin Resume",
    "rk-berlin",
    `
    .rk-berlin .page { padding: 2.6rem 2.4rem 2rem; }
    .rk-berlin .top { margin-bottom: 2rem; }
    .rk-berlin h1 { font-size: 3rem; line-height: 0.95; letter-spacing: 0.06em; text-transform: uppercase; }
    .rk-berlin .job-title { margin-top: 0.7rem; color: #6b7280; font-size: 1.1rem; }
    .rk-berlin .layout { display: grid; grid-template-columns: 27% 73%; }
    .rk-berlin aside { padding-right: 1.9rem; border-right: 1px solid #d1d5db; }
    .rk-berlin main { padding-left: 2rem; }
    .rk-berlin h2 { display: inline-block; font-size: 0.98rem; letter-spacing: 0.12em; text-transform: uppercase; border-bottom: 4px solid #111; padding-bottom: 0.25rem; margin-bottom: 0.85rem; }
    .rk-berlin .side-section + .side-section,
    .rk-berlin .main-section + .main-section { margin-top: 1.8rem; }
    .rk-berlin .item + .item { margin-top: 1.35rem; }
    .rk-berlin .item-subtitle, .rk-berlin .item-date { color: #6b7280; font-size: 0.9rem; }
    `,
    `
    <header class="top">
      <h1>${escapeHtml(data.personal_info?.name || "Your Name").replace(/\s+/g, "<br />")}</h1>
      ${data.personal_info?.jobTitle ? `<div class="job-title">${escapeHtml(data.personal_info.jobTitle)}</div>` : ""}
    </header>
    <div class="layout">
      <aside>${sidebar}</aside>
      <main>${renderSections(sections, options?.sectionOrder)}</main>
    </div>
    `,
    options
  );
}
