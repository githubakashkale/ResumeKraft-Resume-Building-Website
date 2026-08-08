import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "26+ Free ATS Resume Templates (Word & PDF) — ResumeKraft",
  description:
    "Browse 26+ ATS-friendly resume templates designed for Indian job seekers. Specially formatted for TCS, Infosys, Wipro, Google, and top MNCs. Free instant PDF & DOCX export.",
  keywords: [
    "free resume templates india",
    "ats friendly resume templates",
    "word docx resume templates download",
    "fresher resume templates",
    "software engineer resume template india",
    "tcs infosys resume format",
    "naukri linkedin resume template",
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
    images: ["/logo.png"],
  },
};

export default function TemplatesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
