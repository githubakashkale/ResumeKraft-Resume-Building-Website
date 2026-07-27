"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  PenLine,
  Bot,
  ArrowRight,
  ArrowLeft,
  FileText,
  CheckCircle2,
  LayoutGrid,
  AlignLeft,
  Columns2,
  UserRound,
  Shield,
} from "lucide-react";
import Image from "next/image";
import type { ResumeTemplate } from "@/types/resume";
import type { ResumeEditorDraft } from "@/types/resume-editor";
import { DEFAULT_CUSTOMIZATION } from "@/types/resume-editor";
import { createEmptyResumeData } from "@/lib/resume-defaults";
import { getTemplateEntry, filterTemplates, type TemplateFilter } from "@/lib/template-registry";
import { TEMPLATE_OPTIONS } from "@/lib/template-config";

const DRAFT_KEY = "resumekraft-editor-draft";

const CATEGORY_FILTERS: { id: TemplateFilter | "all"; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "all", label: "All Templates", icon: LayoutGrid },
  { id: "free", label: "Simple", icon: AlignLeft },
  { id: "two_column", label: "Two Column", icon: Columns2 },
  { id: "with_photo", label: "With Photo", icon: UserRound },
  { id: "ats", label: "ATS Friendly", icon: Shield },
];

const methods = [
  {
    id: "upload",
    icon: Upload,
    emoji: "📄",
    title: "Upload Resume",
    description: "Upload your existing resume and automatically extract all information.",
    cta: "Upload Resume",
    color: "bg-brand",
    borderHover: "hover:border-brand/30",
  },
  {
    id: "scratch",
    icon: PenLine,
    emoji: "✏️",
    title: "Create From Scratch",
    description: "Build your resume manually using our professional resume builder.",
    cta: "Start Building",
    color: "bg-blue-600",
    borderHover: "hover:border-blue-400/30",
  },
  {
    id: "ai",
    icon: Bot,
    emoji: "🤖",
    title: "Create With AI",
    description: "Generate an ATS-friendly resume using AI and job-specific tailoring.",
    cta: "Create With AI",
    color: "bg-blue-700",
    borderHover: "hover:border-blue-500/30",
  },
] as const;

export default function NewResumePage() {
  const router = useRouter();
  const [template, setTemplate] = useState<ResumeTemplate>("athens");
  const [step, setStep] = useState<1 | 2>(1);
  const [activeFilter, setActiveFilter] = useState<TemplateFilter | "all">("all");
  const [hoveredTemplate, setHoveredTemplate] = useState<string | null>(null);

  // Filter templates based on active category
  const filteredTemplates =
    activeFilter === "all"
      ? TEMPLATE_OPTIONS
      : filterTemplates(activeFilter as TemplateFilter).map((e) =>
          TEMPLATE_OPTIONS.find((t) => t.value === e.value)!
        ).filter(Boolean);

  const saveDraftWithTemplate = (tmpl: ResumeTemplate) => {
    const entry = getTemplateEntry(tmpl);
    const draft: ResumeEditorDraft = {
      title: "My Resume",
      template: tmpl,
      data: createEmptyResumeData(),
      customization: { ...DEFAULT_CUSTOMIZATION, accentColor: entry.defaultAccent },
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  };

  const handleMethodSelect = (methodId: string) => {
    switch (methodId) {
      case "upload":
        saveDraftWithTemplate(template);
        router.push(`/dashboard/resumes/upload?template=${template}`);
        break;
      case "scratch":
        saveDraftWithTemplate(template);
        router.push("/dashboard/resumes/create");
        break;
      case "ai":
        router.push(`/dashboard/resumes/ai?template=${template}`);
        break;
    }
  };

  const handleSelectTemplate = (tmpl: ResumeTemplate) => {
    setTemplate(tmpl);
    setStep(2);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <AnimatePresence mode="wait">
        {step === 1 ? (
          /* ── STEP 1: Choose Template ─────────────────────────── */
          <motion.div
            key="step1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Hero heading */}
            <div className="text-center mb-10">
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
                className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight"
              >
                Choose your{" "}
                <span className="text-brand">resume template</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-slate-500 text-lg max-w-xl mx-auto"
              >
                Pick a template that matches your style. You can customise
                colours, fonts and layout after choosing.
              </motion.p>
            </div>

            {/* Category filter tabs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="flex items-center gap-2 flex-wrap justify-center mb-10"
            >
              {CATEGORY_FILTERS.map((cat) => {
                const Icon = cat.icon;
                const isActive = activeFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveFilter(cat.id)}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 border ${
                      isActive
                        ? "bg-brand text-white border-brand shadow-md shadow-brand/20"
                        : "bg-white text-slate-500 border-slate-200 hover:border-brand/30 hover:text-slate-900"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {cat.label}
                  </button>
                );
              })}
            </motion.div>

            {/* Template grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-6"
              >
                {filteredTemplates.map((tmpl, idx) => {
                  const isSelected = template === tmpl.value;
                  const isHovered = hoveredTemplate === tmpl.value;
                  return (
                    <motion.div
                      key={tmpl.value}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.04, duration: 0.35 }}
                      onMouseEnter={() => setHoveredTemplate(tmpl.value)}
                      onMouseLeave={() => setHoveredTemplate(null)}
                      className="group relative"
                    >
                      <div
                        className={`relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 border ${
                          isSelected
                            ? "ring-2 ring-brand ring-offset-2 ring-offset-slate-50 shadow-xl shadow-brand/10 border-brand"
                            : "border-slate-200 hover:shadow-xl hover:shadow-slate-200/50 hover:border-slate-300"
                        }`}
                        onClick={() => handleSelectTemplate(tmpl.value as ResumeTemplate)}
                      >
                        {/* Template image */}
                        <div className="relative aspect-[3/4] bg-slate-100 overflow-hidden">
                          <Image
                            src={tmpl.image}
                            alt={tmpl.label}
                            fill
                            className={`object-cover object-top transition-transform duration-500 ${isHovered ? "scale-105" : "scale-100"}`}
                            sizes="(max-width: 640px) 50vw, 33vw"
                          />

                          {/* Hover overlay with CTA */}
                          <div
                            className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col items-center justify-end pb-8 transition-all duration-300 ${
                              isHovered || isSelected ? "opacity-100" : "opacity-0"
                            }`}
                          >
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.97 }}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSelectTemplate(tmpl.value as ResumeTemplate);
                              }}
                              className="flex items-center gap-2 bg-white text-gray-900 font-bold px-6 py-3 rounded-full text-sm shadow-xl hover:bg-brand-light transition-colors"
                            >
                              Use Template
                              <ArrowRight className="w-4 h-4" />
                            </motion.button>
                          </div>

                          {/* Selected badge */}
                          {isSelected && (
                            <div className="absolute top-3 right-3 w-8 h-8 bg-brand rounded-full flex items-center justify-center shadow-lg">
                              <CheckCircle2 className="w-5 h-5 text-white" />
                            </div>
                          )}

                          {/* Label badge (Popular / New) */}
                          {tmpl.badge && (
                            <div className="absolute top-3 left-3 bg-brand text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                              {tmpl.badge}
                            </div>
                          )}
                        </div>

                        {/* Card footer */}
                        <div
                          className={`px-4 py-3 transition-colors duration-200 ${
                            isSelected
                              ? "bg-brand-light border-t border-brand/20"
                              : "bg-white border-t border-slate-100 group-hover:bg-slate-50"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={`font-semibold text-sm ${
                                isSelected ? "text-brand-dark" : "text-slate-900"
                              }`}
                            >
                              {tmpl.label}
                            </span>
                            <span className="text-slate-400 text-xs">
                              {tmpl.description.split(" ").slice(0, 2).join(" ")}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            {/* Bottom sticky CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-12 flex items-center justify-between gap-4 p-5 bg-white rounded-2xl border border-slate-200 shadow-lg sticky bottom-6"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center">
                  <FileText className="w-5 h-5 text-brand" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Selected template</p>
                  <p className="text-slate-900 font-semibold capitalize">
                    {TEMPLATE_OPTIONS.find((t) => t.value === template)?.label ?? template}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setStep(2)}
                className="flex items-center gap-2 bg-brand hover:bg-brand-hover text-white font-semibold px-7 py-3 rounded-xl transition-all shadow-md shadow-brand/20 hover:-translate-y-0.5"
              >
                Continue
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        ) : (
          /* ── STEP 2: Choose Method ───────────────────────────── */
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            {/* Header */}
            <div>
              <button
                onClick={() => setStep(1)}
                className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 transition-colors mb-6"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to templates
              </button>
              <div className="text-center">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
                  How would you like to{" "}
                  <span className="text-brand">get started?</span>
                </h1>
                <p className="text-slate-500 text-lg">
                  You selected{" "}
                  <span className="text-brand font-semibold capitalize">
                    {TEMPLATE_OPTIONS.find((t) => t.value === template)?.label ?? template}
                  </span>
                  . Now choose how to fill it.
                </p>
              </div>
            </div>

            {/* Method cards */}
            <div className="grid md:grid-cols-3 gap-6">
              {methods.map((method, index) => (
                <motion.div
                  key={method.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <button
                    onClick={() => handleMethodSelect(method.id)}
                    className={`group relative w-full text-left bg-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 border border-slate-200 hover:shadow-xl hover:shadow-brand/5 ${method.borderHover}`}
                  >
                    {/* Icon */}
                    <div
                      className={`w-14 h-14 rounded-2xl ${method.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-105 group-hover:rotate-2 transition-all duration-300`}
                    >
                      <method.icon className="w-7 h-7 text-white" />
                    </div>

                    {/* Emoji badge */}
                    <div className="absolute top-6 right-6 text-2xl opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                      {method.emoji}
                    </div>

                    <h3 className="font-display font-bold text-xl text-slate-900 mb-3">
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
  );
}
