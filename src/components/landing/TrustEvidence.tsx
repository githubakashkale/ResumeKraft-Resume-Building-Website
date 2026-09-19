"use client";

import Link from "next/link";
import {
  Database,
  EyeOff,
  LockKeyhole,
  ShieldCheck,
  Trash2,
} from "lucide-react";

const trustItems = [
  {
    icon: EyeOff,
    title: "No resume data selling",
    description:
      "Resume content is used to build your documents and run requested checks, not sold to recruiters or data brokers.",
  },
  {
    icon: Database,
    title: "Subprocessors disclosed",
    description:
      "Supabase, Google Gemini, Razorpay, Vercel, and analytics usage are explained in the privacy policy.",
  },
  {
    icon: Trash2,
    title: "Delete on request",
    description:
      "Users can request account and resume deletion, with the current policy committing to a 7 business day response window.",
  },
  {
    icon: LockKeyhole,
    title: "Private workspace",
    description:
      "Resume records are tied to signed-in users and protected with database access rules rather than public links.",
  },
];

export function TrustEvidence() {
  return (
    <section id="trust" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
              <ShieldCheck className="h-4 w-4" />
              Trust & Privacy
            </div>
            <h2 className="max-w-xl text-3xl font-semibold tracking-tight text-landing-dark sm:text-4xl">
              Make users comfortable before they upload a resume.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-landing-gray">
              A resume contains names, phone numbers, career history, gaps, and
              personal context. ResumeKraft now brings privacy details into the
              main buying journey instead of hiding them in the footer.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/privacy"
                className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Read Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="inline-flex items-center justify-center rounded-lg border border-landing-border bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300"
              >
                View Terms
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {trustItems.map((item) => (
              <article
                key={item.title}
                className="rounded-lg border border-landing-border bg-white p-6 shadow-sm"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-landing-blue-light text-landing-blue">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-landing-dark">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-landing-gray">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
