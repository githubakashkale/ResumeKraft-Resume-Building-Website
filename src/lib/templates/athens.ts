import type { ResumeSection } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { escapeHtml, collectSkills } from "./_shared";

/**
 * Athens Template — v2
 *
 * Pixel-accurate implementation matching the uploaded design image:
 * - A4 page (794px × 1123px), WHITE background
 * - Padding: 40px top/bottom, 48px left/right
 * - Name: 32px bold #2E74B5
 * - Job title: 14px #4A90D9
 * - Section H2: 22px weight-400 #2E74B5 + blue HR (1.5px) immediately below
 * - Company / Role / Degree: #4A90D9, 13px
 * - Body / Institution / Bullets: #2D2D2D, 12px
 * - Date: right-aligned #2D2D2D, 13px
 * - Contact info: top-right, dark #2D2D2D, 13px
 * - Areas of Expertise: 3-column grid, blue ● bullet via ::before
 * - Footer: "Page 1 | 1", #999, 11px, right-aligned
 */
export function renderAthens(data: ResumeSection, options?: ResumeRenderOptions) {
  // Allow accent override but keep the two-tone palette spec as defaults
  const headingColor  = options?.accentColor ?? "#2E74B5";
  const subColor      = "#4A90D9";
  const bodyColor     = "#2D2D2D";
  const hrColor       = headingColor;

  const skills  = collectSkills(data);

  // ── Helpers ──────────────────────────────────────────────────────────────
  /** Render a named section with a blue HR under the heading */
  const section = (title: string, inner: string) => `
  <section class="ath-section">
    <h2 class="ath-h2">${escapeHtml(title)}</h2>
    <hr class="ath-hr" />
    ${inner}
  </section>`;

  // ── Header ────────────────────────────────────────────────────────────────
  // Contact: email+phone on one line, location on second line
  const emailPhone = [data.personal_info?.email, data.personal_info?.phone]
    .filter(Boolean).map(escapeHtml).join(" • ");
  const locationLine = data.personal_info?.address
    ? escapeHtml(data.personal_info.address)
    : "";
  const linksLine = (data.personal_info?.links ?? []).map(escapeHtml).join(" • ");

  const headerHtml = `
  <header class="ath-header">
    <div class="ath-header-left">
      <h1 class="ath-name">${escapeHtml(data.personal_info?.name || "Your Name")}</h1>
      ${data.personal_info?.jobTitle
        ? `<p class="ath-headline">${escapeHtml(data.personal_info.jobTitle)}</p>`
        : ""}
    </div>
    <div class="ath-header-right">
      ${emailPhone ? `<p>${emailPhone}</p>` : ""}
      ${locationLine ? `<p>${locationLine}</p>` : ""}
      ${linksLine   ? `<p>${linksLine}</p>`   : ""}
    </div>
  </header>`;

  // ── Summary ───────────────────────────────────────────────────────────────
  const summaryHtml = data.summary
    ? `<p class="ath-summary">${escapeHtml(data.summary)}</p>`
    : "";

  // ── Experience ────────────────────────────────────────────────────────────
  const experienceInner = (data.experience ?? []).map((item) => `
  <div class="ath-entry">
    <div class="ath-entry-header">
      <div class="ath-entry-left">
        <span class="ath-company">${escapeHtml(item.company)}${item.location ? `, ${escapeHtml(item.location)}` : ""}</span>
        <span class="ath-role">${escapeHtml(item.title)}</span>
      </div>
      <span class="ath-date">${escapeHtml(item.duration)}</span>
    </div>
    ${(item.bullets ?? []).length
      ? `<ul class="ath-bullets">
          ${(item.bullets ?? []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
        </ul>`
      : ""}
  </div>`).join("");

  const experienceHtml = (data.experience ?? []).length
    ? section("Professional Experience", experienceInner)
    : "";

  // ── Education ─────────────────────────────────────────────────────────────
  const educationInner = (data.education ?? []).map((item) => `
  <div class="ath-edu-entry">
    <span class="ath-degree">${escapeHtml(item.degree)}</span>
    <span class="ath-university">${escapeHtml(item.institution)}</span>
  </div>`).join("");

  const educationHtml = (data.education ?? []).length
    ? section("Education", educationInner)
    : "";

  // ── Areas of Expertise ────────────────────────────────────────────────────
  const expertiseInner = skills.length
    ? `<ul class="ath-expertise-grid">
        ${skills.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
      </ul>`
    : "";

  const expertiseHtml = skills.length
    ? section("Areas of Expertise", expertiseInner)
    : "";

  // ── Additional sections (certifications / achievements / projects) ─────────
  const certHtml = (data.certifications ?? []).length
    ? section("Certifications", `<ul class="ath-bullets">
        ${(data.certifications ?? []).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
      </ul>`)
    : "";

  const achieveHtml = (data.achievements ?? []).length
    ? section("Achievements", `<ul class="ath-bullets">
        ${(data.achievements ?? []).map((a) => `<li>${escapeHtml(a)}</li>`).join("")}
      </ul>`)
    : "";

  const projectHtml = (data.projects ?? []).length
    ? section("Projects", (data.projects ?? []).map((p) => `
      <div class="ath-entry">
        <div class="ath-entry-header">
          <span class="ath-company">${escapeHtml(p.name)}</span>
          ${p.link ? `<span class="ath-date" style="font-size:11px">${escapeHtml(p.link)}</span>` : ""}
        </div>
        <p class="ath-proj-desc">${escapeHtml(p.description)}</p>
        ${p.technologies?.length
          ? `<p class="ath-proj-tech"><strong>Tech:</strong> ${p.technologies.map(escapeHtml).join(", ")}</p>`
          : ""}
      </div>`).join(""))
    : "";

  // ── Full document ─────────────────────────────────────────────────────────
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(data.personal_info?.name || "Resume")} – Athens</title>
  <style>
    /* ── Reset ───────────────────────────────────────────────── */
    @page { size: A4 portrait; margin: 0; }
    html { width: 210mm; min-height: 297mm; background: #fff; }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: "Calibri", "Segoe UI", Arial, sans-serif;
      background: #f0f0f0;
      color: ${bodyColor};
      font-size: 12px;
      line-height: 1.5;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    /* ── A4 card ─────────────────────────────────────────────── */
    .ath-page {
      position: relative;
      width: 210mm;
      min-height: 297mm;
      margin: 0 auto;
      background: #ffffff;
      padding: 40px 48px;
    }

    /* ── HEADER ─────────────────────────────────────────────── */
    .ath-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 20px;
    }

    .ath-header-left  { flex: 1; padding-right: 20px; }
    .ath-header-right {
      text-align: right;
      font-size: 13px;
      color: ${bodyColor};
      line-height: 1.55;
      flex-shrink: 0;
    }

    .ath-name {
      font-size: 32px;
      font-weight: 700;
      color: ${headingColor};
      line-height: 1.1;
    }

    .ath-headline {
      font-size: 14px;
      font-weight: 400;
      color: ${subColor};
      margin-top: 4px;
    }

    /* ── SUMMARY ────────────────────────────────────────────── */
    .ath-summary {
      font-size: 12px;
      color: ${bodyColor};
      line-height: 1.5;
      margin-bottom: 28px;
    }

    /* ── SECTIONS ───────────────────────────────────────────── */
    .ath-section {
      margin-bottom: 28px;
      page-break-inside: avoid;
      break-inside: avoid;
    }

    .ath-h2 {
      font-size: 22px;
      font-weight: 400;
      color: ${headingColor};
      margin-bottom: 4px;
      page-break-after: avoid;
    }

    .ath-hr {
      border: none;
      border-top: 1.5px solid ${hrColor};
      margin: 0 0 12px;
    }

    /* ── EXPERIENCE ─────────────────────────────────────────── */
    .ath-entry {
      margin-bottom: 18px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .ath-entry:last-child { margin-bottom: 0; }

    .ath-entry-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
    }

    .ath-entry-left {
      display: flex;
      flex-direction: column;
    }

    .ath-company {
      font-size: 13px;
      font-weight: 400;
      color: ${subColor};
      display: block;
    }

    .ath-role {
      font-size: 13px;
      font-weight: 400;
      color: ${subColor};
      display: block;
    }

    .ath-date {
      font-size: 13px;
      font-weight: 400;
      color: ${bodyColor};
      white-space: nowrap;
      text-align: right;
      flex-shrink: 0;
      padding-top: 1px;
    }

    /* ── BULLETS ────────────────────────────────────────────── */
    .ath-bullets {
      list-style: none;
      margin: 6px 0 0 16px;
      padding: 0;
    }

    .ath-bullets li {
      font-size: 12px;
      color: ${bodyColor};
      line-height: 1.5;
      margin-bottom: 2px;
    }

    .ath-bullets li::before {
      content: "• ";
      color: ${bodyColor};
    }

    /* ── EDUCATION ──────────────────────────────────────────── */
    .ath-edu-entry {
      display: flex;
      flex-direction: column;
      margin-bottom: 10px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .ath-edu-entry:last-child { margin-bottom: 0; }

    .ath-degree {
      font-size: 13px;
      font-weight: 400;
      color: ${subColor};
      display: block;
    }

    .ath-university {
      font-size: 12px;
      font-weight: 400;
      color: ${bodyColor};
      display: block;
    }

    /* ── AREAS OF EXPERTISE ─────────────────────────────────── */
    .ath-expertise-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 6px 0;
      list-style: none;
      margin: 0;
      padding: 0;
      page-break-inside: avoid;
      break-inside: avoid;
    }

    .ath-expertise-grid li {
      font-size: 12px;
      color: ${bodyColor};
    }

    .ath-expertise-grid li::before {
      content: "● ";
      color: ${headingColor};
      font-size: 11px;
    }

    /* ── PROJECTS ───────────────────────────────────────────── */
    .ath-proj-desc {
      font-size: 12px;
      color: ${bodyColor};
      margin-top: 4px;
    }
    .ath-proj-tech {
      font-size: 12px;
      color: ${bodyColor};
      margin-top: 2px;
    }

    /* ── FOOTER ─────────────────────────────────────────────── */
    .ath-footer {
      text-align: right;
      color: #999999;
      font-size: 11px;
      margin-top: 32px;
    }

    /* ── Print ──────────────────────────────────────────────── */
    @media print {
      html, body { width: 210mm; min-height: 297mm; background: #ffffff; }
      .ath-page {
        width: 210mm;
        min-height: 297mm;
        margin: 0;
        box-shadow: none;
      }
    }
  </style>
</head>
<body>
  <div class="ath-page">
    ${headerHtml}
    ${summaryHtml}
    ${experienceHtml}
    ${educationHtml}
    ${expertiseHtml}
    ${certHtml}
    ${achieveHtml}
    ${projectHtml}
    <footer class="ath-footer">Page 1 | 1</footer>
  </div>
</body>
</html>`;
}
