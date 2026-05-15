"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUp, Check } from "lucide-react";
import { useResumeEditor } from "@/context/ResumeEditorContext";
import {
  filterTemplates,
  getTemplateEntry,
  TEMPLATE_REGISTRY,
  type TemplateFilter,
  type TemplateRegistryEntry,
} from "@/lib/template-registry";
import { FONT_OPTIONS, THEME_COLORS, type ResumeSectionKey } from "@/types/resume-editor";
import type { ResumeTemplate } from "@/types/resume";

const FILTERS: { id: TemplateFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "with_photo", label: "With photo" },
  { id: "two_column", label: "Two column" },
  { id: "ats", label: "ATS" },
  { id: "free", label: "Free" },
];

const SECTION_LABELS: Record<ResumeSectionKey, string> = {
  summary: "Summary",
  experience: "Experience",
  education: "Education",
  skills: "Skills",
  projects: "Projects",
  certifications: "Certifications",
  languages: "Languages",
  achievements: "Achievements",
};

function TemplateCard({
  entry,
  selected,
  onSelect,
}: {
  entry: TemplateRegistryEntry;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group relative overflow-hidden rounded-xl border-2 text-left transition-all ${
        selected
          ? "border-blue-600 ring-2 ring-blue-600/30 shadow-md"
          : "border-slate-200 hover:border-slate-300 hover:shadow-sm"
      }`}
    >
      <div className="relative aspect-[3/4] bg-slate-100">
        <Image
          src={entry.image}
          alt={entry.label}
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 50vw, 180px"
        />
        {selected && (
          <div className="absolute inset-0 flex items-center justify-center bg-blue-600/10">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg">
              <Check className="h-5 w-5" strokeWidth={3} />
            </span>
          </div>
        )}
      </div>
      <div className="border-t border-slate-100 bg-white px-2 py-2">
        <p className="truncate text-xs font-semibold text-slate-800">{entry.label}</p>
        <div className="mt-1 flex flex-wrap gap-1">
          {entry.supportsAts && (
            <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[9px] font-bold uppercase text-emerald-700">
              ATS
            </span>
          )}
          {entry.supportsPdf && entry.supportsDocx && (
            <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[9px] font-bold text-amber-800">
              PDF DOCX
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

export function CustomizeTab() {
  const { template, setTemplate, customization, mergeCustomization, setCustomization } = useResumeEditor();
  const [filter, setFilter] = useState<TemplateFilter>("all");
  const templates = filterTemplates(filter, TEMPLATE_REGISTRY);
  const activeTemplate = getTemplateEntry(template);
  const layoutOptions = activeTemplate.twoColumn ? (["single", "two-column"] as const) : (["single"] as const);

  const moveSection = (index: number, direction: -1 | 1) => {
    const next = [...customization.sectionOrder];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setCustomization({ ...customization, sectionOrder: next });
  };

  return (
    <div className="space-y-8 pb-12">
      <section>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Template & colors</h2>
            <p className="mt-1 text-sm text-slate-500">
              Choose from {TEMPLATE_REGISTRY.length} professional layouts. Your content stays the same.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">Current template</p>
            <p>{activeTemplate.label}</p>
          </div>
        </div>

        <div className="mt-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Main color</p>
          <div className="flex flex-wrap gap-2">
            {THEME_COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                title={c.label}
                onClick={() => mergeCustomization({ accentColor: c.value })}
                className={`relative h-9 w-9 rounded-full border-2 transition-transform hover:scale-105 ${
                  customization.accentColor === c.value
                    ? "border-slate-900 ring-2 ring-offset-2 ring-slate-400"
                    : "border-white shadow"
                }`}
                style={{ backgroundColor: c.value }}
              >
                {customization.accentColor === c.value && (
                  <Check className="absolute inset-0 m-auto h-4 w-4 text-white drop-shadow" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Font
            </label>
            <select
              value={customization.fontFamily}
              onChange={(e) =>
                mergeCustomization({
                  fontFamily: e.target.value as (typeof FONT_OPTIONS)[number]["id"],
                })
              }
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Spacing
            </label>
            <select
              value={customization.spacing}
              onChange={(e) =>
                mergeCustomization({
                  spacing: e.target.value as "compact" | "normal" | "relaxed",
                })
              }
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="compact">Compact</option>
              <option value="normal">Normal</option>
              <option value="relaxed">Relaxed</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Layout
            </label>
            <div className="flex gap-2">
              {layoutOptions.map((layout) => (
                <button
                  key={layout}
                  type="button"
                  onClick={() => mergeCustomization({ layout })}
                  className={`flex-1 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                    customization.layout === layout
                      ? "border-blue-600 bg-blue-50 text-blue-700"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {layout === "single" ? "Single column" : "Two column"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-3 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                filter === f.id
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {templates.map((entry) => (
            <TemplateCard
              key={entry.value}
              entry={entry}
              selected={template === entry.value}
              onSelect={() => setTemplate(entry.value as ResumeTemplate)}
            />
          ))}
        </div>
      </section>

      <section>
        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-slate-900">Section order</h3>
              <p className="text-sm text-slate-500">Reorder sections to match your target role and preview immediately.</p>
            </div>
          </div>
          <div className="space-y-2">
            {customization.sectionOrder.map((sectionKey, index) => (
              <div
                key={sectionKey}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 transition hover:border-slate-300"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white text-sm font-semibold text-slate-600 shadow-sm">
                    {index + 1}
                  </span>
                  <span className="text-sm font-medium text-slate-900">{SECTION_LABELS[sectionKey]}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => moveSection(index, -1)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled={index === customization.sectionOrder.length - 1}
                    onClick={() => moveSection(index, 1)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
