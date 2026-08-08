import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login — ResumeKraft | Sign In to Your AI Resume Builder",
  description:
    "Sign in to ResumeKraft to access your AI-powered resume builder. Tailor resumes for Naukri, LinkedIn, and top Indian companies. Free to start.",
  alternates: {
    canonical: "https://resumekraft.in/login",
  },
  openGraph: {
    title: "Login — ResumeKraft | Sign In to Your Resume Builder",
    description:
      "Access your saved resumes, tailor for new jobs, and download PDF/DOCX. Sign in with Google or email.",
    url: "https://resumekraft.in/login",
  },
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
