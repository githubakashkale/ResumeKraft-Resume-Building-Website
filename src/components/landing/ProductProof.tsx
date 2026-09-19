"use client";

import Link from "next/link";
import {
  BarChart3,
  CheckCircle2,
  FileText,
  LayoutDashboard,
  ListChecks,
  Wand2,
} from "lucide-react";

const panels = [
  {
    icon: Wand2,
    title: "Tailor for one role",
    detail: "Paste a job description and get a focused resume version instead of sending the same file everywhere.",
    rows: ["Target role: Frontend Engineer", "Matched skills: React, TypeScript, APIs", "Missing terms: testing, accessibility"],
  },
  {
    icon: BarChart3,
    title: "Review the score",
    detail: "See what changed: section completeness, keyword coverage, readability, and action-oriented bullets.",
    rows: ["Structure: Strong", "Keyword coverage: Needs review", "Impact bullets: 8 detected"],
  },
  {
    icon: LayoutDashboard,
    title: "Track applications",
    detail: "Keep resume versions, companies, stages, and follow-ups in one workspace.",
    rows: ["Applied: 12", "Interviews: 3", "Follow-ups due: 2"],
  },
];

export function ProductProof() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700">
              <FileText className="h-4 w-4" />
              Product Preview
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-landing-dark sm:text-4xl">
              Put the actual workflow in front of the user.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-landing-gray">
              ResumeKraft has a builder, tailoring flow, scoring feedback,
              exports, and an application dashboard. The landing page should
              show that product depth early.
            </p>
          </div>
          <Link
            href="/dashboard/resumes/new"
            className="inline-flex items-center justify-center rounded-lg bg-landing-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-landing-blue-hover"
          >
            Open Builder
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {panels.map((panel) => (
            <article
              key={panel.title}
              className="rounded-lg border border-landing-border bg-white p-6 shadow-sm"
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-landing-blue-light text-landing-blue">
                  <panel.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-landing-dark">
                  {panel.title}
                </h3>
              </div>
              <p className="mb-5 text-sm leading-relaxed text-landing-gray">
                {panel.detail}
              </p>
              <div className="space-y-2 rounded-lg border border-slate-100 bg-slate-50 p-4">
                {panel.rows.map((row) => (
                  <div key={row} className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-500" />
                    <span>{row}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-800">
          <div className="flex gap-2">
            <ListChecks className="mt-0.5 h-4 w-4 flex-shrink-0" />
            <p>
              Next asset to add: real screenshots exported from the live builder
              and dashboard, with personal information blurred. That will be
              stronger than illustrated mockups or generic AI visuals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
