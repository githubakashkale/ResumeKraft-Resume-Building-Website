"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check, X, Sparkles, Zap, ShieldCheck, CreditCard } from "lucide-react";
import { PLANS, PLAN_BENEFITS } from "@/types/subscription";

export function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 text-green-600 text-sm font-medium mb-6"
          >
            <Zap className="w-4 h-4" />
            <span>Pricing</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-semibold text-landing-dark mb-5 tracking-tight"
          >
            Invest in Your{" "}
            <span className="text-landing-blue">Future Career</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-landing-gray text-lg max-w-2xl mx-auto"
          >
            One-time payment, not a subscription trap. Each plan unlocks exactly
            the features you need — pay only for what you use.
          </motion.p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto items-center">
          {PLANS.map((plan, index) => {
            const benefits = PLAN_BENEFITS[plan.id];
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative rounded-2xl p-8 sm:p-10 flex flex-col h-full transition-all duration-300 overflow-hidden ${
                  plan.highlighted
                    ? "bg-white border-2 border-landing-blue shadow-xl shadow-landing-blue/10 scale-105 z-10"
                    : "bg-white border border-landing-border hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
                }`}
              >
                {/* Popular badge */}
                {plan.highlighted && (
                  <div className="absolute top-0 right-0">
                    <div className="bg-landing-blue text-white text-[10px] font-bold uppercase tracking-widest px-5 py-1.5 rounded-bl-2xl">
                      Best Value
                    </div>
                  </div>
                )}

                {/* Plan info */}
                <div className="mb-8">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${
                      plan.highlighted
                        ? "bg-landing-blue text-white"
                        : "bg-landing-bg text-landing-gray"
                    }`}
                  >
                    {plan.id === "free" ? (
                      <Zap className="w-6 h-6" />
                    ) : (
                      <Sparkles className="w-6 h-6" />
                    )}
                  </div>
                  <h3 className="font-semibold text-xl text-landing-dark mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold text-4xl text-landing-dark tracking-tight">
                      {plan.price === 0 ? "Free" : `₹${plan.price}`}
                    </span>
                    {plan.price > 0 && (
                      <span className="text-landing-gray text-sm font-medium">
                        / {plan.duration_days} Days
                      </span>
                    )}
                  </div>
                  {plan.price > 0 && (
                    <div className="flex items-center gap-1.5 mt-2 text-xs font-medium text-landing-blue">
                      <ShieldCheck className="w-3 h-3" />
                      One-time payment
                    </div>
                  )}
                </div>

                {/* Features with check/cross */}
                <ul className="space-y-3 mb-10 flex-1">
                  <FeatureRow
                    label={`${benefits.aiCredits} AI generations`}
                    available={true}
                    highlighted={plan.highlighted}
                  />
                  <FeatureRow
                    label="PDF & DOCX downloads"
                    available={benefits.downloads}
                    highlighted={plan.highlighted}
                  />
                  <FeatureRow
                    label="All premium templates"
                    available={benefits.premiumTemplates}
                    highlighted={plan.highlighted}
                  />
                  <FeatureRow
                    label="Cover letters"
                    available={benefits.coverLetters}
                    highlighted={plan.highlighted}
                  />
                  <FeatureRow
                    label="Full ATS feedback"
                    available={benefits.fullAtsFeedback}
                    highlighted={plan.highlighted}
                  />
                  <FeatureRow
                    label="AI suggestions"
                    available={benefits.aiSuggestions}
                    highlighted={plan.highlighted}
                  />
                  <FeatureRow
                    label={
                      benefits.maxResumes === -1
                        ? "Unlimited resumes"
                        : `${benefits.maxResumes} resume${benefits.maxResumes !== 1 ? "s" : ""}`
                    }
                    available={true}
                    highlighted={plan.highlighted}
                  />
                </ul>

                {/* CTA */}
                <Link
                  href={plan.price === 0 ? "/dashboard/resumes/new" : "/signup"}
                  className={`group relative flex items-center justify-center gap-2 font-semibold py-4 rounded-lg transition-all text-sm overflow-hidden ${
                    plan.highlighted
                      ? "bg-landing-blue text-white hover:bg-landing-blue-hover shadow-lg shadow-landing-blue/20 hover:-translate-y-0.5"
                      : "bg-landing-bg text-landing-dark hover:bg-landing-border"
                  }`}
                >
                  {plan.price === 0 ? "Get Started" : `Start ${plan.name}`}
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Trust signals */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-landing-border flex flex-wrap items-center justify-center gap-10"
        >
          <div className="flex items-center gap-2.5 text-landing-gray text-sm font-medium">
            <CreditCard className="w-5 h-5 text-landing-blue" />
            Secure Razorpay Checkout
          </div>
          <div className="flex items-center gap-2.5 text-landing-gray text-sm font-medium">
            <ShieldCheck className="w-5 h-5 text-green-500" />
            100% Privacy Guaranteed
          </div>
          <div className="flex items-center gap-2.5 text-landing-gray text-sm font-medium">
            <Sparkles className="w-5 h-5 text-amber-500" />
            Instant Activation
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Feature Row Component ──────────────────────── */

function FeatureRow({
  label,
  available,
  highlighted,
}: {
  label: string;
  available: boolean;
  highlighted?: boolean;
}) {
  return (
    <li className="flex items-start gap-3 text-sm">
      <div
        className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
          available
            ? highlighted
              ? "bg-landing-blue/10 text-landing-blue"
              : "bg-green-50 text-green-500"
            : "bg-slate-100 text-slate-300"
        }`}
      >
        {available ? (
          <Check className="w-3 h-3" strokeWidth={3} />
        ) : (
          <X className="w-3 h-3" strokeWidth={3} />
        )}
      </div>
      <span
        className={`font-medium leading-relaxed ${
          available ? "text-landing-gray" : "text-slate-300 line-through"
        }`}
      >
        {label}
      </span>
    </li>
  );
}
