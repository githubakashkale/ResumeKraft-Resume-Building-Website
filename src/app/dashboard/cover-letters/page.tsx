"use client";

import { FileEdit, Copy, Calendar, Loader2, Sparkles } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useUser } from "@/components/AuthContext";
import { getAiCreditCost } from "@/lib/ai/credit-costs";

type CoverLetterRow = {
  id: string;
  company_name: string | null;
  job_title: string;
  cover_letter: string;
  created_at: string;
};

type ResumeRow = { id: string; title: string };

export default function CoverLettersPage() {
  const { user, refreshProfile } = useUser();
  const [coverLetters, setCoverLetters] = useState<CoverLetterRow[]>([]);
  const [resumes, setResumes] = useState<ResumeRow[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [draft, setDraft] = useState("");
  const [form, setForm] = useState({
    resumeId: "",
    jobTitle: "",
    companyName: "",
    jobDescription: "",
    extraNotes: "",
  });
  const creditCost = getAiCreditCost("cover_letter");

  const loadCoverLetters = useCallback(async () => {
    if (!user) return;
    const supabase = createClient();
    const { data, error } = await supabase
      .from("tailored_resumes")
      .select("id, company_name, job_title, cover_letter, created_at")
      .eq("user_id", user.id)
      .not("cover_letter", "is", null)
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(error.message);
      return;
    }
    setCoverLetters((data ?? []) as CoverLetterRow[]);
  }, [user]);

  useEffect(() => {
    if (!user) return;
    void loadCoverLetters();
    const loadResumes = async () => {
      const supabase = createClient();
      const { data } = await supabase
        .from("resumes")
        .select("id, title")
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false });
      setResumes((data as ResumeRow[]) ?? []);
    };
    void loadResumes();
  }, [user, loadCoverLetters]);

  const copyCoverLetter = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setMessage("Copied to clipboard.");
  };

  const generate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/cover-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeId: form.resumeId || undefined,
          jobTitle: form.jobTitle,
          companyName: form.companyName,
          jobDescription: form.jobDescription,
          extraNotes: form.extraNotes || undefined,
          save: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setDraft(data.coverLetter as string);
      await refreshProfile();
      await loadCoverLetters();
      setMessage(`Cover letter generated (${data.creditCost ?? creditCost} credit). Edit below, then copy.`);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Generation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 flex items-center gap-3">
          <FileEdit className="w-7 h-7 text-amber-500" />
          Cover Letters
        </h1>
        <p className="text-slate-500 mt-1">
          Generate from a resume + job description ({creditCost} AI credit · Weekly/Monthly Pro), or review letters
          saved from Tailor Resume.
        </p>
      </div>

      <form onSubmit={generate} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h2 className="font-semibold text-slate-900 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-500" />
          Generate cover letter
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block text-sm">
            <span className="font-medium text-slate-700">Resume</span>
            <select
              required
              value={form.resumeId}
              onChange={(e) => setForm({ ...form, resumeId: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
            >
              <option value="">Select a saved resume</option>
              {resumes.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="font-medium text-slate-700">Job title</span>
            <input
              required
              value={form.jobTitle}
              onChange={(e) => setForm({ ...form, jobTitle: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
            />
          </label>
          <label className="block text-sm">
            <span className="font-medium text-slate-700">Company</span>
            <input
              value={form.companyName}
              onChange={(e) => setForm({ ...form, companyName: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
            />
          </label>
        </div>
        <label className="block text-sm">
          <span className="font-medium text-slate-700">Job description</span>
          <textarea
            required
            value={form.jobDescription}
            onChange={(e) => setForm({ ...form, jobDescription: e.target.value })}
            rows={5}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
          />
        </label>
        <label className="block text-sm">
          <span className="font-medium text-slate-700">Extra notes (optional)</span>
          <textarea
            value={form.extraNotes}
            onChange={(e) => setForm({ ...form, extraNotes: e.target.value })}
            rows={2}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          Generate
        </button>
      </form>

      {draft && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">Editable draft</h2>
            <button
              type="button"
              onClick={() => copyCoverLetter(draft)}
              className="text-sm text-brand font-medium inline-flex items-center gap-1"
            >
              <Copy className="w-3.5 h-3.5" /> Copy
            </button>
          </div>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={12}
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
          />
        </div>
      )}

      {message && (
        <div className="rounded-xl border border-brand/20 bg-brand-light px-4 py-3 text-sm text-brand-dark">
          {message}
        </div>
      )}

      {coverLetters.length === 0 && !draft ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500 text-sm">
          No saved cover letters yet. Generate one above or use Tailor Resume.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {coverLetters.map((cl) => (
            <div
              key={cl.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg hover:border-brand/20 transition-all group"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-slate-900">
                    {cl.company_name || "Company not specified"}
                  </h3>
                  <p className="text-sm text-slate-500">{cl.job_title}</p>
                </div>
                <button
                  onClick={() => {
                    setDraft(cl.cover_letter);
                    void copyCoverLetter(cl.cover_letter);
                  }}
                  className="flex items-center gap-1.5 text-xs text-brand opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Open
                </button>
              </div>
              <p className="text-slate-500 text-sm line-clamp-3 mb-3">{cl.cover_letter}</p>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Calendar className="w-3 h-3" />
                {new Date(cl.created_at).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
