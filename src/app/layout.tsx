import type { Metadata } from "next";
import "./globals.css";

const defaultAppUrl = process.env.NEXT_PUBLIC_APP_URL || "https://resumekraft.com";

export const metadata: Metadata = {
  metadataBase: new URL(defaultAppUrl),
  title: "ResumeKraft — AI Resume Tailorer for Indian Job Market",
  description:
    "Tailor your resume for every job application. ATS-optimized, India-specific career gap handling, cover letters, and application tracking. Built for Naukri, LinkedIn, and Indian recruiters.",
  keywords: [
    "resume builder India",
    "ATS resume builder",
    "Naukri resume",
    "career gap resume India",
    "AI resume tailoring",
    "resume for TCS Infosys",
    "product company resume",
    "UPSC to IT resume",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "ResumeKraft — AI Resume Tailorer for Indian Job Market",
    description:
      "Stop sending generic resumes. AI-powered tailoring for every job, optimized for Indian ATS systems.",
    type: "website",
  },
};

import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { Analytics } from "@vercel/analytics/react";
import { GoogleAnalytics } from "@next/third-parties/google";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <AnimatedBackground />
        {children}
        <Analytics />
        {gaId && <GoogleAnalytics gaId={gaId} />}
      </body>
    </html>
  );
}
