import { motion } from "framer-motion";
import Link from "next/link";
import { Check, Sparkles, Zap, ShieldCheck, CreditCard } from "lucide-react";
import { PLANS } from "@/types/subscription";

export function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light text-green-400 text-sm mb-6"
          >
            <Zap className="w-4 h-4" />
            <span className="font-semibold tracking-wide uppercase text-xs">Pricing</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-white mb-6 tracking-tight"
          >
            Invest in Your <span className="gradient-text">Future Career</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-surface-400 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            One-time payment, not a subscription trap. Built to help you land your dream role in the Indian tech market.
          </motion.p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {PLANS.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={`relative rounded-[2.5rem] p-10 flex flex-col h-full transition-all duration-500 overflow-hidden ${
                plan.highlighted
                  ? "glass border-primary-500/30 scale-105 z-10 shadow-[0_0_50px_rgba(139,92,246,0.15)] bg-primary-900/5"
                  : "glass hover:bg-white/[0.03] shadow-2xl shadow-black/20"
              }`}
            >
              {/* Popular badge */}
              {plan.highlighted && (
                <div className="absolute top-0 right-0">
                  <div className="bg-gradient-to-l from-primary-600 to-accent-600 text-white text-[10px] font-black uppercase tracking-widest px-6 py-2 rounded-bl-3xl shadow-lg">
                    Best Value
                  </div>
                </div>
              )}

              {/* Plan info */}
              <div className="mb-10">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${plan.highlighted ? "from-primary-600 to-primary-700" : "from-surface-800 to-surface-900"} flex items-center justify-center mb-6`}>
                   {plan.id === "free" ? <Zap className="w-6 h-6 text-white" /> : <Sparkles className="w-6 h-6 text-white" />}
                </div>
                <h3 className="font-display font-black text-2xl text-white mb-2 uppercase tracking-tight">
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-black text-5xl text-white tracking-tighter">
                    {plan.price === 0 ? "Free" : `₹${plan.price}`}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-surface-500 text-sm font-bold uppercase tracking-widest">
                      / {plan.duration_days} Days
                    </span>
                  )}
                </div>
                {plan.price > 0 && (
                  <div className="flex items-center gap-1.5 mt-3 text-[10px] font-black uppercase tracking-widest text-primary-400">
                    <ShieldCheck className="w-3 h-3" />
                    One-time payment
                  </div>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-5 mb-12 flex-1">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-4 text-sm"
                  >
                    <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                        plan.highlighted
                          ? "bg-primary-500/20 text-primary-400"
                          : "bg-surface-800 text-surface-500"
                      }`}>
                      <Check className="w-3 h-3" strokeWidth={3} />
                    </div>
                    <span className="text-surface-300 font-medium leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href="/signup"
                className={`group relative flex items-center justify-center gap-2 font-black uppercase tracking-widest py-5 rounded-2xl transition-all text-sm overflow-hidden ${
                  plan.highlighted
                    ? "bg-white text-black hover:bg-surface-100 shadow-xl shadow-white/5"
                    : "bg-surface-800 hover:bg-surface-700 text-white"
                }`}
              >
                {plan.price === 0 ? "Get Started" : `Start ${plan.name}`}
                <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000`} />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Trust signals */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 pt-10 border-t border-white/5 flex flex-wrap items-center justify-center gap-10"
        >
          <div className="flex items-center gap-3 text-surface-500 text-sm font-bold uppercase tracking-widest">
            <CreditCard className="w-5 h-5 text-primary-500" />
            Secure Razorpay Checkout
          </div>
          <div className="flex items-center gap-3 text-surface-500 text-sm font-bold uppercase tracking-widest">
            <ShieldCheck className="w-5 h-5 text-accent-500" />
            100% Privacy Guaranteed
          </div>
          <div className="flex items-center gap-3 text-surface-500 text-sm font-bold uppercase tracking-widest">
            <Sparkles className="w-5 h-5 text-yellow-500" />
            Instant Activation
          </div>
        </motion.div>
      </div>
    </section>
  );
}
