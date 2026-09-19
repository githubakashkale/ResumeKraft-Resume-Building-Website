"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FREE_TOOLS } from "@/lib/free-tools";

export function FreeToolsSection() {
  return (
    <section id="tools" className="bg-landing-bg py-20 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="mb-12 max-w-3xl">
          <div className="mb-5 inline-flex items-center rounded-lg border border-blue-100 bg-white px-3 py-2 text-sm font-semibold text-landing-blue">
            Free Career Tools
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-landing-dark sm:text-4xl">
            Add useful entry points before asking users to commit.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-landing-gray">
            Free tools create SEO demand, let users experience value quickly,
            and give ResumeKraft a reason to be bookmarked beyond one resume
            download.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {FREE_TOOLS.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="group flex min-h-[260px] flex-col rounded-lg border border-landing-border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-landing-blue/40 hover:shadow-lg"
            >
              <div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-lg border ${tool.accent}`}>
                <tool.icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-landing-dark">
                {tool.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-landing-gray">
                {tool.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-landing-blue">
                Try tool
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
