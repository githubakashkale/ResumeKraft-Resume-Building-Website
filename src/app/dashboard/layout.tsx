"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Wand2,
  Files,
  KanbanSquare,
  FileEdit,
  Settings,
  LogOut,
  Menu,
  Sparkles,
  FilePlus2,
  FileSearch,
  MessageSquare,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { AuthProvider, useUser } from "@/components/AuthContext";
import { cn } from "@/lib/utils";
import { PLANS, isPlanExpired } from "@/types/subscription";
import { checkAiCredits } from "@/lib/subscription";
import { BrandLogo } from "@/components/ui/BrandLogo";

const sidebarLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/resumes/new", label: "Create Resume", icon: FilePlus2, highlight: true },
  { href: "/dashboard/tailor", label: "Tailor Resume", icon: Wand2 },
  { href: "/dashboard/ats", label: "ATS Analyzer", icon: FileSearch },
  { href: "/dashboard/interview", label: "Interview Prep", icon: MessageSquare },
  { href: "/dashboard/resumes", label: "My Resumes", icon: Files },
  { href: "/dashboard/applications", label: "Applications", icon: KanbanSquare },
  { href: "/dashboard/cover-letters", label: "Cover Letters", icon: FileEdit },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

import { AnimatePresence, motion } from "framer-motion";

const publicDashboardPaths = new Set([
  "/dashboard/resumes/new",
  "/dashboard/resumes/create",
  "/dashboard/resumes/upload",
  "/dashboard/resumes/ai",
  "/dashboard/tailor",
]);

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <DashboardShell>{children}</DashboardShell>
    </AuthProvider>
  );
}

function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, profile, loading, signOut } = useUser();
  const isPublicDashboardPage = publicDashboardPaths.has(pathname);

  useEffect(() => {
    if (!loading && !user && !isPublicDashboardPage) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [isPublicDashboardPage, loading, pathname, router, user]);

  const initials =
    profile?.full_name
      ?.split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") ||
    user?.email?.slice(0, 1).toUpperCase() ||
    "U";

  const handleLogout = async () => {
    await signOut();
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-slate-200">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-slate-100">
        <BrandLogo href="/" size="md" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "relative flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all group",
                isActive
                  ? "bg-brand-light text-brand-dark"
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
              )}
            >
              <link.icon className={cn("w-5 h-5 transition-colors", isActive ? "text-brand" : "group-hover:text-brand")} />
              <span className="flex-1">{link.label}</span>
              {link.highlight && !isActive && (
                <div className="flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-brand animate-pulse" />
                </div>
              )}
              {isActive && (
                <div className="w-1.5 h-1.5 rounded-full bg-brand" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Plan CTA — only for logged-in users */}
      {user && (() => {
        const isPaid = Boolean(profile?.plan && profile.plan !== "free");
        const isExpired = isPaid && isPlanExpired(profile?.plan_expires_at);
        const planLabel = PLANS.find((p) => p.id === profile?.plan)?.name ?? "Free";
        const downloadsLeft = Math.max(
          0,
          (profile?.downloads_limit ?? 0) - (profile?.downloads_used ?? 0)
        );
        const aiCreationsLeft = Math.max(
          0,
          (profile?.ai_creations_limit ?? 0) - (profile?.ai_creations_used ?? 0)
        );
        const aiCredits = checkAiCredits(profile ?? {});

        return (
          <div className="px-4 pb-4">
            <div className="rounded-2xl bg-brand-light border border-brand/10 p-5 relative overflow-hidden">
              <p className="text-xs font-bold text-brand uppercase tracking-widest mb-1">
                {isExpired ? "Plan Expired" : isPaid ? `${planLabel} Active` : "Free Member"}
              </p>
              <div className="text-xs font-medium text-slate-700 mb-3 space-y-0.5">
                {isExpired ? (
                  <>
                    <p className="font-semibold text-red-600">Renew for clean PDF & full AI</p>
                    <p className="text-slate-500">Watermarked PDF still available</p>
                  </>
                ) : isPaid ? (
                  <>
                    <p className="font-semibold text-slate-800">{downloadsLeft} Clean downloads left</p>
                    <p className="text-slate-500">{aiCreationsLeft} AI creations left</p>
                    <p className="text-slate-500">
                      {aiCredits.remaining}/{aiCredits.limit} AI credits left
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold text-slate-800">
                      {aiCredits.remaining}/{aiCredits.limit} AI credits left
                    </p>
                    <p className="text-slate-500">Watermarked PDF · Upgrade for clean export</p>
                  </>
                )}
              </div>
              <Link
                href="/dashboard/settings"
                className="block text-center text-xs font-bold bg-brand text-white py-2.5 rounded-xl hover:bg-brand-hover transition-all shadow-md shadow-brand/20"
              >
                {isExpired ? "Renew Plan" : isPaid ? "Manage / Upgrade" : "Upgrade Plan"}
              </Link>
            </div>
          </div>
        );
      })()}

      {/* Guest sign-in prompt */}
      {!user && !loading && (
        <div className="px-4 pb-4">
          <div className="rounded-2xl bg-brand-light border border-brand/10 p-5 relative overflow-hidden">
            <p className="text-xs font-bold text-brand uppercase tracking-widest mb-1">
              Guest Mode
            </p>
            <p className="text-sm font-bold text-slate-800 mb-4">
              Sign in to save your resume permanently
            </p>
            <Link
              href={`/login?next=${encodeURIComponent(pathname)}`}
              className="block text-center text-xs font-bold bg-brand text-white py-2.5 rounded-xl hover:bg-brand-hover transition-all shadow-md shadow-brand/20"
            >
              Sign In
            </Link>
          </div>
        </div>
      )}

      {/* Logout — only for logged-in users */}
      {user && (
        <div className="px-4 pb-6">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm font-bold text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all group"
          >
            <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Sign Out
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900 selection:bg-brand/20 selection:text-brand-dark">
      {loading && (
        <div className="fixed top-0 left-0 right-0 z-[100] h-0.5">
          <motion.div
            className="h-full bg-brand"
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{
              animation: "shimmer 1.5s linear infinite",
            }}
          />
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-72 flex-col fixed inset-y-0 left-0 z-40">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute left-0 top-0 bottom-0 w-80"
            >
              <SidebarContent />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 lg:ml-72 flex flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 sm:px-10 py-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-900 transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="flex-1" />
          
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold text-slate-800">{profile?.full_name || "User"}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    {PLANS.find(p => p.id === profile?.plan)?.name || "Free"} Account
                  </p>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-brand flex items-center justify-center text-white text-sm font-black shadow-md shadow-brand/20">
                  {initials}
                </div>
              </>
            ) : (
              !loading && (
                <Link
                  href={`/login?next=${encodeURIComponent(pathname)}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover transition-all hover:shadow-lg hover:shadow-brand/20 hover:-translate-y-0.5"
                >
                  Sign In
                </Link>
              )
            )}
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 flex flex-col p-6 sm:p-10 lg:p-12 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 flex flex-col"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
