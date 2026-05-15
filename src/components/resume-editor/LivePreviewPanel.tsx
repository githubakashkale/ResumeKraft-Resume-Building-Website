"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useResumeEditor } from "@/context/ResumeEditorContext";
import { renderResumeTemplate } from "@/lib/templates";
import type { ResumeRenderOptions } from "@/types/resume-editor";
import { FONT_OPTIONS } from "@/types/resume-editor";

export function LivePreviewPanel() {
  const { data, template, customization } = useResumeEditor();
  const [frameHeight, setFrameHeight] = useState(1050);

  const renderOptions: ResumeRenderOptions = useMemo(
    () => ({
      accentColor: customization.accentColor,
      fontFamily: customization.fontFamily,
      spacing: customization.spacing,
      layout: customization.layout,
      sectionOrder: customization.sectionOrder,
    }),
    [customization]
  );

  const previewHtml = useMemo(
    () => renderResumeTemplate(data, template, renderOptions),
    [data, template, renderOptions]
  );

  useEffect(() => {
    setFrameHeight(1050);
  }, [previewHtml]);

  const onFrameLoad = useCallback((e: React.SyntheticEvent<HTMLIFrameElement>) => {
    try {
      const doc = e.currentTarget.contentDocument;
      if (!doc?.body) return;
      const h = Math.max(doc.documentElement?.scrollHeight ?? 0, doc.body.scrollHeight, 400);
      setFrameHeight(Math.min(h + 32, 14000));
    } catch {
      /* ignore */
    }
  }, []);

  const fontLabel = FONT_OPTIONS.find((f) => f.id === customization.fontFamily)?.label;

  return (
    <div className="flex h-full flex-col bg-slate-100">
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
        <div>
          <p className="text-sm font-semibold text-slate-900">Live preview</p>
          <p className="text-xs text-slate-500">
            Updates as you type · {fontLabel} · {customization.spacing}
          </p>
        </div>
        <div className="rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-white">
          1 / 1
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="mx-auto max-w-[8.5in] overflow-hidden rounded-sm bg-white shadow-[0_8px_30px_rgba(0,0,0,0.12)] ring-1 ring-slate-200/80">
          <iframe
            title="Resume live preview"
            className="w-full block bg-white"
            style={{ height: frameHeight, minHeight: "10in" }}
            srcDoc={previewHtml}
            onLoad={onFrameLoad}
          />
        </div>
      </div>
    </div>
  );
}
