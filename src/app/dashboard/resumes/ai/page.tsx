"use client";

import { Suspense, useEffect, useMemo, useState, type ComponentType } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  Bot,
  CheckCircle2,
  FilePlus2,
  Loader2,
  PenLine,
  Settings2,
  Sparkles,
  Target,
} from "lucide-react";
import type { ResumeMode, ResumeSection, ResumeTemplate } from "@/types/resume";
import type { ResumeEditorDraft } from "@/types/resume-editor";
import { DEFAULT_CUSTOMIZATION } from "@/types/resume-editor";
import { getTemplateEntry } from "@/lib/template-registry";
import { normalizePrefilledResume } from "@/lib/resume-defaults";
import { useDownloadGate } from "@/components/DownloadGate";

const DRAFT_KEY = "resumekraft-editor-draft";

type AiResumeAction = "create" | "rewrite" | "skills";

type AiCreateResponse = {
  title: string;
  resume: ResumeSection;
  changeSummary: string[];
  keywordUpdates: {
    added: string[];
    matched: string[];
    missing: string[];
  };
  creditsRemaining?: number;
  creditsLimit?: number;
  reason?: string;
};

const actionOptions: {
  id: AiResumeAction;
  label: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
}[] = [
  {
    id: "create",
    label: "Create draft",
    description: "Build a new editable resume from the job and your notes.",
    icon: FilePlus2,
  },
  {
    id: "rewrite",
    label: "Update resume",
    description: "Rewrite the current draft for this job description.",
    icon: PenLine,
  },
  {
    id: "skills",
    label: "Skills only",
    description: "Keep the resume intact and tune the skills section.",
    icon: Settings2,
  },
];

const modeOptions: {
  id: ResumeMode;
  label: string;
}[] = [
  { id: "product", label: "Product" },
  { id: "it_services", label: "IT Services" },
  { id: "startup", label: "Startup" },
  { id: "fresher", label: "Fresher" },
  { id: "government", label: "Govt / PSU" },
];

function hasResumeContent(resume: ResumeSection | undefined): resume is ResumeSection {
  if (!resume) return false;
  const skillCount =
    (resume.skills?.technical?.length ?? 0) +
    (resume.skills?.tools?.length ?? 0) +
    (resume.skills?.soft?.length ?? 0);

  return Boolean(
    resume.personal_info?.name?.trim() ||
      resume.personal_info?.email?.trim() ||
      resume.personal_info?.phone?.trim() ||
      resume.personal_info?.jobTitle?.trim() ||
      resume.summary?.trim() ||
      resume.experience?.some(
        (entry) =>
          entry.title?.trim() ||
          entry.company?.trim() ||
          entry.bullets?.some((bullet) => bullet.trim())
      ) ||
      resume.education?.some((entry) => entry.degree?.trim() || entry.institution?.trim()) ||
      resume.projects?.some((project) => project.name?.trim() || project.description?.trim()) ||
      skillCount > 0
  );
}

function readDraft(): ResumeEditorDraft | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ResumeEditorDraft;
    return {
      ...parsed,
      data: normalizePrefilledResume(parsed.data),
    };
  } catch {
    return null;
  }
}

function getResumeLabel(draft: ResumeEditorDraft | null) {
  const data = draft?.data;
  const name = data?.personal_info?.name?.trim();
  const role = data?.personal_info?.jobTitle?.trim();
  if (name && role) return `${name} - ${role}`;
  if (name) return name;
  if (role) return role;
  return draft?.title || "Current draft";
}

function AiResumePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { showUpgradeModal } = useDownloadGate();
  const requestedTemplate = searchParams.get("template") as ResumeTemplate | null;
  const [currentDraft, setCurrentDraft] = useState<ResumeEditorDraft | null>(null);
  const [action, setAction] = useState<AiResumeAction>("create");
  const [mode, setMode] = useState<ResumeMode>("product");
  const [jobDescription, setJobDescription] = useState("");
  const [candidateNotes, setCandidateNotes] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiCreateResponse | null>(null);

  const hasCurrentResume = useMemo(
    () => hasResumeContent(currentDraft?.data),
    [currentDraft]
  );

  const template = requestedTemplate || currentDraft?.template || "athens";

  useEffect(() => {
    const draft = readDraft();
    setCurrentDraft(draft);
    if (hasResumeContent(draft?.data)) {
      setAction("rewrite");
    }
  }, []);

  const handleGenerate = async () => {
    const trimmedJob = jobDescription.trim();
    if (!trimmedJob) {
      setMessage("Paste a job description first.");
      return;
    }

    if ((action === "rewrite" || action === "skills") && !hasCurrentResume) {
      setMessage("Add or import a current resume before using this update mode.");
      return;
    }

    setLoading(true);
    setMessage("");
    setResult(null);

    try {
      const response = await fetch("/api/resumes/ai-create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          mode,
          jobDescription: trimmedJob,
          candidateNotes,
          currentResume: hasCurrentResume ? currentDraft?.data : undefined,
        }),
      });

      const data = (await response.json().catch(() => null)) as AiCreateResponse & {
        error?: string;
      };

      if (!response.ok) {
        if (response.status === 403 || data?.reason === "limit_reached" || data?.reason === "no_active_plan") {
          showUpgradeModal(data?.error || "You have reached your AI creation limit. Please upgrade your plan.");
        }
        throw new Error(data?.error || "AI resume creation failed.");
      }

      const normalizedResume = normalizePrefilledResume(data.resume);
      const entry = getTemplateEntry(template);
      const nextDraft: ResumeEditorDraft = {
        title: data.title || "AI Resume Draft",
        template,
        data: normalizedResume,
        customization:
          currentDraft?.template === template && currentDraft.customization
            ? currentDraft.customization
            : { ...DEFAULT_CUSTOMIZATION, accentColor: entry.defaultAccent },
        rawResumeText: candidateNotes || currentDraft?.rawResumeText,
        resumeSource: "ai",
        updatedAt: new Date().toISOString(),
      };

      localStorage.setItem(DRAFT_KEY, JSON.stringify(nextDraft));
      setCurrentDraft(nextDraft);
      setResult(data);
      setMessage(
        typeof data.creditsRemaining === "number"
          ? `AI draft ready. ${data.creditsRemaining} of ${data.creditsLimit ?? 0} AI credits remaining.`
          : "AI draft ready."
      );
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "AI resume creation failed.");
    } finally {
      setLoading(false);
    }
  };

  const openEditor = () => {
    router.push("/dashboard/resumes/create");
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/dashboard/resumes/new"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>
        <div className="inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
          <Sparkles className="h-4 w-4" />
          AI resume builder
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Bot className="h-6 w-6" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Create with AI
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Paste a job description, then generate a new draft or update your current resume for that role.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">
                What should AI do?
              </label>
              <div className="grid gap-3 sm:grid-cols-3">
                {actionOptions.map((option) => {
                  const Icon = option.icon;
                  const isSelected = action === option.id;
                  const isDisabled = option.id !== "create" && !hasCurrentResume;

                  return (
                    <button
                      key={option.id}
                      type="button"
                      disabled={isDisabled}
                      onClick={() => setAction(option.id)}
                      className={`min-h-[128px] rounded-lg border p-4 text-left transition-all ${
                        isSelected
                          ? "border-blue-500 bg-blue-50 text-blue-900 shadow-sm"
                          : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-slate-50"
                      } ${isDisabled ? "cursor-not-allowed opacity-50" : ""}`}
                    >
                      <Icon className="mb-3 h-5 w-5" />
                      <span className="block text-sm font-bold">{option.label}</span>
                      <span className="mt-1 block text-xs leading-5 text-slate-500">
                        {option.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">
                Target job description
              </label>
              <textarea
                value={jobDescription}
                onChange={(event) => setJobDescription(event.target.value)}
                rows={10}
                className="w-full resize-y rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                placeholder="Paste the full job description here..."
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">
                Candidate notes
              </label>
              <textarea
                value={candidateNotes}
                onChange={(event) => setCandidateNotes(event.target.value)}
                rows={5}
                className="w-full resize-y rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                placeholder="Optional: paste background, achievements, projects, or skills AI should use."
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">
                Resume mode
              </label>
              <div className="flex flex-wrap gap-2">
                {modeOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setMode(option.id)}
                    className={`rounded-lg border px-3 py-2 text-sm font-semibold transition-colors ${
                      mode === option.id
                        ? "border-blue-500 bg-blue-600 text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-slate-900"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {message && (
              <div
                className={`flex items-start gap-2 rounded-lg border px-4 py-3 text-sm ${
                  message.toLowerCase().includes("fail") ||
                  message.toLowerCase().includes("error") ||
                  message.toLowerCase().includes("sign in") ||
                  message.toLowerCase().includes("add or import")
                    ? "border-red-200 bg-red-50 text-red-700"
                    : "border-emerald-200 bg-emerald-50 text-emerald-800"
                }`}
              >
                {message.toLowerCase().includes("fail") ||
                message.toLowerCase().includes("error") ||
                message.toLowerCase().includes("sign in") ||
                message.toLowerCase().includes("add or import") ? (
                  <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                ) : (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" />
                )}
                <span>{message}</span>
              </div>
            )}

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => void handleGenerate()}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-blue-600/20 transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
                {loading ? "Generating..." : "Generate resume"}
              </button>
              <button
                type="button"
                onClick={openEditor}
                disabled={!result && !hasCurrentResume}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Open editor
              </button>
            </div>
          </div>
        </section>

        <aside className="space-y-4">
          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <Target className="h-5 w-5 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-900">Current draft</h2>
            </div>
            {hasCurrentResume ? (
              <div className="space-y-3">
                <p className="text-sm font-semibold text-slate-800">
                  {getResumeLabel(currentDraft)}
                </p>
                <p className="text-xs leading-5 text-slate-500">
                  Update modes will use this draft as the source resume.
                </p>
              </div>
            ) : (
              <p className="text-sm leading-6 text-slate-500">
                No filled draft found. Use create mode or import a resume in the editor first.
              </p>
            )}
          </section>

          {result && (
            <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <h2 className="text-sm font-bold text-slate-900">AI changes</h2>
              </div>
              <div className="space-y-4">
                {result.changeSummary.length > 0 && (
                  <ul className="space-y-2 text-sm text-slate-600">
                    {result.changeSummary.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {result.keywordUpdates.missing.length > 0 && (
                  <div className="rounded-lg bg-amber-50 p-3">
                    <p className="text-xs font-bold uppercase tracking-wide text-amber-700">
                      Missing keywords
                    </p>
                    <p className="mt-1 text-xs leading-5 text-amber-800">
                      {result.keywordUpdates.missing.slice(0, 8).join(", ")}
                    </p>
                  </div>
                )}
                <button
                  type="button"
                  onClick={openEditor}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-slate-800"
                >
                  Review in editor
                </button>
              </div>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}

export default function AiResumePageWrapper() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl py-20 text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-pulse rounded-lg bg-blue-100" />
          <p className="text-sm text-slate-500">Loading...</p>
        </div>
      }
    >
      <AiResumePage />
    </Suspense>
  );
}
