import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import {
  buildBaseSections,
  escapeHtml,
  renderBulletList,
  renderDocument,
  renderInlineContact,
  renderSections,
  renderTextSection,
} from "./_shared";

export function renderShanghai(data: ResumeSection, options?: ResumeRenderOptions) {
  const sections = {
    ...buildBaseSections(data),
    experience: data.experience?.length
      ? renderTextSection(
          "Career Experience",
          data.experience
            .map(
              (item) => `<article class="item">
                <div class="item-head item-head--split">
                  <div class="item-company">${escapeHtml(item.title)} at ${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</div>
                  <div class="item-date">${escapeHtml(item.duration)}</div>
                </div>
                ${renderBulletList(item.bullets, "light-bullets")}
              </article>`
            )
            .join(""),
          "section-shanghai"
        )
      : "",
  };

  return renderDocument(
    "Shanghai Resume",
    "rk-shanghai",
    `
    .rk-shanghai .page { padding: 0.8rem 0.5rem 1.5rem; }
    .rk-shanghai .banner { background: #c7d7b2; border-radius: 1rem; padding: 1.7rem 2rem; display: flex; justify-content: space-between; gap: 1rem; }
    .rk-shanghai h1 { font-size: 2.4rem; font-weight: 400; }
    .rk-shanghai .banner .contact { text-align: right; padding-top: 0.6rem; }
    .rk-shanghai .content { padding: 1.8rem 1.9rem 0; }
    .rk-shanghai .job-title { font-size: 1.45rem; margin-bottom: 0.7rem; }
    .rk-shanghai .section-shanghai + .section-shanghai { margin-top: 2rem; }
    .rk-shanghai .section-shanghai h2 { color: #70845a; font-size: 1.1rem; font-weight: 400; margin-bottom: 0.8rem; }
    .rk-shanghai .item + .item { margin-top: 1.25rem; }
    .rk-shanghai .item-company, .rk-shanghai .item-date { color: #8a9a7b; }
    .rk-shanghai .light-bullets li::marker { color: #d8d8d8; }
    `,
    `
    <header class="banner">
      <h1>${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
      <div class="contact">${renderInlineContact(data, "<br />")}</div>
    </header>
    <div class="content">
      ${data.personal_info?.jobTitle ? `<div class="job-title">${escapeHtml(data.personal_info.jobTitle)}</div>` : ""}
      ${data.summary ? `<section class="section-shanghai"><p>${escapeHtml(data.summary)}</p></section>` : ""}
      ${renderSections(sections, options?.sectionOrder)}
    </div>
    `,
    options
  );
}
