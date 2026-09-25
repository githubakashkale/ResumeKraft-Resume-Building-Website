import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { AdSlot } from "@/components/ads/AdSlot";
import { FREE_TOOLS } from "@/lib/free-tools";

export const metadata: Metadata = {
  title: "Free Resume & Career Tools - ResumeKraft",
  description:
    "Use ResumeKraft's free ATS resume checker, resume score calculator, keyword analyzer, LinkedIn profile reviewer, and interview question generator.",
  alternates: {
    canonical: "https://resumekraft.in/tools",
  },
};

export default function ToolsPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-[1400px] px-6 pb-20 pt-32 sm:px-10">
        <section className="mb-12 max-w-3xl">
          <div className="mb-5 inline-flex rounded-lg border border-blue-100 bg-white px-3 py-2 text-sm font-semibold text-landing-blue">
            Free Tools
          </div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Practical resume tools before you apply.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Check structure, keywords, LinkedIn clarity, and interview readiness
            with lightweight tools built for job seekers.
          </p>
        </section>

        <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FREE_TOOLS.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="group rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-landing-blue/40 hover:shadow-lg"
            >
              <div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-lg border ${tool.accent}`}>
                <tool.icon className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-semibold text-slate-900">
                {tool.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {tool.description}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-landing-blue">
                Open tool
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </section>

        <div className="mt-12 max-w-3xl mx-auto">
          <AdSlot placement="tools" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
