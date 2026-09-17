"use client";

import { useState, type FormEvent, type SVGProps } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ImagePlus,
  PlayCircle,
  Quote,
  Send,
  Star,
  UploadCloud,
  UserRound,
  X,
} from "lucide-react";

type Testimonial = {
  name: string;
  role: string;
  avatar: string;
  text: string;
  rating: number;
  accent: string;
  kind: "text" | "video";
  linkedinUrl?: string;
};

const realTestimonials: Testimonial[] = [];

const sampleTestimonials: Testimonial[] = [
  {
    name: "Rahul S.",
    role: "Software Engineer",
    avatar: "RS",
    text: "ResumeKraft helped me turn scattered project work into sharper resume bullets. I could finally see how my experience would read to a recruiter.",
    rating: 5,
    accent: "from-blue-500 to-cyan-500",
    kind: "text",
  },
  {
    name: "Priya M.",
    role: "Data Analyst",
    avatar: "PM",
    text: "The tailored version made my analytics projects sound focused, measurable, and ATS-friendly. This is exactly the kind of review a user could share here.",
    rating: 5,
    accent: "from-emerald-500 to-teal-500",
    kind: "text",
  },
  {
    name: "Sample Review",
    role: "Video testimonial placeholder",
    avatar: "SR",
    text: "A short photo or video story can appear here once verified users submit their experience and the review is approved.",
    rating: 5,
    accent: "from-slate-700 to-slate-900",
    kind: "video",
  },
];

const inputClass =
  "w-full rounded-lg border border-landing-border bg-white px-4 py-3 text-sm text-landing-dark outline-none transition focus:border-landing-blue focus:ring-4 focus:ring-landing-blue/10";

const labelClass = "text-sm font-semibold text-landing-dark";

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function TestimonialCard({
  testimonial,
  index,
  isSample,
}: {
  testimonial: Testimonial;
  index: number;
  isSample: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.08,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="bg-white border border-landing-border rounded-2xl p-6 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 flex flex-col"
    >
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="flex gap-1" aria-label={`${testimonial.rating} star rating`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < testimonial.rating
                  ? "text-amber-400 fill-amber-400"
                  : "text-slate-200 fill-slate-200"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          {isSample && (
            <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-amber-700">
              Sample
            </span>
          )}
          <a
            href={testimonial.linkedinUrl ?? "#"}
            onClick={
              testimonial.linkedinUrl
                ? undefined
                : (event) => event.preventDefault()
            }
            target={testimonial.linkedinUrl ? "_blank" : undefined}
            rel={testimonial.linkedinUrl ? "noopener noreferrer" : undefined}
            aria-disabled={!testimonial.linkedinUrl}
            aria-label={`${testimonial.name} LinkedIn profile`}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-landing-border bg-white text-landing-gray transition hover:border-landing-blue hover:text-landing-blue"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
        </div>
      </div>

      {testimonial.kind === "video" && (
        <div className="relative mb-5 flex h-36 items-center justify-center overflow-hidden rounded-xl bg-slate-900">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(36,144,255,0.32),_transparent_34%),linear-gradient(135deg,_#1D2433,_#0f172a)]" />
          <div className="relative flex flex-col items-center gap-3 text-white">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm ring-1 ring-white/20">
              <PlayCircle className="h-7 w-7" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-white/70">
              Sample Review
            </span>
          </div>
        </div>
      )}

      <Quote className="mb-3 h-5 w-5 text-landing-blue" />
      <p className="text-landing-gray text-sm leading-relaxed mb-6 flex-1">
        &ldquo;{testimonial.text}&rdquo;
      </p>

      <div className="flex items-center gap-3 pt-4 border-t border-landing-border-light">
        <div
          className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonial.accent} flex items-center justify-center text-white text-sm font-bold shadow-md`}
        >
          {testimonial.avatar}
        </div>
        <div className="min-w-0">
          <div className="text-landing-dark font-medium text-sm">
            {testimonial.name}
          </div>
          <div className="text-landing-gray text-xs truncate">
            {testimonial.role}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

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
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="testimonial-form-title"
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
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
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <CheckCircle2 className="mx-auto mb-4 h-16 w-16 text-emerald-500" />
                </motion.div>
                <h3 className="mb-2 text-xl font-bold text-slate-900">
                  Story form ready
                </h3>
                <p className="mx-auto max-w-sm text-sm text-slate-500">
                  This demo captures the review flow. Connect it to your approval
                  workflow before accepting live testimonials.
                </p>
              </div>
            ) : (
              <>
                <div className="mb-6 pr-10">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-landing-blue-light px-4 py-2 text-sm font-medium text-landing-blue">
                    <ImagePlus className="h-4 w-4" />
                    Testimonial Submission
                  </div>
                  <h3
                    id="testimonial-form-title"
                    className="mb-2 text-2xl font-semibold tracking-tight text-landing-dark"
                  >
                    Share Your Story
                  </h3>
                  <p className="text-sm leading-relaxed text-landing-gray">
                    Add your details, LinkedIn profile, an optional photo or video,
                    and a short review for approval.
                  </p>
                </div>

                <form onSubmit={onSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="testimonial-name" className={labelClass}>
                        Name
                      </label>
                      <input
                        id="testimonial-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Rahul S."
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="testimonial-role" className={labelClass}>
                        Role
                      </label>
                      <input
                        id="testimonial-role"
                        name="role"
                        type="text"
                        required
                        placeholder="Software Engineer"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="testimonial-linkedin" className={labelClass}>
                      LinkedIn link
                    </label>
                    <input
                      id="testimonial-linkedin"
                      name="linkedin"
                      type="url"
                      placeholder="https://www.linkedin.com/in/your-profile"
                      className={inputClass}
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="testimonial-media" className={labelClass}>
                      Photo or video
                    </label>
                    <label
                      htmlFor="testimonial-media"
                      className="flex min-h-[116px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-landing-border bg-landing-bg px-4 py-6 text-center transition hover:border-landing-blue hover:bg-landing-blue-light"
                    >
                      <UploadCloud className="mb-3 h-7 w-7 text-landing-blue" />
                      <span className="text-sm font-semibold text-landing-dark">
                        Upload a photo or short video
                      </span>
                      <span className="mt-1 text-xs text-landing-gray">
                        PNG, JPG, MP4, or MOV
                      </span>
                      <input
                        id="testimonial-media"
                        name="media"
                        type="file"
                        accept="image/*,video/*"
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="testimonial-review" className={labelClass}>
                      Review
                    </label>
                    <textarea
                      id="testimonial-review"
                      name="review"
                      required
                      rows={5}
                      placeholder="How did ResumeKraft help you improve your resume or job search?"
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-end">
                    <button
                      type="button"
                      onClick={onClose}
                      className="inline-flex items-center justify-center rounded-lg bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-landing-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-landing-blue-hover hover:shadow-lg hover:shadow-landing-blue/25"
                    >
                      <Send className="h-4 w-4" />
                      Submit Testimonial
                    </button>
                  </div>
                </form>
              </>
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
  const isShowingSamples = realTestimonials.length === 0;
  const displayedTestimonials = isShowingSamples
    ? sampleTestimonials
    : realTestimonials;

  function closeForm() {
    setIsFormOpen(false);
    setIsSubmitted(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitted(true);
  }

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-landing-bg">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 text-amber-600 text-sm font-medium mb-6"
          >
            <Star className="w-3.5 h-3.5 fill-current" />
            {isShowingSamples ? "Sample Testimonials" : "Success Stories"}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-semibold text-landing-dark mb-4 tracking-tight"
          >
            What Our <span className="text-landing-blue">Users Say</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-landing-gray text-lg max-w-2xl mx-auto"
          >
            {isShowingSamples
              ? "These examples show how verified reviews will appear once users start sharing their stories."
              : "Verified stories from professionals who used ResumeKraft to improve their job search."}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedTestimonials.map((testimonial, index) => (
            <TestimonialCard
              key={`${testimonial.name}-${testimonial.role}`}
              testimonial={testimonial}
              index={index}
              isSample={isShowingSamples}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-10 flex flex-col gap-6 rounded-2xl border border-landing-border bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div className="flex gap-4">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-landing-blue-light text-landing-blue">
              <UserRound className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-landing-dark">
                {isShowingSamples
                  ? "Your story could be the first featured here!"
                  : "Want to be featured here?"}
              </h3>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-landing-gray">
                Share a quick text, photo, or video testimonial and help the next
                job seeker see what is possible.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsFormOpen(true)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-landing-blue px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-landing-blue-hover hover:shadow-lg hover:shadow-landing-blue/25 sm:w-auto"
          >
            <Send className="h-4 w-4" />
            Share Your Story
          </button>
        </motion.div>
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
