import type {
  EducationEntry,
  ExperienceEntry,
  ProjectEntry,
  ResumeSection,
  ResumeTemplate,
} from "@/types/resume";
import {
  DEFAULT_SECTION_ORDER,
  FONT_OPTIONS,
  type ResumeRenderOptions,
  type ResumeSectionKey,
} from "@/types/resume-editor";

export type ExtendedSectionKey = ResumeSectionKey | "hobbies";
export type SectionMap = Record<ExtendedSectionKey, string>;

export { type ResumeSection, type ResumeTemplate, type ResumeRenderOptions };

export function escapeHtml(value: unknown) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function spacingScale(spacing: ResumeRenderOptions["spacing"]): number {
  switch (spacing) {
    case "compact":
      return 0.9;
    case "relaxed":
      return 1.1;
    default:
      return 1;
  }
}

export function renderDocument(title: string, bodyClass: string, css: string, content: string, options?: ResumeRenderOptions) {
  const font = FONT_OPTIONS.find((item) => item.id === options?.fontFamily)?.css ?? FONT_OPTIONS[1].css;
  const scale = spacingScale(options?.spacing);
  const showWatermark = Boolean(options?.showWatermark);
  // Reserve a small bottom margin only when exporting with a footer mark so
  // resume content is not covered. Paid/clean exports keep full-bleed pages.
  const pageMargin = showWatermark ? "0 0 10mm 0" : "0";

  const watermarkHtml = showWatermark
    ? `<div class="rk-watermark" aria-hidden="true">Created with ResumeKraft</div>`
    : "";

  const watermarkCss = showWatermark
    ? `
    .rk-watermark {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 3.5mm;
      z-index: 1000;
      pointer-events: none;
      text-align: center;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 7.5pt;
      font-weight: 500;
      letter-spacing: 0.04em;
      color: #94a3b8;
      line-height: 1;
    }
    @media print {
      .rk-watermark { color: #94a3b8 !important; }
    }`
    : "";

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    /* Every template is designed on an A4 artboard. Keeping the paper size
       and artboard together prevents browser print scaling from changing
       line wraps or column alignment. */
    @page { size: A4 portrait; margin: ${pageMargin}; }
    html { width: 210mm; min-height: 297mm; background: #fff; }
    :root {
      --rk-accent: ${options?.accentColor ?? "#1e4d3e"};
      --rk-font: ${font};
      --rk-scale: ${scale};
      --rk-text: #111827;
      --rk-muted: #4b5563;
      --rk-line: #d1d5db;
      --rk-soft: #f3f4f6;
      --rk-sidebar: #0f172a;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: #fff;
      color: var(--rk-text);
      font-family: var(--rk-font);
      font-size: calc(10.5pt * var(--rk-scale));
      line-height: calc(1.45 * var(--rk-scale));
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    h1, h2, h3, p { margin: 0; }
    ul { margin: 0; padding-left: 1.15rem; }
    .page {
      width: 210mm;
      min-height: 297mm;
      margin: 0 auto;
      background: #fff;
      overflow: hidden;
    }
    .muted { color: var(--rk-muted); }
    .caps { text-transform: uppercase; letter-spacing: 0.16em; }
    .small { font-size: 0.86em; }
    .tight { line-height: 1.25; }
    .skill-bars { display: grid; gap: 0.75rem; }
    .skill-bars__row { display: grid; gap: 0.35rem; }
    .skill-bars__track {
      height: 0.22rem;
      background: #e5e7eb;
      position: relative;
      overflow: hidden;
    }
    .skill-bars__fill {
      position: absolute;
      inset: 0 auto 0 0;
      width: var(--rk-level, 78%);
      background: var(--rk-accent);
    }
    .tag-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem 0.55rem;
    }
    .tag {
      padding: 0.22rem 0.5rem;
      border: 1px solid rgba(0, 0, 0, 0.12);
      border-radius: 999px;
      font-size: 0.84em;
    }
    .plain-list { list-style: none; padding-left: 0; }
    .plain-list li + li { margin-top: 0.35rem; }
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 1.1rem 1.5rem; }
    .three-col { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.65rem 1rem; }
    .section-stack > * + * { margin-top: 1.2rem; }
    .text-divider {
      display: flex;
      align-items: center;
      gap: 0.9rem;
    }
    .text-divider::after {
      content: "";
      height: 1px;
      flex: 1;
      background: var(--rk-line);
    }
    /* Avoid orphaned headings and partially split resume entries when a
       resume flows onto a second page. */
    section, article, .item, .side-section, .sidebar-section, .main-section,
    .side-block, .row-section { break-inside: avoid; page-break-inside: avoid; }
    h1, h2, h3 { break-after: avoid; page-break-after: avoid; }
    ${watermarkCss}
    @media print {
      html, body { width: 210mm; min-height: 297mm; background: #fff; }
      body { margin: 0; }
      .page { width: 210mm; min-height: 297mm; margin: 0; box-shadow: none; }
    }
    ${css}
  </style>
</head>
<body class="${bodyClass}">
  ${watermarkHtml}
  <div class="page">
    ${content}
  </div>
</body>
</html>`;
}

export function collectSkills(data: ResumeSection) {
  return [
    ...(data.skills?.technical ?? []),
    ...(data.skills?.tools ?? []),
    ...(data.skills?.soft ?? []),
  ];
}

export function contactParts(data: ResumeSection) {
  return [
    data.personal_info?.email,
    data.personal_info?.phone,
    data.personal_info?.address,
    ...(data.personal_info?.links ?? []),
  ].filter(Boolean) as string[];
}

export function renderInlineContact(data: ResumeSection, separator = " • ") {
  return contactParts(data).map(escapeHtml).join(separator);
}

export function renderSkillBars(items: string[], accentWidth = 84) {
  return `<div class="skill-bars">${items
    .map((item, index) => {
      const width = Math.max(34, accentWidth - index * 8);
      return `<div class="skill-bars__row"><div>${escapeHtml(item)}</div><div class="skill-bars__track" style="--rk-level:${width}%"><span class="skill-bars__fill"></span></div></div>`;
    })
    .join("")}</div>`;
}

export function orderedSectionKeys(order?: ResumeRenderOptions["sectionOrder"]): ExtendedSectionKey[] {
  const base = order && order.length ? [...order] : [...DEFAULT_SECTION_ORDER];
  return [...base, "hobbies"];
}

export function renderSections(sections: SectionMap, order?: ResumeRenderOptions["sectionOrder"], only?: ExtendedSectionKey[]) {
  const keys = only ?? orderedSectionKeys(order);
  return keys.map((key) => sections[key]).filter(Boolean).join("");
}

export function renderBulletList(items: string[], className = "") {
  if (!items.length) return "";
  return `<ul class="${className}">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

export function renderExperienceStandard(items: ExperienceEntry[], options?: { dateRight?: boolean; companyFirst?: boolean; titleSeparator?: string; lightBullets?: boolean }) {
  return items
    .map((item) => {
      const heading = options?.companyFirst
        ? `<h3>${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</h3><div class="item-subtitle">${escapeHtml(item.title)}</div>`
        : `<h3>${escapeHtml(item.title)}${options?.titleSeparator ?? ", "}${escapeHtml(item.company)}</h3>${item.location ? `<div class="item-subtitle">${escapeHtml(item.location)}</div>` : ""}`;
      return `<article class="item">
        <div class="item-head${options?.dateRight ? " item-head--split" : ""}">
          <div>${heading}</div>
          <div class="item-date">${escapeHtml(item.duration)}</div>
        </div>
        ${renderBulletList(item.bullets ?? [], options?.lightBullets ? "light-bullets" : "")}
      </article>`;
    })
    .join("");
}

export function renderExperienceNarrative(items: ExperienceEntry[]) {
  return items
    .map(
      (item) => `<article class="item">
        <div class="item-head item-head--split">
          <h3>${escapeHtml(item.title)} - ${escapeHtml(item.company)}</h3>
          <div class="item-date">${escapeHtml(item.duration)}${item.location ? `<br />${escapeHtml(item.location)}` : ""}</div>
        </div>
        <p class="item-summary">${escapeHtml(item.bullets[0] ?? "")}</p>
        ${item.bullets.length > 1 ? renderBulletList(item.bullets.slice(1)) : ""}
      </article>`
    )
    .join("");
}

export function renderEducationStandard(items: EducationEntry[], showGrade = true, dateRight = true) {
  return items
    .map(
      (item) => `<article class="item">
        <div class="item-head${dateRight ? " item-head--split" : ""}">
          <div>
            <h3>${escapeHtml(item.degree)}</h3>
            <div class="item-subtitle">${escapeHtml(item.institution)}</div>
          </div>
          <div class="item-date">${escapeHtml(item.year)}</div>
        </div>
        ${showGrade && item.grade ? `<div class="item-note">Grade: ${escapeHtml(item.grade)}</div>` : ""}
      </article>`
    )
    .join("");
}

export function renderProjectsStandard(items: ProjectEntry[]) {
  return items
    .map(
      (item) => `<article class="item">
        <h3>${escapeHtml(item.name)}</h3>
        <p class="item-summary">${escapeHtml(item.description)}</p>
        ${
          item.technologies?.length
            ? `<div class="item-note"><strong>Tech:</strong> ${item.technologies.map(escapeHtml).join(", ")}</div>`
            : ""
        }
        ${item.link ? `<div class="item-note">${escapeHtml(item.link)}</div>` : ""}
      </article>`
    )
    .join("");
}

export function renderTextSection(title: string, body: string, className = "section") {
  if (!body) return "";
  return `<section class="${className}"><h2>${escapeHtml(title)}</h2>${body}</section>`;
}

export function buildBaseSections(data: ResumeSection): SectionMap {
  const skills = collectSkills(data);

  return {
    summary: data.summary ? renderTextSection("Summary", `<p>${escapeHtml(data.summary)}</p>`) : "",
    experience: data.experience?.length
      ? renderTextSection("Experience", renderExperienceStandard(data.experience, { dateRight: true }))
      : "",
    education: data.education?.length
      ? renderTextSection("Education", renderEducationStandard(data.education))
      : "",
    skills: skills.length
      ? renderTextSection("Skills", `<div class="tag-list">${skills.map((skill) => `<span class="tag">${escapeHtml(skill)}</span>`).join("")}</div>`)
      : "",
    projects: data.projects?.length ? renderTextSection("Projects", renderProjectsStandard(data.projects)) : "",
    certifications: data.certifications?.length
      ? renderTextSection("Certifications", renderBulletList(data.certifications, "plain-list"))
      : "",
    languages: data.languages?.length
      ? renderTextSection("Languages", renderBulletList(data.languages, "plain-list"))
      : "",
    achievements: data.achievements?.length
      ? renderTextSection("Achievements", renderBulletList(data.achievements, "plain-list"))
      : "",
    hobbies: data.hobbies?.length
      ? renderTextSection("Hobbies", `<p>${data.hobbies.map(escapeHtml).join(", ")}</p>`)
      : "",
  };
}
