"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check, X, Sparkles, Zap, ShieldCheck, CreditCard, Award } from "lucide-react";
import { PLANS, PLAN_BENEFITS } from "@/types/subscription";

export function Pricing() {
  const paidPlans = PLANS.filter((p) => p.price > 0);

  return (
    <section id="pricing" className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-6"
          >
            <Zap className="w-4 h-4" />
            <span>Transparent Pricing</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-semibold text-landing-dark mb-5 tracking-tight"
          >
            Invest in Your <span className="text-landing-blue">Future Career</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-landing-gray text-lg max-w-2xl mx-auto"
          >
            Fair, simple pricing designed for job seekers. One-time payment, clear usage limits, no hidden subscription traps.
          </motion.p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto items-center">
          {paidPlans.map((plan, index) => {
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
                className={`relative rounded-3xl p-8 flex flex-col h-full transition-all duration-300 overflow-hidden ${
                  plan.highlighted
                    ? "bg-white border-2 border-landing-blue shadow-2xl shadow-landing-blue/15 scale-105 z-10"
                    : "bg-white border border-landing-border hover:shadow-xl"
                }`}
              >
                {/* Popular badge */}
                {plan.highlighted && (
                  <div className="absolute top-0 right-0">
                    <div className="bg-landing-blue text-white text-[10px] font-bold uppercase tracking-widest px-5 py-1.5 rounded-bl-2xl flex items-center gap-1">
                      <Award className="w-3 h-3" /> Best Value
                    </div>
                  </div>
                )}

                {/* Plan info */}
                <div className="mb-8">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${
                      plan.highlighted
                        ? "bg-landing-blue text-white"
                        : "bg-blue-50 text-landing-blue"
                    }`}
                  >
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-xl text-landing-dark mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold text-4xl text-landing-dark tracking-tight">
                      ₹{plan.price}
                    </span>
                    {plan.originalPrice && (
                      <span className="text-slate-400 line-through text-sm font-medium">
                        ₹{plan.originalPrice}
                      </span>
                    )}
                    <span className="text-landing-gray text-sm font-medium">
                      / {plan.duration_days} Day{plan.duration_days > 1 ? "s" : ""}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-2 text-xs font-medium text-landing-blue">
                    <ShieldCheck className="w-3 h-3" />
                    One-time payment • Instant activation
                  </div>
                </div>

                {/* Features list */}
                <ul className="space-y-3.5 mb-10 flex-1">
                  <FeatureRow
                    label={`${plan.downloadsLimit} Clean PDF / DOCX Downloads`}
                    available={true}
                    highlighted={plan.highlighted}
                  />
                  <FeatureRow
                    label={`${plan.aiCreationsLimit} AI Resume Creations`}
                    available={true}
                    highlighted={plan.highlighted}
                  />
                  <FeatureRow
                    label="No watermark · Ad-free"
                    available={benefits.watermarkFree && benefits.adFree}
                    highlighted={plan.highlighted}
                  />
                  <FeatureRow
                    label="All Premium ATS Templates"
                    available={benefits.premiumTemplates}
                    highlighted={plan.highlighted}
                  />
                  <FeatureRow
                    label="Full ATS Score & AI Feedback"
                    available={benefits.fullAtsFeedback}
                    highlighted={plan.highlighted}
                  />
                  <FeatureRow
                    label="Cover Letter Generator"
                    available={benefits.coverLetters}
                    highlighted={plan.highlighted}
                  />
                </ul>

                {/* CTA */}
                <Link
                  href="/dashboard/settings"
                  className={`group relative flex items-center justify-center gap-2 font-semibold py-4 rounded-xl transition-all text-sm overflow-hidden ${
                    plan.highlighted
                      ? "bg-landing-blue text-white hover:bg-landing-blue-hover shadow-lg shadow-landing-blue/20 hover:-translate-y-0.5"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  Buy {plan.name} →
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
            Secure Razorpay UPI & Cards
          </div>
          <div className="flex items-center gap-2.5 text-landing-gray text-sm font-medium">
            <ShieldCheck className="w-5 h-5 text-green-500" />
            Clear Download & AI Creation Limits
          </div>
          <div className="flex items-center gap-2.5 text-landing-gray text-sm font-medium">
            <Sparkles className="w-5 h-5 text-amber-500" />
            Upgrade Anytime
          </div>
        </motion.div>
      </div>
    </section>
  );
}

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
