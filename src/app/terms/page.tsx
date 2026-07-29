import Link from "next/link";
import { FileText, ArrowLeft, Scale } from "lucide-react";

export const metadata = {
  title: "Terms of Service — ResumeKraft",
  description: "Terms of service and usage conditions for ResumeKraft.",
};

export default function TermsPage() {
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
          <Scale className="w-5 h-5" />
          <span>Legal Agreement</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">Terms of Service</h1>
        <p className="text-slate-400 text-sm mb-12">Last updated: July 29, 2026</p>

        <div className="space-y-8 text-slate-300 leading-relaxed text-sm">
          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white mb-3">1. Acceptance of Terms</h2>
            <p className="text-slate-400 leading-relaxed">
              By accessing or using ResumeKraft (resumekraft.in), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not access or use our service.
            </p>
          </section>

          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white mb-3">2. Description of Service</h2>
            <p className="text-slate-400 leading-relaxed">
              ResumeKraft provides AI-driven resume creation, tailoring, ATS optimization, and formatting tools. Users can upload resume content, generate optimized tailored versions, export PDF/DOCX files, and access job application utilities subject to subscription limits.
            </p>
          </section>

          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white mb-3">3. Subscriptions & Account Usage</h2>
            <ul className="list-disc list-inside space-y-2 text-slate-400">
              <li>Free Tier users receive limited resume downloads and AI credits.</li>
              <li>Pro Tier subscriptions provide higher download allowances and AI creation features.</li>
              <li>You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.</li>
            </ul>
          </section>

          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white mb-3">4. Intellectual Property</h2>
            <p className="text-slate-400 leading-relaxed">
              You retain full ownership of the resume content, work history, and text you input into ResumeKraft. ResumeKraft retains all ownership rights to the platform interface, AI templates, software code, and branding assets.
            </p>
          </section>

          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white mb-3">5. Disclaimer of Warranties</h2>
            <p className="text-slate-400 leading-relaxed">
              ResumeKraft provides AI resume optimization tools on an &quot;as is&quot; basis. While our templates and AI suggestions are designed to follow ATS best practices, we do not guarantee job interviews, employment offers, or specific recruiter outcomes.
            </p>
          </section>

          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white mb-3">6. Governing Law</h2>
            <p className="text-slate-400 leading-relaxed">
              These terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law principles. Any disputes shall be subject to the jurisdiction of courts in Pune, Maharashtra, India.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
