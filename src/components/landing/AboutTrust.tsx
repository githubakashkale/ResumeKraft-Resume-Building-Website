"use client";

import Link from "next/link";
import { ExternalLink, Mail, MapPin, UserRound } from "lucide-react";

const teamSlots = [
  {
    role: "Founder story",
    name: "Add verified founder name",
    description:
      "Explain why ResumeKraft exists, what job seekers were struggling with, and how the product is being built responsibly.",
  },
  {
    role: "Product & support",
    name: "Add customer-facing owner",
    description:
      "Show who reviews feedback, handles support, and turns user issues into product improvements.",
  },
  {
    role: "Engineering & security",
    name: "Add technical owner",
    description:
      "Show who owns data handling, platform reliability, parsing quality, and AI processing choices.",
  },
];

export function AboutTrust() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700">
              <UserRound className="h-4 w-4" />
              Human Brand
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-landing-dark sm:text-4xl">
              A career platform should feel accountable, not faceless.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-landing-gray">
              ResumeKraft should publish a clear founder story, visible team
              profiles, and direct support channels. This section is wired for
              real names and LinkedIn URLs, but intentionally does not invent
              them.
            </p>
            <div className="mt-7 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-landing-blue" />
                Pune, Maharashtra, India
              </div>
              <a
                href="mailto:support@resumekraft.in"
                className="flex items-center gap-2 text-slate-600 transition hover:text-landing-blue"
              >
                <Mail className="h-4 w-4 text-landing-blue" />
                support@resumekraft.in
              </a>
            </div>
          </div>

          <div className="grid gap-4">
            {teamSlots.map((slot) => (
              <article
                key={slot.role}
                className="rounded-lg border border-landing-border bg-white p-6 shadow-sm"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                      {slot.role}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-landing-dark">
                      {slot.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-landing-gray">
                      {slot.description}
                    </p>
                  </div>
                  <Link
                    href="https://www.linkedin.com/company/resumekraft-in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-landing-border text-slate-500 transition hover:border-landing-blue hover:text-landing-blue"
                    aria-label="ResumeKraft LinkedIn"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
