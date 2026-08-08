import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Resume Features & ATS Optimization Tools — ResumeKraft",
  description:
    "Explore ResumeKraft's powerful AI features: ATS scoring, career gap reframing, IT Services vs Product company modes, smart keyword injection, and DOCX/PDF export.",
  keywords: [
    "ai resume builder features",
    "ats score checker tool india",
    "career gap resume builder",
    "it services vs product mode resume",
    "resume keyword optimizer free",
    "job application tracker india",
  ],
  alternates: {
    canonical: "https://resumekraft.in/features",
  },
  openGraph: {
    title: "AI Resume Features & ATS Tools — ResumeKraft",
    description:
      "Supercharge your Indian job hunt with AI resume tailoring, career gap explainer, and ATS scoring.",
    url: "https://resumekraft.in/features",
    images: ["/logo.png"],
  },
};

export default function FeaturesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
