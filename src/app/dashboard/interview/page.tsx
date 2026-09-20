"use client";

import { useEffect, useState } from "react";
import { MessageSquare, Loader2, Copy } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useUser } from "@/components/AuthContext";
import { getAiCreditCost } from "@/lib/ai/credit-costs";

type ResumeRow = { id: string; title: string };

type Prep = {
  role_summary?: string;
  common_questions?: {
    question: string;
    category: string;
    why_asked: string;
    answer_structure: string;
  }[];
  jd_specific_questions?: { question: string; focus: string; answer_structure: string }[];
  resume_based_questions?: { question: string; resume_hook: string; answer_structure: string }[];
  practice_prompts?: { prompt: string; tips: string[] }[];
  disclaimer?: string;
};

const STORAGE_KEY = "resumekraft-interview-prep";

export default function InterviewPrepPage() {
  const { user, refreshProfile } = useUser();
  const [resumes, setResumes] = useState<ResumeRow[]>([]);
  const [resumeId, setResumeId] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [prep, setPrep] = useState<Prep | null>(null);
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, string>>({});
  const creditCost = getAiCreditCost("interview_prep");

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      const supabase = createClient();
      const { data } = await supabase
        .from("resumes")
        .select("id, title")
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false });
      setResumes((data as ResumeRow[]) ?? []);
    };
    void load();

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { prep?: Prep; practiceAnswers?: Record<string, string> };
        if (parsed.prep) setPrep(parsed.prep);
        if (parsed.practiceAnswers) setPracticeAnswers(parsed.practiceAnswers);
      }
    } catch {
      /* ignore */
    }
  }, [user]);

  const persist = (nextPrep: Prep, answers: Record<string, string>) => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ prep: nextPrep, practiceAnswers: answers, savedAt: new Date().toISOString() })
    );
  };

  const generate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/interview-prep", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobTitle,
          companyName: companyName || undefined,
          jobDescription: jobDescription || undefined,
          resumeId: resumeId || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      const next = data.prep as Prep;
      setPrep(next);
      persist(next, practiceAnswers);
      await refreshProfile();
      setMessage(`Interview pack ready. ${data.creditCost ?? creditCost} AI credit used.`);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Generation failed");
    } finally {
      setLoading(false);
    }
  };

  const copyText = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setMessage("Copied to clipboard.");
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 flex items-center gap-3">
          <MessageSquare className="w-7 h-7 text-brand" />
          Interview Preparation
        </h1>
        <p className="text-slate-500 mt-1">
          Role, JD, and resume-based practice questions. Cost: {creditCost} AI credit. Weekly Pro or Monthly Pro
          required. Answers are practice frameworks — not your real experience.
        </p>
      </div>

      <form onSubmit={generate} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block text-sm">
            <span className="font-medium text-slate-700">Job title</span>
            <input
              required
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
            />
          </label>
          <label className="block text-sm">
            <span className="font-medium text-slate-700">Company (optional)</span>
            <input
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
            />
          </label>
        </div>
        <label className="block text-sm">
          <span className="font-medium text-slate-700">Resume (optional)</span>
          <select
            value={resumeId}
            onChange={(e) => setResumeId(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
          >
            <option value="">None</option>
            {resumes.map((r) => (
              <option key={r.id} value={r.id}>
                {r.title}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="font-medium text-slate-700">Job description (optional)</span>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            rows={5}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <MessageSquare className="w-4 h-4" />}
          Generate prep pack
        </button>
      </form>

      {message && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          {message}
        </div>
      )}

      {prep && (
        <div className="space-y-4">
          {prep.role_summary && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h2 className="font-semibold text-slate-900 mb-2">Role focus</h2>
              <p className="text-sm text-slate-600">{prep.role_summary}</p>
              <p className="mt-3 text-xs text-amber-700 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">
                {prep.disclaimer}
              </p>
            </div>
          )}

          <QuestionBlock
            title="Common questions"
            items={(prep.common_questions || []).map((q) => ({
              key: q.question,
              heading: q.question,
              meta: `${q.category} · ${q.why_asked}`,
              structure: q.answer_structure,
            }))}
            practiceAnswers={practiceAnswers}
            setPracticeAnswers={(next) => {
              setPracticeAnswers(next);
              persist(prep, next);
            }}
            onCopy={copyText}
          />

          <QuestionBlock
            title="JD-specific questions"
            items={(prep.jd_specific_questions || []).map((q) => ({
              key: q.question,
              heading: q.question,
              meta: q.focus,
              structure: q.answer_structure,
            }))}
            practiceAnswers={practiceAnswers}
            setPracticeAnswers={(next) => {
              setPracticeAnswers(next);
              persist(prep, next);
            }}
            onCopy={copyText}
          />

          <QuestionBlock
            title="Resume-based questions"
            items={(prep.resume_based_questions || []).map((q) => ({
              key: q.question,
              heading: q.question,
              meta: q.resume_hook,
              structure: q.answer_structure,
            }))}
            practiceAnswers={practiceAnswers}
            setPracticeAnswers={(next) => {
              setPracticeAnswers(next);
              persist(prep, next);
            }}
            onCopy={copyText}
          />
        </div>
      )}
    </div>
  );
}

function QuestionBlock({
  title,
  items,
  practiceAnswers,
  setPracticeAnswers,
  onCopy,
}: {
  title: string;
  items: { key: string; heading: string; meta: string; structure: string }[];
  practiceAnswers: Record<string, string>;
  setPracticeAnswers: (next: Record<string, string>) => void;
  onCopy: (text: string) => void;
}) {
  if (!items.length) return null;
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
      <h2 className="font-semibold text-slate-900">{title}</h2>
      {items.map((item) => (
        <div key={item.key} className="rounded-xl border border-slate-100 bg-slate-50 p-4 space-y-2">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-medium text-slate-900 text-sm">{item.heading}</p>
              <p className="text-xs text-slate-500 mt-1">{item.meta}</p>
            </div>
            <button
              type="button"
              onClick={() => onCopy(item.structure)}
              className="text-slate-400 hover:text-slate-700"
              aria-label="Copy answer structure"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
          <p className="text-sm text-slate-700">
            <span className="font-medium">Answer structure: </span>
            {item.structure}
          </p>
          <textarea
            value={practiceAnswers[item.key] || ""}
            onChange={(e) =>
              setPracticeAnswers({ ...practiceAnswers, [item.key]: e.target.value })
            }
            rows={3}
            placeholder="Practice your answer here (saved locally)…"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white"
          />
        </div>
      ))}
    </div>
  );
}
