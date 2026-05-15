import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
} from "docx";
import type { ResumeSection } from "@/types/resume";

export async function generateResumeDocx(resumeData: ResumeSection): Promise<Blob> {
  const children: Paragraph[] = [];

  // Personal Info
  if (resumeData.personal_info?.name) {
    children.push(
      new Paragraph({
        text: resumeData.personal_info.name,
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
    children.push(createHeading("Professional Summary"));
    children.push(
      new Paragraph({
        text: resumeData.summary,
        spacing: { after: 400 },
      })
    );
  }

  // Experience
  if (resumeData.experience?.length > 0) {
    children.push(createHeading("Experience"));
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
    children.push(createHeading("Skills"));
    children.push(
      new Paragraph({
        text: allSkills.join(", "),
        spacing: { after: 400 },
      })
    );
  }

  // Projects
  if (resumeData.projects?.length > 0) {
    children.push(createHeading("Projects"));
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
    children.push(createHeading("Education"));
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

function createHeading(text: string): Paragraph {
  return new Paragraph({
    text: text.toUpperCase(),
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
