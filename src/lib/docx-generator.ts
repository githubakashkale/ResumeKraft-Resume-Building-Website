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
    case "pro_01": return "#6DA6C9";
    case "pro_02": return "#5FA6D4";
    case "pro_03": return "#B88B8E";
    case "pro_04": return "#1D8A8A";
    case "pro_05": return "#7B9CD6";
    case "pro_06": return "#2D6E2E";
    case "pro_07": return "#333333";
    case "pro_08": return "#E94E77";
    case "pro_09": return "#1D3C47";
    case "pro_10": return "#4B5563";
    case "pro_11": return "#E49590";
    case "pro_12": return "#36C296";
    case "pro_13": return "#5C93C4";
    case "pro_14": return "#D6242C";
    case "pro_15": return "#35b6a8";
    case "pro_16": return "#8d2a2f";
    case "pro_17": return "#256fb5";
    case "pro_18": return "#5d7a82";
    case "pro_19": return "#e8702a";
    case "pro_20": return "#d4a28c";
    case "pro_21": return "#66a9dc";
    case "pro_22": return "#00B8F0";
    case "pro_23": return "#364559";
    case "pro_24": return "#0099E5";
    case "pro_25": return "#D95D1E";
    case "pro_26": return "#55B89E";
    case "pro_27": return "#64B7C2";
    case "pro_28": return "#5B8DB3";
    case "pro_29": return "#E91E63";
    case "pro_30": return "#4F5661";
    case "pro_31": return "#162130";
    case "pro_32": return "#76B9B9";
    case "pro_33": return "#F7DC00";
    case "pro_34": return "#EF7D49";
    case "pro_35": return "#F4B400";
    case "pro_36": return "#36BAC7";
    case "pro_37": return "#83C5E2";
    case "pro_38": return "#C93B43";
    case "pro_39": return "#9AA0A8";
    case "pro_40": return "#1E2024";
    case "pro_41": return "#111111";
    case "pro_42": return "#ED4663";
    case "pro_43": return "#1B223C";
    case "pro_44": return "#2D3F4E";
    case "pro_45": return "#233547";
    case "pro_46": return "#2E66B4";
    case "pro_47": return "#F5A453";
    case "pro_48": return "#2196C4";
    case "pro_49": return "#0093C9";
    case "pro_50": return "#1F3347";
    case "pro_51": return "#F2D600";
    case "pro_52": return "#8B8C8A";
    case "pro_53": return "#4AC3B4";
    case "pro_54": return "#36BEB3";
    case "pro_55": return "#00AEEF";
    case "pro_56": return "#4C627D";
    case "pro_57": return "#6FB98F";
    case "pro_58": return "#555555";
    case "pro_59": return "#AC2B28";
    case "pro_60": return "#333333";
    case "pro_61": return "#C98D6B";
    case "pro_62": return "#3C3B38";
    case "pro_63": return "#364657";
    case "pro_64": return "#242424";
    case "pro_65": return "#1A1A1A";
    case "pro_66": return "#B99988";
    case "pro_67": return "#F29D90";
    case "pro_68": return "#4D4D4D";
    case "pro_69": return "#4B4B4B";
    default: return "#1e4d3e";
  }
}
