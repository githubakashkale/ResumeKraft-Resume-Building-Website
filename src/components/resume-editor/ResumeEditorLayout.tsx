"use client";

import { useRouter } from "next/navigation";
import { Save, Loader2 } from "lucide-react";
import { ResumeEditorProvider, useResumeEditor } from "@/context/ResumeEditorContext";
import { LivePreviewPanel } from "@/components/resume-editor/LivePreviewPanel";
import { EditTab } from "@/components/resume-editor/EditTab";
import { CustomizeTab } from "@/components/resume-editor/CustomizeTab";
import type { EditorTab } from "@/types/resume-editor";
import { useState } from "react";

function EditorChrome() {
  const router = useRouter();
  const {
    activeTab,
    setActiveTab,
    title,
    setTitle,
    data,
    template,
    isSaving,
    lastSavedAt,
    message,
    setMessage,
  } = useResumeEditor();
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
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

  return (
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
              {isSaving ? "Saving…" : lastSavedAt ? `Draft saved ${lastSavedAt.toLocaleTimeString()}` : "Draft"}
            </span>
            <button
              type="button"
              onClick={() => void handleSave()}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save
            </button>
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
                activeTab === tab.id ? "text-blue-600" : "text-slate-500 hover:text-slate-800"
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
            message.toLowerCase().includes("fail") || message.toLowerCase().includes("error")
              ? "bg-red-50 text-red-700"
              : "bg-emerald-50 text-emerald-800"
          }`}
        >
          {message}
        </div>
      )}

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
  );
}

export function ResumeEditorLayout() {
  return (
    <ResumeEditorProvider>
      <EditorChrome />
    </ResumeEditorProvider>
  );
}
