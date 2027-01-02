import type { Metadata } from "next";
import { BRAND_PRIMARY_LOGO_PATH } from "@/lib/brand-assets";

export const metadata: Metadata = {
  title: "108+ Free ATS Resume Templates (Word & PDF) — ResumeKraft",
  description:
    "Browse 108+ resume templates with clean sections, standard headings, and free PDF/DOCX export.",
  keywords: [
    "free resume templates",
    "ats friendly resume templates",
    "word docx resume templates download",
    "fresher resume templates",
    "software engineer resume template",
    "professional resume format",
    "linkedin resume template",
    "two column resume templates free",
  ],
  alternates: {
    canonical: "https://resumekraft.in/templates",
  },
  openGraph: {
    title: "108+ Free ATS Resume Templates (Word & PDF) — ResumeKraft",
    description:
      "Choose from 108+ clean resume templates and export in PDF or DOCX.",
    url: "https://resumekraft.in/templates",
    images: [BRAND_PRIMARY_LOGO_PATH],
  },
};

export default function TemplatesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
