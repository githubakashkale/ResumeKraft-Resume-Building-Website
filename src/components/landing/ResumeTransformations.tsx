"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";

const examples = [
  {
    role: "Software Engineer",
    before: "Worked on APIs and fixed bugs for internal tools.",
    after:
      "Built and maintained Node.js APIs for internal operations tools, reducing manual status checks by adding automated validation and error reporting.",
    change: "Adds role context, technical keywords, and a business outcome.",
  },
  {
    role: "Data Analyst",
    before: "Made dashboards for management using Excel and SQL.",
    after:
      "Created SQL and Excel dashboards for weekly revenue reviews, helping managers track sales variance, channel performance, and delayed collections in one view.",
    change: "Replaces vague activity with audience, tools, cadence, and decision value.",
  },
  {
    role: "Fresher / Graduate",
    before: "Did college project on ecommerce website.",
    after:
      "Developed a full-stack ecommerce project with product search, cart flow, and admin inventory updates using React, Node.js, and MongoDB.",
    change: "Turns a student project into scannable product and tech evidence.",
  },
];

export function ResumeTransformations() {
  return (
    <section id="examples" className="bg-landing-bg py-20 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="mb-12 max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-white px-3 py-2 text-sm font-semibold text-landing-blue">
            Before & After
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-landing-dark sm:text-4xl">
            Show the transformation, not just the promise.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-landing-gray">
            These example rewrites make the value visible before a user signs up:
            clearer context, stronger keywords, and evidence that still sounds
            human.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {examples.map((example) => (
            <article
              key={example.role}
              className="rounded-lg border border-landing-border bg-white p-6 shadow-sm"
            >
              <p className="mb-5 text-sm font-semibold text-landing-blue">
                {example.role}
              </p>
              <div className="space-y-4">
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                    Before
                  </p>
                  <p className="rounded-lg border border-red-100 bg-red-50 p-4 text-sm leading-relaxed text-slate-700">
                    {example.before}
                  </p>
                </div>
                <div className="flex justify-center text-slate-300">
                  <ArrowRight className="h-5 w-5 rotate-90" />
                </div>
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                    After
                  </p>
                  <p className="rounded-lg border border-emerald-100 bg-emerald-50 p-4 text-sm leading-relaxed text-slate-800">
                    {example.after}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex gap-2 border-t border-landing-border-light pt-4 text-sm text-landing-gray">
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                <span>{example.change}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
