"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export function CTA() {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-landing-bg rounded-[32px] p-10 sm:p-16 text-center overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-landing-blue/5 rounded-full blur-[120px] pointer-events-none" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-landing-blue-light text-landing-blue text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Start Your Job Search Right
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-landing-dark mb-4 tracking-tight">
              Your Next Interview Is One
              <br />
              <span className="text-landing-blue">Tailored Resume</span> Away
            </h2>

            <p className="text-landing-gray text-lg max-w-xl mx-auto mb-10">
              Join thousands of Indian professionals who stopped sending generic
              resumes and started getting callbacks. Free to start, no credit
              card needed.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/dashboard/resumes/new"
                className="group inline-flex items-center gap-2 bg-landing-blue hover:bg-landing-blue-hover text-white font-semibold px-8 py-4 rounded-lg text-base transition-all hover:shadow-lg hover:shadow-landing-blue/25 hover:-translate-y-0.5"
              >
                <Sparkles className="w-5 h-5" />
                Get Started Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <p className="text-landing-gray-light text-sm mt-6">
              No credit card required • Unlimited free tailoring • Cancel
              anytime
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
