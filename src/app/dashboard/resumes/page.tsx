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
      structured_data: parsed.structuredData ?? null,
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
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 flex items-center gap-3">
            <Files className="w-7 h-7 text-brand" />
            My Resumes
          </h1>
          <p className="text-slate-500 mt-1">
            Manage your base resumes and tailored versions
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={exportResumes}
            disabled={resumes.length === 0}
            className="flex items-center justify-center gap-2 bg-white text-slate-700 font-medium px-5 py-2.5 rounded-xl text-sm hover:bg-slate-50 transition-all border border-slate-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button
            onClick={() => router.push("/dashboard/resumes/new")}
            className="flex items-center justify-center gap-2 bg-white text-slate-700 font-medium px-5 py-2.5 rounded-xl text-sm hover:bg-slate-50 transition-all border border-slate-200"
          >
            <Plus className="w-4 h-4" />
            Create New Resume
          </button>
          <button
            onClick={() => router.push("/dashboard/resumes/new")}
            className="flex items-center justify-center gap-2 bg-brand text-white font-medium px-5 py-2.5 rounded-xl text-sm hover:bg-brand-hover transition-all shadow-md shadow-brand/20"
          >
            <Upload className="w-4 h-4" />
            Create New Resume
          </button>
        </div>
        <input ref={fileInputRef} type="file" accept=".pdf,.docx" onChange={handleUpload} className="hidden" />
      </div>

      {message && (
        <div className="rounded-xl border border-brand/20 bg-brand-light px-4 py-3 text-sm text-brand-dark">
          {message}
        </div>
      )}

      {resumes.length === 0 ? (
        /* Empty State */
        <div className="bg-white rounded-2xl border border-slate-200 p-16 text-center">
          <div className="w-20 h-20 rounded-2xl bg-brand-light flex items-center justify-center mx-auto mb-6">
            <Upload className="w-10 h-10 text-brand" />
          </div>
          <h2 className="font-display font-semibold text-xl text-slate-900 mb-3">
            Upload Your First Resume
          </h2>
          <p className="text-slate-500 max-w-md mx-auto mb-8">
            Upload your master resume (PDF or DOCX). We&apos;ll parse it automatically
            and use it as the base for all your tailored versions.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <label className="inline-flex items-center gap-2 bg-brand text-white font-medium px-6 py-3 rounded-xl cursor-pointer hover:bg-brand-hover transition-all shadow-md shadow-brand/20">
              <Upload className="w-5 h-5" />
              Upload PDF or DOCX
              <input type="file" accept=".pdf,.docx" onChange={handleUpload} className="hidden" />
            </label>
            <button
              onClick={() => router.push("/dashboard/resumes/new")}
              className="inline-flex items-center gap-2 bg-white text-slate-700 font-medium px-6 py-3 rounded-xl hover:bg-slate-50 transition-all border border-slate-200"
            >
              <Plus className="w-5 h-5" />
              Create New Resume
            </button>
          </div>
          <p className="text-slate-400 text-sm mt-6">
            Or go to{" "}
            <a href="/dashboard/tailor" className="text-brand hover:underline">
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
              className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg hover:shadow-brand/5 hover:border-brand/20 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-brand-light flex items-center justify-center">
                  <FileText className="w-6 h-6 text-brand" />
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => setMaster(resume.id)}
                    className="text-slate-400 hover:text-amber-500 transition-colors"
                    title="Set as master"
                  >
                    <Star className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => deleteResume(resume.id)}
                    className="text-slate-400 hover:text-red-500 transition-colors"
                    title="Delete resume"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">{resume.title}</h3>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Calendar className="w-3 h-3" />
                {new Date(resume.created_at).toLocaleDateString()}
              </div>
              {resume.is_master && (
                <div className="mt-3 inline-flex items-center gap-1 text-xs text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg">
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
