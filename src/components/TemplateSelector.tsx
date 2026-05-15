"use client";

import { motion } from "framer-motion";
import { TEMPLATE_OPTIONS } from "@/lib/template-config";
import type { ResumeTemplate } from "@/types/resume";
import Image from "next/image";
import { Check, Sparkles } from "lucide-react";

interface TemplateSelectorProps {
  selected: ResumeTemplate;
  onSelect: (template: ResumeTemplate) => void;
}

export function TemplateSelector({ selected, onSelect }: TemplateSelectorProps) {
  return (
    <div className="glass rounded-2xl p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex items-center justify-between border-b border-surface-800 pb-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
          <Sparkles className="w-7 h-7 text-primary-400" />
          Choose Your Resume Template
        </h2>
        <span className="text-surface-500 text-sm font-medium">Step 1 of 7</span>
      </div>

      <p className="text-surface-300 text-sm max-w-2xl">
        Select a template that matches your industry and professional style. You can change this anytime while building your resume, and we&apos;ll show you a live preview of how it looks.
      </p>

      {/* Template Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {TEMPLATE_OPTIONS.map((template) => {
          const isSelected = selected === template.value;
          return (
            <motion.button
              key={template.value}
              onClick={() => onSelect(template.value)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="relative group rounded-xl overflow-hidden border-2 transition-all duration-300"
              style={{
                borderColor: isSelected ? "#8b5cf6" : "rgba(255,255,255,0.1)",
              }}
            >
              {/* Image Container */}
              <div className="relative aspect-[3/4] bg-surface-900">
                <Image
                  src={template.image}
                  alt={template.label}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  sizes="150px"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <p className="text-white text-xs font-semibold text-center px-2">
                    {template.description}
                  </p>
                </div>

                {/* Selected Badge */}
                {isSelected && (
                  <motion.div
                    layoutId="selected-template"
                    className="absolute inset-0 border-2 border-primary-500 ring-2 ring-primary-500/30"
                  />
                )}
              </div>

              {/* Label */}
              <div className={`py-2 text-center text-xs font-semibold transition-all ${
                isSelected
                  ? "bg-primary-500/20 text-primary-300"
                  : "bg-surface-900/50 text-surface-300 group-hover:text-surface-100"
              }`}>
                <div className="flex items-center justify-center gap-1">
                  {isSelected && <Check className="w-3 h-3" />}
                  {template.label}
                </div>
              </div>

              {/* Badge */}
              {template.badge && (
                <div className="absolute top-2 right-2 bg-primary-500/90 text-white text-[10px] font-bold px-2 py-1 rounded-full">
                  {template.badge}
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Selected Template Info */}
      {selected && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 p-4 border border-primary-500/30 bg-primary-500/10 rounded-xl"
        >
          <p className="text-primary-300 text-sm">
            <span className="font-semibold">Selected:</span>{" "}
            {TEMPLATE_OPTIONS.find((t) => t.value === selected)?.label} —{" "}
            {TEMPLATE_OPTIONS.find((t) => t.value === selected)?.description}
          </p>
        </motion.div>
      )}
    </div>
  );
}
