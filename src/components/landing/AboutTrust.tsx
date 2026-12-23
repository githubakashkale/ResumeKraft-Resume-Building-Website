"use client";

import Link from "next/link";
import { ExternalLink, Mail, MapPin, UserRound } from "lucide-react";

const FOUNDER_LINKEDIN_URL = "https://www.linkedin.com/in/akashkale04";
const COMPANY_LINKEDIN_URL = "https://www.linkedin.com/company/resumekraft-in/";
const CONTACT_EMAIL = "hello@resumekraft.in";

const teamCards = [
  {
    role: "Founder story",
    name: "Akash Kale",
    description:
      "I built ResumeKraft after seeing too many job seekers stuck between clunky document editors, confusing ATS formatting rules, and aggressive paywalls. The goal is simple: help you create a clean, honest, interview-ready resume without the friction.",
    href: FOUNDER_LINKEDIN_URL,
    external: true,
    ariaLabel: "Akash Kale on LinkedIn",
  },
  {
    role: "Product & support",
    name: "Direct founder support",
    description:
      "Every bug report, feature request, and feedback email goes straight to me at hello@resumekraft.in — no endless ticket queues, just real improvements driven by what job seekers actually need.",
    href: `mailto:${CONTACT_EMAIL}`,
    external: false,
    ariaLabel: "Email Akash Kale at hello@resumekraft.in",
  },
  {
    role: "Engineering & security",
    name: "Akash Kale · Builder",
    description:
      "Built in Pune with a focus on fast performance, clean resume parsing, and respectful data handling. AI tools are designed to assist your writing while keeping you in full control of your resume content.",
    href: COMPANY_LINKEDIN_URL,
    external: true,
    ariaLabel: "ResumeKraft on LinkedIn",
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
              ResumeKraft is independently built by Akash Kale in Pune, India.
              You always know who is behind the product, how to reach out with
              feedback, and where to connect directly.
            </p>
            <div className="mt-7 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-landing-blue" />
                Pune, Maharashtra, India
              </div>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-2 text-slate-600 transition hover:text-landing-blue"
              >
                <Mail className="h-4 w-4 text-landing-blue" />
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          <div className="grid gap-4">
            {teamCards.map((card) => (
              <article
                key={card.role}
                className="rounded-lg border border-landing-border bg-white p-6 shadow-sm"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                      {card.role}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-landing-dark">
                      {card.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-landing-gray">
                      {card.description}
                    </p>
                  </div>
                  {card.external ? (
                    <Link
                      href={card.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-landing-border text-slate-500 transition hover:border-landing-blue hover:text-landing-blue"
                      aria-label={card.ariaLabel}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                  ) : (
                    <a
                      href={card.href}
                      className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-landing-border text-slate-500 transition hover:border-landing-blue hover:text-landing-blue"
                      aria-label={card.ariaLabel}
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
