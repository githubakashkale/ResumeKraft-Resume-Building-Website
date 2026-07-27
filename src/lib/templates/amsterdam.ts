import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import {
  buildBaseSections,
  collectSkills,
  contactParts,
  escapeHtml,
  renderDocument,
  renderEducationStandard,
  renderExperienceStandard,
  renderSections,
  renderSkillBars,
  renderTextSection,
} from "./_shared";

export function renderAmsterdam(data: ResumeSection, options?: ResumeRenderOptions) {
  const skills = collectSkills(data);
  const sidebar = `
    ${renderTextSection("Info", `<div class="contact-grid">${contactParts(data).map((item) => `<div>${escapeHtml(item)}</div>`).join("")}</div>`, "sidebar-section")}
    ${skills.length ? renderTextSection("Skills", renderSkillBars(skills.slice(0, 5), 92), "sidebar-section") : ""}
    ${data.languages?.length ? renderTextSection("Languages", renderSkillBars(data.languages, 88), "sidebar-section") : ""}
    ${data.hobbies?.length ? renderTextSection("Hobbies", `<p>${data.hobbies.map(escapeHtml).join(", ")}</p>`, "sidebar-section") : ""}
  `;
  const sections = {
    ...buildBaseSections(data),
    summary: data.summary ? renderTextSection("Profile", `<p>${escapeHtml(data.summary)}</p>`, "main-section") : "",
    experience: data.experience?.length ? renderTextSection("Work Experience", renderExperienceStandard(data.experience, { companyFirst: true, dateRight: false, titleSeparator: "" }), "main-section") : "",
    education: data.education?.length ? renderTextSection("Education", renderEducationStandard(data.education, false, false), "main-section") : "",
    skills: "",
    languages: "",
    hobbies: "",
  };

  return renderDocument(
    "Amsterdam Resume",
    "rk-amsterdam",
    `
    .rk-amsterdam .page { padding: 0; }
    .rk-amsterdam .frame { display: grid; grid-template-columns: 29% 71%; min-height: 11in; }
    .rk-amsterdam aside { background: #efefef; padding: 15rem 1.9rem 2rem; }
    .rk-amsterdam main { padding: 12rem 2.2rem 2rem; }
    .rk-amsterdam .hero-box {
      position: absolute;
      top: 3rem;
      left: 1.6in;
      right: 1.6in;
      border: 2px solid #111;
      background: white;
      text-align: center;
      padding: 1.2rem 1rem 1.3rem;
    }
    .rk-amsterdam h1 { font-size: 2rem; letter-spacing: 0.08em; margin-bottom: 0.35rem; }
    .rk-amsterdam .job-title { letter-spacing: 0.12em; text-transform: none; }
    .rk-amsterdam .sidebar-section + .sidebar-section,
    .rk-amsterdam .main-section + .main-section { margin-top: 1.7rem; }
    .rk-amsterdam h2 { letter-spacing: 0.18em; text-transform: uppercase; font-size: 0.92rem; border-bottom: 1px solid #111; padding-bottom: 0.55rem; margin-bottom: 0.9rem; }
    .rk-amsterdam .contact-grid { display: grid; gap: 0.7rem; font-size: 0.88rem; }
    .rk-amsterdam .item + .item { margin-top: 1.2rem; }
    .rk-amsterdam .item-head { margin-bottom: 0.35rem; }
    .rk-amsterdam .item-subtitle, .rk-amsterdam .item-note, .rk-amsterdam .item-date { color: #6b7280; font-size: 0.88rem; }
    .rk-amsterdam .item-summary { margin: 0.4rem 0; color: #4b5563; font-style: italic; }
    `,
    `
    <div class="hero-box">
      <h1>${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
      ${data.personal_info?.jobTitle ? `<div class="job-title">${escapeHtml(data.personal_info.jobTitle)}</div>` : ""}
    </div>
    <div class="frame">
      <aside>${sidebar}</aside>
      <main>${renderSections(sections, options?.sectionOrder)}</main>
    </div>
    `,
    options
  );
}
