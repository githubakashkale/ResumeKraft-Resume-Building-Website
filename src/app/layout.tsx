import type { Metadata } from "next";
import "./globals.css";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { Analytics } from "@vercel/analytics/react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  BRAND_APP_ICON_PATH,
  BRAND_APPLE_ICON_PATH,
  BRAND_FAVICON_PATH,
} from "@/lib/brand-assets";

const defaultAppUrl = process.env.NEXT_PUBLIC_APP_URL || "https://resumekraft.in";

export const metadata: Metadata = {
  metadataBase: new URL(defaultAppUrl),
  title: {
    default: "ResumeKraft — #1 Free AI Resume Builder & ATS Optimizer",
    template: "%s | ResumeKraft",
  },
  description:
    "Create ATS-optimized resumes in seconds with AI. Tailor for LinkedIn, Indeed, Glassdoor, and every major job portal. Smart keyword injection, career gap reframing, and instant PDF & DOCX export.",
  keywords: [
    "free ai resume builder",
    "ats resume builder linkedin indeed",
    "ai resume tailor online",
    "ats score checker free",
    "resume maker for freshers and experienced",
    "career gap resume explainer",
    "ai cover letter generator free",
    "best ai resume builder",
    "free pdf resume download builder",
    "resume maker docx export",
    "ats optimized resume templates",
    "resume kraft",
    "resumekraft",
  ],
  authors: [{ name: "ResumeKraft", url: defaultAppUrl }],
  creator: "ResumeKraft",
  publisher: "ResumeKraft",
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
    title: "ResumeKraft — #1 Free AI Resume Builder & ATS Optimizer",
    description:
      "Boost your callback rate by 3x with AI resume tailoring. Works with LinkedIn, Indeed, Glassdoor, and every ATS. Try for free!",
    url: defaultAppUrl,
    siteName: "ResumeKraft",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ResumeKraft — #1 Free AI Resume Builder & ATS Optimizer",
      },
    ],
  },
  icons: {
    icon: [
      { url: BRAND_FAVICON_PATH, sizes: "any" },
      { url: BRAND_APP_ICON_PATH, type: "image/png", sizes: "192x192" },
    ],
    apple: [
      { url: BRAND_APPLE_ICON_PATH, type: "image/png", sizes: "180x180" },
    ],
    shortcut: BRAND_FAVICON_PATH,
  },
  twitter: {
    card: "summary_large_image",
    title: "ResumeKraft — #1 Free AI Resume Builder & ATS Optimizer",
    description:
      "Tailor your resume for every job with AI. Beat any ATS and land more interviews.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ResumeKraft — #1 Free AI Resume Builder & ATS Optimizer",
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
