"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { SHOWCASE_TEMPLATES } from "@/lib/template-config";

export function TemplateShowcase() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScrollState);
    updateScrollState();
    return () => el.removeEventListener("scroll", updateScrollState);
  }, []);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = dir === "left" ? -320 : 320;
    scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section id="templates" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-primary-600/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6"
          >
            <Sparkles className="w-4 h-4" />
            Premium Templates
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
          >
            15+ Professional Templates
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-surface-400 text-lg max-w-2xl mx-auto"
          >
            Each template is ATS-optimized and designed for the Indian job market.
            Choose from classic to creative styles.
          </motion.p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          {canScrollLeft && (
            <button
              onClick={() => scroll("left")}
              className="absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-surface-900/90 border border-surface-700 backdrop-blur-md text-white flex items-center justify-center hover:bg-surface-800 hover:border-primary-500/30 transition-all shadow-2xl"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className="absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-surface-900/90 border border-surface-700 backdrop-blur-md text-white flex items-center justify-center hover:bg-surface-800 hover:border-primary-500/30 transition-all shadow-2xl"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          {/* Edge Gradients */}
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-surface-950 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-surface-950 to-transparent z-10 pointer-events-none" />

          {/* Scrollable Row */}
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto scrollbar-hide scroll-smooth pb-4 px-2"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {SHOWCASE_TEMPLATES.map((tpl, idx) => (
              <motion.div
                key={tpl.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`flex-shrink-0 w-[220px] sm:w-[240px] cursor-pointer group`}
                onMouseEnter={() => setActiveIdx(idx)}
              >
                <div
                  className={`rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                    activeIdx === idx
                      ? "border-primary-500/60 shadow-2xl shadow-primary-500/10 scale-[1.03]"
                      : "border-surface-800/50 hover:border-surface-700"
                  }`}
                >
                  {/* Image */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-surface-900">
                    <Image
                      src={tpl.image}
                      alt={`${tpl.name} resume template`}
                      fill
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 220px, 240px"
                    />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Badge */}
                    {tpl.badge && (
                      <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg ${
                        tpl.badge === "Popular"
                          ? "bg-primary-500 text-white"
                          : tpl.badge === "New"
                          ? "bg-green-500 text-white"
                          : "bg-surface-800 text-surface-300"
                      }`}>
                        {tpl.badge}
                      </div>
                    )}

                    {/* Bottom Info (on hover) */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <span className="px-3 py-1 rounded-full bg-white/90 text-surface-900 text-xs font-semibold backdrop-blur-md">
                        Use this template →
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-3 bg-surface-900/80">
                    <div className="font-semibold text-sm text-white">{tpl.name}</div>
                    <div className="text-xs text-surface-500 mt-0.5">{tpl.style}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-8 sm:gap-16"
        >
          {[
            { label: "Templates", value: "15+" },
            { label: "ATS-Optimized", value: "100%" },
            { label: "Export Formats", value: "PDF & DOCX" },
            { label: "Customizable", value: "Fully" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display font-bold text-2xl text-white">{stat.value}</div>
              <div className="text-surface-500 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
