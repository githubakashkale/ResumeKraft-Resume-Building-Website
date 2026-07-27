import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import {
  buildBaseSections,
  escapeHtml,
  renderBulletList,
  renderDocument,
  renderEducationStandard,
  renderInlineContact,
  renderSections,
  renderTextSection,
  collectSkills,
} from "./_shared";

export function renderParis(data: ResumeSection, options?: ResumeRenderOptions) {
  const skills = collectSkills(data);
  const sidebar = [
    skills.length ? renderTextSection("Skills", renderBulletList(skills, "plain-list"), "sidebar-section") : "",
    data.languages?.length
      ? renderTextSection("Languages", renderBulletList(data.languages, "plain-list"), "sidebar-section")
      : "",
    data.certifications?.length
      ? renderTextSection("Certifications", renderBulletList(data.certifications, "plain-list"), "sidebar-section")
      : "",
  ]
    .filter(Boolean)
    .join("");

  const sections = {
    ...buildBaseSections(data),
    summary: data.summary ? renderTextSection("Profile", `<p>${escapeHtml(data.summary)}</p>`, "main-section") : "",
    experience: data.experience?.length
      ? renderTextSection(
          "Employment History",
          data.experience
            .map(
              (item) => `<article class="item">
                <h3>${escapeHtml(item.title)}, ${escapeHtml(item.company)}</h3>
                <div class="item-date">${escapeHtml(item.duration)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</div>
                ${renderBulletList(item.bullets)}
              </article>`
            )
            .join(""),
          "main-section"
        )
      : "",
    education: data.education?.length
      ? renderTextSection("Education", renderEducationStandard(data.education, true, false), "main-section")
      : "",
    skills: "",
    languages: "",
    certifications: "",
  };

  return renderDocument(
    "Paris Resume",
    "rk-paris",
    `
    .rk-paris .page { padding: 2.6rem 2.2rem 2.2rem; font-family: Georgia, "Times New Roman", serif; }
    .rk-paris .layout { display: grid; grid-template-columns: 1.65fr 0.65fr; gap: 2rem; }
    .rk-paris .header { display: flex; gap: 1.2rem; align-items: start; margin-bottom: 2rem; }
    .rk-paris .photo { width: 4.1rem; height: 4.9rem; object-fit: cover; border-radius: 0.35rem; background: #f4d2b8; }
    .rk-paris h1 { color: #9b2226; font-size: 2.05rem; line-height: 1.08; }
    .rk-paris .subhead { margin-top: 0.5rem; color: #6b7280; font-size: 0.8rem; }
    .rk-paris .main-section + .main-section { margin-top: 2rem; }
    .rk-paris .main-section h2, .rk-paris .sidebar-section h2 { font-size: 0.96rem; letter-spacing: 0.14em; text-transform: uppercase; margin-bottom: 0.8rem; font-weight: 500; }
    .rk-paris .sidebar-section + .sidebar-section { margin-top: 1rem; }
    .rk-paris .sidebar-section .plain-list li { padding: 0.45rem 0 0.6rem; border-bottom: 1px solid #111827; }
    .rk-paris .item + .item { margin-top: 1.45rem; }
    .rk-paris h3 { font-size: 0.98rem; margin-bottom: 0.25rem; }
    .rk-paris .item-date { color: #6b7280; font-size: 0.88rem; margin-bottom: 0.45rem; }
    `,
    `
    <div class="layout">
      <main>
        <header class="header">
          ${
            data.personal_info?.photoUrl
              ? `<img class="photo" src="${escapeHtml(data.personal_info.photoUrl)}" alt="Profile" />`
              : `<div class="photo"></div>`
          }
          <div>
            <h1>${escapeHtml(data.personal_info?.name || "Your Name")}${data.personal_info?.jobTitle ? `, ${escapeHtml(data.personal_info.jobTitle)}` : ""}</h1>
            <div class="subhead">${renderInlineContact(data, " · ")}</div>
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
