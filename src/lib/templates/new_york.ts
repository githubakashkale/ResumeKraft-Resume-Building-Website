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

export function renderNewYork(data: ResumeSection, options?: ResumeRenderOptions) {
  const skills = collectSkills(data);
  const sidebar = `
    ${renderTextSection("Details", `<div class="contact-grid">${contactParts(data).map((item) => `<div>${escapeHtml(item)}</div>`).join("")}</div>`, "side-section")}
    ${skills.length ? renderTextSection("Skills", renderSkillBars(skills.slice(0, 4), 86), "side-section") : ""}
    ${data.languages?.length ? renderTextSection("Languages", renderSkillBars(data.languages, 78), "side-section") : ""}
    ${data.hobbies?.length ? renderTextSection("Hobbies", `<p>${data.hobbies.map(escapeHtml).join(", ")}</p>`, "side-section") : ""}
  `;
  const sections = {
    ...buildBaseSections(data),
    summary: data.summary ? renderTextSection("Profile", `<p>${escapeHtml(data.summary)}</p>`, "timeline-section") : "",
    experience: data.experience?.length ? renderTextSection("Work Experience", renderExperienceStandard(data.experience, { dateRight: false }), "timeline-section") : "",
    education: data.education?.length ? renderTextSection("Education", renderEducationStandard(data.education, false, false), "timeline-section") : "",
    skills: "",
    languages: "",
    hobbies: "",
  };

  return renderDocument(
    "New York Resume",
    "rk-new-york",
    `
    .rk-new-york .page { padding: 2.1rem 1.9rem 1.8rem; }
    .rk-new-york .hero { text-align: center; margin-bottom: 1.6rem; }
    .rk-new-york .photo { width: 5rem; height: 5rem; border-radius: 0.2rem; object-fit: cover; background: #e5e7eb; display: block; margin: 0 auto 0.8rem; }
    .rk-new-york h1 { font-size: 2.25rem; font-weight: 300; letter-spacing: 0.12em; }
    .rk-new-york .subline { color: #6b7280; margin-top: 0.4rem; }
    .rk-new-york .layout { display: grid; grid-template-columns: 28% 72%; gap: 1.6rem; }
    .rk-new-york aside { padding-right: 1.4rem; }
    .rk-new-york main { border-left: 1px solid #9ca3af; padding-left: 1.6rem; }
    .rk-new-york .side-section + .side-section,
    .rk-new-york .timeline-section + .timeline-section { margin-top: 1.7rem; }
    .rk-new-york h2 { font-size: 0.92rem; letter-spacing: 0.18em; text-transform: uppercase; margin-bottom: 0.75rem; }
    .rk-new-york .timeline-section { position: relative; }
    .rk-new-york .timeline-section::before { content: ""; position: absolute; left: -1.83rem; top: 0.2rem; width: 0.38rem; height: 0.38rem; border: 1px solid #6b7280; border-radius: 999px; background: white; }
    .rk-new-york .item + .item { margin-top: 1.25rem; }
    .rk-new-york .item-date { color: #6b7280; margin: 0.2rem 0 0.35rem; }
    `,
    `
    <header class="hero">
      ${
        data.personal_info?.photoUrl
          ? `<img class="photo" src="${escapeHtml(data.personal_info.photoUrl)}" alt="Profile" />`
          : `<div class="photo"></div>`
      }
      <h1>${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
      <div class="subline">${[data.personal_info?.jobTitle, data.personal_info?.address, data.personal_info?.phone].filter(Boolean).map(escapeHtml).join(" &nbsp; | &nbsp; ")}</div>
    </header>
    <div class="layout">
      <aside>${sidebar}</aside>
      <main>${renderSections(sections, options?.sectionOrder)}</main>
    </div>
    `,
    options
  );
}
