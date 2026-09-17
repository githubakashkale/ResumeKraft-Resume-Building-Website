import type { Metadata } from "next";
import { BRAND_PRIMARY_LOGO_PATH } from "@/lib/brand-assets";

export const metadata: Metadata = {
  title: "AI Resume Features & ATS Optimization Tools — ResumeKraft",
  description:
    "Explore ResumeKraft's powerful AI features: ATS scoring, career gap reframing, IT Services vs Product company modes, smart keyword injection, and DOCX/PDF export.",
  keywords: [
    "ai resume builder features",
    "ats score checker tool",
    "career gap resume builder",
    "it services vs product mode resume",
    "resume keyword optimizer free",
    "job application tracker",
  ],
  alternates: {
    canonical: "https://resumekraft.in/features",
  },
  openGraph: {
    title: "AI Resume Features & ATS Tools — ResumeKraft",
    description:
      "Supercharge your job hunt with AI resume tailoring, career gap explainer, and ATS scoring.",
    url: "https://resumekraft.in/features",
    images: [BRAND_PRIMARY_LOGO_PATH],
  },
};

export default function FeaturesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
