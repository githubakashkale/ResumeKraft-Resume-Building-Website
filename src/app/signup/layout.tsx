import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up Free — ResumeKraft | Create Your AI Resume Account",
  description:
    "Create a free ResumeKraft account and start building ATS-optimized resumes with AI. No credit card required. Unlimited AI tailoring included.",
  alternates: {
    canonical: "https://resumekraft.in/signup",
  },
  openGraph: {
    title: "Sign Up Free — ResumeKraft | AI Resume Builder",
    description:
      "Join thousands of Indian job seekers. Create professional resumes tailored for Naukri, LinkedIn, TCS, Infosys & more. Free to start.",
    url: "https://resumekraft.in/signup",
  },
};

export default function SignupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
