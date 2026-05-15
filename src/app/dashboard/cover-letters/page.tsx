"use client";

import { FileEdit, Copy, Calendar } from "lucide-react";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useUser } from "@/components/AuthContext";

type CoverLetterRow = {
  id: string;
  company_name: string | null;
  job_title: string;
  cover_letter: string;
  created_at: string;
};

export default function CoverLettersPage() {
  const { user } = useUser();
  const [coverLetters, setCoverLetters] = useState<CoverLetterRow[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!user) return;

    const load = async () => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("tailored_resumes")
        .select("id, company_name, job_title, cover_letter, created_at")
        .eq("user_id", user.id)
        .not("cover_letter", "is", null)
        .order("created_at", { ascending: false });

      if (error) {
        setMessage(error.message);
        return;
      }

      setCoverLetters((data ?? []) as CoverLetterRow[]);
    };

    load();
  }, [user]);

  const copyCoverLetter = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setMessage("Copied to clipboard.");
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-white flex items-center gap-3">
          <FileEdit className="w-7 h-7 text-amber-400" />
          Cover Letters
        </h1>
        <p className="text-surface-400 mt-1">
          AI-generated cover letters in professional Indian English
        </p>
      </div>

      {message && (
        <div className="rounded-xl border border-primary-500/20 bg-primary-500/10 px-4 py-3 text-sm text-primary-200">
          {message}
        </div>
      )}

      {coverLetters.length === 0 ? (
        <div className="glass rounded-2xl p-16 text-center">
          <div className="w-20 h-20 rounded-2xl bg-amber-500/10 flex items-center justify-center mx-auto mb-6">
            <FileEdit className="w-10 h-10 text-amber-400" />
          </div>
          <h2 className="font-display font-semibold text-xl text-white mb-3">
            No Cover Letters Yet
          </h2>
          <p className="text-surface-400 max-w-md mx-auto mb-8">
            Cover letters are generated automatically when you tailor a resume.
            Go to Tailor Resume to create your first one.
          </p>
          <a
            href="/dashboard/tailor"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-medium px-6 py-3 rounded-xl hover:shadow-lg hover:shadow-primary-500/20 transition-all"
          >
            Tailor Resume to Generate
          </a>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {coverLetters.map((cl) => (
            <div
              key={cl.id}
              className="glass rounded-2xl p-6 hover:glow transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-white">
                    {cl.company_name || "Company not specified"}
                  </h3>
                  <p className="text-sm text-surface-400">{cl.job_title}</p>
                </div>
                <button
                  onClick={() => copyCoverLetter(cl.cover_letter)}
                  className="flex items-center gap-1.5 text-xs text-primary-400 hover:text-primary-300 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </button>
              </div>
              <p className="text-surface-400 text-sm line-clamp-3 mb-3">
                {cl.cover_letter}
              </p>
              <div className="flex items-center gap-2 text-xs text-surface-500">
                <Calendar className="w-3 h-3" />
                {new Date(cl.created_at).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
