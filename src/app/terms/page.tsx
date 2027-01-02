import Link from "next/link";
import { ArrowLeft, Scale, Users, FileText, Globe, ShieldCheck, Gavel } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Footer } from "@/components/landing/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — ResumeKraft",
  description:
    "Terms of service for ResumeKraft AI resume builder. Covers account usage, subscription plans, intellectual property, data ownership, and service disclaimers.",
  alternates: {
    canonical: "https://resumekraft.in/terms",
  },
  openGraph: {
    title: "Terms of Service — ResumeKraft",
    description:
      "Read the terms governing your use of ResumeKraft's AI resume builder, subscription plans, and data handling.",
    url: "https://resumekraft.in/terms",
    type: "website",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#0b0f19] text-white selection:bg-blue-500 selection:text-white">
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
        <div className="flex items-center gap-3 mb-4 text-amber-400 font-medium text-sm">
          <Scale className="w-5 h-5" />
          <span>Legal Agreement</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-3">
          Terms of Service
        </h1>
        <p className="text-slate-400 text-base mb-4 max-w-2xl">
          These terms govern your use of the ResumeKraft platform. By creating
          an account or using our services, you agree to be bound by the
          following conditions.
        </p>
        <p className="text-slate-500 text-sm mb-12">
          Last updated: July 29, 2026 &middot; Jurisdiction: Pune, Maharashtra,
          India
        </p>

        {/* Quick Navigation */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-10">
          <h2 className="text-sm font-medium text-white mb-3">
            Quick Navigation
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
            {[
              "Acceptance of Terms",
              "Service Description",
              "Accounts & Subscriptions",
              "Intellectual Property",
              "User Conduct",
              "Disclaimers & Liability",
              "Governing Law",
            ].map((item, i) => (
              <a
                key={item}
                href={`#section-${i + 1}`}
                className="text-slate-400 hover:text-white transition-colors"
              >
                {i + 1}. {item}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-8 text-slate-300 leading-relaxed text-sm">
          {/* Section 1 */}
          <section
            id="section-1"
            className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
                <FileText className="w-4 h-4 text-amber-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                1. Acceptance of Terms
              </h2>
            </div>
            <p className="text-slate-400 leading-relaxed mb-3">
              By accessing or using ResumeKraft (resumekraft.in), you
              acknowledge that you have read, understood, and agree to be bound
              by these Terms of Service and our{" "}
              <Link
                href="/privacy"
                className="text-blue-400 hover:underline"
              >
                Privacy Policy
              </Link>
              . If you do not agree to these terms, please do not access or use
              our service.
            </p>
            <p className="text-slate-400 leading-relaxed">
              These terms apply to all users, including visitors, registered
              Free-tier users, and paid Pro subscribers. We reserve the right to
              update these terms at any time, and continued use after changes
              constitutes acceptance of the revised terms.
            </p>
          </section>

          {/* Section 2 */}
          <section
            id="section-2"
            className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Globe className="w-4 h-4 text-blue-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                2. Description of Service
              </h2>
            </div>
            <p className="text-slate-400 leading-relaxed mb-4">
              ResumeKraft is an AI-powered resume building and optimization
              platform designed for job seekers and professionals worldwide. Our
              services include:
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                "AI-driven resume creation with 108+ professional templates",
                "ATS (Applicant Tracking System) optimization and score checking",
                "Job description-based resume tailoring using Google Gemini AI",
                "PDF and DOCX resume export with print-ready formatting",
                "Resume upload and parsing for existing document optimization",
                "Career gap analysis and professional summary generation",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2 text-slate-400 text-sm"
                >
                  <span className="text-blue-400 mt-0.5">•</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <p className="text-slate-500 text-xs mt-4">
              Service features may be updated, modified, or discontinued at our
              discretion. Material changes will be communicated via email or
              in-app notifications.
            </p>
          </section>

          {/* Section 3 */}
          <section
            id="section-3"
            className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Users className="w-4 h-4 text-purple-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                3. Accounts & Subscriptions
              </h2>
            </div>

            <h3 className="text-white font-medium mb-2">Account Responsibilities</h3>
            <ul className="list-disc list-inside space-y-2 text-slate-400 mb-5">
              <li>
                You must provide a valid email address to create an account via
                Google OAuth or email/password registration
              </li>
              <li>
                You are responsible for maintaining the confidentiality of your
                account credentials and for all activities under your account
              </li>
              <li>
                You must be at least 16 years of age to use ResumeKraft
              </li>
              <li>
                One person or entity may not maintain more than one free account
              </li>
            </ul>

            <h3 className="text-white font-medium mb-2">Subscription Tiers</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-white font-medium">
                      Feature
                    </th>
                    <th className="text-left py-3 px-4 text-white font-medium">
                      Free Tier
                    </th>
                    <th className="text-left py-3 px-4 text-white font-medium">
                      Pro Tier
                    </th>
                  </tr>
                </thead>
                <tbody className="text-slate-400">
                  <tr className="border-b border-white/5">
                    <td className="py-2 px-4">Resume Downloads</td>
                    <td className="py-2 px-4">3 per month</td>
                    <td className="py-2 px-4">30 per month</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-2 px-4">AI Resume Creations</td>
                    <td className="py-2 px-4">1 per month</td>
                    <td className="py-2 px-4">15 per month</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-2 px-4">Templates</td>
                    <td className="py-2 px-4">All 26+</td>
                    <td className="py-2 px-4">All 26+</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4">Priority Support</td>
                    <td className="py-2 px-4">—</td>
                    <td className="py-2 px-4">✓</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-slate-500 text-xs mt-3">
              Subscription billing is handled via Razorpay. See our{" "}
              <Link
                href="/refund"
                className="text-blue-400 hover:underline"
              >
                Refund Policy
              </Link>{" "}
              for cancellation and refund details.
            </p>
          </section>

          {/* Section 4 */}
          <section
            id="section-4"
            className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                4. Intellectual Property & Data Ownership
              </h2>
            </div>
            <div className="space-y-4">
              <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                <h3 className="text-sm font-medium text-emerald-300 mb-1">
                  Your Content — You Own It
                </h3>
                <p className="text-slate-400 text-sm">
                  You retain full ownership of all resume content, work history,
                  education details, and personal text you input into
                  ResumeKraft. We do not claim any intellectual property rights
                  over your content.
                </p>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                <h3 className="text-sm font-medium text-blue-300 mb-1">
                  Our Platform — We Own It
                </h3>
                <p className="text-slate-400 text-sm">
                  ResumeKraft retains all ownership rights to the platform
                  interface, AI algorithms, resume templates, software code,
                  branding assets, and design elements. You may not copy,
                  modify, distribute, or reverse-engineer any part of the
                  ResumeKraft platform.
                </p>
              </div>
            </div>
          </section>

          {/* Section 5 */}
          <section
            id="section-5"
            className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center">
                <Users className="w-4 h-4 text-red-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                5. User Conduct
              </h2>
            </div>
            <p className="text-slate-400 mb-3">
              You agree not to use ResumeKraft for any unlawful or prohibited
              activities. Specifically, you must not:
            </p>
            <ul className="space-y-2 text-slate-400">
              <li className="flex items-start gap-2">
                <span className="text-red-400/60 mt-0.5">✕</span>
                <span>
                  Use the service to create fraudulent, misleading, or
                  deceptive resumes with fabricated credentials
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400/60 mt-0.5">✕</span>
                <span>
                  Attempt to circumvent subscription limits through multiple
                  accounts or automated tools
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400/60 mt-0.5">✕</span>
                <span>
                  Upload malicious content, viruses, or scripts through the
                  resume upload feature
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400/60 mt-0.5">✕</span>
                <span>
                  Scrape, crawl, or extract data from the platform for
                  commercial resale
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400/60 mt-0.5">✕</span>
                <span>
                  Share your account credentials or provide paid-tier access to
                  third parties
                </span>
              </li>
            </ul>
            <p className="text-slate-500 text-xs mt-4">
              Violation of these terms may result in immediate account
              suspension or termination without refund.
            </p>
          </section>

          {/* Section 6 */}
          <section
            id="section-6"
            className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center">
                <Scale className="w-4 h-4 text-orange-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                6. Disclaimers & Limitation of Liability
              </h2>
            </div>
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 mb-4">
              <p className="text-amber-200 text-sm leading-relaxed">
                <strong>Important:</strong> ResumeKraft provides AI resume
                optimization tools on an &quot;as is&quot; and &quot;as
                available&quot; basis. While our templates and AI suggestions
                follow ATS best practices, we do not guarantee job interviews,
                employment offers, or specific recruiter outcomes.
              </p>
            </div>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>
                AI-generated content suggestions are advisory and should be
                reviewed by the user before submission to employers
              </li>
              <li>
                We are not liable for any hiring decisions or outcomes based on
                resumes created using our platform
              </li>
              <li>
                Service availability is provided on a best-effort basis; we do
                not guarantee 100% uptime
              </li>
              <li>
                Our total liability is limited to the amount you paid for your
                subscription in the 12 months preceding the claim
              </li>
            </ul>
          </section>

          {/* Section 7 */}
          <section
            id="section-7"
            className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                <Gavel className="w-4 h-4 text-indigo-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                7. Governing Law & Dispute Resolution
              </h2>
            </div>
            <p className="text-slate-400 leading-relaxed mb-3">
              These terms shall be governed by and construed in accordance with
              the laws of India, without regard to its conflict of law
              principles. Any disputes arising from the use of ResumeKraft
              shall be subject to the exclusive jurisdiction of the courts in
              Pune, Maharashtra, India.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Before initiating legal proceedings, both parties agree to attempt
              resolution through good-faith negotiation via email for a minimum
              period of 30 days.
            </p>
          </section>

          {/* Contact */}
          <section className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-2xl p-6 sm:p-8 text-center">
            <h2 className="text-xl font-semibold text-white mb-2">
              Questions about these terms?
            </h2>
            <p className="text-slate-400 text-sm mb-4">
              If you have any questions or concerns regarding these Terms of
              Service, please contact us.
            </p>
            <a
              href="mailto:support@resumekraft.in"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Contact Legal Support
            </a>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
