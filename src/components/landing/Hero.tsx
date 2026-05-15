"use client";

import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  TrendingUp,
  Shield,
} from "lucide-react";

import { motion } from "framer-motion";

const stats = [
  { value: "94%", label: "ATS Pass Rate" },
  { value: "3x", label: "More Interviews" },
  { value: "10K+", label: "Resumes Tailored" },
  { value: "₹0", label: "To Get Started" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-24 pb-12">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Badge */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light text-sm text-primary-300 mb-8 hover:bg-white/5 transition-colors cursor-default"
          >
            <Sparkles className="w-4 h-4 text-accent-500" />
            <span className="font-medium">Optimized for the Indian Market</span>
            <ArrowRight className="w-3 h-3 opacity-50" />
          </motion.div>

          {/* Headline */}
          <motion.h1 
            variants={itemVariants}
            className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.1] mb-8 tracking-tight"
          >
            Stop Sending{" "}
            <span className="text-surface-600 line-through decoration-accent-500/30">
              Generic
            </span>{" "}
            Resumes.
            <br />
            <span className="gradient-text">
              Tailor Every App with AI.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            variants={itemVariants}
            className="max-w-2xl mx-auto text-lg sm:text-xl text-surface-400 mb-12 text-balance leading-relaxed"
          >
            AI-powered resume tailoring optimized for{" "}
            <span className="text-white font-semibold">Naukri, LinkedIn & Indian ATS</span>.
            Professional Indian English, smart gap handling, and industry-specific modes.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20 w-full sm:w-auto"
          >
            <Link
              href="/signup"
              className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white font-bold px-10 py-5 rounded-2xl text-lg transition-all hover:shadow-[0_0_40px_rgba(139,92,246,0.3)] hover:-translate-y-1"
            >
              <Sparkles className="w-5 h-5" />
              Tailor My Resume — Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-surface-300 hover:text-white font-semibold px-8 py-5 rounded-2xl glass hover:bg-surface-800 transition-all border border-white/5"
            >
              See How It Works
            </a>
          </motion.div>

          {/* Trust Signals */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-8 mb-16 opacity-60"
          >
            <div className="flex items-center gap-2 text-sm text-surface-400">
              <Shield className="w-4 h-4 text-green-500" />
              <span>Data Private & Secure</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-surface-400">
              <TrendingUp className="w-4 h-4 text-primary-400" />
              <span>94% Success Rate</span>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-4xl"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass rounded-[2rem] p-6 hover:bg-white/[0.05] transition-colors group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="font-display font-black text-3xl sm:text-4xl gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-xs uppercase tracking-widest font-bold text-surface-500 group-hover:text-surface-400 transition-colors">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Preview mockup */}
        <div className="mt-20 max-w-5xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
          <div className="relative glass rounded-3xl p-1 glow">
            <div className="bg-surface-950 rounded-[22px] overflow-hidden">
              {/* Browser bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-surface-800/50">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="bg-surface-900 rounded-lg px-4 py-1.5 text-xs text-surface-500 text-center max-w-xs mx-auto">
                    resumekraft.in/tailor
                  </div>
                </div>
              </div>
              {/* Content preview */}
              <div className="p-6 sm:p-8 min-h-[300px] flex items-center justify-center">
                <div className="grid md:grid-cols-2 gap-6 w-full">
                  {/* Left - JD Input */}
                  <div className="space-y-4">
                    <div className="text-sm font-medium text-surface-400">Job Description</div>
                    <div className="bg-surface-900/50 rounded-xl p-4 border border-surface-800">
                      <div className="space-y-2">
                        <div className="h-3 bg-surface-800 rounded w-3/4 animate-pulse" />
                        <div className="h-3 bg-surface-800 rounded w-full" />
                        <div className="h-3 bg-surface-800 rounded w-5/6" />
                        <div className="h-3 bg-surface-800 rounded w-2/3" />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {["IT Services", "Product", "Startup"].map((mode) => (
                        <div
                          key={mode}
                          className={`text-xs px-3 py-1.5 rounded-lg ${
                            mode === "Product"
                              ? "bg-primary-600/20 text-primary-300 border border-primary-500/30"
                              : "bg-surface-800 text-surface-400"
                          }`}
                        >
                          {mode}
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Right - Result */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-medium text-surface-400">Tailored Resume</div>
                      <div className="flex items-center gap-1.5 text-xs">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-green-400">ATS Score: 92</span>
                      </div>
                    </div>
                    <div className="bg-surface-900/50 rounded-xl p-4 border border-green-500/20">
                      <div className="space-y-2">
                        <div className="h-3 bg-green-900/30 rounded w-full" />
                        <div className="h-3 bg-green-900/30 rounded w-4/5" />
                        <div className="h-3 bg-green-900/30 rounded w-full" />
                        <div className="h-3 bg-green-900/30 rounded w-3/4" />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <div className="text-xs px-3 py-1.5 rounded-lg bg-green-600/20 text-green-300 border border-green-500/30">
                        ✓ +12 keywords added
                      </div>
                      <div className="text-xs px-3 py-1.5 rounded-lg bg-primary-600/20 text-primary-300 border border-primary-500/30">
                        ✓ Gap reframed
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
