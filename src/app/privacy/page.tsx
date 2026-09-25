import Link from "next/link";
import {
  ArrowLeft,
  ShieldCheck,
  Eye,
  Database,
  Lock,
  Server,
  Trash2,
  HelpCircle,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Footer } from "@/components/landing/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — ResumeKraft",
  description:
    "ResumeKraft privacy policy. Learn how we collect, store, and protect your resume data. Supabase-encrypted storage, Razorpay payments, and Google Gemini AI processing details.",
  alternates: {
    canonical: "https://resumekraft.in/privacy",
  },
  openGraph: {
    title: "Privacy Policy — ResumeKraft",
    description:
      "Your data privacy matters. Read how ResumeKraft handles your resume data, payment information, and AI processing.",
    url: "https://resumekraft.in/privacy",
    type: "website",
  },
};

const privacyFaqs = [
  {
    question: "Does ResumeKraft sell my resume data to recruiters?",
    answer:
      "No. We never sell, rent, or share your resume content with third-party recruiters, job boards, or data brokers. Your career data stays strictly within your account.",
  },
  {
    question: "How is my data processed by AI?",
    answer:
      "When you use AI features, your resume content is sent to Google Gemini API for processing. This data is transmitted securely via HTTPS, processed in real-time, and is not stored by Google for model training purposes.",
  },
  {
    question: "Can I delete my account and all associated data?",
    answer:
      "Yes. You can request complete account deletion by emailing support@resumekraft.in. We will permanently remove your account, resumes, and all personal data from our Supabase database within 7 business days.",
  },
  {
    question: "Does ResumeKraft store my credit card or UPI details?",
    answer:
      "No. All payment processing is handled by Razorpay, a PCI-DSS Level 1 certified payment gateway. ResumeKraft never has access to or stores your card numbers, CVV, UPI PIN, or bank credentials.",
  },
];

export default function PrivacyPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: privacyFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-white selection:bg-blue-500 selection:text-white">
      {/* FAQ JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Header */}
      <header className="border-b border-white/10 bg-[#0b0f19]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <BrandLogo href="/" size="md" variant="inverse" />
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="flex items-center gap-3 mb-4 text-violet-400 font-medium text-sm">
          <ShieldCheck className="w-5 h-5" />
          <span>Data Protection & Compliance</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-3">
          Privacy Policy
        </h1>
        <p className="text-slate-400 text-base mb-4 max-w-2xl">
          Your career data is sensitive. This policy explains exactly what we
          collect, how we use it, and the measures we take to keep it secure.
        </p>
        <p className="text-slate-500 text-sm mb-12">
          Last updated: July 29, 2026 &middot; Applies to all users of
          resumekraft.in
        </p>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
          {[
            { icon: Lock, label: "End-to-End Encryption", color: "text-emerald-400" },
            { icon: Database, label: "Supabase RLS Protected", color: "text-blue-400" },
            { icon: ShieldCheck, label: "Razorpay PCI-DSS L1", color: "text-purple-400" },
            { icon: Trash2, label: "Right to Deletion", color: "text-rose-400" },
          ].map((badge) => (
            <div
              key={badge.label}
              className="bg-white/5 border border-white/10 rounded-xl p-4 text-center"
            >
              <badge.icon
                className={`w-5 h-5 ${badge.color} mx-auto mb-2`}
              />
              <p className="text-white text-xs font-medium">{badge.label}</p>
            </div>
          ))}
        </div>

        <div className="space-y-8 text-slate-300 leading-relaxed text-sm">
          {/* Section 1: Data Collection */}
          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-violet-500/20 flex items-center justify-center">
                <Eye className="w-4 h-4 text-violet-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                1. Information We Collect
              </h2>
            </div>
            <p className="mb-4 text-slate-400">
              ResumeKraft collects only the minimum information necessary to
              provide our AI resume building services:
            </p>

            <div className="space-y-3">
              <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                <h3 className="text-sm font-medium text-violet-300 mb-2">
                  Account Information
                </h3>
                <ul className="space-y-1.5 text-slate-400 text-sm">
                  <li>• Email address (via Google OAuth or email signup)</li>
                  <li>• Display name (optional, user-provided)</li>
                  <li>• Account creation timestamp and last login date</li>
                </ul>
              </div>

              <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                <h3 className="text-sm font-medium text-blue-300 mb-2">
                  Resume & Career Data
                </h3>
                <ul className="space-y-1.5 text-slate-400 text-sm">
                  <li>
                    • Resume content you type, paste, or upload (work history,
                    education, skills)
                  </li>
                  <li>
                    • Target job descriptions provided for AI tailoring
                  </li>
                  <li>
                    • Template selections and formatting preferences
                  </li>
                </ul>
              </div>

              <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                <h3 className="text-sm font-medium text-cyan-300 mb-2">
                  Usage & Analytics
                </h3>
                <ul className="space-y-1.5 text-slate-400 text-sm">
                  <li>
                    • Anonymous page views and feature usage (via Vercel
                    Analytics & Google Analytics)
                  </li>
                  <li>
                    • Browser type, device category, and approximate geographic
                    region
                  </li>
                  <li>
                    • Subscription tier and usage counts (downloads, AI
                    credits)
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section 2: How We Use Data */}
          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Database className="w-4 h-4 text-blue-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                2. How We Use Your Information
              </h2>
            </div>
            <p className="mb-4 text-slate-400">
              Your data is strictly used for the following purposes and nothing
              else:
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                {
                  title: "AI Resume Optimization",
                  desc: "Processing your resume content via Google Gemini AI to generate tailored, ATS-optimized versions",
                },
                {
                  title: "Document Generation",
                  desc: "Formatting and exporting your resume as professional PDF and DOCX files",
                },
                {
                  title: "Subscription Management",
                  desc: "Managing plan tiers, tracking usage limits, and processing billing via Razorpay",
                },
                {
                  title: "Service Improvement",
                  desc: "Analyzing aggregate, anonymized usage patterns to improve templates and AI quality",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white/5 rounded-xl p-4 border border-white/5"
                >
                  <h3 className="text-sm font-medium text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: Data Security */}
          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <Lock className="w-4 h-4 text-emerald-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                3. Data Security & AI Confidentiality
              </h2>
            </div>
            <p className="text-slate-400 leading-relaxed mb-4">
              We prioritize the privacy of your career data with
              enterprise-grade security measures:
            </p>
            <ul className="space-y-3 text-slate-400">
              <li className="flex items-start gap-3">
                <Lock className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <span>
                  <strong className="text-white">Database Encryption:</strong>{" "}
                  All resume data is stored in encrypted Supabase PostgreSQL
                  tables with strict Row-Level Security (RLS) policies —
                  ensuring only you can access your data
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Lock className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <span>
                  <strong className="text-white">HTTPS Everywhere:</strong>{" "}
                  All data transmitted between your browser and our servers is
                  encrypted via TLS 1.3
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Lock className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <span>
                  <strong className="text-white">
                    AI Processing Isolation:
                  </strong>{" "}
                  Resume content sent to Google Gemini API is processed in
                  real-time and is not stored, cached, or used for training
                  Google&apos;s models
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Lock className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <span>
                  <strong className="text-white">No Data Selling:</strong> We
                  never sell, rent, or share your personal information with
                  third-party recruiters, job boards, or data brokers
                </span>
              </li>
            </ul>
          </section>

          {/* Section 4: Third-Party Services */}
          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center">
                <Server className="w-4 h-4 text-orange-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                4. Third-Party Services
              </h2>
            </div>
            <p className="text-slate-400 leading-relaxed mb-4">
              ResumeKraft integrates with trusted, industry-standard third-party
              providers. Each operates under strict data protection standards:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-white font-medium">
                      Service
                    </th>
                    <th className="text-left py-3 px-4 text-white font-medium">
                      Purpose
                    </th>
                    <th className="text-left py-3 px-4 text-white font-medium">
                      Data Shared
                    </th>
                  </tr>
                </thead>
                <tbody className="text-slate-400">
                  <tr className="border-b border-white/5">
                    <td className="py-2.5 px-4 text-white">Supabase</td>
                    <td className="py-2.5 px-4">Auth & Database</td>
                    <td className="py-2.5 px-4">
                      Email, resume data (encrypted)
                    </td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-2.5 px-4 text-white">Google Gemini AI</td>
                    <td className="py-2.5 px-4">AI Resume Processing</td>
                    <td className="py-2.5 px-4">
                      Resume text (real-time, not stored)
                    </td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-2.5 px-4 text-white">Razorpay</td>
                    <td className="py-2.5 px-4">Payment Processing</td>
                    <td className="py-2.5 px-4">
                      Email, payment details (PCI-DSS L1)
                    </td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-2.5 px-4 text-white">Vercel</td>
                    <td className="py-2.5 px-4">Hosting & Analytics</td>
                    <td className="py-2.5 px-4">
                      Anonymous page views, performance
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 text-white">
                      Google Analytics
                    </td>
                    <td className="py-2.5 px-4">Usage Analytics</td>
                    <td className="py-2.5 px-4">
                      Anonymous events, device info
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 5: Your Rights */}
          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-rose-500/20 flex items-center justify-center">
                <Trash2 className="w-4 h-4 text-rose-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                5. Your Data Rights
              </h2>
            </div>
            <p className="text-slate-400 leading-relaxed mb-4">
              You have full control over your personal data on ResumeKraft:
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                {
                  right: "Access",
                  desc: "Request a copy of all personal data we store about you",
                },
                {
                  right: "Correction",
                  desc: "Update or correct inaccurate personal information at any time",
                },
                {
                  right: "Deletion",
                  desc: "Request permanent deletion of your account and all associated data",
                },
                {
                  right: "Portability",
                  desc: "Export your resumes in PDF/DOCX format at any time from your dashboard",
                },
              ].map((item) => (
                <div
                  key={item.right}
                  className="bg-white/5 rounded-xl p-4 border border-white/5"
                >
                  <h3 className="text-sm font-medium text-rose-300 mb-1">
                    Right to {item.right}
                  </h3>
                  <p className="text-slate-400 text-xs">{item.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-slate-500 text-xs mt-4">
              To exercise any of these rights, email{" "}
              <a
                href="mailto:support@resumekraft.in"
                className="text-blue-400 hover:underline"
              >
                support@resumekraft.in
              </a>
              . We respond to all data requests within 7 business days.
            </p>
          </section>

          {/* Section 6: Cookies */}
          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                <Database className="w-4 h-4 text-yellow-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                6. Cookies & Local Storage
              </h2>
            </div>
            <p className="text-slate-400 leading-relaxed mb-3">
              ResumeKraft uses minimal cookies and browser storage strictly for
              functionality:
            </p>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-yellow-400 mt-0.5">•</span>
                <span>
                  <strong className="text-white">
                    Authentication cookies:
                  </strong>{" "}
                  Managed by Supabase to maintain your login session
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-400 mt-0.5">•</span>
                <span>
                  <strong className="text-white">Local storage:</strong> Used
                  to save guest resume drafts before account creation
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-400 mt-0.5">•</span>
                <span>
                  <strong className="text-white">Analytics cookies:</strong>{" "}
                  Google Analytics and Vercel Analytics cookies for anonymous
                  usage tracking
                </span>
              </li>
            </ul>
            <p className="text-slate-500 text-xs mt-3">
              When Google AdSense is enabled, advertising cookies or similar
              technologies from Google may be used on approved public pages
              (such as the homepage, free tools, template gallery, and free
              dashboard views) for anonymous visitors and free users. Active
              premium subscribers see an ad-free experience. We do not use
              retargeting pixels outside AdSense, and we never require viewing
              or clicking an ad to download a resume.
            </p>
          </section>

          {/* FAQ Section */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <HelpCircle className="w-5 h-5 text-violet-400" />
              <h2 className="text-2xl font-bold text-white">
                Privacy FAQs
              </h2>
            </div>
            <div className="space-y-3">
              {privacyFaqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-xl p-5"
                >
                  <h3 className="text-white font-medium text-sm mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Contact */}
          <section className="bg-gradient-to-r from-violet-500/10 to-purple-500/10 border border-violet-500/20 rounded-2xl p-6 sm:p-8 text-center">
            <h2 className="text-xl font-semibold text-white mb-2">
              Data privacy concerns?
            </h2>
            <p className="text-slate-400 text-sm mb-4">
              If you have questions about this policy or want to exercise your
              data rights, we&apos;re here to help.
            </p>
            <a
              href="mailto:support@resumekraft.in"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-violet-500 hover:bg-violet-600 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Contact Privacy Team
            </a>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
