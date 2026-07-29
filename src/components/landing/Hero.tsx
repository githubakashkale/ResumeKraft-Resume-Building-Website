"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Star,
  Sparkles,
  Brain,
  BarChart3,
  Shield,
} from "lucide-react";

const stats = [
  { value: "45,008", label: "Resumes created today" },
  { value: "12,784", label: "Resumes with job-winning score" },
  { value: "98.5%", label: "Customer satisfaction rate" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

const floatVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

/* ── Resume Score Ring ── */
function ScoreRing({ score }: { score: number }) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <svg width="88" height="88" className="score-ring">
      <circle
        cx="44"
        cy="44"
        r={radius}
        stroke="#E5E7EB"
        strokeWidth="6"
        fill="none"
      />
      <circle
        cx="44"
        cy="44"
        r={radius}
        stroke="#2490FF"
        strokeWidth="6"
        fill="none"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        className="score-ring-circle"
      />
    </svg>
  );
}

/* ── Skill Bar ── */
function SkillBar({ label, width }: { label: string; width: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-landing-gray font-medium w-28 truncate">{label}</span>
      <div className="flex-1 h-2 bg-landing-bg rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-landing-blue rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* Hero Card */}
        <div className="landing-hero-bg py-16 sm:py-20 px-6 sm:px-12 lg:px-20">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
            {/* ── LEFT COLUMN ── */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="lg:w-[45%] flex flex-col items-start text-left"
            >
              {/* Headline */}
              <motion.h1
                variants={itemVariants}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-medium leading-[1.05] tracking-tight text-landing-dark mb-6"
              >
                #1 Free AI <br />
                Resume Builder & <br />
                <span className="text-landing-blue">ATS Tailor in India</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={itemVariants}
                className="text-lg sm:text-xl text-landing-gray font-normal mb-8 max-w-md"
              >
                Tailor your resume for Naukri, LinkedIn & top IT companies in seconds. 
                Optimized for Indian recruiters & ATS algorithms.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row items-start gap-3 mb-8 w-full sm:w-auto"
              >
                <Link
                  href="/dashboard/resumes/new"
                  className="group inline-flex items-center justify-center gap-2 bg-landing-blue hover:bg-landing-blue-hover text-white font-semibold px-7 py-3.5 rounded-lg text-base transition-all hover:shadow-lg hover:shadow-landing-blue/25 hover:-translate-y-0.5 w-full sm:w-auto"
                >
                  Build My Resume
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="#templates"
                  className="inline-flex items-center justify-center gap-2 bg-landing-blue-light text-landing-blue font-semibold px-7 py-3.5 rounded-lg text-base transition-all hover:bg-blue-100 w-full sm:w-auto"
                >
                  Explore All Templates
                </a>
              </motion.div>

              {/* Trust Signals */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col gap-3"
              >
                <div className="flex items-center gap-2 text-sm text-landing-gray">
                  <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-green-600" strokeWidth={3} />
                  </div>
                  <span>
                    <span className="font-semibold text-landing-dark">39% more likely</span> to land the job
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-landing-gray">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i <= 4 ? "text-amber-400 fill-amber-400" : "text-amber-400 fill-amber-400/50"
                        }`}
                      />
                    ))}
                  </div>
                  <span>
                    Trustpilot <span className="font-semibold text-landing-dark">4.5/5</span>{" "}
                    (2,400+ reviews)
                  </span>
                </div>
              </motion.div>
            </motion.div>

            {/* ── RIGHT COLUMN ── */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="lg:w-[55%] relative"
            >
              {/* Background gradient circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] sm:w-[500px] sm:h-[500px] bg-landing-blue/10 rounded-full blur-[80px] pointer-events-none" />

              {/* Resume Mockup */}
              <div className="relative mx-auto max-w-[380px] sm:max-w-[420px]">
                <div className="resume-mockup p-6 sm:p-8 relative z-10">
                  {/* Header section */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-landing-blue to-blue-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                      AK
                    </div>
                    <div className="flex-1">
                      <div className="h-4 w-32 bg-landing-dark/15 rounded mb-2" />
                      <div className="h-3 w-24 bg-landing-gray/20 rounded mb-1" />
                      <div className="h-2.5 w-40 bg-landing-gray/15 rounded" />
                    </div>
                  </div>

                  {/* Section divider */}
                  <div className="h-px bg-landing-border mb-4" />

                  {/* Experience Section */}
                  <div className="mb-5">
                    <div className="h-3 w-20 bg-landing-blue/30 rounded mb-3" />
                    <div className="space-y-2">
                      <div className="h-2.5 w-full bg-landing-dark/10 rounded" />
                      <div className="h-2.5 w-[85%] bg-landing-dark/10 rounded" />
                      <div className="h-2.5 w-[70%] bg-landing-dark/10 rounded" />
                    </div>
                  </div>

                  {/* Education */}
                  <div className="mb-5">
                    <div className="h-3 w-16 bg-landing-blue/30 rounded mb-3" />
                    <div className="space-y-2">
                      <div className="h-2.5 w-full bg-landing-dark/10 rounded" />
                      <div className="h-2.5 w-[60%] bg-landing-dark/10 rounded" />
                    </div>
                  </div>

                  {/* Skills */}
                  <div>
                    <div className="h-3 w-12 bg-landing-blue/30 rounded mb-3" />
                    <div className="flex flex-wrap gap-2">
                      {["React", "Node.js", "Python", "AWS", "SQL"].map((s) => (
                        <div
                          key={s}
                          className="px-2.5 py-1 bg-landing-bg text-[10px] font-medium text-landing-gray rounded"
                        >
                          {s}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* ── FLOATING WIDGETS ── */}

                {/* Resume Score Widget */}
                <motion.div
                  variants={floatVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.6 }}
                  className="landing-widget absolute -top-4 -right-4 sm:-right-8 z-20 flex items-center gap-3 animate-float-slow"
                >
                  <div className="relative">
                    <ScoreRing score={81} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xl font-bold text-landing-dark">81%</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-landing-gray font-medium">Resume</div>
                    <div className="text-sm font-semibold text-landing-dark">Score</div>
                  </div>
                </motion.div>

                {/* ATS Perfect Badge */}
                <motion.div
                  variants={floatVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.8 }}
                  className="landing-widget absolute top-16 -left-6 sm:-left-12 z-20 flex items-center gap-2.5 animate-float-delayed"
                >
                  <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-landing-dark">ATS Perfect</div>
                    <div className="text-[11px] text-green-600 font-medium">All checks passed</div>
                  </div>
                </motion.div>

                {/* Skills Panel */}
                <motion.div
                  variants={floatVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 1.0 }}
                  className="landing-widget absolute -bottom-4 -left-4 sm:-left-10 z-20 animate-float-gentle"
                >
                  <div className="text-xs font-semibold text-landing-dark mb-2.5 flex items-center gap-1.5">
                    <BarChart3 className="w-3.5 h-3.5 text-landing-blue" />
                    Key Skills
                  </div>
                  <div className="space-y-2 w-40">
                    <SkillBar label="Leadership" width="92%" />
                    <SkillBar label="Management" width="85%" />
                    <SkillBar label="Analytical" width="78%" />
                  </div>
                </motion.div>

                {/* AI Coach Widget */}
                <motion.div
                  variants={floatVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 1.2 }}
                  className="landing-widget absolute -bottom-2 -right-2 sm:-right-6 z-20 animate-float-slow"
                  style={{ animationDelay: "2s" }}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-6 h-6 rounded-full bg-landing-blue/10 flex items-center justify-center">
                      <Brain className="w-3.5 h-3.5 text-landing-blue" />
                    </div>
                    <span className="text-xs font-semibold text-landing-dark">AI Coach</span>
                  </div>
                  <div className="flex items-center gap-2 bg-landing-bg rounded-lg px-3 py-2">
                    <Sparkles className="w-3.5 h-3.5 text-landing-blue/50" />
                    <span className="text-[11px] text-landing-gray">Ask AI coach anything...</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ── STATISTICS SECTION ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16 mt-12 sm:mt-16"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center flex items-center gap-3 sm:gap-0 sm:flex-col">
              <span className="text-2xl sm:text-3xl font-bold text-landing-blue">{stat.value}</span>
              <span className="text-sm text-landing-gray font-medium">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
