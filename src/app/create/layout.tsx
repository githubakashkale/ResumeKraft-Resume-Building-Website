import type { Metadata } from "next";
import { BRAND_PRIMARY_LOGO_PATH } from "@/lib/brand-assets";

export const metadata: Metadata = {
  title:
    "Create Your Resume Free — AI Resume Builder | ResumeKraft",
  description:
    "Build a professional ATS-optimized resume in minutes. Choose from 108+ free templates, upload your existing resume, or let AI create one from scratch. PDF & DOCX export. Optimized for LinkedIn, Indeed, Glassdoor, and top global companies.",
  keywords: [
    "create resume online free",
    "ai resume builder",
    "free resume maker online",
    "ats resume builder free",
    "upload resume and edit online",
    "create resume from scratch",
    "ai resume generator free",
    "resume builder pdf download free",
    "online resume builder",
    "freshers resume maker",
  ],
  alternates: {
    canonical: "https://resumekraft.in/create",
  },
  openGraph: {
    title: "Create Your Resume Free — AI Resume Builder | ResumeKraft",
    description:
      "Build ATS-optimized resumes with AI in minutes. 108+ free templates. Instant PDF & DOCX download. No credit card needed.",
    url: "https://resumekraft.in/create",
    images: [BRAND_PRIMARY_LOGO_PATH],
  },
  twitter: {
    card: "summary_large_image",
    title: "Create Your Resume Free — ResumeKraft AI",
    description:
      "108+ ATS templates. Upload, build from scratch, or generate with AI. Free instant export.",
    images: [BRAND_PRIMARY_LOGO_PATH],
  },
};

export default function CreateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
