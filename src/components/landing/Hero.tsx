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
    <section className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* Hero Card */}
        <div className="landing-hero-bg py-16 sm:py-20 lg:py-24 px-6 sm:px-12 lg:px-20">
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
                <span className="text-landing-blue">ATS Optimizer</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={itemVariants}
                className="text-lg sm:text-xl text-landing-gray font-normal mb-8 max-w-md"
              >
                Tailor your resume for LinkedIn, Indeed & top companies in seconds. 
                Optimized for every ATS algorithm worldwide.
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
              className="lg:w-[55%] relative my-6 sm:my-8"
            >
              {/* Background gradient circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] sm:w-[500px] sm:h-[500px] bg-landing-blue/10 rounded-full blur-[80px] pointer-events-none" />

              {/* Resume Mockup */}
              <div className="relative mx-auto max-w-[440px] sm:max-w-[480px]">
                <div className="resume-mockup bg-white rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.12)] border border-slate-200/80 p-6 sm:p-8 relative z-10 select-none text-left">
                  {/* Top Accent Line */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-landing-blue via-blue-500 to-indigo-600 rounded-t-2xl" />

                  {/* Header Section */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-landing-blue to-indigo-600 flex items-center justify-center text-white font-bold text-base shadow-md shadow-landing-blue/20 ring-2 ring-white flex-shrink-0">
                      AM
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-slate-900 tracking-tight leading-tight">
                        Alex Morgan
                      </h3>
                      <p className="text-xs font-semibold text-landing-blue mt-0.5">
                        Senior Full-Stack Engineer & Tech Lead
                      </p>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 mt-1.5 text-[10px] text-slate-500 font-medium">
                        <span>San Francisco, CA</span>
                        <span className="text-slate-300">•</span>
                        <span>alex.m@example.com</span>
                        <span className="text-slate-300">•</span>
                        <span>linkedin.com/in/alexm</span>
                      </div>
                    </div>
                  </div>

                  {/* Professional Summary */}
                  <div className="pt-2.5 border-t border-slate-100">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-[9.5px] font-bold tracking-wider text-slate-900 uppercase">
                        Professional Summary
                      </span>
                      <div className="flex-1 h-px bg-slate-100" />
                    </div>
                    <p className="text-[10.5px] leading-relaxed text-slate-600">
                      Results-driven Software Engineer with 6+ years of experience architecting high-throughput distributed systems, modern web applications, and scalable cloud architectures. Boosted system performance by 42% and led high-performing engineering teams.
                    </p>
                  </div>

                  {/* Experience Section */}
                  <div className="pt-2.5 mt-2.5 border-t border-slate-100">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-[9.5px] font-bold tracking-wider text-slate-900 uppercase">
                        Work Experience
                      </span>
                      <div className="flex-1 h-px bg-slate-100" />
                    </div>

                    {/* Job 1 */}
                    <div className="mb-2.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-slate-900">
                          Senior Software Engineer <span className="font-normal text-slate-500">• CloudScale</span>
                        </span>
                        <span className="text-[9.5px] font-medium text-slate-400">
                          2022 – Present
                        </span>
                      </div>
                      <ul className="mt-1 space-y-0.5 text-[9.5px] text-slate-600 leading-snug">
                        <li className="flex items-start gap-1.5">
                          <span className="text-landing-blue font-bold">•</span>
                          <span>Architected microservices handling <strong className="text-slate-800 font-semibold">12M+ daily requests</strong> with 99.99% uptime.</span>
                        </li>
                        <li className="flex items-start gap-1.5">
                          <span className="text-landing-blue font-bold">•</span>
                          <span>Reduced API latency by <strong className="text-slate-800 font-semibold">42%</strong> with optimized GraphQL & Redis caching.</span>
                        </li>
                      </ul>
                    </div>

                    {/* Job 2 */}
                    <div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-slate-900">
                          Full-Stack Developer <span className="font-normal text-slate-500">• Nexus Innovations</span>
                        </span>
                        <span className="text-[9.5px] font-medium text-slate-400">
                          2019 – 2022
                        </span>
                      </div>
                      <ul className="mt-1 text-[9.5px] text-slate-600 leading-snug">
                        <li className="flex items-start gap-1.5">
                          <span className="text-landing-blue font-bold">•</span>
                          <span>Engineered customer-facing SaaS web applications in React, TypeScript & Node.js.</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Skills & Education Row */}
                  <div className="grid grid-cols-2 gap-4 pt-2.5 mt-2.5 border-t border-slate-100">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <span className="text-[9px] font-bold tracking-wider text-slate-900 uppercase">
                          Core Skills
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {["React", "TypeScript", "Node.js", "Python", "AWS", "Docker"].map((skill) => (
                          <span
                            key={skill}
                            className="px-1.5 py-0.5 bg-blue-50 text-landing-blue font-medium text-[8.5px] rounded border border-blue-100"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <span className="text-[9px] font-bold tracking-wider text-slate-900 uppercase">
                          Education
                        </span>
                      </div>
                      <p className="text-[10px] font-bold text-slate-800 leading-tight">
                        B.S. in Computer Science
                      </p>
                      <p className="text-[9px] text-slate-500 mt-0.5">
                        UC Berkeley • <span className="text-emerald-600 font-semibold">3.8 GPA</span>
                      </p>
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
                  className="landing-widget absolute -top-6 -right-4 sm:-right-8 z-20 flex items-center gap-3 animate-float-slow shadow-xl border border-slate-100"
                >
                  <div className="relative">
                    <ScoreRing score={96} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xl font-bold text-landing-dark">96%</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-landing-gray font-medium">ATS Score</div>
                    <div className="text-sm font-semibold text-emerald-600">Top 3% Match</div>
                  </div>
                </motion.div>

                {/* ATS Perfect Badge */}
                <motion.div
                  variants={floatVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.8 }}
                  className="landing-widget absolute top-8 -left-8 sm:-left-14 z-20 flex items-center gap-2.5 animate-float-delayed shadow-xl border border-slate-100"
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <Shield className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-landing-dark">ATS Verified</div>
                    <div className="text-[10px] text-emerald-600 font-medium">100% Parsing Pass</div>
                  </div>
                </motion.div>

                {/* Skills Panel */}
                <motion.div
                  variants={floatVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 1.0 }}
                  className="landing-widget absolute -bottom-6 -left-4 sm:-left-8 z-20 animate-float-gentle shadow-xl border border-slate-100"
                >
                  <div className="text-xs font-semibold text-landing-dark mb-2 flex items-center gap-1.5">
                    <BarChart3 className="w-3.5 h-3.5 text-landing-blue" />
                    Matched Skills
                  </div>
                  <div className="space-y-1.5 w-36">
                    <SkillBar label="Cloud & AWS" width="96%" />
                    <SkillBar label="React / Next.js" width="94%" />
                    <SkillBar label="System Design" width="90%" />
                  </div>
                </motion.div>

                {/* AI Coach Widget */}
                <motion.div
                  variants={floatVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 1.2 }}
                  className="landing-widget absolute -bottom-4 -right-2 sm:-right-6 z-20 animate-float-slow shadow-xl border border-slate-100"
                  style={{ animationDelay: "2s" }}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-5 h-5 rounded-full bg-landing-blue/10 flex items-center justify-center">
                      <Brain className="w-3 h-3 text-landing-blue" />
                    </div>
                    <span className="text-xs font-semibold text-landing-dark">AI Resume Coach</span>
                  </div>
                  <div className="flex items-center gap-2 bg-landing-bg rounded-lg px-2.5 py-1.5 border border-slate-100">
                    <Sparkles className="w-3 h-3 text-landing-blue" />
                    <span className="text-[10px] text-landing-dark font-medium">+18% Impact Score Added</span>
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
