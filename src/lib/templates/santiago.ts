import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import {
  buildBaseSections,
  escapeHtml,
  renderDocument,
  renderEducationStandard,
  renderExperienceNarrative,
  renderSections,
  renderTextSection,
} from "./_shared";

export function renderSantiago(data: ResumeSection, options?: ResumeRenderOptions) {
  const sections = {
    ...buildBaseSections(data),
    summary: data.summary ? renderTextSection("Profile", `<p class="center-copy">${escapeHtml(data.summary)}</p>`, "band-section") : "",
    experience: data.experience?.length ? renderTextSection("Experience", renderExperienceNarrative(data.experience), "band-section") : "",
    education: data.education?.length ? renderTextSection("Education", renderEducationStandard(data.education, false, true), "band-section") : "",
  };

  return renderDocument(
    "Santiago Resume",
    "rk-santiago",
    `
    .rk-santiago .page { padding: 2.2rem 2rem 1.9rem; font-family: Georgia, "Times New Roman", serif; }
    .rk-santiago .hero { text-align: center; }
    .rk-santiago h1 { font-size: 2rem; letter-spacing: 0.08em; }
    .rk-santiago .job-title { font-weight: 700; }
    .rk-santiago .address { margin-top: 0.35rem; }
    .rk-santiago .contact-row { display: flex; justify-content: space-between; margin: 1.1rem 0 1rem; border-bottom: 4px double #111; padding-bottom: 0.2rem; font-weight: 700; }
    .rk-santiago .band-section + .band-section { margin-top: 1.6rem; }
    .rk-santiago .band-section h2 { background: #e5e7eb; text-align: center; padding: 0.18rem 0; letter-spacing: 0.16em; text-transform: uppercase; font-weight: 500; margin-bottom: 0.9rem; }
    .rk-santiago .center-copy { text-align: center; font-style: italic; }
    .rk-santiago .item + .item { margin-top: 1.2rem; }
    .rk-santiago .item-head--split { display: flex; justify-content: space-between; gap: 1rem; }
    .rk-santiago .item-summary { margin: 0.35rem 0 0.45rem; font-style: italic; }
    `,
    `
    <header class="hero">
      <h1>${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
      ${data.personal_info?.jobTitle ? `<div class="job-title">${escapeHtml(data.personal_info.jobTitle)}</div>` : ""}
      ${data.personal_info?.address ? `<div class="address">${escapeHtml(data.personal_info.address)}</div>` : ""}
    </header>
    <div class="contact-row">
      <div>${escapeHtml(data.personal_info?.phone || "")}</div>
      <div>${escapeHtml(data.personal_info?.email || "")}</div>
    </div>
    ${renderSections(sections, options?.sectionOrder)}
    `,
    options
  );
}
