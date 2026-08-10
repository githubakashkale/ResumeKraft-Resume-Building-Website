import { Metadata } from "next";
import { HomePageClient } from "@/components/landing/HomePageClient";

export const metadata: Metadata = {
  title: "ResumeKraft — #1 Free AI Resume Builder & ATS Optimizer",
  description:
    "Create ATS-optimized resumes in seconds with AI. Tailor for LinkedIn, Indeed, Glassdoor, and every major job portal. Smart keyword injection, career gap reframing, and instant PDF & DOCX export.",
  alternates: {
    canonical: "https://resumekraft.in",
  },
};

export default function Home() {
  return <HomePageClient />;
}
