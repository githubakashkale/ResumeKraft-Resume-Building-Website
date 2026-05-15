"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileText,
  LayoutDashboard,
  Wand2,
  Files,
  KanbanSquare,
  FileEdit,
  Settings,
  LogOut,
  Menu,
  Sparkles,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { AuthProvider, useUser } from "@/components/AuthContext";
import { cn } from "@/lib/utils";

const sidebarLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/tailor", label: "Tailor Resume", icon: Wand2, highlight: true },
  { href: "/dashboard/resumes", label: "My Resumes", icon: Files },
  { href: "/dashboard/applications", label: "Applications", icon: KanbanSquare },
  { href: "/dashboard/cover-letters", label: "Cover Letters", icon: FileEdit },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

import { AnimatePresence, motion } from "framer-motion";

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

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, router, user]);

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
    <div className="flex flex-col h-full bg-surface-950/40 backdrop-blur-xl">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3 px-7 py-8 border-b border-white/5">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-900/20">
          <FileText className="w-5 h-5 text-white" />
        </div>
        <span className="font-display font-black text-xl text-white tracking-tight">
          Resume<span className="gradient-text">Kraft</span>
        </span>
      </Link>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-8 space-y-2">
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "relative flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all group overflow-hidden",
                isActive
                  ? "text-white"
                  : "text-surface-400 hover:text-white hover:bg-white/5"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 bg-gradient-to-r from-primary-600/20 to-primary-700/10 border border-primary-500/20 rounded-2xl -z-10"
                />
              )}
              <link.icon className={cn("w-5 h-5 transition-colors", isActive ? "text-primary-400" : "group-hover:text-primary-300")} />
              <span className="flex-1">{link.label}</span>
              {link.highlight && !isActive && (
                <div className="flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-accent-500 animate-pulse" />
                </div>
              )}
              {isActive && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-1.5 h-1.5 rounded-full bg-primary-500 shadow-[0_0_8px_rgba(139,92,246,0.8)]"
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Upgrade CTA */}
      <div className="px-4 pb-4">
        <div className="rounded-3xl bg-gradient-to-br from-primary-600/10 to-accent-600/5 border border-white/5 p-5 relative overflow-hidden group">
          <div className="absolute -top-12 -right-12 w-24 h-24 bg-primary-600/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
          <p className="text-xs font-bold text-primary-400 uppercase tracking-widest mb-1">
            {profile?.plan === "free" ? "Free Member" : `${profile?.plan ?? "Free"} Pro`}
          </p>
          <p className="text-sm font-bold text-white mb-4">
            Unlock Advanced AI Features
          </p>
          <Link
            href="/dashboard/settings"
            className="block text-center text-xs font-bold bg-white text-black py-2.5 rounded-xl hover:bg-surface-200 transition-all shadow-xl shadow-white/5"
          >
            Upgrade to Pro
          </Link>
        </div>
      </div>

      {/* Logout */}
      <div className="px-4 pb-6">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3.5 w-full rounded-2xl text-sm font-bold text-surface-500 hover:text-red-400 hover:bg-red-500/5 transition-all group"
        >
          <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-surface-950 text-white selection:bg-primary-500/30 selection:text-primary-200">
      {loading && (
        <motion.div 
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-surface-950 flex items-center justify-center"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-700 animate-spin flex items-center justify-center">
               <FileText className="w-6 h-6 text-white" />
            </div>
            <p className="text-surface-400 font-bold tracking-widest text-xs uppercase animate-pulse">Initializing...</p>
          </div>
        </motion.div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-72 flex-col border-r border-white/5 fixed inset-y-0 left-0 z-40">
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
              className="absolute inset-0 bg-surface-950/80 backdrop-blur-sm"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute left-0 top-0 bottom-0 w-80 border-r border-white/5"
            >
              <SidebarContent />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 lg:ml-72 flex flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-surface-950/40 backdrop-blur-md border-b border-white/5 px-6 sm:px-10 py-5 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden w-10 h-10 rounded-xl glass-light flex items-center justify-center text-surface-400 hover:text-white transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="flex-1" />
          
          <div className="flex items-center gap-4">
             <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-white">{profile?.full_name || "Guest User"}</p>
                <p className="text-[10px] font-bold text-surface-500 uppercase tracking-widest">{profile?.plan || "Free"} Account</p>
             </div>
             <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center text-white text-sm font-black shadow-lg shadow-primary-900/20 border border-white/10">
                {initials}
             </div>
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
