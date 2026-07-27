import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import {
  buildBaseSections,
  collectSkills,
  escapeHtml,
  renderDocument,
  renderExperienceStandard,
  renderSections,
  renderTextSection,
} from "./_shared";

export function renderBrussels(data: ResumeSection, options?: ResumeRenderOptions) {
  const skills = collectSkills(data);
  const sections = {
    ...buildBaseSections(data),
    summary: data.summary ? renderTextSection("Profile", `<p>${escapeHtml(data.summary)}</p>`, "main-section") : "",
    experience: data.experience?.length ? renderTextSection("Employment History", renderExperienceStandard(data.experience, { dateRight: false }), "main-section") : "",
    skills: "",
  };

  return renderDocument(
    "Brussels Resume",
    "rk-brussels",
    `
    .rk-brussels .page { padding: 2rem 1.9rem 1.8rem; }
    .rk-brussels .hero { margin-bottom: 1.3rem; }
    .rk-brussels h1 { color: #d89a52; font-size: 2.2rem; font-weight: 300; }
    .rk-brussels .job-title { margin-top: 0.25rem; font-size: 1.45rem; }
    .rk-brussels .layout { display: grid; grid-template-columns: 72% 28%; gap: 1.5rem; }
    .rk-brussels h2 { color: #d89a52; font-size: 1rem; font-weight: 400; margin-bottom: 0.75rem; }
    .rk-brussels .main-section + .main-section,
    .rk-brussels .side-section + .side-section { margin-top: 1.7rem; }
    .rk-brussels .item + .item { margin-top: 1.2rem; }
    .rk-brussels .item-date, .rk-brussels .item-subtitle { color: #6b7280; }
    `,
    `
    <header class="hero">
      <h1>${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
      ${data.personal_info?.jobTitle ? `<div class="job-title">${escapeHtml(data.personal_info.jobTitle)}</div>` : ""}
    </header>
    <div class="layout">
      <main>${renderSections(sections, options?.sectionOrder)}</main>
      <aside>
        ${renderTextSection("Address", `<p>${escapeHtml(data.personal_info?.address || "")}</p>`, "side-section")}
        ${
          data.personal_info?.email || data.personal_info?.phone
            ? renderTextSection(
                "Contact",
                `<p>${[data.personal_info?.email, data.personal_info?.phone].filter(Boolean).map(escapeHtml).join("<br />")}</p>`,
                "side-section"
              )
            : ""
        }
        ${skills.length ? renderTextSection("Skills", `<p>${skills.map(escapeHtml).join("<br />")}</p>`, "side-section") : ""}
      </aside>
    </div>
    `,
    options
  );
}
