"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info, Sparkles } from "lucide-react";
import { FREE_TOOL_ICONS, type FreeToolClientData } from "@/lib/free-tools";

const stopWords = new Set([
  "and",
  "the",
  "for",
  "with",
  "from",
  "that",
  "this",
  "you",
  "your",
  "are",
  "will",
  "have",
  "has",
  "using",
  "into",
  "our",
  "their",
  "they",
  "job",
  "role",
  "work",
  "team",
  "experience",
]);

function tokenize(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, " ")
    .split(/\s+/)
    .map((word) => word.trim())
    .filter((word) => word.length > 2 && !stopWords.has(word));
}

function uniqueTopTerms(text: string, limit = 16) {
  const counts = new Map<string, number>();
  tokenize(text).forEach((word) => counts.set(word, (counts.get(word) ?? 0) + 1));
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([word]) => word);
}

function countMatches(text: string, terms: string[]) {
  const haystack = text.toLowerCase();
  return terms.filter((term) => haystack.includes(term.toLowerCase())).length;
}

function buildResult(tool: FreeToolClientData, primary: string, secondary: string) {
  const text = primary.trim();
  const jd = secondary.trim();
  const lower = text.toLowerCase();
  const sections = ["summary", "experience", "skills", "education", "projects"];
  const foundSections = sections.filter((section) => lower.includes(section));
  const actionVerbs = [
    "built",
    "created",
    "improved",
    "reduced",
    "increased",
    "led",
    "managed",
    "launched",
    "designed",
    "implemented",
    "optimized",
    "automated",
  ];
  const verbCount = countMatches(lower, actionVerbs);
  const metricCount = (text.match(/\b\d+[\d,.]*(%|k|m|x|\+)?\b/gi) ?? []).length;
  const jdTerms = uniqueTopTerms(jd, 18);
  const resumeTerms = uniqueTopTerms(text, 18);
  const matchedTerms = jd ? jdTerms.filter((term) => lower.includes(term)) : [];
  const missingTerms = jd ? jdTerms.filter((term) => !lower.includes(term)).slice(0, 8) : [];

  if (tool.slug === "interview-question-generator") {
    const focusTerms = uniqueTopTerms(`${primary} ${secondary}`, 8);
    return {
      score: null,
      title: "Generated interview prompts",
      summary: "Use these as a starting point and tailor them to the exact company and role.",
      bullets: [
        `Walk me through a project where you used ${focusTerms[0] ?? "your core skill"}. What tradeoffs did you make?`,
        `Describe a time you improved a process, metric, or user outcome. How did you measure success?`,
        `What would you do in the first 30 days if hired for this role?`,
        `Which requirement in this role is your strongest match, and what evidence proves it?`,
        `Tell me about a technical or stakeholder challenge you handled end to end.`,
      ],
      chips: focusTerms,
    };
  }

  if (tool.slug === "linkedin-profile-reviewer") {
    const score = Math.min(
      100,
      30 +
        (lower.includes("about") ? 15 : 0) +
        (lower.includes("headline") ? 10 : 0) +
        Math.min(20, metricCount * 5) +
        Math.min(15, verbCount * 3) +
        (text.length > 700 ? 10 : 0)
    );
    return {
      score,
      title: "LinkedIn review snapshot",
      summary:
        "Your profile should make role, specialization, evidence, and contact intent clear within the first scan.",
      bullets: [
        lower.includes("headline")
          ? "Headline context found. Make sure it states target role and strongest specialization."
          : "Add a sharp headline with target role, domain, and 1-2 core skills.",
        lower.includes("about")
          ? "About section found. Keep the first two lines outcome-led."
          : "Add an About section with role focus, proof, and the kinds of opportunities you want.",
        metricCount > 0
          ? "Metrics detected. Keep measurable outcomes visible in experience."
          : "Add numbers where honest: users, revenue, time saved, speed, volume, or scope.",
        verbCount > 2
          ? "Action language looks active."
          : "Use more action verbs like built, improved, automated, led, launched, and optimized.",
      ],
      chips: resumeTerms.slice(0, 8),
    };
  }

  const baseScore = Math.min(
    100,
    25 +
      foundSections.length * 8 +
      Math.min(16, verbCount * 3) +
      Math.min(18, metricCount * 4) +
      (text.length > 900 ? 12 : text.length > 450 ? 7 : 0) +
      (jd ? Math.min(21, matchedTerms.length * 3) : 0)
  );

  if (tool.slug === "resume-keyword-analyzer") {
    return {
      score: jd ? Math.round((matchedTerms.length / Math.max(jdTerms.length, 1)) * 100) : baseScore,
      title: "Keyword match snapshot",
      summary: jd
        ? "This compares visible job-description terms against your resume text. Add only keywords you can support truthfully."
        : "Paste a job description too for a stronger keyword gap report.",
      bullets: [
        `${matchedTerms.length} target terms found in your resume.`,
        missingTerms.length
          ? `Review missing terms: ${missingTerms.join(", ")}.`
          : "No major missing terms found from the pasted job description.",
        "Avoid keyword stuffing. Put relevant terms inside real achievements or skills.",
      ],
      chips: jd ? missingTerms : resumeTerms.slice(0, 8),
    };
  }

  return {
    score: baseScore,
    title: tool.slug === "ats-resume-checker" ? "ATS readiness snapshot" : "Resume score snapshot",
    summary:
      "This lightweight check is a practical first pass. For best results, review the final resume manually before applying.",
    bullets: [
      `${foundSections.length}/5 core sections detected: ${foundSections.join(", ") || "none detected"}.`,
      metricCount > 0
        ? `${metricCount} measurable detail${metricCount === 1 ? "" : "s"} detected.`
        : "Add measurable outcomes where you can do so honestly.",
      verbCount > 2
        ? "Action verbs are present across the resume."
        : "Add stronger action verbs to make achievements easier to scan.",
      missingTerms.length
        ? `Target-role gaps to review: ${missingTerms.join(", ")}.`
        : "Paste a target job description to check role-specific keyword gaps.",
    ],
    chips: missingTerms.length ? missingTerms : resumeTerms.slice(0, 8),
  };
}

export function ToolPageClient({ tool }: { tool: FreeToolClientData }) {
  const [primary, setPrimary] = useState("");
  const [secondary, setSecondary] = useState("");
  const Icon = FREE_TOOL_ICONS[tool.slug];
  const result = useMemo(
    () => (primary.trim() ? buildResult(tool, primary, secondary) : null),
    [primary, secondary, tool]
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-5 flex items-center gap-3">
          <div className={`flex h-11 w-11 items-center justify-center rounded-lg border ${tool.accent}`}>
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Free Tool
            </p>
            <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
              {tool.title}
            </h1>
          </div>
        </div>
        <p className="mb-7 text-sm leading-relaxed text-slate-600">
          {tool.description}
        </p>

        <label htmlFor="primary-input" className="mb-2 block text-sm font-semibold text-slate-800">
          {tool.primaryInputLabel}
        </label>
        <textarea
          id="primary-input"
          value={primary}
          onChange={(event) => setPrimary(event.target.value)}
          placeholder={tool.primaryPlaceholder}
          rows={10}
          className="w-full resize-none rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-landing-blue focus:ring-4 focus:ring-landing-blue/10"
        />

        {tool.secondaryInputLabel && (
          <div className="mt-5">
            <label htmlFor="secondary-input" className="mb-2 block text-sm font-semibold text-slate-800">
              {tool.secondaryInputLabel}
            </label>
            <textarea
              id="secondary-input"
              value={secondary}
              onChange={(event) => setSecondary(event.target.value)}
              placeholder={tool.secondaryPlaceholder}
              rows={7}
              className="w-full resize-none rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-landing-blue focus:ring-4 focus:ring-landing-blue/10"
            />
          </div>
        )}

        <div className="mt-5 flex gap-2 rounded-lg border border-blue-100 bg-blue-50 p-4 text-sm leading-relaxed text-blue-800">
          <Info className="mt-0.5 h-4 w-4 flex-shrink-0" />
          <p>
            This tool runs a browser-side heuristic check for quick feedback. Do
            not paste sensitive information you do not want analyzed.
          </p>
        </div>
      </section>

      <aside className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        {result ? (
          <div>
            {typeof result.score === "number" && (
              <div className="mb-6 flex items-center gap-5">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border-8 border-landing-blue-light text-2xl font-bold text-landing-blue">
                  {result.score}
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                    Snapshot Score
                  </p>
                  <h2 className="mt-1 text-xl font-semibold text-slate-900">
                    {result.title}
                  </h2>
                </div>
              </div>
            )}
            {typeof result.score !== "number" && (
              <h2 className="mb-3 text-xl font-semibold text-slate-900">
                {result.title}
              </h2>
            )}
            <p className="mb-5 text-sm leading-relaxed text-slate-600">
              {result.summary}
            </p>
            <div className="space-y-3">
              {result.bullets.map((bullet) => (
                <div key={bullet} className="flex gap-2 text-sm leading-relaxed text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>
            {result.chips.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {result.chips.map((chip) => (
                  <span key={chip} className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                    {chip}
                  </span>
                ))}
              </div>
            )}
            <Link
              href="/dashboard/resumes/new"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-landing-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-landing-blue-hover"
            >
              Build Resume in ResumeKraft
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
            <Sparkles className="mb-4 h-10 w-10 text-landing-blue" />
            <h2 className="text-xl font-semibold text-slate-900">
              Paste content to see feedback
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
              Results will appear here as soon as you add enough text to review.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
