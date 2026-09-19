"use client";

import { motion } from "framer-motion";
import {
  Target,
  BarChart3,
  Briefcase,
  Cpu,
  Rocket,
  FileCheck,
} from "lucide-react";

const features = [
  {
    icon: Target,
    title: "ATS Structure Review",
    description:
      "Checks section structure, keyword coverage, readable formatting, and missing role terms before you send a resume.",
    accent: "bg-blue-50 text-blue-600",
    className: "md:col-span-2",
  },
  {
    icon: Rocket,
    title: "Career Gap Explanation",
    description:
      "Draft clear, calm explanations for exam prep, health, family, study, layoffs, or planned breaks.",
    accent: "bg-purple-50 text-purple-600",
    className: "md:col-span-1",
  },
  {
    icon: Briefcase,
    title: "Role Framing Modes",
    description:
      "Adapt bullets for services, product, startup, government, or fresher applications without changing the facts.",
    accent: "bg-amber-50 text-amber-600",
    className: "md:col-span-1",
  },
  {
    icon: Cpu,
    title: "Keyword Gap Review",
    description:
      "Find missing skills and responsibilities from the job description, then add only what you can honestly support.",
    accent: "bg-green-50 text-green-600",
    className: "md:col-span-2",
  },
  {
    icon: BarChart3,
    title: "Application Tracker",
    description:
      "Track companies, resume versions, follow-up dates, interview stages, and outcomes from one dashboard.",
    accent: "bg-indigo-50 text-indigo-600",
    className: "md:col-span-2",
  },
  {
    icon: FileCheck,
    title: "PDF & DOCX Export",
    description:
      "Export clean resume files that are ready for job portals, recruiters, and manual editing.",
    accent: "bg-rose-50 text-rose-600",
    className: "md:col-span-1",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-landing-blue-light text-landing-blue text-sm font-medium mb-6"
          >
            <Target className="w-4 h-4" />
            <span>Features</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-semibold text-landing-dark mb-5 tracking-tight"
          >
            Practical Tools for{" "}
            <span className="text-landing-blue">Better Applications</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-landing-gray text-lg max-w-2xl mx-auto"
          >
            Specific workflows for resumes, role matching, career gaps, exports, and application tracking.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.08,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative bg-white border border-landing-border rounded-2xl p-8 sm:p-10 overflow-hidden transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1 flex flex-col justify-end min-h-[280px] ${feature.className}`}
            >
              <div className="relative z-10">
                <div
                  className={`w-14 h-14 rounded-2xl ${feature.accent} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="w-7 h-7" />
                </div>

                <h3 className="text-xl font-semibold text-landing-dark mb-3 group-hover:text-landing-blue transition-colors">
                  {feature.title}
                </h3>
                <p className="text-landing-gray leading-relaxed text-[15px]">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
