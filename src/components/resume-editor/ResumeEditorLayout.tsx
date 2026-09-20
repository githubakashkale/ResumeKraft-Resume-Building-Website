"use client";

import { useRouter } from "next/navigation";
import { Save, Loader2, Sparkles } from "lucide-react";
import { ResumeEditorProvider, useResumeEditor } from "@/context/ResumeEditorContext";
import { useUser } from "@/components/AuthContext";
import { LivePreviewPanel } from "@/components/resume-editor/LivePreviewPanel";
import { EditTab } from "@/components/resume-editor/EditTab";
import { CustomizeTab } from "@/components/resume-editor/CustomizeTab";
import type { EditorTab } from "@/types/resume-editor";
import { useCallback, useState } from "react";
import {
  DownloadGateProvider,
  DownloadPdfButton,
  DownloadDocxButton,
} from "@/components/DownloadGate";
import { generateResumeDocx } from "@/lib/docx-generator";
import { saveAs } from "file-saver";
import { TEMPLATE_OPTIONS } from "@/lib/template-config";

function EditorChrome() {
  const router = useRouter();
  const { user } = useUser();
  const {
    activeTab,
    setActiveTab,
    title,
    setTitle,
    data,
    template,
    customization,
    isSaving,
    lastSavedAt,
    message,
    setMessage,
    isAiRefining,
  } = useResumeEditor();
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!user) {
      setMessage("Draft saved locally. Sign in when you're ready to save it to your account.");
      return;
    }

    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/resumes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          structured_data: data,
          template,
          source: "manual",
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Save failed");
      setMessage("Resume saved.");
      setTimeout(() => router.push("/dashboard/resumes"), 1200);
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadPdf = useCallback(async () => {
    setMessage("Preparing PDF…");
    try {
      const res = await fetch("/api/generate-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data, template, customization }),
      });

      if (!res.ok) {
        const errorBody = await res.json().catch(() => null);
        throw new Error(errorBody?.error || "Could not prepare PDF HTML.");
      }
      const html = await res.text();

      // ── Inject print-trigger script into the HTML ──────────────────────
      // The server returns a complete, self-contained HTML document.
      // We open it in a new window so the browser renders it identically
      // to the live preview, then immediately call window.print() so the
      // user can save as PDF (or the browser auto-downloads it).
      const printHtml = html.replace(
        "</body>",
        `<script>
          window.onload = function() {
            window.print();
            // Give the print dialog a moment, then close the helper tab
            setTimeout(function() { window.close(); }, 1000);
          };
        </script></body>`
      );

      const blob = new Blob([printHtml], { type: "text/html; charset=utf-8" });
      const url  = URL.createObjectURL(blob);

      const win = window.open(url, "_blank");
      if (!win) {
        // Popup blocked — fall back: direct download of the HTML file
        const a = document.createElement("a");
        a.href = url;
        a.download = `${title || "Resume"}.html`;
        a.click();
        setMessage("Popup blocked — HTML file downloaded. Open it and use File → Print → Save as PDF.");
      } else {
        setMessage("Print dialog opened — choose 'Save as PDF'.");
      }

      // Revoke the object URL after a generous delay
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch (error) {
      console.error(error);
      setMessage("Failed to generate PDF.");
      throw error;
    }
  }, [data, template, customization, title, setMessage]);

  const handleDownloadDocx = useCallback(async () => {
    setMessage("Generating Word Document...");
    try {
      const blob = await generateResumeDocx(data, template, customization);
      saveAs(blob, `${title || "Resume"}.docx`);
      setMessage("Word Document downloaded successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to generate DOCX.");
      throw error;
    }
  }, [data, template, customization, title, setMessage]);

  return (
    <DownloadGateProvider
      onDownloadPdf={handleDownloadPdf}
      onDownloadDocx={handleDownloadDocx}
    >
      <div className="-m-6 flex min-h-[calc(100vh-5rem)] flex-col bg-white sm:-m-10 lg:-m-12">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
          <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="min-w-0 flex-1 border-none bg-transparent text-lg font-semibold text-slate-900 focus:outline-none focus:ring-0"
              aria-label="Resume title"
            />
            <div className="flex items-center gap-3">
              <span className="hidden text-xs text-slate-400 sm:inline">
                {isSaving
                  ? "Saving…"
                  : lastSavedAt
                  ? `Draft saved ${lastSavedAt.toLocaleTimeString()}`
                  : "Draft"}
              </span>
              <button
                type="button"
                onClick={() => void handleSave()}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {user ? "Save" : "Save Draft"}
              </button>

              {/* Download buttons */}
              <DownloadPdfButton
                className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-brand to-brand-hover px-4 py-2 text-sm font-semibold text-white hover:shadow-lg hover:shadow-brand/20 transition-all"
                label={`${TEMPLATE_OPTIONS.find((t) => t.value === template)?.label || ""} PDF`}
              />
              <DownloadDocxButton
                className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 px-4 py-2 text-sm font-semibold text-white hover:shadow-lg hover:shadow-blue-500/20 transition-all"
                label="DOCX"
              />
            </div>
          </div>

          <nav className="flex justify-center border-t border-slate-100">
            {(
              [
                { id: "edit" as EditorTab, label: "Edit" },
                { id: "customize" as EditorTab, label: "Customize" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-8 py-3 text-sm font-semibold transition-colors ${
                  activeTab === tab.id
                    ? "text-blue-600"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
                )}
              </button>
            ))}
          </nav>
        </header>

        {message && (
          <div
            className={`mx-4 mt-3 rounded-lg px-4 py-2 text-sm md:mx-6 ${
              message.toLowerCase().includes("fail") ||
              message.toLowerCase().includes("error")
                ? "bg-red-50 text-red-700"
                : message.includes("✨")
                ? "bg-blue-50 text-blue-700 border border-blue-200"
                : "bg-emerald-50 text-emerald-800"
            }`}
          >
            {message}
          </div>
        )}

        {/* AI Refinement Indicator */}
        {isAiRefining && (
          <div className="mx-4 mt-3 flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/60 px-4 py-2.5 text-sm text-blue-700 md:mx-6">
            <Sparkles className="h-4 w-4 text-blue-500 animate-pulse flex-shrink-0" />
            <span>
              AI is analyzing your resume for better accuracy
              <span className="inline-flex ml-1">
                <span className="animate-bounce" style={{ animationDelay: '0ms' }}>.</span>
                <span className="animate-bounce" style={{ animationDelay: '150ms' }}>.</span>
                <span className="animate-bounce" style={{ animationDelay: '300ms' }}>.</span>
              </span>
            </span>
          </div>
        )}

        {/* Mobile download bar */}
        <div className="sm:hidden flex gap-2 px-4 pt-3">
          <DownloadPdfButton
            className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-brand to-brand-hover px-3 py-2 text-xs font-semibold text-white"
            label="PDF"
          />
          <DownloadDocxButton
            className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 px-3 py-2 text-xs font-semibold text-white"
            label="DOCX"
          />
        </div>

        <div className="flex flex-1 flex-col lg:flex-row lg:overflow-hidden">
          <main className="flex-1 overflow-y-auto border-r border-slate-200 bg-white px-4 py-6 md:px-8 lg:max-w-[520px] xl:max-w-[560px]">
            {activeTab === "edit" ? <EditTab /> : <CustomizeTab />}
          </main>
          <aside className="sticky top-[7.5rem] hidden h-[calc(100vh-7.5rem)] flex-1 lg:block lg:min-w-0">
            <LivePreviewPanel />
          </aside>
        </div>

        <div className="border-t border-slate-200 bg-slate-50 lg:hidden">
          <div className="h-[min(70vh,640px)]">
            <LivePreviewPanel />
          </div>
        </div>
      </div>
    </DownloadGateProvider>
  );
}

export function ResumeEditorLayout() {
  return (
    <ResumeEditorProvider>
      <EditorChrome />
    </ResumeEditorProvider>
  );
}
