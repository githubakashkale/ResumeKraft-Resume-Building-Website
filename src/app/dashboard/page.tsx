"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Wand2,
  Files,
  KanbanSquare,
  TrendingUp,
  Target,
  FileCheck,
  ArrowRight,
  Sparkles,
  Plus,
} from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { TEMPLATE_OPTIONS } from "@/lib/template-config";
import { createClient } from "@/lib/supabase/client";
import { useUser } from "@/components/AuthContext";
import { AdSlot } from "@/components/ads/AdSlot";

type RecentTailoredResume = {
  id: string;
  job_title: string;
  company_name: string | null;
  ats_score: number | null;
  download_count: number | null;
  created_at: string;
};

const quickActions = [
  {
    title: "Tailor Resume for a Job",
    description: "Paste a JD and get an AI-optimized resume in 60 seconds",
    icon: Wand2,
    href: "/dashboard/tailor",
    color: "bg-brand",
    iconBg: "bg-brand",
    primary: true,
  },
  {
    title: "Create New Resume",
    description: "Choose a template and build your resume from scratch, upload, or use AI",
    icon: Files,
    href: "/dashboard/resumes/new",
    color: "bg-blue-600",
    iconBg: "bg-blue-600",
  },
  {
    title: "ATS Analyzer",
    description: "Check structure, keywords, and get actionable recommendations",
    icon: FileCheck,
    href: "/dashboard/ats",
    color: "bg-emerald-600",
    iconBg: "bg-emerald-600",
  },
  {
    title: "Track Applications",
    description: "Keep track of where you've applied and follow up on time",
    icon: KanbanSquare,
    href: "/dashboard/applications",
    color: "bg-blue-700",
    iconBg: "bg-blue-700",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function DashboardPage() {
  const { user, profile } = useUser();
  const [metrics, setMetrics] = useState({
    tailored: 0,
    avgAts: null as number | null,
    applications: 0,
    downloads: 0,
    baseResumes: 0,
    interviews: 0,
    offers: 0,
  });
  const [recent, setRecent] = useState<RecentTailoredResume[]>([]);

  useEffect(() => {
    if (!user) return;

    const load = async () => {
      const supabase = createClient();
      const [tailoredRes, appsRes, resumesRes] = await Promise.all([
        supabase
          .from("tailored_resumes")
          .select("id, job_title, company_name, ats_score, download_count, created_at")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false }),
        supabase
          .from("applications")
          .select("id, status")
          .eq("user_id", user.id),
        supabase
          .from("resumes")
          .select("id", { count: "exact", head: true })
          .eq("user_id", user.id),
      ]);

      const tailored = ((tailoredRes.data ?? []) as RecentTailoredResume[]);
      const applications = (appsRes.data ?? []) as { id: string; status: string }[];
      const scores = tailored
        .map((item) => item.ats_score)
        .filter((score): score is number => typeof score === "number");

      setMetrics({
        tailored: tailored.length,
        avgAts: scores.length
          ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length)
          : null,
        applications: applications.length,
        downloads: tailored.reduce((sum, item) => sum + (item.download_count ?? 0), 0),
        baseResumes: resumesRes.count ?? 0,
        interviews: applications.filter((item) => item.status === "interview").length,
        offers: applications.filter((item) => item.status === "offered").length,
      });
      setRecent(tailored.slice(0, 3));
    };

    load();
  }, [user]);

  const stats = useMemo(
    () => [
      {
        label: "Resumes Tailored",
        value: String(metrics.tailored),
        icon: Wand2,
        color: "text-brand",
        bg: "bg-brand-light",
      },
      {
        label: "Avg ATS Score",
        value: metrics.avgAts === null ? "—" : `${metrics.avgAts}`,
        icon: Target,
        color: "text-blue-600",
        bg: "bg-blue-50",
      },
      {
        label: "Applications",
        value: String(metrics.applications),
        icon: KanbanSquare,
        color: "text-blue-500",
        bg: "bg-blue-50",
      },
      {
        label: "Downloads",
        value: String(metrics.downloads),
        icon: FileCheck,
        color: "text-emerald-500",
        bg: "bg-emerald-50",
      },
      {
        label: "Base Resumes",
        value: String(metrics.baseResumes),
        icon: Files,
        color: "text-cyan-500",
        bg: "bg-cyan-50",
      },
      {
        label: "Interviews",
        value: String(metrics.interviews),
        icon: Sparkles,
        color: "text-amber-500",
        bg: "bg-amber-50",
      },
      {
        label: "Offers",
        value: String(metrics.offers),
        icon: FileCheck,
        color: "text-green-500",
        bg: "bg-green-50",
      },
    ],
    [metrics]
  );

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-6xl mx-auto space-y-10"
    >
      {/* Welcome */}
      <motion.div variants={itemVariants}>
        <h1 className="font-display font-black text-3xl sm:text-4xl text-slate-900 mb-2 tracking-tight">
          Welcome back{profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}.
        </h1>
        <p className="text-slate-500 font-medium text-lg">
          Your AI-powered job application command center. Let&apos;s get you hired.
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="group relative bg-white rounded-2xl p-5 border border-slate-200 hover:border-brand/30 hover:shadow-lg hover:shadow-brand/5 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <TrendingUp className="w-4 h-4 text-slate-300 group-hover:text-green-400 transition-colors" />
            </div>
            <div className="font-display font-black text-3xl text-slate-900 mb-1 tracking-tighter">
              {stat.value}
            </div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{stat.label}</div>
          </div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-3 mb-6">
           <h2 className="font-display font-black text-lg text-slate-800 uppercase tracking-wider">
             Quick Actions
           </h2>
           <div className="h-px flex-1 bg-slate-200" />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {quickActions.map((action) => (
            <Link
              key={action.title}
              href={action.href}
              className={`group relative bg-white rounded-2xl p-8 border border-slate-200 hover:border-brand/30 hover:shadow-xl hover:shadow-brand/5 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full ${
                action.primary ? "ring-1 ring-brand/10" : ""
              }`}
            >
              <div
                className={`w-14 h-14 rounded-2xl ${action.iconBg} flex items-center justify-center mb-6 shadow-lg shadow-brand/10 group-hover:scale-105 group-hover:rotate-2 transition-all duration-300`}
              >
                <action.icon className="w-7 h-7 text-white" />
              </div>
              
              <h3 className="font-display font-bold text-lg text-slate-900 mb-2 flex items-center gap-2">
                {action.title}
                {action.primary && <Sparkles className="w-4 h-4 text-brand animate-pulse" />}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-1">
                {action.description}
              </p>
              
              <div className="flex items-center gap-2 text-brand font-bold text-xs uppercase tracking-widest group-hover:gap-3 transition-all">
                Get Started
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </motion.div>

      <AdSlot placement="dashboard_free" profile={profile} />

      {/* Resume Templates Showcase */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <h2 className="font-display font-black text-lg text-slate-800 uppercase tracking-wider">
              Resume Templates ({TEMPLATE_OPTIONS.length} Available)
            </h2>
            <span className="bg-brand-light text-brand text-xs font-bold px-2.5 py-1 rounded-full">
              11 New Added
            </span>
          </div>
          <Link
            href="/dashboard/resumes/new"
            className="text-xs font-bold uppercase tracking-widest text-brand hover:text-brand-hover flex items-center gap-1.5 transition-colors"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {TEMPLATE_OPTIONS.slice(0, 6).map((tmpl) => (
            <Link
              key={tmpl.value}
              href={`/dashboard/resumes/new?template=${tmpl.value}`}
              className="group relative bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-brand/40 hover:shadow-lg hover:shadow-brand/5 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[3/4] bg-slate-50 overflow-hidden">
                <Image
                  src={tmpl.image}
                  alt={tmpl.label}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  sizes="180px"
                />
                {tmpl.badge && (
                  <span className="absolute top-2 left-2 bg-brand text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                    {tmpl.badge}
                  </span>
                )}
              </div>
              <div className="p-3 border-t border-slate-100 bg-white group-hover:bg-slate-50/80 transition-colors">
                <p className="font-semibold text-xs text-slate-900 truncate">{tmpl.label}</p>
                <p className="text-[10px] text-slate-400 truncate mt-0.5">{tmpl.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div variants={itemVariants} className="bg-white rounded-2xl p-8 border border-slate-200">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
          <h2 className="font-display font-bold text-lg text-slate-800">
            Recent Tailored Resumes
          </h2>
          <Link href="/dashboard/resumes/new" className="text-xs font-bold uppercase tracking-widest text-brand hover:text-brand-hover flex items-center gap-2 transition-colors">
            Create New <Plus className="w-4 h-4" />
          </Link>
        </div>
        
        {recent.length > 0 ? (
          <div className="grid gap-3">
            {recent.map((item) => (
              <div key={item.id} className="group flex items-center justify-between rounded-xl bg-slate-50 hover:bg-brand-light/50 border border-slate-100 p-5 transition-all duration-200">
                <div className="flex items-center gap-4">
                   <div className="w-11 h-11 rounded-xl bg-brand-light flex items-center justify-center text-brand">
                      <FileCheck className="w-5 h-5" />
                   </div>
                   <div>
                     <p className="font-bold text-slate-900">{item.job_title}</p>
                     <p className="text-sm text-slate-500 mt-0.5">
                       {item.company_name || "Direct Application"}
                     </p>
                   </div>
                </div>
                <div className="flex items-center gap-5">
                   <div className="text-right">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">ATS Score</p>
                      <span className={`text-xl font-black tracking-tighter ${item.ats_score && item.ats_score > 80 ? "text-emerald-500" : "text-brand"}`}>
                        {item.ats_score ? `${item.ats_score}` : "—"}
                      </span>
                   </div>
                   <Link
                     href="/dashboard/cover-letters"
                     title="View generated cover letters"
                     className="w-9 h-9 rounded-lg bg-white border border-slate-200 hover:bg-brand hover:text-white hover:border-brand flex items-center justify-center transition-all"
                   >
                     <ArrowRight className="w-4 h-4" />
                   </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-brand-light flex items-center justify-center mx-auto mb-6">
              <Plus className="w-8 h-8 text-brand" />
            </div>
            <h3 className="font-display font-bold text-xl text-slate-900 mb-2">
              Start Your Journey
            </h3>
            <p className="text-slate-500 max-w-md mx-auto mb-8">
              Upload your resume, paste a job description, and let AI create a
              world-class version.
            </p>
            <Link
              href="/dashboard/resumes/new"
              className="inline-flex items-center gap-3 bg-brand text-white hover:bg-brand-hover font-bold px-8 py-4 rounded-xl transition-all shadow-lg shadow-brand/20 hover:-translate-y-0.5"
            >
              <Wand2 className="w-5 h-5" />
              Tailor Now
            </Link>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
