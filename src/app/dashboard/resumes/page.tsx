"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Files,
  Plus,
  Upload,
  FileText,
  Calendar,
  Star,
  Trash2,
  Download,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useUser } from "@/components/AuthContext";
import { useRouter } from "next/navigation";
import type { Resume } from "@/types/resume";

export default function ResumesPage() {
  const router = useRouter();
  const { user } = useUser();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [message, setMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadResumes = useCallback(async () => {
    if (!user) return;
    const supabase = createClient();
    const { data, error } = await supabase
      .from("resumes")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(error.message);
      return;
    }

    setResumes((data ?? []) as Resume[]);
  }, [user]);

  useEffect(() => {
    loadResumes();
  }, [loadResumes]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    const formData = new FormData();
    formData.append("file", file);

    const parseRes = await fetch("/api/parse-resume", {
      method: "POST",
      body: formData,
    });
    const parsed = await parseRes.json();

    if (!parseRes.ok) {
      setMessage(parsed.error || "Could not parse resume.");
      return;
    }

    const supabase = createClient();
    const { error } = await supabase.from("resumes").insert({
      user_id: user.id,
      title: file.name.replace(/\.(pdf|docx)$/i, ""),
      raw_text: parsed.text,
      source: file.name.toLowerCase().endsWith(".pdf") ? "upload_pdf" : "upload_docx",
      is_master: resumes.length === 0,
    });

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Resume uploaded.");
    e.target.value = "";
    loadResumes();
  };

  const setMaster = async (resumeId: string) => {
    if (!user) return;
    const supabase = createClient();
    await supabase.from("resumes").update({ is_master: false }).eq("user_id", user.id);
    const { error } = await supabase
      .from("resumes")
      .update({ is_master: true })
      .eq("id", resumeId)
      .eq("user_id", user.id);
    if (error) setMessage(error.message);
    loadResumes();
  };

  const deleteResume = async (resumeId: string) => {
    if (!user) return;
    const supabase = createClient();
    const { error } = await supabase
      .from("resumes")
      .delete()
      .eq("id", resumeId)
      .eq("user_id", user.id);
    if (error) {
      setMessage(error.message);
      return;
    }
    setMessage("Resume deleted.");
    loadResumes();
  };

  const exportResumes = () => {
    const rows = resumes.map((resume) => ({
      title: resume.title,
      source: resume.source,
      is_master: resume.is_master ? "yes" : "no",
      created_at: resume.created_at,
      updated_at: resume.updated_at,
      raw_text: resume.raw_text ?? "",
    }));
    const headers = ["title", "source", "is_master", "created_at", "updated_at", "raw_text"];
    const csv = [
      headers.join(","),
      ...rows.map((row) =>
        headers
          .map((header) => `"${String(row[header as keyof typeof row]).replace(/"/g, '""')}"`)
          .join(",")
      ),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "resumekraft-resumes.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-white flex items-center gap-3">
            <Files className="w-7 h-7 text-primary-400" />
            My Resumes
          </h1>
          <p className="text-surface-400 mt-1">
            Manage your base resumes and tailored versions
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={exportResumes}
            disabled={resumes.length === 0}
            className="flex items-center justify-center gap-2 bg-surface-800 text-white font-medium px-5 py-2.5 rounded-xl text-sm hover:bg-surface-700 transition-all border border-surface-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button
            onClick={() => router.push("/dashboard/resumes/create")}
            className="flex items-center justify-center gap-2 bg-surface-800 text-white font-medium px-5 py-2.5 rounded-xl text-sm hover:bg-surface-700 transition-all border border-surface-700"
          >
            <Plus className="w-4 h-4" />
            Create with Builder
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-medium px-5 py-2.5 rounded-xl text-sm hover:shadow-lg hover:shadow-primary-500/20 transition-all"
          >
            <Upload className="w-4 h-4" />
            Upload Resume
          </button>
        </div>
        <input ref={fileInputRef} type="file" accept=".pdf,.docx" onChange={handleUpload} className="hidden" />
      </div>

      {message && (
        <div className="rounded-xl border border-primary-500/20 bg-primary-500/10 px-4 py-3 text-sm text-primary-200">
          {message}
        </div>
      )}

      {resumes.length === 0 ? (
        /* Empty State */
        <div className="glass rounded-2xl p-16 text-center">
          <div className="w-20 h-20 rounded-2xl bg-primary-500/10 flex items-center justify-center mx-auto mb-6">
            <Upload className="w-10 h-10 text-primary-400" />
          </div>
          <h2 className="font-display font-semibold text-xl text-white mb-3">
            Upload Your First Resume
          </h2>
          <p className="text-surface-400 max-w-md mx-auto mb-8">
            Upload your master resume (PDF or DOCX). We&apos;ll parse it automatically
            and use it as the base for all your tailored versions.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <label className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-medium px-6 py-3 rounded-xl cursor-pointer hover:shadow-lg hover:shadow-primary-500/20 transition-all">
              <Upload className="w-5 h-5" />
              Upload PDF or DOCX
              <input type="file" accept=".pdf,.docx" onChange={handleUpload} className="hidden" />
            </label>
            <button
              onClick={() => router.push("/dashboard/resumes/create")}
              className="inline-flex items-center gap-2 bg-surface-800 text-white font-medium px-6 py-3 rounded-xl hover:bg-surface-700 transition-all border border-surface-700"
            >
              <Plus className="w-5 h-5" />
              Create with Builder
            </button>
          </div>
          <p className="text-surface-600 text-sm mt-6">
            Or go to{" "}
            <a href="/dashboard/tailor" className="text-primary-400 hover:underline">
              Tailor Resume
            </a>{" "}
            to paste your resume text directly.
          </p>
        </div>
      ) : (
        /* Resume List */
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {resumes.map((resume) => (
            <div
              key={resume.id}
              className="glass rounded-2xl p-6 hover:glow transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary-400" />
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => setMaster(resume.id)}
                    className="text-surface-500 hover:text-amber-400 transition-colors"
                    title="Set as master"
                  >
                    <Star className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => deleteResume(resume.id)}
                    className="text-surface-500 hover:text-red-400 transition-colors"
                    title="Delete resume"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <h3 className="font-semibold text-white mb-1">{resume.title}</h3>
              <div className="flex items-center gap-2 text-xs text-surface-500">
                <Calendar className="w-3 h-3" />
                {new Date(resume.created_at).toLocaleDateString()}
              </div>
              {resume.is_master && (
                <div className="mt-3 inline-flex items-center gap-1 text-xs text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg">
                  <Star className="w-3 h-3 fill-current" />
                  Master Resume
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
