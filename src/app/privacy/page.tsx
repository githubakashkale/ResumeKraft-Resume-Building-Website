import Link from "next/link";
import { FileText, ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Privacy Policy — ResumeKraft",
  description: "Privacy policy and data security commitments of ResumeKraft.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#0b0f19] text-white selection:bg-blue-500 selection:text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0b0f19]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-lg text-white">
              Resume<span className="text-blue-500">Kraft</span>
            </span>
          </Link>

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
        <div className="flex items-center gap-3 mb-4 text-blue-400 font-medium text-sm">
          <ShieldCheck className="w-5 h-5" />
          <span>Legal & Compliance</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">Privacy Policy</h1>
        <p className="text-slate-400 text-sm mb-12">Last updated: July 29, 2026</p>

        <div className="space-y-8 text-slate-300 leading-relaxed text-sm">
          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white mb-3">1. Information We Collect</h2>
            <p className="mb-3">
              ResumeKraft collects minimal information required to provide AI-powered resume tailoring services:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-400">
              <li>Account information (Email address, User Name) upon signup.</li>
              <li>Resume content uploaded or inputted by you for formatting and AI optimization.</li>
              <li>Target job descriptions provided for resume tailoring.</li>
              <li>Payment details processed securely via Razorpay (we do not store credit/debit card details on our servers).</li>
            </ul>
          </section>

          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white mb-3">2. How We Use Your Information</h2>
            <p className="mb-3">Your data is strictly used to:</p>
            <ul className="list-disc list-inside space-y-2 text-slate-400">
              <li>Process AI resume optimization requests via Google Gemini AI APIs.</li>
              <li>Format and generate exportable PDF and Word (DOCX) resumes.</li>
              <li>Manage your subscription plan, usage limits, and transaction billing.</li>
              <li>Improve user experience and provide essential customer support.</li>
            </ul>
          </section>

          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white mb-3">3. Data Security & AI Confidentiality</h2>
            <p className="text-slate-400 leading-relaxed">
              We prioritize the privacy of your career data. Your uploaded resumes are parsed in-memory and stored securely in encrypted Supabase database tables with strict Row-Level Security (RLS) policies. We do not sell or rent your personal information to third-party recruiters or data brokers.
            </p>
          </section>

          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white mb-3">4. Third-Party Services</h2>
            <p className="text-slate-400 leading-relaxed">
              We utilize trusted third-party providers including Supabase (Authentication & Database), Google Gemini API (AI Processing), Razorpay (Payment Processing), and Vercel Analytics (Usage Performance). Each third-party operates under strict data protection standards.
            </p>
          </section>

          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white mb-3">5. Contact Us</h2>
            <p className="text-slate-400">
              If you have any questions regarding this Privacy Policy or wish to delete your stored data, please contact us at{" "}
              <a href="mailto:support@resumekraft.in" className="text-blue-400 hover:underline">
                support@resumekraft.in
              </a>.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
