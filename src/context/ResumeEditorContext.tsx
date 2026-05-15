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
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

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
        setData(normalizePrefilledResume(json.structuredData));
      }
      setMessage("Resume imported — review your details in Edit.");
      setActiveTab("edit");
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploadLoading(false);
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
