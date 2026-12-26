"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  FileCheck,
  Zap,
  Download,
  Filter,
} from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { AdSlot } from "@/components/ads/AdSlot";
import { TEMPLATE_OPTIONS } from "@/lib/template-config";
import { TEMPLATE_SEO_DATA } from "@/lib/template-seo-data";

// Map template value to its SEO slug for linking
const getTemplateSlug = (value: string): string => {
  const found = TEMPLATE_SEO_DATA.find((t) => t.templateValue === value);
  return found ? found.slug : value;
};

const CATEGORIES = [
  { id: "all", label: `All Templates (${TEMPLATE_OPTIONS.length})` },
  { id: "popular", label: "🔥 Most Popular" },
  { id: "ats", label: "⚡ 100% ATS-Friendly" },
  { id: "tech", label: "💻 Tech & IT" },
  { id: "executive", label: "👔 Executive" },
  { id: "two-column", label: "📑 Two-Column" },
];

export default function TemplatesPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredTemplates = useMemo(() => {
    if (activeCategory === "all") return TEMPLATE_OPTIONS;
    if (activeCategory === "popular")
      return TEMPLATE_OPTIONS.filter((t) => t.badge === "Popular" || t.badge === "New");
    if (activeCategory === "ats")
      return TEMPLATE_OPTIONS.filter(
        (t) =>
          t.value === "paris" ||
          t.value === "amsterdam" ||
          t.value === "passaic" ||
          t.value === "general_ats" ||
          t.value === "athens" ||
          t.value === "lincoln_park" ||
          t.value === "rk_11" ||
          t.value === "rk_12" ||
          t.value === "rk_13"
      );
    if (activeCategory === "tech")
      return TEMPLATE_OPTIONS.filter(
        (t) =>
          t.value === "lincoln_park" ||
          t.value === "helsinki" ||
          t.value === "chicago" ||
          t.value === "cleanblue" ||
          t.value === "general_ats" ||
          t.value === "rk_05" ||
          t.value === "rk_09" ||
          t.value === "rk_11" ||
          t.value === "rk_12"
      );
    if (activeCategory === "executive")
      return TEMPLATE_OPTIONS.filter(
        (t) =>
          t.value === "london" ||
          t.value === "taxes" ||
          t.value === "corporate" ||
          t.value === "stockholm" ||
          t.value === "new_york" ||
          t.value === "rk_03" ||
          t.value === "rk_09" ||
          t.value === "rk_11" ||
          t.value === "rk_13"
      );
    if (activeCategory === "two-column")
      return TEMPLATE_OPTIONS.filter(
        (t) =>
          t.value === "cleanblue" ||
          t.value === "brussels" ||
          t.value === "stockholm" ||
          t.value === "griffin" ||
          t.value === "tokio" ||
          t.value === "rk_01" ||
          t.value === "rk_02" ||
          t.value === "rk_03" ||
          t.value === "rk_04" ||
          t.value === "rk_05" ||
          t.value === "rk_06" ||
          t.value === "rk_07" ||
          t.value === "rk_08" ||
          t.value === "rk_09" ||
          t.value === "rk_10" ||
          t.value === "rk_11" ||
          t.value === "rk_13"
      );
    return TEMPLATE_OPTIONS;
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-slate-50 text-landing-dark flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        {/* Hero Section */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-landing-blue text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>{TEMPLATE_OPTIONS.length} Free ATS-Optimized Designs</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6">
            Free Resume Templates Built for{" "}
            <span className="text-landing-blue">Every ATS</span>
          </h1>

          <p className="text-slate-600 text-lg sm:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            Choose clean resume formats with readable sections, standard headings, and PDF or Word DOCX export.
          </p>

          {/* Value Props Pills */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-700 font-medium">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              ATS-Safe Structure
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
              <Zap className="w-4 h-4 text-amber-500" />
              1-Click AI Tailoring
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
              <Download className="w-4 h-4 text-blue-500" />
              PDF & DOCX Export
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
              <FileCheck className="w-4 h-4 text-purple-500" />
              LinkedIn & Indeed Ready
            </div>
          </div>
        </section>

        {/* Category Filters */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 mb-10">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start sm:justify-center">
            <Filter className="w-4 h-4 text-slate-400 mr-2 flex-shrink-0" />
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                  activeCategory === cat.id
                    ? "bg-landing-blue text-white shadow-md shadow-blue-500/20"
                    : "bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </section>

        {/* Templates Grid */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 mb-20">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8"
          >
            <AnimatePresence>
              {filteredTemplates.map((tpl) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  key={tpl.value}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-landing-blue/40 transition-all duration-300 group flex flex-col"
                >
                  {/* Template Image Preview — links to detail page */}
                  <Link href={`/templates/${getTemplateSlug(tpl.value)}`} className="block">
                    <div className="relative aspect-[3/4] bg-slate-100 overflow-hidden">
                      <Image
                        src={tpl.image}
                        alt={`${tpl.label} resume template preview`}
                        fill
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />

                      {/* Badge */}
                      {tpl.badge && (
                        <div
                          className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase shadow-md ${
                            tpl.badge === "Popular"
                              ? "bg-landing-blue text-white"
                              : "bg-emerald-500 text-white"
                          }`}
                        >
                          {tpl.badge}
                        </div>
                      )}

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                        <span className="bg-white text-slate-900 font-semibold px-5 py-2.5 rounded-xl shadow-lg flex items-center gap-2">
                          View Template
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>

                  {/* Card Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <Link href={`/templates/${getTemplateSlug(tpl.value)}`}>
                        <h3 className="font-bold text-lg text-slate-900 group-hover:text-landing-blue transition-colors">
                          {tpl.label}
                        </h3>
                      </Link>
                      <p className="text-slate-500 text-xs mt-1 line-clamp-2 leading-relaxed">
                        {tpl.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-emerald-600 font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        ATS-Optimized
                      </span>
                      <Link
                        href={`/templates/${getTemplateSlug(tpl.value)}`}
                        className="text-landing-blue font-semibold hover:underline flex items-center gap-1"
                      >
                        View Details →
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        <div className="max-w-3xl mx-auto px-6 sm:px-10 mb-12">
          <AdSlot placement="templates" />
        </div>

        {/* SEO Informational Guide Section */}
        <section className="max-w-4xl mx-auto px-6 sm:px-10 py-12 bg-white rounded-3xl border border-slate-200 shadow-sm mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
            Why Choose ResumeKraft Resume Templates?
          </h2>

          <div className="space-y-6 text-slate-600 text-sm leading-relaxed">
            <p>
              Many employers use Applicant Tracking Systems (ATS) to parse resumes before a recruiter reviews them. Clean structure, standard headings, and relevant keywords help your resume stay readable by both software and humans.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 pt-4">
              <div className="p-5 rounded-2xl bg-blue-50/50 border border-blue-100">
                <h4 className="font-semibold text-slate-900 mb-2">⚡ Single-Column & Clear Parsing</h4>
                <p className="text-xs text-slate-600">
                  Standard headings and machine-readable typography prevent text fragmentation in legacy enterprise software.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-purple-50/50 border border-purple-100">
                <h4 className="font-semibold text-slate-900 mb-2">🎯 Keyword Density Optimization</h4>
                <p className="text-xs text-slate-600">
                  Format tailored to display technical competencies, tools, and certifications prominently for ATS algorithm matching.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
