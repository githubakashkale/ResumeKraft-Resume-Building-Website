import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
} from "docx";
import type { ResumeTemplate } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import type { ResumeSection } from "@/types/resume";

export async function generateResumeDocx(resumeData: ResumeSection, template: ResumeTemplate = "modern", options?: ResumeRenderOptions): Promise<Blob> {
  const children: Paragraph[] = [];
  const accent = options?.accentColor ?? templateAccent(template);

  // Personal Info
  if (resumeData.personal_info?.name) {
    children.push(
      new Paragraph({
        children: [new TextRun({ text: resumeData.personal_info.name, color: accent.replace("#", "") })],
        heading: HeadingLevel.HEADING_1,
        alignment: AlignmentType.CENTER,
      })
    );
  }

  const contactInfo = [
    resumeData.personal_info?.email,
    resumeData.personal_info?.phone,
    ...(resumeData.personal_info?.links || []),
  ].filter(Boolean).join(" | ");

  if (contactInfo) {
    children.push(
      new Paragraph({
        text: contactInfo,
        alignment: AlignmentType.CENTER,
        spacing: { after: 400 },
      })
    );
  }

  // Summary
  if (resumeData.summary) {
    children.push(createHeading("Professional Summary", accent));
    children.push(
      new Paragraph({
        text: resumeData.summary,
        spacing: { after: 400 },
      })
    );
  }

  // Experience
  if (resumeData.experience?.length > 0) {
    children.push(createHeading("Experience", accent));
    for (const exp of resumeData.experience) {
      children.push(
        new Paragraph({
          children: [
            new TextRun({ text: exp.title, bold: true }),
            new TextRun({ text: ` - ${exp.company}` }),
          ],
        })
      );
      
      const durationLocation = [exp.duration, exp.location].filter(Boolean).join(" | ");
      if (durationLocation) {
        children.push(
          new Paragraph({
            children: [new TextRun({ text: durationLocation, italics: true })],
          })
        );
      }

      for (const bullet of exp.bullets || []) {
        children.push(
          new Paragraph({
            text: bullet,
            bullet: { level: 0 },
          })
        );
      }
      children.push(new Paragraph({ spacing: { after: 200 } })); // spacer
    }
  }

  // Skills
  const allSkills = [
    ...(resumeData.skills?.technical || []),
    ...(resumeData.skills?.tools || []),
    ...(resumeData.skills?.soft || []),
  ];

  if (allSkills.length > 0) {
    children.push(createHeading("Skills", accent));
    children.push(
      new Paragraph({
        text: allSkills.join(", "),
        spacing: { after: 400 },
      })
    );
  }

  // Projects
  if (resumeData.projects?.length > 0) {
    children.push(createHeading("Projects", accent));
    for (const project of resumeData.projects) {
      children.push(
        new Paragraph({
          children: [
            new TextRun({ text: project.name, bold: true }),
          ],
        })
      );
      children.push(
        new Paragraph({
          text: project.description,
          spacing: { after: 200 },
        })
      );
    }
  }

  // Education
  if (resumeData.education?.length > 0) {
    children.push(createHeading("Education", accent));
    for (const edu of resumeData.education) {
      children.push(
        new Paragraph({
          children: [
            new TextRun({ text: edu.degree, bold: true }),
          ],
        })
      );
      children.push(
        new Paragraph({
          text: `${edu.institution} | ${edu.year}`,
          spacing: { after: 200 },
        })
      );
    }
  }

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 1440, // 1 inch = 1440 twips
              right: 1440,
              bottom: 1440,
              left: 1440,
            },
          },
        },
        children,
      },
    ],
  });

  return await Packer.toBlob(doc);
}

function createHeading(text: string, color = "1E4D3E"): Paragraph {
  return new Paragraph({
    children: [new TextRun({ text: text.toUpperCase(), color: color.replace("#", "") })],
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 200, after: 100 },
    border: {
      bottom: {
        color: "D1D5DB",
        space: 1,
        style: BorderStyle.SINGLE,
        size: 6,
      },
    },
  });
}

function templateAccent(template: ResumeTemplate): string {
  switch (template) {
    case "athens": return "#0f4c81";
    case "paris": return "#9b2226";
    case "berlin": return "#111111";
    case "new_york": return "#1e3a8a";
    case "sydney": return "#102f55";
    case "santiago": return "#0f766e";
    case "tokyo": return "#7c2d12";
    case "vienna": return "#374151";
    case "shanghai": return "#b45309";
    case "chicago": return "#0B2545";
    case "griffin": return "#2C2A4A";
    case "lincoln_park": return "#0F2942";
    case "marion": return "#1D4ED8";
    case "passaic": return "#00B4D8";
    case "cleanblue": return "#0284C7";
    case "corporate": return "#0F2537";
    case "general_ats": return "#8B2613";
    case "professional_man": return "#0F4C5C";
    case "taxes": return "#2C5E8A";
    case "tokio": return "#111827";
    case "rk_01": return "#E62A5D";
    case "rk_02": return "#D8BD30";
    case "rk_03": return "#D4A50B";
    case "rk_04": return "#1B6CA8";
    case "rk_05": return "#BA4044";
    case "rk_06": return "#D93870";
    case "rk_07": return "#6E9B47";
    case "rk_08": return "#F5B800";
    case "rk_09": return "#3B6EC2";
    case "rk_10": return "#7BA348";
    case "rk_11": return "#1F2937";
    case "rk_12": return "#6B7280";
    case "rk_13": return "#111827";
    default: return "#1e4d3e";
  }
}
