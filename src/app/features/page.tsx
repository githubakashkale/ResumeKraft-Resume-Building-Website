"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Target,
  BarChart3,
  Briefcase,
  Cpu,
  Rocket,
  FileCheck,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { AdSlot } from "@/components/ads/AdSlot";

const DETAILED_FEATURES = [
  {
    icon: Target,
    badge: "Most Used",
    title: "1. Advanced ATS Optimization & Scoring",
    description:
      "Tuned for applicant tracking systems used worldwide (Greenhouse, Lever, Workday, iCIMS, SAP SuccessFactors, Taleo). Evaluates your keyword match percentage, section structure, and machine readability.",
    benefits: [
      "Simulates real ATS score before applying",
      "Identifies missing hard & soft skills",
      "No parsing errors with tables or headers",
    ],
    accent: "bg-blue-50 text-blue-600 border-blue-100",
  },
  {
    icon: Rocket,
    badge: "Game Changer",
    title: "2. Smart Career Gap Reframing AI",
    description:
      "Whether you took time for UPSC/Govt exam prep, higher education, medical recovery, or family responsibilities — our AI turns gap years into positive narratives highlighting continuous learning, freelancing, and certifications.",
    benefits: [
      "Professional, confident phrasing for gap periods",
      "Highlights courses, freelance projects, and skills acquired",
      "Designed for diverse hiring cultures worldwide",
    ],
    accent: "bg-purple-50 text-purple-600 border-purple-100",
  },
  {
    icon: Briefcase,
    badge: "Unique to ResumeKraft",
    title: "3. IT Services vs Product Company Mode",
    description:
      "Different recruiters look for completely different signals. TCS, Infosys, and Wipro value certifications, team size, methodology, and billing hours. Startups & Product firms (Google, Swiggy, Flipkart) value business impact, architecture, and ownership.",
    benefits: [
      "1-Click switch between Enterprise and Product framing",
      "Keyword density tailored to client-specific vs product setups",
      "Bullet points automatically rewritten with relevant action verbs",
    ],
    accent: "bg-amber-50 text-amber-600 border-amber-100",
  },
  {
    icon: Cpu,
    badge: "AI Powered",
    title: "4. Job-Specific Keyword Injection",
    description:
      "Paste any job description from LinkedIn, Indeed, or company portals. Gemini AI analyzes the required tech stack and organically weaves the exact matching keywords into your existing experience without keyword stuffing.",
    benefits: [
      "Natural language phrasing that passes human recruiters",
      "Guarantees 85%+ keyword alignment for the target JD",
      "Eliminates manual keyword copy-pasting",
    ],
    accent: "bg-emerald-50 text-emerald-600 border-emerald-100",
  },
  {
    icon: FileCheck,
    badge: "Instant Export",
    title: "5. Multi-Format PDF & Word DOCX Downloads",
    description:
      "Download print-ready high resolution vector PDFs or editable Word DOCX files. Formatted cleanly with proper margins and standard line-heights.",
    benefits: [
      "Pixel-perfect PDF formatting with selectable text",
      "Fully editable DOCX format for recruitment consultancies",
      "Instant 1-click download with no hidden paywalls",
    ],
    accent: "bg-rose-50 text-rose-600 border-rose-100",
  },
  {
    icon: BarChart3,
    badge: "Productivity",
    title: "6. Application & Version Tracker",
    description:
      "Keep track of tailored resume versions for each job application. See which version you sent to which recruiter, follow-up dates, and interview stages.",
    benefits: [
      "Organized dashboard for all tailored resume variations",
      "Direct link back to original job descriptions",
      "Never mix up which resume was sent to which company",
    ],
    accent: "bg-indigo-50 text-indigo-600 border-indigo-100",
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-landing-dark flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        {/* Header */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-landing-blue text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            <span>Built for Modern Job Seekers</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6">
            Intelligent Features for{" "}
            <span className="text-landing-blue">High-Callback Resumes</span>
          </h1>

          <p className="text-slate-600 text-lg sm:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            Every feature in ResumeKraft is designed from real feedback from hiring managers and recruiters across tech companies, startups, and Fortune 500 firms.
          </p>

          <Link
            href="/dashboard/resumes/new"
            className="inline-flex items-center gap-2 bg-landing-blue hover:bg-landing-blue-hover text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-blue-500/25 transition-all hover:scale-105"
          >
            Try All Features Free
            <ArrowRight className="w-5 h-5" />
          </Link>
        </section>

        {/* Features List */}
        <section className="max-w-5xl mx-auto px-6 sm:px-10 space-y-8 mb-20">
          {DETAILED_FEATURES.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row gap-8 items-start"
            >
              <div
                className={`w-16 h-16 rounded-2xl ${feature.accent} border flex items-center justify-center flex-shrink-0`}
              >
                <feature.icon className="w-8 h-8" />
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h2 className="text-2xl font-bold text-slate-900">
                    {feature.title}
                  </h2>
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                    {feature.badge}
                  </span>
                </div>

                <p className="text-slate-600 leading-relaxed mb-6 text-[15px]">
                  {feature.description}
                </p>

                <div className="space-y-2.5 pt-2 border-t border-slate-100">
                  {feature.benefits.map((b) => (
                    <div
                      key={b}
                      className="flex items-center gap-2.5 text-sm text-slate-700 font-medium"
                    >
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </section>

        <div className="max-w-3xl mx-auto px-6 sm:px-10 mb-12">
          <AdSlot placement="resources" />
        </div>

        {/* Security and Trust Banner */}
        <section className="max-w-4xl mx-auto px-6 sm:px-10 py-12 bg-white rounded-3xl border border-slate-200 shadow-sm text-center">
          <ShieldCheck className="w-12 h-12 text-landing-blue mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-slate-900 mb-3">
            Your Career Data is 100% Private & Protected
          </h3>
          <p className="text-slate-600 text-sm max-w-xl mx-auto mb-6">
            We never share, sell, or use your resume content for third-party public AI model training. Your data stays in encrypted storage protected with Supabase Row-Level Security.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-medium px-6 py-3 rounded-xl transition-all"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            Create Free Account Now
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
