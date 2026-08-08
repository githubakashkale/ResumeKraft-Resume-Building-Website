import { Metadata } from "next";
import { HomePageClient } from "@/components/landing/HomePageClient";

export const metadata: Metadata = {
  title: "ResumeKraft — #1 Free AI Resume Builder & ATS Tailor in India",
  description:
    "Create ATS-optimized resumes in seconds with AI. Specially designed for Indian job seekers & recruiters. Tailor for Naukri, LinkedIn, TCS, Infosys, and top MNCs. Free PDF & DOCX export.",
  alternates: {
    canonical: "https://resumekraft.in",
  },
};

export default function Home() {
  return <HomePageClient />;
}
