"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { ResumeSection, ResumeTemplate } from "@/types/resume";
import {
  DEFAULT_CUSTOMIZATION,
  type EditorTab,
  type ResumeCustomization,
  type ResumeEditorDraft,
} from "@/types/resume-editor";
import { createEmptyResumeData, normalizePrefilledResume } from "@/lib/resume-defaults";
import { getTemplateEntry } from "@/lib/template-registry";

const DRAFT_KEY = "resumekraft-editor-draft";
const REFINE_KEY = "resumekraft-ai-refine";
const REFINEMENT_TIMEOUT_MS = 45_000;

async function requestRefinement(rawText: string, parsedData: ResumeSection) {
  console.log("[refine] Requesting background AI refinement...");
  const controller = new AbortController();
  const timeout = window.setTimeout(() => {
    console.warn("[refine] Background AI refinement timed out after 45s (aborted).");
    controller.abort();
  }, REFINEMENT_TIMEOUT_MS);

  try {
    const response = await fetch("/api/parse-resume/refine", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rawText, parsedData }),
      signal: controller.signal,
    });
    console.log("[refine] Received response status:", response.status);
    return { response, result: await response.json().catch(() => null) };
  } catch (error) {
    console.error("[refine] Fetch error:", error);
    throw error;
  } finally {
    window.clearTimeout(timeout);
  }
}

interface ResumeEditorContextValue {
  activeTab: EditorTab;
  setActiveTab: (tab: EditorTab) => void;
  title: string;
  setTitle: (title: string) => void;
  template: ResumeTemplate;
  setTemplate: (template: ResumeTemplate) => void;
  data: ResumeSection;
  setData: React.Dispatch<React.SetStateAction<ResumeSection>>;
  updatePersonal: (patch: Partial<NonNullable<ResumeSection["personal_info"]>>) => void;
  customization: ResumeCustomization;
  setCustomization: React.Dispatch<React.SetStateAction<ResumeCustomization>>;
  mergeCustomization: (patch: Partial<ResumeCustomization>) => void;
  lastSavedAt: Date | null;
  isSaving: boolean;
  uploadAndPrefill: (file: File) => Promise<void>;
  uploadLoading: boolean;
  message: string;
  setMessage: (msg: string) => void;
  isAiRefining: boolean;
}

const ResumeEditorContext = createContext<ResumeEditorContextValue | null>(null);

function loadDraft(): ResumeEditorDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ResumeEditorDraft;
  } catch {
    return null;
  }
}

export function ResumeEditorProvider({ children }: { children: ReactNode }) {
  const draft = useMemo(() => loadDraft(), []);
  const [activeTab, setActiveTab] = useState<EditorTab>("edit");
  const [title, setTitle] = useState(draft?.title ?? "My Resume");
  const [template, setTemplateState] = useState<ResumeTemplate>(draft?.template ?? "athens");
  const [data, setData] = useState<ResumeSection>(
    draft?.data ? normalizePrefilledResume(draft.data) : createEmptyResumeData()
  );
  const [customization, setCustomization] = useState<ResumeCustomization>(
    draft?.customization ?? DEFAULT_CUSTOMIZATION
  );
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(
    draft?.updatedAt ? new Date(draft.updatedAt) : null
  );
  const [isSaving, setIsSaving] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isAiRefining, setIsAiRefining] = useState(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const refinementStarted = useRef(false);
  const currentDataRef = useRef(data);

  useEffect(() => {
    currentDataRef.current = data;
  }, [data]);

  const isMountedRef = useRef(true);
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const setTemplate = useCallback((next: ResumeTemplate) => {
    setTemplateState(next);
    const entry = getTemplateEntry(next);
    setCustomization((c) => ({ ...c, accentColor: entry.defaultAccent }));
  }, []);

  const updatePersonal = useCallback(
    (patch: Partial<NonNullable<ResumeSection["personal_info"]>>) => {
      setData((prev) => ({
        ...prev,
        personal_info: { ...prev.personal_info, ...patch },
      }));
    },
    []
  );

  const mergeCustomization = useCallback((patch: Partial<ResumeCustomization>) => {
    setCustomization((c) => ({ ...c, ...patch }));
  }, []);

  // ── Auto-save to localStorage ──────────────────────
  useEffect(() => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    setIsSaving(true);
    saveTimer.current = setTimeout(() => {
      const payload: ResumeEditorDraft = {
        title,
        template,
        data,
        customization,
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
      setLastSavedAt(new Date());
      setIsSaving(false);
    }, 600);
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [title, template, data, customization]);

  // ── Run queued background AI refinement ───────────
  useEffect(() => {
    if (refinementStarted.current) return;
    if (!draft?.resumeSource || !draft.resumeSource.startsWith("upload")) return;

    let queued: {
      status?: string;
      rawText?: string;
      parsedData?: ResumeSection;
      baseData?: ResumeSection;
    } | null = null;

    try {
      const raw = localStorage.getItem(REFINE_KEY);
      if (raw) queued = JSON.parse(raw);
    } catch {
      localStorage.removeItem(REFINE_KEY);
    }

    if (!queued?.rawText || !queued.parsedData) return;
    const rawText = queued.rawText;
    const parsedData = queued.parsedData;

    refinementStarted.current = true;
    const baseData = normalizePrefilledResume(queued.baseData ?? parsedData);
    const baseSignature = JSON.stringify(baseData);
    setIsAiRefining(true);

    void (async () => {
      try {
        const { response, result } = await requestRefinement(
          rawText,
          parsedData
        );

        if (!isMountedRef.current) return;

        if (response.ok && result?.refined && result.structuredData) {
          const isUnmodified = JSON.stringify(currentDataRef.current) === baseSignature;
          if (isUnmodified) {
            console.log("[refine] Applying AI refined resume data.");
            setData(normalizePrefilledResume(result.structuredData as ResumeSection));
            setMessage("✨ AI has improved your resume data accuracy");
            window.setTimeout(() => setMessage(""), 5000);
          } else {
            console.log("[refine] AI refinement completed but skipped because user has modified the data in the meantime.");
          }
        } else {
          console.warn("[refine] AI refinement failed or skipped on server:", result);
        }
      } catch (err) {
        console.error("[refine] AI refinement call threw error:", err);
      } finally {
        localStorage.removeItem(REFINE_KEY);
        if (isMountedRef.current) setIsAiRefining(false);
      }
    })();
  }, [draft?.resumeSource]);

  // ── Upload and prefill (for in-editor uploads) ─────
  const uploadAndPrefill = useCallback(async (file: File) => {
    setUploadLoading(true);
    setMessage("Extracting resume…");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/parse-resume", { method: "POST", body: formData });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Upload failed");
      if (json.structuredData) {
        const importedData = normalizePrefilledResume(json.structuredData);
        const importedSignature = JSON.stringify(importedData);
        setData(importedData);

        // Refinement must never replace changes made while it is running.
        setIsAiRefining(true);
        void (async () => {
          try {
            const { response, result } = await requestRefinement(
              json.text,
              json.structuredData as ResumeSection
            );
            if (!isMountedRef.current) return;
            if (response.ok && result?.refined && result.structuredData) {
              const isUnmodified = JSON.stringify(currentDataRef.current) === importedSignature;
              if (isUnmodified) {
                console.log("[refine] Applying AI refined resume data.");
                setData(normalizePrefilledResume(result.structuredData as ResumeSection));
                setMessage("✨ AI has improved your resume data accuracy");
                window.setTimeout(() => setMessage(""), 5000);
              } else {
                console.log("[refine] AI refinement completed but skipped because user has modified the data in the meantime.");
              }
            } else {
              console.warn("[refine] AI refinement failed or skipped on server:", result);
            }
          } catch (err) {
            console.error("[refine] AI refinement call threw error:", err);
          } finally {
            if (isMountedRef.current) setIsAiRefining(false);
          }
        })();
      }
      if (isMountedRef.current) {
        setMessage("Resume imported — review your details in Edit.");
        setActiveTab("edit");
      }
    } catch (e) {
      if (isMountedRef.current) {
        setMessage(e instanceof Error ? e.message : "Upload failed");
      }
    } finally {
      if (isMountedRef.current) {
        setUploadLoading(false);
      }
    }
  }, []);

  const value: ResumeEditorContextValue = {
    activeTab,
    setActiveTab,
    title,
    setTitle,
    template,
    setTemplate,
    data,
    setData,
    updatePersonal,
    customization,
    setCustomization,
    mergeCustomization,
    lastSavedAt,
    isSaving,
    uploadAndPrefill,
    uploadLoading,
    message,
    setMessage,
    isAiRefining,
  };

  return (
    <ResumeEditorContext.Provider value={value}>{children}</ResumeEditorContext.Provider>
  );
}

export function useResumeEditor() {
  const ctx = useContext(ResumeEditorContext);
  if (!ctx) throw new Error("useResumeEditor must be used within ResumeEditorProvider");
  return ctx;
}
