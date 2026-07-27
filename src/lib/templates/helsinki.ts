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
  renderTextSection,
} from "./_shared";

export function renderHelsinki(data: ResumeSection, options?: ResumeRenderOptions) {
  const skills = collectSkills(data);
  const additionalInfo = [
    data.languages?.length ? `<li><strong>Languages:</strong> ${data.languages.map(escapeHtml).join(", ")}</li>` : "",
    data.certifications?.length ? `<li><strong>Certificates:</strong> ${data.certifications.map(escapeHtml).join(", ")}</li>` : "",
    data.achievements?.length ? `<li><strong>Awards/Activities:</strong> ${data.achievements.map(escapeHtml).join(", ")}</li>` : "",
    data.hobbies?.length ? `<li><strong>Hobbies:</strong> ${data.hobbies.map(escapeHtml).join(", ")}</li>` : "",
  ]
    .filter(Boolean)
    .join("");

  const sections = {
    ...buildBaseSections(data),
    summary: data.summary ? renderTextSection("Summary", `<p>${escapeHtml(data.summary)}</p>`, "lined-section") : "",
    experience: data.experience?.length ? renderTextSection("Professional Experience", renderExperienceStandard(data.experience, { dateRight: true }), "lined-section") : "",
    education: data.education?.length ? renderTextSection("Education", renderEducationStandard(data.education), "lined-section") : "",
    skills: skills.length
      ? renderTextSection("Technical Skills", `<div class="skills-grid">${skills.map((skill) => `<div>${escapeHtml(skill)}</div>`).join("")}</div>`, "lined-section")
      : "",
    certifications: "",
    languages: "",
    achievements: additionalInfo ? renderTextSection("Additional Information", `<ul>${additionalInfo}</ul>`, "lined-section") : "",
    hobbies: "",
  };

  return renderDocument(
    "Helsinki Resume",
    "rk-helsinki",
    `
    .rk-helsinki .page { padding: 2.2rem 2rem 2rem; }
    .rk-helsinki .hero { display: flex; justify-content: space-between; gap: 1.4rem; align-items: start; margin-bottom: 0.85rem; }
    .rk-helsinki .photo { width: 6rem; height: 6rem; object-fit: cover; background: #dbeafe; }
    .rk-helsinki h1 { color: #2b66c0; font-size: 2.3rem; text-transform: uppercase; letter-spacing: 0.04em; }
    .rk-helsinki .job-title { margin-top: 0.55rem; font-size: 1.45rem; font-weight: 700; text-transform: uppercase; }
    .rk-helsinki .contact { margin: 0.55rem 0 1.1rem; }
    .rk-helsinki .lined-section + .lined-section { margin-top: 1rem; }
    .rk-helsinki .lined-section h2 { color: #2b66c0; text-transform: uppercase; border-top: 2px solid #2b66c0; border-bottom: 1px solid #2b66c0; padding: 0.25rem 0; margin-bottom: 0.6rem; }
    .rk-helsinki .item + .item { margin-top: 0.9rem; }
    .rk-helsinki .item-head--split { display: flex; justify-content: space-between; gap: 0.9rem; }
    .rk-helsinki .skills-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.45rem 1rem; }
    `,
    `
    <header class="hero">
      <div>
        <h1>${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
        ${data.personal_info?.jobTitle ? `<div class="job-title">${escapeHtml(data.personal_info.jobTitle)}</div>` : ""}
        <div class="contact">${renderInlineContact(data, " &nbsp; | &nbsp; ")}</div>
      </div>
      ${
        data.personal_info?.photoUrl
          ? `<img class="photo" src="${escapeHtml(data.personal_info.photoUrl)}" alt="Profile" />`
          : `<div class="photo"></div>`
      }
    </header>
    ${renderSections(sections, options?.sectionOrder)}
    `,
    options
  );
}
