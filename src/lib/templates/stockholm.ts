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

export function renderStockholm(data: ResumeSection, options?: ResumeRenderOptions) {
  const skills = collectSkills(data);
  const sidebar = `
    ${renderTextSection("Details", `<div class="contact-grid">${contactParts(data).map((item) => `<div>${escapeHtml(item)}</div>`).join("")}</div>`, "side-block")}
    ${skills.length ? renderTextSection("Skills", renderSkillBars(skills.slice(0, 5), 94), "side-block") : ""}
    ${data.languages?.length ? renderTextSection("Languages", renderSkillBars(data.languages, 88), "side-block") : ""}
  `;
  const sections = {
    ...buildBaseSections(data),
    summary: data.summary ? renderTextSection("Profile", `<p>${escapeHtml(data.summary)}</p>`, "main-section icon-section") : "",
    experience: data.experience?.length ? renderTextSection("Employment History", renderExperienceStandard(data.experience, { dateRight: false }), "main-section icon-section") : "",
    education: data.education?.length ? renderTextSection("Education", renderEducationStandard(data.education, true, false), "main-section icon-section") : "",
    achievements: data.achievements?.length ? renderTextSection("References", renderBulletList(data.achievements, "plain-list"), "main-section icon-section") : "",
    skills: "",
    languages: "",
  };

  return renderDocument(
    "Stockholm Resume",
    "rk-stockholm",
    `
    .rk-stockholm .page { padding: 2.4rem 2.2rem 2rem; }
    .rk-stockholm .layout { display: grid; grid-template-columns: 1.8fr 0.85fr; gap: 2rem; }
    .rk-stockholm .top { display: flex; gap: 1rem; align-items: center; margin-bottom: 1.4rem; }
    .rk-stockholm .photo { width: 4rem; height: 4rem; border-radius: 0.35rem; object-fit: cover; background: #dbeafe; }
    .rk-stockholm h1 { font-size: 2rem; color: #1f2937; }
    .rk-stockholm .job-title { color: #4b5563; }
    .rk-stockholm .main-section + .main-section { margin-top: 1.8rem; }
    .rk-stockholm .side-block + .side-block { margin-top: 1.6rem; }
    .rk-stockholm h2 { font-size: 0.95rem; margin-bottom: 0.7rem; }
    .rk-stockholm .icon-section h2::before { content: "•"; margin-right: 0.45rem; color: #111; }
    .rk-stockholm .item + .item { margin-top: 1rem; }
    .rk-stockholm .item-date { color: #6b7280; font-size: 0.9rem; margin-bottom: 0.35rem; }
    `,
    `
    <div class="layout">
      <main>
        <header class="top">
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
