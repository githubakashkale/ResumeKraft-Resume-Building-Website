import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import {
  buildBaseSections,
  escapeHtml,
  renderDocument,
  renderInlineContact,
  renderSections,
} from "./_shared";

export function renderModernSingle(data: ResumeSection, options?: ResumeRenderOptions) {
  const sections = buildBaseSections(data);
  return renderDocument(
    "Modern Resume",
    "rk-modern",
    `
    .rk-modern .page { padding: 2rem 2.2rem; }
    .rk-modern header { margin-bottom: 1.5rem; }
    .rk-modern h1 { font-size: 2.2rem; margin-bottom: 0.3rem; }
    .rk-modern h2 { font-size: 0.95rem; text-transform: uppercase; letter-spacing: 0.12em; border-bottom: 2px solid var(--rk-line); padding-bottom: 0.35rem; margin-bottom: 0.75rem; }
    .rk-modern .section + .section { margin-top: 1.5rem; }
    .rk-modern .item + .item { margin-top: 1rem; }
    .rk-modern .item-head--split { display: flex; justify-content: space-between; gap: 1rem; }
    `,
    `
    <header>
      <h1>${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
      ${data.personal_info?.jobTitle ? `<div class="muted">${escapeHtml(data.personal_info.jobTitle)}</div>` : ""}
      <div class="muted" style="margin-top:.4rem">${renderInlineContact(data)}</div>
    </header>
    ${renderSections(sections, options?.sectionOrder)}
    `,
    options
  );
}
