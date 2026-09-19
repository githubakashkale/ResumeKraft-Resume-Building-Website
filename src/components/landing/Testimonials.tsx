"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Send, Star, UploadCloud, X } from "lucide-react";

const proofStandards = [
  "A real person or company-approved anonymous story",
  "A before-and-after resume excerpt or measurable workflow improvement",
  "Consent to show name, role, LinkedIn, photo, or anonymized details",
];

const inputClass =
  "w-full rounded-lg border border-landing-border bg-white px-4 py-3 text-sm text-landing-dark outline-none transition focus:border-landing-blue focus:ring-4 focus:ring-landing-blue/10";

function ShareStoryModal({
  isOpen,
  isSubmitted,
  onClose,
  onSubmit,
}: {
  isOpen: boolean;
  isSubmitted: boolean;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-2xl rounded-lg border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close testimonial form"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition-colors hover:text-slate-900"
            >
              <X className="h-4 w-4" />
            </button>
            {isSubmitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-emerald-500" />
                <h3 className="mb-2 text-xl font-semibold text-slate-900">
                  Story captured
                </h3>
                <p className="mx-auto max-w-sm text-sm text-slate-500">
                  Connect this form to your approval workflow before publishing live customer proof.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="pr-10">
                  <h3 className="text-2xl font-semibold tracking-tight text-landing-dark">
                    Share a verified outcome
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-landing-gray">
                    Collect evidence that can be checked before it appears on the homepage.
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input name="name" required placeholder="Name" className={inputClass} />
                  <input name="role" required placeholder="Current role" className={inputClass} />
                </div>
                <input name="linkedin" type="url" placeholder="LinkedIn profile URL" className={inputClass} />
                <textarea
                  name="story"
                  required
                  rows={5}
                  placeholder="What changed after using ResumeKraft? Include before/after details, callbacks, interviews, or time saved if you can verify them."
                  className={`${inputClass} resize-none`}
                />
                <label className="flex min-h-[104px] cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-landing-border bg-landing-bg px-4 py-6 text-center transition hover:border-landing-blue hover:bg-landing-blue-light">
                  <UploadCloud className="mb-3 h-6 w-6 text-landing-blue" />
                  <span className="text-sm font-semibold text-landing-dark">
                    Upload optional proof or media
                  </span>
                  <span className="mt-1 text-xs text-landing-gray">
                    Screenshot, photo, or short video
                  </span>
                  <input name="media" type="file" accept="image/*,video/*" className="sr-only" />
                </label>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-landing-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-landing-blue-hover sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  Submit Story
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Testimonials() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  function closeForm() {
    setIsFormOpen(false);
    setIsSubmitted(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitted(true);
  }

  return (
    <section id="testimonials" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-lg border border-amber-100 bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-700">
              <Star className="h-4 w-4 fill-current" />
              Verified Customer Proof
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-landing-dark sm:text-4xl">
              Publish real stories only when they are verified.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-landing-gray">
              The old sample reviews have been removed. ResumeKraft should earn trust with checked customer outcomes, before-and-after examples, and consented LinkedIn-backed stories.
            </p>
            <button
              type="button"
              onClick={() => setIsFormOpen(true)}
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-lg bg-landing-blue px-6 py-3 text-sm font-semibold text-white transition hover:bg-landing-blue-hover"
            >
              <Send className="h-4 w-4" />
              Collect a Story
            </button>
          </div>

          <div className="grid gap-4">
            {proofStandards.map((item, index) => (
              <article key={item} className="rounded-lg border border-landing-border bg-white p-6 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Proof rule {index + 1}
                </p>
                <p className="mt-3 text-base font-semibold text-landing-dark">
                  {item}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
      <ShareStoryModal
        isOpen={isFormOpen}
        isSubmitted={isSubmitted}
        onClose={closeForm}
        onSubmit={handleSubmit}
      />
    </section>
  );
}
