"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Upload,
  PenLine,
  Bot,
  CheckCircle2,
  LayoutGrid,
  AlignLeft,
  Columns2,
  UserRound,
  Shield,
  FileText,
  Download,
  Zap,
  Star,
} from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { TEMPLATE_OPTIONS } from "@/lib/template-config";
import { TEMPLATE_SEO_DATA } from "@/lib/template-seo-data";
import type { ResumeTemplate } from "@/types/resume";

const CATEGORY_FILTERS = [
  { id: "all", label: "All Templates", icon: LayoutGrid },
  { id: "simple", label: "Simple", icon: AlignLeft },
  { id: "two-column", label: "Two Column", icon: Columns2 },
  { id: "with-photo", label: "With Photo", icon: UserRound },
  { id: "ats", label: "ATS Friendly", icon: Shield },
];

const METHODS = [
  {
    id: "upload",
    icon: Upload,
    emoji: "📄",
    title: "Upload Resume",
    description:
      "Upload your existing resume (PDF/DOCX) and automatically extract all information with AI.",
    cta: "Upload Resume",
    color: "bg-emerald-600",
    hoverBorder: "hover:border-emerald-300",
  },
  {
    id: "scratch",
    icon: PenLine,
    emoji: "✏️",
    title: "Create From Scratch",
    description:
      "Build your resume manually using our professional resume editor with live preview.",
    cta: "Start Building",
    color: "bg-blue-600",
    hoverBorder: "hover:border-blue-300",
  },
  {
    id: "ai",
    icon: Bot,
    emoji: "🤖",
    title: "Create With AI",
    description:
      "Tell AI about your experience and target job — get a fully formatted, ATS-optimized resume.",
    cta: "Create With AI",
    color: "bg-violet-600",
    hoverBorder: "hover:border-violet-300",
  },
];

// Map template values to SEO slugs for linking
const getTemplateSlug = (value: string): string => {
  const found = TEMPLATE_SEO_DATA.find((t) => t.templateValue === value);
  return found ? found.slug : value;
};

export default function CreatePage() {
  const router = useRouter();
  const [selectedTemplate, setSelectedTemplate] =
    useState<ResumeTemplate>("athens");
  const [step, setStep] = useState<1 | 2>(1);
  const [activeFilter, setActiveFilter] = useState("all");
  const [hoveredTemplate, setHoveredTemplate] = useState<string | null>(null);

  const filteredTemplates = useMemo(() => {
    if (activeFilter === "all") return TEMPLATE_OPTIONS;
    if (activeFilter === "simple")
      return TEMPLATE_OPTIONS.filter(
        (t) =>
          t.value === "paris" ||
          t.value === "amsterdam" ||
          t.value === "prague" ||
          t.value === "vienna" ||
          t.value === "santiago" ||
          t.value === "shanghai" ||
          t.value === "rk_12" ||
          t.value === "rk_13"
      );
    if (activeFilter === "two-column")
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
    if (activeFilter === "with-photo")
      return TEMPLATE_OPTIONS.filter(
        (t) =>
          t.value === "professional_man" ||
          t.value === "tokio" ||
          t.value === "griffin" ||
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
          t.value === "rk_12" ||
          t.value === "rk_13"
      );
    if (activeFilter === "ats")
      return TEMPLATE_OPTIONS.filter(
        (t) =>
          t.value === "general_ats" ||
          t.value === "passaic" ||
          t.value === "athens" ||
          t.value === "paris" ||
          t.value === "lincoln_park" ||
          t.value === "amsterdam" ||
          t.value === "rk_11" ||
          t.value === "rk_12" ||
          t.value === "rk_13"
      );
    return TEMPLATE_OPTIONS;
  }, [activeFilter]);

  const handleMethodSelect = (methodId: string) => {
    switch (methodId) {
      case "upload":
        router.push(
          `/dashboard/resumes/upload?template=${selectedTemplate}`
        );
        break;
      case "scratch":
        router.push(
          `/dashboard/resumes/create?template=${selectedTemplate}`
        );
        break;
      case "ai":
        router.push(
          `/dashboard/resumes/ai?template=${selectedTemplate}`
        );
        break;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-landing-dark flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              /* ── STEP 1: Choose Template ─────────────────── */
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Hero */}
                <div className="text-center mb-12">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-6">
                    <Sparkles className="w-4 h-4" />
                    <span>Free • No Sign-Up Required</span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-5">
                    Create Your{" "}
                    <span className="text-blue-600">
                      Professional Resume
                    </span>
                  </h1>

                  <p className="text-slate-600 text-lg sm:text-xl max-w-2xl mx-auto mb-8">
                    Pick a template, then choose to upload, build from
                    scratch, or let AI create your resume. All templates are
                    100% ATS-optimized.
                  </p>

                  {/* Value Props */}
                  <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-700 font-medium">
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      {TEMPLATE_OPTIONS.length}+ Free Templates
                    </div>
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
                      <Zap className="w-4 h-4 text-amber-500" />
                      AI-Powered
                    </div>
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
                      <Download className="w-4 h-4 text-blue-500" />
                      PDF & DOCX Export
                    </div>
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
                      <Star className="w-4 h-4 text-purple-500" />
                      No Sign-Up Needed
                    </div>
                  </div>
                </div>

                {/* Category Filters */}
                <div className="flex items-center gap-2 flex-wrap justify-center mb-10">
                  {CATEGORY_FILTERS.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setActiveFilter(cat.id)}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                          activeFilter === cat.id
                            ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                            : "bg-white text-slate-600 border border-slate-200 hover:border-blue-200 hover:text-blue-700"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                {/* Template Grid */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFilter}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6"
                  >
                    {filteredTemplates.map((tpl, idx) => {
                      const isSelected =
                        selectedTemplate === tpl.value;
                      const isHovered =
                        hoveredTemplate === tpl.value;
                      return (
                        <motion.div
                          key={tpl.value}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: idx * 0.03,
                            duration: 0.3,
                          }}
                          onMouseEnter={() =>
                            setHoveredTemplate(tpl.value)
                          }
                          onMouseLeave={() =>
                            setHoveredTemplate(null)
                          }
                          className="group relative"
                        >
                          <div
                            className={`relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 border-2 ${
                              isSelected
                                ? "ring-2 ring-blue-500 ring-offset-2 shadow-xl border-blue-500"
                                : "border-slate-200 hover:shadow-xl hover:border-blue-300"
                            }`}
                            onClick={() => {
                              setSelectedTemplate(
                                tpl.value as ResumeTemplate
                              );
                              setStep(2);
                            }}
                          >
                            <div className="relative aspect-[3/4] bg-slate-100 overflow-hidden">
                              <Image
                                src={tpl.image}
                                alt={`${tpl.label} resume template`}
                                fill
                                className={`object-cover object-top transition-transform duration-500 ${
                                  isHovered
                                    ? "scale-105"
                                    : "scale-100"
                                }`}
                                sizes="(max-width: 640px) 50vw, 25vw"
                              />

                              {/* Hover CTA */}
                              <div
                                className={`absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent flex flex-col items-center justify-end pb-6 transition-opacity duration-300 ${
                                  isHovered || isSelected
                                    ? "opacity-100"
                                    : "opacity-0"
                                }`}
                              >
                                <span className="flex items-center gap-2 bg-white text-slate-900 font-bold px-5 py-2.5 rounded-xl text-sm shadow-xl">
                                  Select Template
                                  <ArrowRight className="w-4 h-4" />
                                </span>
                              </div>

                              {/* Badge */}
                              {tpl.badge && (
                                <div
                                  className={`absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md ${
                                    tpl.badge === "Popular"
                                      ? "bg-blue-600 text-white"
                                      : "bg-emerald-500 text-white"
                                  }`}
                                >
                                  {tpl.badge}
                                </div>
                              )}

                              {isSelected && (
                                <div className="absolute top-3 right-3 w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
                                  <CheckCircle2 className="w-4 h-4 text-white" />
                                </div>
                              )}
                            </div>

                            {/* Footer */}
                            <div
                              className={`px-4 py-3 border-t transition-colors ${
                                isSelected
                                  ? "bg-blue-50 border-blue-200"
                                  : "bg-white border-slate-100"
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-semibold text-sm text-slate-900">
                                  {tpl.label}
                                </span>
                                <Link
                                  href={`/templates/${getTemplateSlug(tpl.value)}`}
                                  onClick={(e) =>
                                    e.stopPropagation()
                                  }
                                  className="text-xs text-blue-600 hover:underline"
                                >
                                  Details
                                </Link>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>

                {/* Sticky Bottom Bar */}
                <div className="mt-12 flex items-center justify-between gap-4 p-5 bg-white rounded-2xl border border-slate-200 shadow-lg sticky bottom-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-medium">
                        Selected template
                      </p>
                      <p className="text-slate-900 font-semibold capitalize">
                        {TEMPLATE_OPTIONS.find(
                          (t) => t.value === selectedTemplate
                        )?.label ?? selectedTemplate}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setStep(2)}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-3 rounded-xl transition-all shadow-md shadow-blue-500/20 hover:-translate-y-0.5"
                  >
                    Continue
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ) : (
              /* ── STEP 2: Choose Method ─────────────────── */
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.3 }}
                className="max-w-4xl mx-auto space-y-8"
              >
                <div>
                  <button
                    onClick={() => setStep(1)}
                    className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 transition-colors mb-6"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to templates
                  </button>

                  <div className="text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
                      How would you like to{" "}
                      <span className="text-blue-600">
                        get started?
                      </span>
                    </h2>
                    <p className="text-slate-500 text-lg">
                      You selected{" "}
                      <span className="text-blue-600 font-semibold capitalize">
                        {TEMPLATE_OPTIONS.find(
                          (t) => t.value === selectedTemplate
                        )?.label ?? selectedTemplate}
                      </span>
                      . Now choose how to fill it.
                    </p>
                  </div>
                </div>

                {/* Method Cards */}
                <div className="grid md:grid-cols-3 gap-6">
                  {METHODS.map((method, index) => (
                    <motion.div
                      key={method.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: index * 0.1,
                        duration: 0.4,
                      }}
                    >
                      <button
                        onClick={() =>
                          handleMethodSelect(method.id)
                        }
                        className={`group relative w-full text-left bg-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 border border-slate-200 hover:shadow-xl ${method.hoverBorder}`}
                      >
                        <div
                          className={`w-14 h-14 rounded-2xl ${method.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-105 transition-transform`}
                        >
                          <method.icon className="w-7 h-7 text-white" />
                        </div>

                        <div className="absolute top-6 right-6 text-2xl opacity-50 group-hover:opacity-100 transition-opacity">
                          {method.emoji}
                        </div>

                        <h3 className="font-bold text-xl text-slate-900 mb-3">
                          {method.title}
                        </h3>
                        <p className="text-slate-500 text-sm leading-relaxed mb-8">
                          {method.description}
                        </p>

                        <div
                          className={`inline-flex items-center gap-2 ${method.color} text-white font-semibold px-6 py-3 rounded-xl text-sm transition-all group-hover:shadow-md`}
                        >
                          {method.cta}
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </button>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* SEO Content Section */}
        <section className="max-w-4xl mx-auto px-6 sm:px-10 mt-20">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              How to Create a Resume Online with ResumeKraft
            </h2>
            <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
              <p>
                ResumeKraft makes resume creation effortless for job seekers worldwide. Whether you&apos;re a fresh graduate, an experienced professional at a top tech company, or a senior executive targeting leadership roles — our AI-powered builder has you covered.
              </p>
              <div className="grid sm:grid-cols-3 gap-4 pt-4">
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
                  <h4 className="font-semibold text-slate-900 mb-2 text-sm">
                    📄 Upload & Edit
                  </h4>
                  <p className="text-xs">
                    Upload your existing PDF or DOCX resume. Our AI extracts all content and reformats it into your chosen template.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
                  <h4 className="font-semibold text-slate-900 mb-2 text-sm">
                    ✏️ Build Manually
                  </h4>
                  <p className="text-xs">
                    Use our professional editor with live preview. Fill in sections step by step with real-time formatting.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-violet-50 border border-violet-100">
                  <h4 className="font-semibold text-slate-900 mb-2 text-sm">
                    🤖 AI Generation
                  </h4>
                  <p className="text-xs">
                    Tell our Gemini AI about your experience and target role. Get a complete, job-tailored resume in seconds.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
