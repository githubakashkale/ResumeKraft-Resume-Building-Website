import type { Metadata } from "next";
import "./globals.css";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { Analytics } from "@vercel/analytics/react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { JsonLd } from "@/components/seo/JsonLd";

const defaultAppUrl = process.env.NEXT_PUBLIC_APP_URL || "https://resumekraft.in";

export const metadata: Metadata = {
  metadataBase: new URL(defaultAppUrl),
  title: {
    default: "ResumeKraft — #1 Free AI Resume Builder & ATS Tailor in India",
    template: "%s | ResumeKraft",
  },
  description:
    "Create ATS-optimized resumes in seconds with AI. Specially designed for Indian job seekers & recruiters. Tailor for Naukri, LinkedIn, TCS, Infosys, and top MNCs. Free PDF & DOCX export.",
  keywords: [
    "free ai resume builder india",
    "ats resume builder naukri linkedin",
    "ai resume tailor online",
    "ats score checker free india",
    "resume maker for freshers and experienced",
    "career gap resume explainer india",
    "tcs infosys wipro accenture resume format",
    "ai cover letter generator free",
    "best resume builder in india",
    "resume builder pune maharashtra",
    "free pdf resume download builder",
    "resume maker docx export",
    "resume kraft",
    "resumekraft",
  ],
  authors: [{ name: "ResumeKraft India", url: defaultAppUrl }],
  creator: "ResumeKraft",
  publisher: "ResumeKraft India",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "ResumeKraft — #1 Free AI Resume Builder & ATS Tailor in India",
    description:
      "Boost your callback rate by 3x with AI resume tailoring. Built for Naukri, LinkedIn, and Indian recruiters. Try for free!",
    url: defaultAppUrl,
    siteName: "ResumeKraft",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ResumeKraft — #1 Free AI Resume Builder & ATS Tailor in India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ResumeKraft — #1 Free AI Resume Builder in India",
    description:
      "Tailor your resume for every job with AI. Optimized for Indian ATS systems.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ResumeKraft — #1 Free AI Resume Builder & ATS Tailor in India",
      },
    ],
  },
  alternates: {
    canonical: defaultAppUrl,
  },
};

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
        <JsonLd />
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
