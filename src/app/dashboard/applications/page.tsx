"use client";

import { useCallback, useEffect, useState } from "react";
import {
  KanbanSquare,
  Plus,
  Calendar,
  MoreVertical,
  Building2,
  Download,
  Mail,
  Clock,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useUser } from "@/components/AuthContext";
import { APPLICATION_STATUSES, type Application, type ApplicationStatus } from "@/types/application";

export default function ApplicationsPage() {
  const { user } = useUser();
  const [applications, setApplications] = useState<Application[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    company_name: "",
    job_title: "",
    platform: "linkedin",
    status: "applied" as ApplicationStatus,
    job_url: "",
    follow_up_date: "",
    notes: "",
  });
  const [message, setMessage] = useState("");

  const loadApplications = useCallback(async () => {
    if (!user) return;
    const supabase = createClient();
    const { data, error } = await supabase
      .from("applications")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(error.message);
      return;
    }
    setApplications((data ?? []) as Application[]);
  }, [user]);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  const getStatusApps = (status: ApplicationStatus) =>
    applications.filter((a) => a.status === status);

  const addApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const supabase = createClient();
    const { error } = await supabase.from("applications").insert({
      user_id: user.id,
      company_name: form.company_name,
      job_title: form.job_title,
      platform: form.platform,
      status: form.status,
      job_url: form.job_url || null,
      follow_up_date: form.follow_up_date ? new Date(form.follow_up_date).toISOString() : null,
      notes: form.notes || null,
      applied_at: form.status === "applied" ? new Date().toISOString() : null,
    });

    if (error) {
      setMessage(error.message);
      return;
    }

    setShowAdd(false);
    setForm({
      company_name: "",
      job_title: "",
      platform: "linkedin",
      status: "applied",
      job_url: "",
      follow_up_date: "",
      notes: "",
    });
    loadApplications();
  };

  const updateStatus = async (id: string, status: ApplicationStatus) => {
    if (!user) return;
    const supabase = createClient();
    const { error } = await supabase
      .from("applications")
      .update({ status })
      .eq("id", id)
      .eq("user_id", user.id);
    if (error) setMessage(error.message);
    loadApplications();
  };

  const sendFollowUp = async (applicationId: string) => {
    const res = await fetch("/api/send-follow-up", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ applicationId }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      setMessage(data?.error || "Could not send follow-up email.");
      return;
    }
    setMessage(data?.skipped ? "Follow-up email skipped. Configure RESEND_API_KEY to send emails." : "Follow-up email sent.");
  };

  const exportApplications = () => {
    const headers = [
      "company_name",
      "job_title",
      "platform",
      "status",
      "applied_at",
      "follow_up_date",
      "salary_range",
      "job_url",
      "notes",
    ];
    const csv = [
      headers.join(","),
      ...applications.map((app) =>
        headers
          .map((header) => `"${String(app[header as keyof Application] ?? "").replace(/"/g, '""')}"`)
          .join(",")
      ),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "resumekraft-applications.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const deleteApplication = async (id: string) => {
    if (!user) return;
    const supabase = createClient();
    const { error } = await supabase
      .from("applications")
      .delete()
      .eq("id", id)
      .eq("user_id", user.id);
    if (error) setMessage(error.message);
    loadApplications();
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 flex items-center gap-3">
            <KanbanSquare className="w-7 h-7 text-blue-500" />
            Application Tracker
          </h1>
          <p className="text-slate-500 mt-1">
            Track every application from applied to offered
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={exportApplications}
            disabled={applications.length === 0}
            className="flex items-center justify-center gap-2 bg-white text-slate-700 font-medium px-5 py-2.5 rounded-xl text-sm hover:bg-slate-50 transition-all border border-slate-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button
            onClick={() => setShowAdd(true)}
            className="flex items-center justify-center gap-2 bg-brand text-white font-medium px-5 py-2.5 rounded-xl text-sm hover:bg-brand-hover transition-all shadow-md shadow-brand/20"
          >
            <Plus className="w-4 h-4" />
            Add Application
          </button>
        </div>
      </div>

      {message && (
        <div className="rounded-xl border border-brand/20 bg-brand-light px-4 py-3 text-sm text-brand-dark">
          {message}
        </div>
      )}

      {applications.length === 0 ? (
        /* Empty State */
        <div className="bg-white rounded-2xl border border-slate-200 p-16 text-center">
          <div className="w-20 h-20 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-6">
            <KanbanSquare className="w-10 h-10 text-blue-500" />
          </div>
          <h2 className="font-display font-semibold text-xl text-slate-900 mb-3">
            Start Tracking Applications
          </h2>
          <p className="text-slate-500 max-w-md mx-auto mb-8">
            Keep track of every job you&apos;ve applied to. Never miss a follow-up
            and see which resume versions perform best.
          </p>
          <button
            onClick={() => setShowAdd(true)}
            className="inline-flex items-center gap-2 bg-brand text-white font-medium px-6 py-3 rounded-xl hover:bg-brand-hover transition-all shadow-md shadow-brand/20"
          >
            <Plus className="w-5 h-5" />
            Add Your First Application
          </button>
        </div>
      ) : (
        /* Kanban Board */
        <div className="flex gap-4 overflow-x-auto pb-4">
          {APPLICATION_STATUSES.map((status) => (
            <div
              key={status.value}
              className="min-w-[280px] flex-shrink-0"
            >
              <div className="flex items-center gap-2 mb-3 px-1">
                <span className="text-lg">{status.emoji}</span>
                <span className="font-medium text-slate-900 text-sm">
                  {status.label}
                </span>
                <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                  {getStatusApps(status.value).length}
                </span>
              </div>
              <div className="space-y-3">
                {getStatusApps(status.value).map((app) => (
                  <div
                    key={app.id}
                    className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-lg hover:shadow-brand/5 hover:border-brand/20 transition-all cursor-pointer group"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-slate-400" />
                        <span className="font-medium text-slate-900 text-sm">
                          {app.company_name}
                        </span>
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-500 transition-all">
                        <MoreVertical onClick={() => deleteApplication(app.id)} className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-slate-500 text-xs mb-3">
                      {app.job_title}
                    </p>
                    <div className="flex items-start justify-between gap-3 text-xs text-slate-500">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {app.applied_at ? new Date(app.applied_at).toLocaleDateString() : "Not applied"}
                        </div>
                        {app.follow_up_date && (
                          <button
                            onClick={() => sendFollowUp(app.id)}
                            className="flex items-center gap-1 text-amber-600 hover:text-amber-500"
                          >
                            <Mail className="w-3 h-3" />
                            Follow up {new Date(app.follow_up_date).toLocaleDateString()}
                          </button>
                        )}
                      </div>
                      <select
                        value={app.status}
                        onChange={(e) => updateStatus(app.id, e.target.value as ApplicationStatus)}
                        className="capitalize bg-slate-50 px-2 py-0.5 rounded border border-slate-200 text-slate-700"
                      >
                        {APPLICATION_STATUSES.map((item) => (
                          <option key={item.value} value={item.value}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {showAdd && (
        <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <form onSubmit={addApplication} className="bg-white rounded-t-2xl sm:rounded-2xl border border-slate-200 shadow-2xl p-5 sm:p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto space-y-4">
            <h2 className="font-display font-semibold text-xl text-slate-900">Add Application</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                required
                value={form.company_name}
                onChange={(e) => setForm({ ...form, company_name: e.target.value })}
                placeholder="Company"
                className="bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all"
              />
              <input
                required
                value={form.job_title}
                onChange={(e) => setForm({ ...form, job_title: e.target.value })}
                placeholder="Job title"
                className="bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all"
              />
              <select
                value={form.platform}
                onChange={(e) => setForm({ ...form, platform: e.target.value })}
                className="bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all"
              >
                <option value="linkedin">LinkedIn</option>
                <option value="indeed">Indeed</option>
                <option value="glassdoor">Glassdoor</option>
                <option value="company_portal">Company Portal</option>
                <option value="naukri">Naukri</option>
                <option value="foundit">Foundit</option>
                <option value="instahyre">Instahyre</option>
                <option value="other">Other</option>
              </select>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as ApplicationStatus })}
                className="bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all"
              >
                {APPLICATION_STATUSES.map((status) => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>
            <input
              value={form.job_url}
              onChange={(e) => setForm({ ...form, job_url: e.target.value })}
              placeholder="Job URL"
              className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all"
            />
            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm text-slate-600">
                <Clock className="w-4 h-4 text-slate-400" />
                Follow-up date
              </span>
              <input
                type="date"
                value={form.follow_up_date}
                onChange={(e) => setForm({ ...form, follow_up_date: e.target.value })}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all"
              />
            </label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Notes"
              rows={3}
              className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 resize-none focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all"
            />
            <div className="flex gap-3">
              <button type="button" onClick={() => setShowAdd(false)} className="flex-1 py-3 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors font-medium">
                Cancel
              </button>
              <button type="submit" className="flex-1 py-3 rounded-xl bg-brand text-white font-medium hover:bg-brand-hover transition-all shadow-md shadow-brand/20">
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
