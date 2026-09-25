import type { Metadata } from "next";
import "./globals.css";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { Analytics } from "@vercel/analytics/react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { JsonLd } from "@/components/seo/JsonLd";
import { AdSenseScript } from "@/components/ads/AdSenseScript";
import {
  BRAND_APP_ICON_PATH,
  BRAND_APPLE_ICON_PATH,
  BRAND_FAVICON_PATH,
} from "@/lib/brand-assets";

const defaultAppUrl = process.env.NEXT_PUBLIC_APP_URL || "https://resumekraft.in";

export const metadata: Metadata = {
  metadataBase: new URL(defaultAppUrl),
  title: {
    default: "ResumeKraft — Resume Builder, ATS Checker & Career Tools",
    template: "%s | ResumeKraft",
  },
  description:
    "Build, review, tailor, and export professional resumes with ResumeKraft. Use free career tools, ATS structure checks, templates, and PDF/DOCX export.",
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
    title: "ResumeKraft — Resume Builder, ATS Checker & Career Tools",
    description:
      "Build resumes, compare them with job descriptions, review keyword gaps, and export clean PDF or DOCX files.",
    url: defaultAppUrl,
    siteName: "ResumeKraft",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ResumeKraft resume builder and career tools",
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
    title: "ResumeKraft — Resume Builder, ATS Checker & Career Tools",
    description:
      "Build resumes, review keyword gaps, and export clean PDF or DOCX files.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ResumeKraft resume builder and career tools",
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
        <AdSenseScript />
        <Analytics />
        {gaId && <GoogleAnalytics gaId={gaId} />}
      </body>
    </html>
  );
}
