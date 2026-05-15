"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import type { ResumeSection, ResumeTemplate } from "@/types/resume";

interface LivePreviewProps {
  data: ResumeSection;
  template: ResumeTemplate;
  isOpen?: boolean;
  onToggle?: (open: boolean) => void;
}

export function LivePreview({
  data,
  template,
  isOpen = true,
  onToggle,
}: LivePreviewProps) {
  const [previewHtml, setPreviewHtml] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [frameHeight, setFrameHeight] = useState(1100);

  // Auto-generate preview whenever data or template changes
  useEffect(() => {
    const generatePreview = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/generate-pdf", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ data, template }),
        });

        if (!res.ok) throw new Error("Failed to generate preview");

        const html = await res.text();
        setPreviewHtml(html);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Preview generation failed");
        console.error("Preview error:", err);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(generatePreview, 500);
    return () => clearTimeout(timer);
  }, [data, template]);

  useEffect(() => {
    if (previewHtml) setFrameHeight(1100);
  }, [previewHtml]);

  const onFrameLoad = useCallback((e: React.SyntheticEvent<HTMLIFrameElement>) => {
    try {
      const doc = e.currentTarget.contentDocument;
      if (!doc?.body) return;
      const h = Math.max(
        doc.documentElement?.scrollHeight ?? 0,
        doc.body.scrollHeight ?? 0,
        400
      );
      setFrameHeight(Math.min(h + 48, 12000));
    } catch {
      /* ignore */
    }
  }, []);

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="sticky top-0 h-screen overflow-y-auto bg-white rounded-l-2xl border-l border-surface-700"
    >
      <div className="sticky top-0 z-10 bg-white border-b border-surface-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Eye className="w-5 h-5 text-surface-600" />
          <span className="font-semibold text-surface-900">Live Preview</span>
        </div>
        {onToggle && (
          <button
            onClick={() => onToggle(false)}
            className="p-1 hover:bg-surface-100 rounded-lg transition-colors"
            title="Close preview"
          >
            <EyeOff className="w-5 h-5 text-surface-500" />
          </button>
        )}
      </div>

      <div className="p-6">
        {loading && !previewHtml && (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <Loader2 className="w-8 h-8 animate-spin text-primary-500 mx-auto mb-2" />
              <p className="text-sm text-surface-600">Generating preview...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-700">
              <span className="font-semibold">Error:</span> {error}
            </p>
          </div>
        )}

        {previewHtml && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {/*
              Full document in iframe so template `body { … }` rules apply to the iframe’s
              document, not the app shell. Inlining body+style in a div made `body` selectors
              hit the real page and broke aspect ratio + typography.
            */}
            <div className="rounded-lg shadow-lg border border-surface-200 overflow-hidden bg-surface-100">
              <iframe
                title="Resume preview"
                className="w-full max-w-[8.5in] mx-auto block bg-white"
                style={{ height: frameHeight, minHeight: "10in" }}
                srcDoc={previewHtml}
                onLoad={onFrameLoad}
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-blue-50 border border-blue-200 rounded-lg p-3"
            >
              <p className="text-xs text-blue-700">
                <span className="font-semibold">Tip:</span> The preview updates as you edit.
                Scroll inside the page preview if the resume is long.
              </p>
            </motion.div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
