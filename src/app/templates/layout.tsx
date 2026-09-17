import type { Metadata } from "next";
import { BRAND_PRIMARY_LOGO_PATH } from "@/lib/brand-assets";

export const metadata: Metadata = {
  title: "26+ Free ATS Resume Templates (Word & PDF) — ResumeKraft",
  description:
    "Browse 26+ ATS-friendly resume templates designed for job seekers worldwide. Formatted for top companies and every ATS. Free instant PDF & DOCX export.",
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
    title: "26+ Free ATS Resume Templates (Word & PDF) — ResumeKraft",
    description:
      "Choose from 26+ ATS-optimized resume templates. Tailor for your dream job with AI in seconds.",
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
