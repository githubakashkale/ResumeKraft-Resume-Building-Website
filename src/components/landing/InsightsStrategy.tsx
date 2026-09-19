"use client";

import { BarChart3, FileBarChart, LineChart, Newspaper } from "lucide-react";

const assets = [
  {
    icon: FileBarChart,
    title: "Resume Trends Report",
    description:
      "Quarterly report on top resume mistakes, most improved sections, common keyword gaps, and role-specific patterns.",
  },
  {
    icon: BarChart3,
    title: "ATS Template Benchmark",
    description:
      "A public test log showing how each template parses across standard fields: name, contact, skills, experience, dates, and education.",
  },
  {
    icon: LineChart,
    title: "Career Skills Dashboard",
    description:
      "Interactive dashboards for in-demand skills by role, experience level, and industry, based on anonymized aggregate usage.",
  },
  {
    icon: Newspaper,
    title: "Original Hiring Insights",
    description:
      "Link-worthy content for journalists, colleges, bootcamps, and creators looking for credible career data.",
  },
];

export function InsightsStrategy() {
  return (
    <section className="bg-landing-bg py-20 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="mb-12 max-w-3xl">
          <div className="mb-5 inline-flex items-center rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700">
            Data-Driven Growth
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-landing-dark sm:text-4xl">
            Build authority with original data, not recycled career advice.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-landing-gray">
            The strongest SEO moat for ResumeKraft is original reporting: real
            transformation patterns, anonymized aggregate insights, and clearly
            explained methodology.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {assets.map((asset) => (
            <article
              key={asset.title}
              className="rounded-lg border border-landing-border bg-white p-6 shadow-sm"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                <asset.icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-landing-dark">
                {asset.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-landing-gray">
                {asset.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
