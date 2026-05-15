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
import { createClient } from "@/lib/supabase/client";
import { useUser } from "@/components/AuthContext";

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
    gradient: "from-primary-600 to-accent-600",
    primary: true,
  },
  {
    title: "Upload Base Resume",
    description: "Upload your master resume (PDF/DOCX) to get started",
    icon: Files,
    href: "/dashboard/resumes",
    gradient: "from-blue-600 to-cyan-600",
  },
  {
    title: "Track Applications",
    description: "Keep track of where you've applied and follow up on time",
    icon: KanbanSquare,
    href: "/dashboard/applications",
    gradient: "from-purple-600 to-pink-600",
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
        color: "text-primary-400",
        bg: "bg-primary-500/10",
      },
      {
        label: "Avg ATS Score",
        value: metrics.avgAts === null ? "—" : `${metrics.avgAts}`,
        icon: Target,
        color: "text-accent-400",
        bg: "bg-accent-500/10",
      },
      {
        label: "Applications",
        value: String(metrics.applications),
        icon: KanbanSquare,
        color: "text-blue-400",
        bg: "bg-blue-500/10",
      },
      {
        label: "Downloads",
        value: String(metrics.downloads),
        icon: FileCheck,
        color: "text-emerald-400",
        bg: "bg-emerald-500/10",
      },
      {
        label: "Base Resumes",
        value: String(metrics.baseResumes),
        icon: Files,
        color: "text-cyan-400",
        bg: "bg-cyan-500/10",
      },
      {
        label: "Interviews",
        value: String(metrics.interviews),
        icon: Sparkles,
        color: "text-amber-400",
        bg: "bg-amber-500/10",
      },
      {
        label: "Offers",
        value: String(metrics.offers),
        icon: FileCheck,
        color: "text-green-400",
        bg: "bg-green-500/10",
      },
    ],
    [metrics]
  );

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-6xl mx-auto space-y-12"
    >
      {/* Welcome */}
      <motion.div variants={itemVariants}>
        <h1 className="font-display font-black text-3xl sm:text-4xl text-white mb-2 tracking-tight">
          Welcome back{profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}.
        </h1>
        <p className="text-surface-400 font-medium text-lg">
          Your AI-powered job application command center. Let&apos;s get you hired.
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="group relative glass rounded-[1.5rem] p-5 hover:bg-white/[0.04] transition-all duration-500 overflow-hidden"
          >
            <div className={`absolute -top-12 -right-12 w-24 h-24 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity ${stat.bg.replace('/10', '/50')}`} />
            
            <div className="flex items-center justify-between mb-5">
              <div className={`w-11 h-11 rounded-2xl ${stat.bg} flex items-center justify-center shadow-lg`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <TrendingUp className="w-5 h-5 text-surface-600 group-hover:text-green-400 transition-colors" />
            </div>
            <div className="font-display font-black text-3xl text-white mb-1 tracking-tighter">
              {stat.value}
            </div>
            <div className="text-[10px] font-black uppercase tracking-widest text-surface-500 group-hover:text-surface-300 transition-colors">{stat.label}</div>
          </div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-3 mb-6">
           <h2 className="font-display font-black text-xl text-white uppercase tracking-wider">
             Quick Actions
           </h2>
           <div className="h-px flex-1 bg-white/5" />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {quickActions.map((action) => (
            <Link
              key={action.title}
              href={action.href}
              className={`group relative glass rounded-[2.5rem] p-10 hover:bg-white/[0.04] transition-all duration-500 hover:-translate-y-2 overflow-hidden flex flex-col h-full ${
                action.primary ? "border border-primary-500/20 shadow-[0_0_40px_rgba(139,92,246,0.1)]" : ""
              }`}
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${action.gradient} opacity-0 group-hover:opacity-[0.08] blur-[60px] transition-opacity duration-700`} />
              
              <div
                className={`w-16 h-16 rounded-[1.25rem] bg-gradient-to-br ${action.gradient} flex items-center justify-center mb-8 shadow-2xl shadow-black/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}
              >
                <action.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="font-display font-black text-xl text-white mb-3 uppercase tracking-tight flex items-center gap-2">
                {action.title}
                {action.primary && <Sparkles className="w-5 h-5 text-accent-500 animate-pulse" />}
              </h3>
              <p className="text-surface-400 font-medium leading-relaxed mb-8 flex-1">
                {action.description}
              </p>
              
              <div className="flex items-center gap-2 text-primary-400 font-black uppercase tracking-widest text-xs group-hover:gap-3 transition-all">
                Get Started
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div variants={itemVariants} className="glass rounded-[2.5rem] p-10 overflow-hidden relative group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/5 rounded-full blur-[100px] -z-10 group-hover:scale-125 transition-transform duration-1000" />
        
        <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/5">
          <h2 className="font-display font-black text-xl text-white uppercase tracking-wider">
            Recent Tailored Resumes
          </h2>
          <Link href="/dashboard/tailor" className="text-xs font-black uppercase tracking-widest text-primary-400 hover:text-primary-300 flex items-center gap-2">
            Create New <Plus className="w-4 h-4" />
          </Link>
        </div>
        
        {recent.length > 0 ? (
          <div className="grid gap-4">
            {recent.map((item) => (
              <div key={item.id} className="group flex items-center justify-between rounded-3xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 p-6 transition-all duration-300">
                <div className="flex items-center gap-5">
                   <div className="w-12 h-12 rounded-2xl bg-surface-800 flex items-center justify-center text-primary-400 font-black">
                      <FileCheck className="w-6 h-6" />
                   </div>
                   <div>
                     <p className="font-black text-white text-lg tracking-tight">{item.job_title}</p>
                     <p className="text-sm font-bold text-surface-500 uppercase tracking-widest mt-0.5">
                       {item.company_name || "Direct Application"}
                     </p>
                   </div>
                </div>
                <div className="flex items-center gap-6">
                   <div className="text-right">
                      <p className="text-xs font-black text-surface-500 uppercase tracking-widest mb-1">ATS Score</p>
                      <span className={`text-xl font-black tracking-tighter ${item.ats_score && item.ats_score > 80 ? "text-emerald-400" : "text-primary-400"}`}>
                        {item.ats_score ? `${item.ats_score}` : "—"}
                      </span>
                   </div>
                   <div className="h-10 w-px bg-white/5" />
                   <Link
                     href="/dashboard/cover-letters"
                     title="View generated cover letters"
                     className="w-10 h-10 rounded-xl bg-surface-800 hover:bg-white hover:text-black flex items-center justify-center transition-all shadow-lg"
                   >
                     <ArrowRight className="w-5 h-5" />
                   </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <div className="w-20 h-20 rounded-[2rem] bg-primary-600/10 flex items-center justify-center mx-auto mb-8 shadow-inner shadow-primary-500/20">
              <Plus className="w-10 h-10 text-primary-400" />
            </div>
            <h3 className="font-display font-black text-2xl text-white mb-3 uppercase tracking-tight">
              Start Your Journey
            </h3>
            <p className="text-surface-400 font-medium max-w-md mx-auto mb-10 text-lg">
              Upload your resume, paste a job description, and let AI create a
              world-class version.
            </p>
            <Link
              href="/dashboard/tailor"
              className="inline-flex items-center gap-3 bg-white text-black hover:bg-surface-100 font-black uppercase tracking-widest px-10 py-5 rounded-2xl transition-all shadow-xl shadow-white/5 hover:-translate-y-1"
            >
              <Wand2 className="w-6 h-6" />
              Tailor Now
            </Link>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
