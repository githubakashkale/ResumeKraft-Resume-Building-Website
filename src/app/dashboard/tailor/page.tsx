"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import {
  Wand2,
  Upload,
  FileText,
  Sparkles,
  Loader2,
  Target,
  CheckCircle2,
  AlertCircle,
  Copy,
  Download,
  Briefcase,
  Building2,
  GraduationCap,
  Rocket,
  Landmark,
  Clock,
} from "lucide-react";
import type { ResumeMode, TailorResponse, ResumeSection, ResumeTemplate } from "@/types/resume";
import { generateResumeDocx } from "@/lib/docx-generator";
import { saveAs } from "file-saver";
import { TEMPLATE_OPTIONS } from "@/lib/template-config";
import Image from "next/image";

type SavedTailorResponse = TailorResponse & { id?: string };

const modes: {
  value: ResumeMode;
  label: string;
  icon: React.ElementType;
  description: string;
  color: string;
}[] = [
  {
    value: "it_services",
    label: "IT Services",
    icon: Building2,
    description: "TCS, Infosys, Wipro, HCL — Process & keyword focused",
    color: "border-blue-500/30 bg-blue-500/10 text-blue-300",
  },
  {
    value: "product",
    label: "Product Company",
    icon: Rocket,
    description: "Google, Flipkart, Razorpay — Impact & metrics focused",
    color: "border-green-500/30 bg-green-500/10 text-green-300",
  },
  {
    value: "startup",
    label: "Startup",
    icon: Sparkles,
    description: "Early-stage, versatility, 0-to-1 building",
    color: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  },
  {
    value: "government",
    label: "Govt / PSU",
    icon: Landmark,
    description: "DRDO, ISRO, PSU banks — Formal & structured",
    color: "border-purple-500/30 bg-purple-500/10 text-purple-300",
  },
  {
    value: "fresher",
    label: "Fresher",
    icon: GraduationCap,
    description: "New graduate — Projects, internships, skills",
    color: "border-pink-500/30 bg-pink-500/10 text-pink-300",
  },
];

const noticePeriods = ["Immediate", "15 days", "30 days", "60 days", "90 days", "90+ days"];


export default function TailorPage() {
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [mode, setMode] = useState<ResumeMode>("product");
  const [noticePeriod, setNoticePeriod] = useState("");
  const [hasGap, setHasGap] = useState(false);
  const [gapDetails, setGapDetails] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SavedTailorResponse | null>(null);
  const [activeTab, setActiveTab] = useState<"resume" | "cover" | "ats">("resume");
  const [uploadMethod, setUploadMethod] = useState<"paste" | "upload">("paste");
  const [message, setMessage] = useState("");
  const [template, setTemplate] = useState<ResumeTemplate>("athens");

  const handleTailor = async () => {
    if (!resumeText.trim() || !jobDescription.trim()) return;
    setLoading(true);

    try {
      const res = await fetch("/api/tailor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeText,
          jobDescription,
          mode,
          noticePeriod,
          hasCareerGap: hasGap,
          gapDetails,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        throw new Error(errorData?.error || "Tailoring failed");
      }

      const data = await res.json();
      setResult(data);
      setActiveTab("resume");
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ["#7c3aed", "#f43f5e", "#8b5cf6"],
      });
      setMessage("Tailored resume saved.");
    } catch (error) {
      console.error("Tailoring error:", error);
      setMessage(error instanceof Error ? error.message : "Tailoring failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/parse-resume", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setResumeText(data.text);
      setUploadMethod("paste"); // Switch to paste view to show extracted text
      setMessage("Resume text extracted.");
    } catch (error) {
      console.error("Upload error:", error);
      setMessage(error instanceof Error ? error.message : "Upload failed.");
    }
  };

  const resumeToText = (resume: ResumeSection) => {
    const lines = [
      "Professional Summary",
      resume.summary,
      "",
      "Experience",
      ...(resume.experience ?? []).flatMap((exp) => [
        `${exp.title} - ${exp.company} (${exp.duration})`,
        ...(exp.bullets ?? []).map((bullet) => `- ${bullet}`),
        "",
      ]),
      "Skills",
      [
        ...(resume.skills?.technical ?? []),
        ...(resume.skills?.tools ?? []),
        ...(resume.skills?.soft ?? []),
      ].join(", "),
    ];

    return lines.filter((line) => line !== undefined).join("\n");
  };

  const copyActiveContent = async () => {
    if (!result) return;
    const text =
      activeTab === "cover"
        ? result.coverLetter
        : activeTab === "ats"
        ? JSON.stringify(result.atsFeedback, null, 2)
        : resumeToText(result.tailoredResume);

    await navigator.clipboard.writeText(text);
    setMessage("Copied to clipboard.");
  };

  const downloadPdf = async () => {
    if (!result) return;
    setMessage("Generating PDF...");

    try {
      const res = await fetch("/api/generate-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tailoredResumeId: result.id,
          data: result.tailoredResume,
          template: template,
        }),
      });

      if (!res.ok) throw new Error("Could not prepare PDF HTML.");
      const html = await res.text();

      // Extract body and styles
      const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
      const styleMatch = html.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
      
      const pdfContent = `
        <div style="font-family: Arial, sans-serif; color: #111827; background: white; font-size: 12px; line-height: 1.45;">
          ${styleMatch ? `<style>${styleMatch[1]}</style>` : ''}
          ${bodyMatch ? bodyMatch[1] : html}
        </div>
      `;

      // Dynamically import html2pdf
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const html2pdf = require("html2pdf.js");

      await html2pdf().set({
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: 'Tailored_Resume.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
      }).from(pdfContent).save();

      setMessage("PDF downloaded successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to generate PDF.");
    }
  };

  const downloadDocx = async () => {
    if (!result?.tailoredResume) return;
    setMessage("Generating Word Document...");
    try {
      const blob = await generateResumeDocx(result.tailoredResume);
      saveAs(blob, "Tailored_Resume.docx");
      setMessage("Word Document downloaded successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to generate DOCX.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-white mb-2 flex items-center gap-3">
          <Wand2 className="w-7 h-7 text-primary-400" />
          Tailor Resume
        </h1>
        <p className="text-surface-400">
          Paste your resume and job description. AI will create a tailored, ATS-optimized version.
        </p>
      </div>

      {message && (
        <div className="rounded-xl border border-primary-500/20 bg-primary-500/10 px-4 py-3 text-sm text-primary-200">
          {message}
        </div>
      )}

      {!result ? (
        /* Input Section */
        <div className="space-y-6">
          {/* Resume Input */}
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary-400" />
                Your Resume
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setUploadMethod("paste")}
                  className={`text-xs px-3 py-1.5 rounded-lg transition-all ${
                    uploadMethod === "paste"
                      ? "bg-primary-600/20 text-primary-300 border border-primary-500/30"
                      : "text-surface-400 hover:text-white"
                  }`}
                >
                  Paste Text
                </button>
                <button
                  onClick={() => setUploadMethod("upload")}
                  className={`text-xs px-3 py-1.5 rounded-lg transition-all ${
                    uploadMethod === "upload"
                      ? "bg-primary-600/20 text-primary-300 border border-primary-500/30"
                      : "text-surface-400 hover:text-white"
                  }`}
                >
                  Upload File
                </button>
              </div>
            </div>

            {uploadMethod === "paste" ? (
              <textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste your entire resume text here. Include all sections — summary, experience, skills, education, projects..."
                rows={10}
                className="w-full bg-surface-900 border border-surface-700 rounded-xl px-4 py-3 text-white placeholder-surface-600 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all resize-none text-sm leading-relaxed"
              />
            ) : (
              <label className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-surface-700 hover:border-primary-500/50 rounded-xl cursor-pointer transition-colors">
                <Upload className="w-8 h-8 text-surface-500 mb-2" />
                <span className="text-sm text-surface-400">
                  Drop PDF or DOCX here, or click to browse
                </span>
                <span className="text-xs text-surface-600 mt-1">
                  Max 5MB • We extract text automatically
                </span>
                <input
                  type="file"
                  accept=".pdf,.docx"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {/* Job Description */}
          <div className="glass rounded-2xl p-6">
            <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-green-400" />
              Job Description
            </h2>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the complete job description from Naukri, LinkedIn, or any portal. Include requirements, responsibilities, and qualifications..."
              rows={8}
              className="w-full bg-surface-900 border border-surface-700 rounded-xl px-4 py-3 text-white placeholder-surface-600 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all resize-none text-sm leading-relaxed"
            />
          </div>

          {/* Mode Selection */}
          <div className="glass rounded-2xl p-6">
            <h2 className="font-semibold text-white mb-4">Resume Mode</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {modes.map((m) => (
                <button
                  key={m.value}
                  onClick={() => setMode(m.value)}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    mode === m.value
                      ? m.color + " scale-[1.02] shadow-lg"
                      : "border-surface-800 hover:border-surface-600 text-surface-400"
                  }`}
                >
                  <m.icon className="w-5 h-5 mb-2" />
                  <div className="font-medium text-sm text-white">{m.label}</div>
                  <div className="text-xs mt-0.5 opacity-70">{m.description}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Template Selection */}
          <div className="glass rounded-2xl p-6">
            <h2 className="font-semibold text-white mb-4">Export Template</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {TEMPLATE_OPTIONS.map((item) => (
                <button
                  key={item.value}
                  onClick={() => setTemplate(item.value)}
                  className={`group rounded-xl border overflow-hidden text-left transition-all ${
                    template === item.value
                      ? "border-primary-500 ring-2 ring-primary-500/30 shadow-lg shadow-primary-500/10 scale-[1.02]"
                      : "border-surface-800 hover:border-surface-600"
                  }`}
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-surface-900">
                    <Image
                      src={item.image}
                      alt={`${item.label} template preview`}
                      fill
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    />
                    {template === item.value && (
                      <div className="absolute inset-0 bg-primary-500/10 flex items-center justify-center">
                        <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center shadow-lg">
                          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <div className={`text-sm font-semibold ${template === item.value ? "text-primary-300" : "text-white"}`}>
                      {item.label}
                    </div>
                    <div className="mt-0.5 text-xs text-surface-500">{item.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Additional Options */}
          <div className="glass rounded-2xl p-6 space-y-4">
            <h2 className="font-semibold text-white">Additional Options</h2>

            {/* Notice Period */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <label className="text-sm text-surface-300 flex items-center gap-2 min-w-[140px]">
                <Clock className="w-4 h-4 text-surface-500" />
                Notice Period
              </label>
              <select
                value={noticePeriod}
                onChange={(e) => setNoticePeriod(e.target.value)}
                className="bg-surface-900 border border-surface-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 appearance-none"
              >
                <option value="">Not specified</option>
                {noticePeriods.map((np) => (
                  <option key={np} value={np}>
                    {np}
                  </option>
                ))}
              </select>
            </div>

            {/* Career Gap */}
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasGap}
                  onChange={(e) => setHasGap(e.target.checked)}
                  className="w-4 h-4 rounded border-surface-600 bg-surface-900 text-primary-500 focus:ring-primary-500/50"
                />
                <span className="text-sm text-surface-300">
                  I have a career gap that needs reframing
                </span>
              </label>
              {hasGap && (
                <textarea
                  value={gapDetails}
                  onChange={(e) => setGapDetails(e.target.value)}
                  placeholder="Briefly describe the gap reason (e.g., 'UPSC preparation for 14 months', 'Maternity break - 1 year', 'Laid off - 6 months, did freelance work')"
                  rows={3}
                  className="w-full bg-surface-900 border border-surface-700 rounded-xl px-4 py-3 text-white placeholder-surface-600 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all resize-none text-sm"
                />
              )}
            </div>
          </div>

          {/* Tailor Button */}
          <button
            onClick={handleTailor}
            disabled={loading || !resumeText.trim() || !jobDescription.trim()}
            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500 disabled:from-surface-700 disabled:to-surface-700 text-white font-semibold py-4 rounded-2xl text-lg transition-all hover:shadow-2xl hover:shadow-primary-500/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                AI is tailoring your resume...
              </>
            ) : (
              <>
                <Wand2 className="w-6 h-6" />
                Tailor My Resume
                <Sparkles className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      ) : (
        /* Results Section */
        <div className="space-y-6">
          {/* ATS Score Banner */}
          <div className="glass rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6">
            <div className="relative w-24 h-24 flex-shrink-0">
              <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  className="fill-none stroke-surface-800"
                  strokeWidth="8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  className="fill-none"
                  stroke={result.atsScore >= 80 ? "#22c55e" : result.atsScore >= 60 ? "#f59e0b" : "#ef4444"}
                  strokeWidth="8"
                  strokeDasharray={`${(result.atsScore / 100) * 251.2} 251.2`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display font-bold text-2xl text-white">
                  {result.atsScore}
                </span>
              </div>
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h2 className="font-display font-bold text-xl text-white mb-1">
                ATS Match Score
              </h2>
              <p className="text-surface-400 text-sm">
                {result.atsScore >= 80
                  ? "Excellent match! Your resume is well-optimized for this role."
                  : result.atsScore >= 60
                  ? "Good match with room for improvement. Check suggestions below."
                  : "Needs work. Follow the suggestions to improve your match rate."}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <button
                onClick={copyActiveContent}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-surface-800 hover:bg-surface-700 text-white text-sm transition-all"
              >
                <Copy className="w-4 h-4" />
                Copy
              </button>
              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  onClick={downloadPdf}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary-600 to-accent-600 text-white text-sm font-medium transition-all hover:shadow-lg hover:shadow-primary-500/20"
                >
                  <Download className="w-4 h-4" />
                  {TEMPLATE_OPTIONS.find((item) => item.value === template)?.label} PDF
                </button>
                <button
                  onClick={downloadDocx}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-medium transition-all hover:shadow-lg hover:shadow-blue-500/20"
                >
                  <Download className="w-4 h-4" />
                  DOCX
                </button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 p-1 glass rounded-xl">
            {[
              { key: "resume" as const, label: "Tailored Resume", icon: FileText },
              { key: "cover" as const, label: "Cover Letter", icon: FileText },
              { key: "ats" as const, label: "ATS Feedback", icon: Target },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.key
                    ? "bg-primary-600/20 text-primary-300 border border-primary-500/20"
                    : "text-surface-400 hover:text-white"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="glass rounded-2xl p-6">
            {activeTab === "resume" && result.tailoredResume && (
              <div className="space-y-6">
                {/* Summary */}
                <div>
                  <h3 className="text-sm font-medium text-primary-400 mb-2 uppercase tracking-wider">
                    Professional Summary
                  </h3>
                  <p className="text-surface-200 leading-relaxed">
                    {result.tailoredResume.summary}
                  </p>
                </div>

                {/* Experience */}
                {result.tailoredResume.experience?.map((exp, i) => (
                  <div key={i}>
                    <h3 className="text-sm font-medium text-primary-400 mb-2 uppercase tracking-wider">
                      {i === 0 ? "Experience" : ""}
                    </h3>
                    <div className="mb-4">
                      <div className="font-semibold text-white">{exp.title}</div>
                      <div className="text-surface-400 text-sm">
                        {exp.company} • {exp.duration}
                      </div>
                      <ul className="mt-2 space-y-1">
                        {exp.bullets.map((b, j) => (
                          <li key={j} className="text-surface-300 text-sm flex gap-2">
                            <span className="text-primary-400 mt-1.5">•</span>
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}

                {/* Skills */}
                {result.tailoredResume.skills && (
                  <div>
                    <h3 className="text-sm font-medium text-primary-400 mb-2 uppercase tracking-wider">
                      Skills
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {[
                        ...result.tailoredResume.skills.technical,
                        ...result.tailoredResume.skills.tools,
                      ].map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-lg bg-surface-800 text-surface-300 text-xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Improvements */}
                {result.improvements && result.improvements.length > 0 && (
                  <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/20">
                    <h4 className="text-sm font-medium text-green-400 mb-2 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      Improvements Made
                    </h4>
                    <ul className="space-y-1">
                      {result.improvements.map((imp, i) => (
                        <li key={i} className="text-surface-300 text-sm flex gap-2">
                          <span className="text-green-400">✓</span>
                          {imp}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {activeTab === "cover" && result.tailoredResume && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-white">Cover Letter</h3>
                  <button
                    onClick={copyActiveContent}
                    className="flex items-center gap-1.5 text-xs text-primary-400 hover:text-primary-300"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </button>
                </div>
                <div className="bg-surface-900/50 rounded-xl p-6 text-surface-300 leading-relaxed whitespace-pre-wrap text-sm">
                  {result.coverLetter || "Cover letter generation requires a paid plan."}
                </div>
              </div>
            )}

            {activeTab === "ats" && result.atsFeedback && (
              <div className="space-y-6">
                {/* Keyword Match */}
                <div>
                  <h3 className="text-sm font-medium text-white mb-3">Keyword Analysis</h3>
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/20">
                      <div className="text-xs text-green-400 font-medium mb-2 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Matched Keywords
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {result.atsFeedback.keyword_match.matched.map((k) => (
                          <span key={k} className="text-xs px-2 py-0.5 rounded bg-green-900/30 text-green-300">
                            {k}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/20">
                      <div className="text-xs text-red-400 font-medium mb-2 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5" />
                        Missing Critical
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {result.atsFeedback.keyword_match.missing_critical.map((k) => (
                          <span key={k} className="text-xs px-2 py-0.5 rounded bg-red-900/30 text-red-300">
                            {k}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20">
                      <div className="text-xs text-amber-400 font-medium mb-2">
                        Nice to Have
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {result.atsFeedback.keyword_match.missing_nice_to_have.map((k) => (
                          <span key={k} className="text-xs px-2 py-0.5 rounded bg-amber-900/30 text-amber-300">
                            {k}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Suggestions */}
                <div>
                  <h3 className="text-sm font-medium text-white mb-3">Suggestions</h3>
                  <ul className="space-y-2">
                    {result.atsFeedback.suggestions.map((s, i) => (
                      <li key={i} className="flex gap-2 text-sm text-surface-300">
                        <span className="text-primary-400 font-mono">{i + 1}.</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col lg:flex-row gap-3">
            <button
              onClick={() => setResult(null)}
              className="flex-1 py-3.5 rounded-xl bg-surface-800 hover:bg-surface-700 text-white font-medium transition-all"
            >
              ← Tailor Another
            </button>
            <div className="flex-[2] grid sm:grid-cols-[1fr_auto_auto] gap-2">
              <select
                value={template}
                onChange={(e) => setTemplate(e.target.value as ResumeTemplate)}
                className="bg-surface-800 text-white border-none rounded-xl px-3 py-3.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 cursor-pointer"
              >
                {TEMPLATE_OPTIONS.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label} Template
                  </option>
                ))}
              </select>
              <button
                onClick={downloadPdf}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-primary-600 to-accent-600 text-white font-medium transition-all hover:shadow-lg hover:shadow-primary-500/20"
              >
                <Download className="w-5 h-5" />
                PDF
              </button>
              <button
                onClick={downloadDocx}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-medium transition-all hover:shadow-lg hover:shadow-blue-500/20"
              >
                <Download className="w-5 h-5" />
                DOCX
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
