"use client";

import { motion } from "framer-motion";
import { Upload, Wand2, Download, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Upload Your Resume",
    description:
      "Upload your existing resume (PDF/DOCX) or fill in the smart form. We parse everything automatically.",
    accent: "bg-blue-50 text-blue-600",
    border: "border-blue-100",
  },
  {
    number: "02",
    icon: Wand2,
    title: "Paste Job Description & Pick Mode",
    description:
      "Paste the JD from Naukri/LinkedIn. Select your mode — IT Services, Product Company, Government, Fresher, or Startup.",
    accent: "bg-purple-50 text-purple-600",
    border: "border-purple-100",
  },
  {
    number: "03",
    icon: Download,
    title: "Get Tailored Resume + ATS Score",
    description:
      "AI rewrites your resume for that specific job. See ATS match score, cover letter, and download beautiful PDF instantly.",
    accent: "bg-green-50 text-green-600",
    border: "border-green-100",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-landing-blue-light text-landing-blue text-sm font-medium mb-6"
          >
            3 Simple Steps
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-semibold text-landing-dark mb-4 tracking-tight"
          >
            From Generic to{" "}
            <span className="text-landing-blue">Tailored</span> in 60 Seconds
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-landing-gray text-lg max-w-xl mx-auto"
          >
            No complicated setup. No learning curve. Just paste and go.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Connection line */}
          <div className="hidden md:block absolute top-24 left-[20%] right-[20%] h-px bg-gradient-to-r from-blue-200 via-purple-200 to-green-200" />

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.15,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative group"
            >
              <div
                className={`bg-white border ${step.border} rounded-2xl p-8 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1`}
              >
                {/* Step number */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-semibold text-5xl text-landing-border">
                    {step.number}
                  </span>
                  <div
                    className={`w-14 h-14 rounded-2xl ${step.accent} flex items-center justify-center group-hover:scale-110 transition-transform`}
                  >
                    <step.icon className="w-7 h-7" />
                  </div>
                </div>

                <h3 className="font-semibold text-xl text-landing-dark mb-3">
                  {step.title}
                </h3>
                <p className="text-landing-gray leading-relaxed text-[15px]">
                  {step.description}
                </p>
              </div>

              {/* Arrow between cards */}
              {index < steps.length - 1 && (
                <div className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10">
                  <ArrowRight className="w-8 h-8 text-landing-border" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
