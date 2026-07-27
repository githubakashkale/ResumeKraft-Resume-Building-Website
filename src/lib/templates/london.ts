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
} from "./_shared";

export function renderLondon(data: ResumeSection, options?: ResumeRenderOptions) {
  const skills = collectSkills(data);
  const sections = {
    ...buildBaseSections(data),
    summary: data.summary
      ? `<section class="row-section"><div class="label">Profile</div><div class="content"><p>${escapeHtml(data.summary)}</p></div></section>`
      : "",
    education: data.education?.length
      ? `<section class="row-section"><div class="label">Education</div><div class="content">${data.education
          .map(
            (item) => `<article class="item item-grid">
              <div class="item-date">${escapeHtml(item.year)}</div>
              <div>
                <h3>${escapeHtml(item.degree)}</h3>
                <div class="item-subtitle">${escapeHtml(item.institution)}</div>
                ${item.grade ? `<div class="item-note">${escapeHtml(item.grade)}</div>` : ""}
              </div>
            </article>`
          )
          .join("")}</div></section>`
      : "",
    experience: data.experience?.length
      ? `<section class="row-section"><div class="label">Experience</div><div class="content">${data.experience
          .map(
            (item) => `<article class="item item-grid">
              <div class="item-date">${escapeHtml(item.duration)}</div>
              <div>
                <div class="item-head item-head--split">
                  <h3>${escapeHtml(item.title)}, ${escapeHtml(item.company)}</h3>
                  <div class="item-note">${escapeHtml(item.location || "")}</div>
                </div>
                ${renderBulletList(item.bullets)}
              </div>
            </article>`
          )
          .join("")}</div></section>`
      : "",
    skills: skills.length
      ? `<section class="row-section"><div class="label">Skills</div><div class="content skills-grid">${skills
          .map((skill) => `<div>${escapeHtml(skill)}</div>`)
          .join("")}</div></section>`
      : "",
    languages: data.languages?.length
      ? `<section class="row-section"><div class="label">Languages</div><div class="content skills-grid">${data.languages
          .map((item) => `<div>${escapeHtml(item)}</div>`)
          .join("")}</div></section>`
      : "",
    hobbies: data.hobbies?.length
      ? `<section class="row-section"><div class="label">Hobbies</div><div class="content"><p>${data.hobbies.map(escapeHtml).join(", ")}</p></div></section>`
      : "",
  };

  return renderDocument(
    "London Resume",
    "rk-london",
    `
    .rk-london .page { padding: 2rem 2.15rem 1.9rem; font-family: Georgia, "Times New Roman", serif; }
    .rk-london .hero { text-align: center; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.7rem; margin-bottom: 1.3rem; }
    .rk-london h1 { font-size: 1.6rem; margin-bottom: 0.25rem; }
    .rk-london .hero-contact { font-size: 0.86rem; }
    .rk-london .row-section { display: grid; grid-template-columns: 18% 82%; border-top: 1px solid #cbd5e1; padding: 0.8rem 0; }
    .rk-london .label { text-transform: uppercase; letter-spacing: 0.14em; font-size: 0.84rem; font-weight: 700; }
    .rk-london .item + .item { margin-top: 1rem; }
    .rk-london .item-grid { display: grid; grid-template-columns: 22% 78%; gap: 1rem; }
    .rk-london .item-head--split { display: flex; justify-content: space-between; gap: 0.8rem; }
    .rk-london .skills-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.45rem 1rem; }
    .rk-london ul { margin-top: 0.35rem; }
    `,
    `
    <header class="hero">
      <h1>${escapeHtml(data.personal_info?.name || "Your Name")}${data.personal_info?.jobTitle ? `, ${escapeHtml(data.personal_info.jobTitle)}` : ""}</h1>
      <div class="hero-contact">${renderInlineContact(data, " &nbsp; · &nbsp; ")}</div>
    </header>
    ${renderSections(sections, options?.sectionOrder)}
    `,
    options
  );
}
