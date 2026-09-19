import { Metadata } from "next";
import { HomePageClient } from "@/components/landing/HomePageClient";

export const metadata: Metadata = {
  title: "ResumeKraft — Resume Builder, ATS Checker & Career Tools",
  description:
    "Build, review, tailor, and export professional resumes with ResumeKraft. Use free career tools, ATS structure checks, templates, and PDF/DOCX export.",
  alternates: {
    canonical: "https://resumekraft.in",
  },
};

export default function Home() {
  return <HomePageClient />;
}
