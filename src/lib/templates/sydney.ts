import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import {
  buildBaseSections,
  collectSkills,
  contactParts,
  escapeHtml,
  renderBulletList,
  renderDocument,
  renderEducationStandard,
  renderExperienceStandard,
  renderSections,
  renderSkillBars,
  renderTextSection,
} from "./_shared";

export function renderSydney(data: ResumeSection, options?: ResumeRenderOptions) {
  const skills = collectSkills(data);
  const sidebar = `
    ${renderTextSection("Details", `<div class="contact-grid">${contactParts(data).map((item) => `<div>${escapeHtml(item)}</div>`).join("")}</div>`, "side-section")}
    ${skills.length ? renderTextSection("Skills", renderSkillBars(skills.slice(0, 6), 96), "side-section") : ""}
  `;
  const sections = {
    ...buildBaseSections(data),
    summary: data.summary ? renderTextSection("Profile", `<p>${escapeHtml(data.summary)}</p>`, "main-section") : "",
    experience: data.experience?.length ? renderTextSection("Employment History", renderExperienceStandard(data.experience, { dateRight: false }), "main-section") : "",
    education: data.education?.length ? renderTextSection("Education", renderEducationStandard(data.education, false, false), "main-section") : "",
    achievements: data.achievements?.length ? renderTextSection("References", renderBulletList(data.achievements, "plain-list"), "main-section") : "",
    skills: "",
  };

  return renderDocument(
    "Sydney Resume",
    "rk-sydney",
    `
    .rk-sydney .page { padding: 0; }
    .rk-sydney .layout { display: grid; grid-template-columns: 68% 32%; min-height: 11in; }
    .rk-sydney main { padding: 2.4rem 2rem 1.8rem; }
    .rk-sydney aside { background: #102f55; color: white; padding: 5rem 1.65rem 2rem; }
    .rk-sydney .hero { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.6rem; }
    .rk-sydney .photo { width: 3.6rem; height: 3.6rem; border-radius: 999px; object-fit: cover; background: #dbeafe; }
    .rk-sydney h1 { font-size: 2.1rem; font-weight: 400; }
    .rk-sydney .job-title { letter-spacing: 0.2em; text-transform: uppercase; font-size: 0.72rem; }
    .rk-sydney .main-section + .main-section { margin-top: 1.7rem; }
    .rk-sydney .main-section h2 { font-size: 1rem; margin-bottom: 0.7rem; }
    .rk-sydney .side-section + .side-section { margin-top: 1.8rem; }
    .rk-sydney .side-section h2 { font-size: 1rem; margin-bottom: 0.75rem; }
    .rk-sydney .skill-bars__track { background: rgba(255,255,255,0.25); }
    .rk-sydney .skill-bars__fill { background: white; }
    .rk-sydney .contact-grid { display: grid; gap: 0.45rem; color: rgba(255,255,255,0.92); }
    .rk-sydney .item-date, .rk-sydney .item-subtitle { color: #9ca3af; }
    `,
    `
    <div class="layout">
      <main>
        <header class="hero">
          ${
            data.personal_info?.photoUrl
              ? `<img class="photo" src="${escapeHtml(data.personal_info.photoUrl)}" alt="Profile" />`
              : `<div class="photo"></div>`
          }
          <div>
            <h1>${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
            ${data.personal_info?.jobTitle ? `<div class="job-title">${escapeHtml(data.personal_info.jobTitle)}</div>` : ""}
          </div>
        </header>
        ${renderSections(sections, options?.sectionOrder)}
      </main>
      <aside>${sidebar}</aside>
    </div>
    `,
    options
  );
}
