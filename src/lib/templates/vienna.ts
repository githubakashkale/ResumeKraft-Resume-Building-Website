import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import {
  buildBaseSections,
  collectSkills,
  escapeHtml,
  renderDocument,
  renderEducationStandard,
  renderExperienceStandard,
  renderInlineContact,
  renderSections,
  renderSkillBars,
  renderTextSection,
} from "./_shared";

export function renderVienna(data: ResumeSection, options?: ResumeRenderOptions) {
  const skills = collectSkills(data);
  const sidebar = `
    ${skills.length ? renderTextSection("Skills", renderSkillBars(skills.slice(0, 5), 88), "side-section") : ""}
    ${data.languages?.length ? renderTextSection("Languages", renderSkillBars(data.languages, 80), "side-section") : ""}
  `;
  const sections = {
    ...buildBaseSections(data),
    summary: data.summary ? renderTextSection("Profile", `<p>${escapeHtml(data.summary)}</p>`, "main-section") : "",
    experience: data.experience?.length ? renderTextSection("Employment History", renderExperienceStandard(data.experience, { dateRight: false }), "main-section") : "",
    education: data.education?.length ? renderTextSection("Education", renderEducationStandard(data.education, false, false), "main-section") : "",
    skills: "",
    languages: "",
  };

  return renderDocument(
    "Vienna Resume",
    "rk-vienna",
    `
    .rk-vienna .page { padding: 2rem 2rem 1.8rem; }
    .rk-vienna .hero { display: grid; grid-template-columns: 26% 74%; margin-bottom: 1.7rem; }
    .rk-vienna .photo { width: 100%; max-width: 9rem; height: 9rem; object-fit: cover; background: #e5e7eb; }
    .rk-vienna .hero-panel { background: #43eac0; padding: 1.2rem 1.4rem; }
    .rk-vienna h1 { font-size: 2.1rem; }
    .rk-vienna .job-title { font-size: 1.5rem; margin-top: 0.2rem; }
    .rk-vienna .layout { display: grid; grid-template-columns: 27% 73%; gap: 1.7rem; }
    .rk-vienna h2 { font-size: 1rem; margin-bottom: 0.7rem; }
    .rk-vienna .main-section + .main-section,
    .rk-vienna .side-section + .side-section { margin-top: 1.8rem; }
    .rk-vienna .item + .item { margin-top: 1.2rem; }
    `,
    `
    <header class="hero">
      ${
        data.personal_info?.photoUrl
          ? `<img class="photo" src="${escapeHtml(data.personal_info.photoUrl)}" alt="Profile" />`
          : `<div class="photo"></div>`
      }
      <div class="hero-panel">
        <h1>${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
        ${data.personal_info?.jobTitle ? `<div class="job-title">${escapeHtml(data.personal_info.jobTitle)}</div>` : ""}
        <div style="margin-top:1rem">${renderInlineContact(data, "<br />")}</div>
      </div>
    </header>
    <div class="layout">
      <aside>${sidebar}</aside>
      <main>${renderSections(sections, options?.sectionOrder)}</main>
    </div>
    `,
    options
  );
}
