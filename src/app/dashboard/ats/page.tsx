"use client";

import { useEffect, useState } from "react";
import { FileSearch, Loader2, AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useUser } from "@/components/AuthContext";
import { getAiCreditCost } from "@/lib/ai/credit-costs";
import Link from "next/link";

type ResumeRow = { id: string; title: string };

type Analysis = {
  overall_score?: number;
  score_explanation?: string;
  structure_checks?: { item: string; status: string; detail: string }[];
  section_completeness?: { section: string; present: boolean; note: string }[];
  keyword_match?: {
    matched: string[];
    missing_critical: string[];
    missing_nice_to_have: string[];
  };
  formatting_warnings?: string[];
  readability_suggestions?: string[];
  missing_information?: string[];
  recommendations?: {
    id: string;
    priority: string;
    title: string;
    detail: string;
    suggested_change: string;
  }[];
};

export default function AtsAnalyzePage() {
  const { user, refreshProfile } = useUser();
  const [resumes, setResumes] = useState<ResumeRow[]>([]);
  const [resumeId, setResumeId] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [disclaimer, setDisclaimer] = useState("");
  const creditCost = getAiCreditCost("ats_analyze");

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
  }, [user]);

  const runAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setAnalysis(null);
    try {
      const res = await fetch("/api/ats-analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeId: resumeId || undefined,
          resumeText: resumeText || undefined,
          jobTitle: jobTitle || undefined,
          jobDescription: jobDescription || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Analysis failed");
      setAnalysis(data.analysis as Analysis);
      setDisclaimer(data.disclaimer || "");
      await refreshProfile();
      setMessage(`Analysis complete. ${data.creditCost ?? creditCost} AI credit used.`);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Analysis failed");
    } finally {
      setLoading(false);
    }
  };

  const statusIcon = (status: string) => {
    if (status === "pass") return <CheckCircle2 className="w-4 h-4 text-green-600" />;
    if (status === "fail") return <XCircle className="w-4 h-4 text-red-500" />;
    return <AlertTriangle className="w-4 h-4 text-amber-500" />;
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 flex items-center gap-3">
          <FileSearch className="w-7 h-7 text-brand" />
          ATS Resume Analyzer
        </h1>
        <p className="text-slate-500 mt-1">
          Structure, keywords, and actionable recommendations. Cost: {creditCost} AI credit.
          Requires Starter or Pro.{" "}
          <Link href="/tools/ats-resume-checker" className="text-brand font-medium hover:underline">
            Free heuristic checker
          </Link>
        </p>
      </div>

      <form onSubmit={runAnalysis} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block text-sm">
            <span className="font-medium text-slate-700">Saved resume</span>
            <select
              value={resumeId}
              onChange={(e) => setResumeId(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
            >
              <option value="">Paste text instead</option>
              {resumes.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="font-medium text-slate-700">Target job title (optional)</span>
            <input
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              placeholder="e.g. Backend Engineer"
            />
          </label>
        </div>

        {!resumeId && (
          <label className="block text-sm">
            <span className="font-medium text-slate-700">Resume text</span>
            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              rows={8}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              placeholder="Paste your resume text…"
              required={!resumeId}
            />
          </label>
        )}

        <label className="block text-sm">
          <span className="font-medium text-slate-700">Job description (optional)</span>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            rows={6}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
            placeholder="Paste JD for keyword comparison…"
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileSearch className="w-4 h-4" />}
          Analyze resume
        </button>
      </form>

      {message && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          {message}
        </div>
      )}

      {analysis && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-end gap-3 mb-2">
              <span className="text-4xl font-bold text-slate-900">{analysis.overall_score ?? "—"}</span>
              <span className="text-sm text-slate-500 mb-1">/ 100 estimated match</span>
            </div>
            <p className="text-sm text-slate-600">{analysis.score_explanation || disclaimer}</p>
            {disclaimer && (
              <p className="mt-3 text-xs text-amber-700 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">
                {disclaimer}
              </p>
            )}
          </div>

          {analysis.structure_checks && analysis.structure_checks.length > 0 && (
            <Section title="Structure checks">
              <ul className="space-y-2">
                {analysis.structure_checks.map((c, i) => (
                  <li key={i} className="flex gap-2 text-sm text-slate-700">
                    {statusIcon(c.status)}
                    <span>
                      <strong>{c.item}:</strong> {c.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {analysis.keyword_match && (
            <Section title="Keywords">
              <KeywordGroup label="Matched" items={analysis.keyword_match.matched} tone="green" />
              <KeywordGroup label="Missing critical" items={analysis.keyword_match.missing_critical} tone="red" />
              <KeywordGroup
                label="Nice to have"
                items={analysis.keyword_match.missing_nice_to_have}
                tone="amber"
              />
            </Section>
          )}

          {analysis.recommendations && analysis.recommendations.length > 0 && (
            <Section title="Recommendations">
              <ul className="space-y-3">
                {analysis.recommendations.map((r) => (
                  <li key={r.id} className="rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                        {r.priority}
                      </span>
                      <span className="font-semibold text-slate-900">{r.title}</span>
                    </div>
                    <p className="text-slate-600">{r.detail}</p>
                    {r.suggested_change && (
                      <p className="mt-2 text-slate-800">
                        <span className="font-medium">Suggested: </span>
                        {r.suggested_change}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {(analysis.formatting_warnings?.length ||
            analysis.readability_suggestions?.length ||
            analysis.missing_information?.length) && (
            <Section title="Warnings & readability">
              <BulletList items={analysis.formatting_warnings} />
              <BulletList items={analysis.readability_suggestions} />
              <BulletList items={analysis.missing_information} />
            </Section>
          )}
        </div>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
      <h2 className="font-semibold text-slate-900">{title}</h2>
      {children}
    </div>
  );
}

function KeywordGroup({
  label,
  items,
  tone,
}: {
  label: string;
  items?: string[];
  tone: "green" | "red" | "amber";
}) {
  if (!items?.length) return null;
  const colors = {
    green: "bg-green-50 text-green-800 border-green-100",
    red: "bg-red-50 text-red-800 border-red-100",
    amber: "bg-amber-50 text-amber-800 border-amber-100",
  };
  return (
    <div className="mb-3">
      <p className="text-xs font-semibold text-slate-500 mb-1.5">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {items.map((k) => (
          <span key={k} className={`text-xs px-2 py-1 rounded-lg border ${colors[tone]}`}>
            {k}
          </span>
        ))}
      </div>
    </div>
  );
}

function BulletList({ items }: { items?: string[] }) {
  if (!items?.length) return null;
  return (
    <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1 mb-2">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
