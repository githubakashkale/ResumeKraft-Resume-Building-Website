"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Loader2,
  X,
} from "lucide-react";
import type { ResumeEditorDraft } from "@/types/resume-editor";
import { DEFAULT_CUSTOMIZATION } from "@/types/resume-editor";
import { normalizePrefilledResume } from "@/lib/resume-defaults";
import { getTemplateEntry } from "@/lib/template-registry";
import type { ResumeTemplate, ResumeSection } from "@/types/resume";

const DRAFT_KEY = "resumekraft-editor-draft";
const REFINE_KEY = "resumekraft-ai-refine";
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const ACCEPTED_EXTENSIONS = [".pdf", ".docx"];

type UploadPhase = "idle" | "uploading" | "extracting" | "analyzing" | "success" | "error";

const phases: { key: UploadPhase; label: string; percent: number }[] = [
  { key: "uploading", label: "Uploading...", percent: 30 },
  { key: "extracting", label: "Extracting Resume Data...", percent: 60 },
  { key: "analyzing", label: "Analyzing Content...", percent: 90 },
  { key: "success", label: "Complete", percent: 100 },
];

export default function UploadResumePageWrapper() {
  return (
    <Suspense fallback={
      <div className="max-w-3xl mx-auto py-20 text-center">
        <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 animate-pulse mx-auto mb-4" />
        <p className="text-surface-400 text-sm">Loading...</p>
      </div>
    }>
      <UploadResumePage />
    </Suspense>
  );
}

function UploadResumePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const template = (searchParams.get("template") ?? "athens") as ResumeTemplate;

  const [phase, setPhase] = useState<UploadPhase>("idle");
  const [progress, setProgress] = useState(0);
  const [fileName, setFileName] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const redirectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) clearTimeout(redirectTimerRef.current);
    };
  }, []);

  const saveDraftAndRedirect = useCallback(
    (structuredData: ResumeSection, rawText: string, resumeSource: "upload_pdf" | "upload_docx") => {
      const entry = getTemplateEntry(template);
      const draft: ResumeEditorDraft = {
        title: "My Resume",
        template,
        data: normalizePrefilledResume(structuredData),
        customization: {
          ...DEFAULT_CUSTOMIZATION,
          accentColor: entry.defaultAccent,
        },
        rawResumeText: rawText,
        resumeSource,
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));

      // Queue refinement for the editor rather than starting it on this page.
      // Browser navigation can cancel an in-flight fetch, which made the old
      // handoff intermittent. The editor starts this request immediately after
      // it mounts and can safely show its progress there.
      localStorage.setItem(
        REFINE_KEY,
        JSON.stringify({
          status: "pending",
          rawText,
          parsedData: structuredData,
          baseData: normalizePrefilledResume(structuredData),
          createdAt: new Date().toISOString(),
        })
      );

      // Auto-redirect after 2.5 seconds
      redirectTimerRef.current = setTimeout(() => {
        router.push("/dashboard/resumes/create");
      }, 2500);
    },
    [template, router]
  );

  const processFile = useCallback(
    async (file: File) => {
      // Validate file type
      const ext = "." + file.name.split(".").pop()?.toLowerCase();
      if (
        !ACCEPTED_TYPES.includes(file.type) &&
        !ACCEPTED_EXTENSIONS.includes(ext)
      ) {
        setPhase("error");
        setErrorMsg("Unsupported file type. Please upload a PDF or DOCX file.");
        return;
      }

      // Validate file size
      if (file.size > MAX_FILE_SIZE) {
        setPhase("error");
        setErrorMsg("File is too large. Please upload a file under 5MB.");
        return;
      }

      setFileName(file.name);
      setPhase("uploading");
      setProgress(5);
      setErrorMsg("");

      // Smooth progress animation during upload & processing
      let currentProgress = 5;
      const progressInterval = setInterval(() => {
        currentProgress += Math.random() * 3 + 0.5;
        // Cap at 85% — the last 15% is only set after we get the response
        if (currentProgress > 85) currentProgress = 85;
        setProgress(currentProgress);
      }, 400);

      try {
        // Phase 1: Uploading
        setPhase("uploading");
        setProgress(15);

        const formData = new FormData();
        formData.append("file", file);

        // Phase 2: Extracting (switch phase when fetch starts)
        setPhase("extracting");
        setProgress(25);

        const res = await fetch("/api/parse-resume", {
          method: "POST",
          body: formData,
        });

        clearInterval(progressInterval);

        const json = await res.json();

        if (!res.ok) {
          throw new Error(json.error || "Failed to parse resume.");
        }

        // Phase 3: Analyzing
        setPhase("analyzing");
        setProgress(90);
        await new Promise((r) => setTimeout(r, 600));

        // Log for debugging
        console.log("[Upload] API response:", {
          hasData: json.hasData,
          personalName: json.structuredData?.personal_info?.name,
          experienceCount: json.structuredData?.experience?.length,
        });

        setProgress(100);

        if (!json.hasData) {
          // The parser completed but could not recover enough structured content.
          setPhase("error");
          setErrorMsg(
            "We couldn't find enough information in your resume. Please check that the file contains readable text and is not a scanned image."
          );
          return;
        }

        // Success — save draft and redirect
        setPhase("success");
        saveDraftAndRedirect(
          json.structuredData,
          json.text,
          ext === ".docx" ? "upload_docx" : "upload_pdf"
        );
      } catch (err) {
        clearInterval(progressInterval);
        setPhase("error");
        setErrorMsg(
          err instanceof Error ? err.message : "Something went wrong."
        );
      }
    },
    [saveDraftAndRedirect]
  );

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const reset = () => {
    setPhase("idle");
    setProgress(0);
    setFileName("");
    setErrorMsg("");
    if (redirectTimerRef.current) clearTimeout(redirectTimerRef.current);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.push("/dashboard/resumes/new")}
          className="w-10 h-10 rounded-xl glass flex items-center justify-center text-surface-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-white flex items-center gap-3">
            <Upload className="w-7 h-7 text-cyan-400" />
            Upload Resume
          </h1>
          <p className="text-surface-400 mt-1">
            Upload your existing resume to auto-fill the builder.
          </p>
        </div>
      </div>

      {/* Main Upload Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-[2rem] p-8 sm:p-12 relative overflow-hidden"
      >
        {/* Background decoration */}
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-cyan-500/5 rounded-full blur-[100px]" />

        <AnimatePresence mode="wait">
          {/* IDLE — Drop Zone */}
          {phase === "idle" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current?.click()}
                className={`flex flex-col items-center justify-center py-20 px-8 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300 ${
                  isDragging
                    ? "border-cyan-400 bg-cyan-500/5 scale-[1.02]"
                    : "border-surface-700 hover:border-cyan-500/40 hover:bg-white/[0.02]"
                }`}
              >
                <motion.div
                  animate={{ y: isDragging ? -8 : 0 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center mb-6"
                >
                  <Upload
                    className={`w-10 h-10 transition-colors ${
                      isDragging ? "text-cyan-300" : "text-cyan-400/70"
                    }`}
                  />
                </motion.div>

                <h2 className="text-xl font-bold text-white mb-2">
                  Drag and drop your resume here
                </h2>
                <p className="text-surface-500 mb-6">or</p>

                <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold px-8 py-3 rounded-xl shadow-lg shadow-cyan-500/20 hover:shadow-xl hover:shadow-cyan-500/30 transition-all">
                  Upload from device
                </div>

                <p className="text-surface-500 text-sm mt-6">
                  Files we can read:{" "}
                  <span className="text-cyan-400/80">PDF, DOCX</span>
                </p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx"
                onChange={handleFileSelect}
                className="hidden"
              />
            </motion.div>
          )}

          {/* PROCESSING — Progress */}
          {(phase === "uploading" ||
            phase === "extracting" ||
            phase === "analyzing") && (
            <motion.div
              key="processing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="py-16 px-4"
            >
              {/* File info */}
              <div className="flex items-center justify-center gap-3 mb-10">
                <div className="w-10 h-10 rounded-xl bg-surface-800 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-cyan-400" />
                </div>
                <span className="text-white font-medium text-sm truncate max-w-[240px]">
                  {fileName}
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full max-w-md mx-auto mb-10">
                <div className="flex justify-between text-xs text-surface-400 mb-2">
                  <span>Processing</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="w-full h-2.5 bg-surface-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                </div>
              </div>

              {/* Status steps */}
              <div className="space-y-4 max-w-sm mx-auto">
                {phases.slice(0, -1).map((p) => {
                  const currentIndex = phases.findIndex(
                    (pp) => pp.key === phase
                  );
                  const pIndex = phases.findIndex((pp) => pp.key === p.key);
                  const isActive = pIndex === currentIndex;
                  const isComplete = pIndex < currentIndex;

                  return (
                    <div
                      key={p.key}
                      className="flex items-center gap-3"
                    >
                      {isComplete ? (
                        <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                      ) : isActive ? (
                        <Loader2 className="w-5 h-5 text-cyan-400 animate-spin flex-shrink-0" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border border-surface-700 flex-shrink-0" />
                      )}
                      <span
                        className={`text-sm font-medium transition-colors ${
                          isActive
                            ? "text-white"
                            : isComplete
                            ? "text-green-300"
                            : "text-surface-600"
                        }`}
                      >
                        {p.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* SUCCESS */}
          {phase === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="py-16 px-4 text-center"
            >
              {/* Animated checkmark */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 15,
                  delay: 0.1,
                }}
                className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400/20 to-emerald-500/20 flex items-center justify-center mx-auto mb-8 border border-green-500/20"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
                >
                  <CheckCircle2 className="w-12 h-12 text-green-400" />
                </motion.div>
              </motion.div>

              {/* Success messages */}
              <div className="space-y-3 mb-8">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-center justify-center gap-2 text-green-300"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-sm font-medium">
                    Resume uploaded successfully
                  </span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex items-center justify-center gap-2 text-green-300"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-sm font-medium">
                    Information extracted successfully
                  </span>
                </motion.div>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-surface-400 text-sm mb-8"
              >
                Redirecting to builder in a moment...
              </motion.p>

              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                onClick={() => {
                  if (redirectTimerRef.current)
                    clearTimeout(redirectTimerRef.current);
                  router.push("/dashboard/resumes/create");
                }}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-green-500/20 hover:shadow-xl hover:shadow-green-500/30 transition-all"
              >
                Start Editing
                <FileText className="w-5 h-5" />
              </motion.button>
            </motion.div>
          )}

          {/* ERROR */}
          {phase === "error" && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="py-16 px-4 text-center"
            >
              <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-6 border border-red-500/20">
                <AlertCircle className="w-10 h-10 text-red-400" />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">
                Upload Failed
              </h2>
              <p className="text-red-300 text-sm mb-8 max-w-sm mx-auto">
                {errorMsg}
              </p>
              <button
                onClick={reset}
                className="inline-flex items-center gap-2 bg-surface-800 text-white font-semibold px-6 py-3 rounded-xl hover:bg-surface-700 transition-all border border-surface-700"
              >
                <X className="w-4 h-4" />
                Try Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Bottom info */}
      {phase === "idle" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-center gap-6 text-xs text-surface-500"
        >
          <span className="flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5" />
            Max 5MB
          </span>
          <span>•</span>
          <span>Your data is processed securely</span>
          <span>•</span>
          <span className="text-cyan-400/80">
            Template: {template.replace("_", " ")}
          </span>
        </motion.div>
      )}
    </div>
  );
}
