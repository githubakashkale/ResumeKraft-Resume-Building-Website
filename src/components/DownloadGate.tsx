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
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  Loader2,
  CheckCircle2,
  X,
  FileDown,
  AlertCircle,
} from "lucide-react";
import { useUser } from "@/components/AuthContext";
import { PLANS, canUpgradePlan, isPlanExpired } from "@/types/subscription";

/* ─── Types ───────────────────────────────────────── */

type DownloadFormat = "pdf" | "docx";

const RETURN_PATH_KEY = "resumekraft-return-path";
const PENDING_DOWNLOAD_KEY = "resumekraft-pending-download";

interface DownloadGateContextValue {
  requestDownload: (format: DownloadFormat) => void;
  showUpgradeModal: (reason?: string) => void;
}

const DownloadGateContext = createContext<DownloadGateContextValue | null>(null);

export function useDownloadGate() {
  const ctx = useContext(DownloadGateContext);
  if (!ctx)
    throw new Error("useDownloadGate must be used within DownloadGateProvider");
  return ctx;
}

/* ─── Provider ────────────────────────────────────── */

interface DownloadGateProviderProps {
  children: ReactNode;
  onDownloadPdf: () => Promise<void>;
  onDownloadDocx: () => Promise<void>;
}

export function DownloadGateProvider({
  children,
  onDownloadPdf,
  onDownloadDocx,
}: DownloadGateProviderProps) {
  const { user, profile, refreshProfile } = useUser();
  const pathname = usePathname();
  const [showModal, setShowModal] = useState(false);
  const [modalReason, setModalReason] = useState<string | null>(null);
  const [pendingFormat, setPendingFormat] = useState<DownloadFormat | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const paymentPendingRef = useRef(false);
  const resumedDownloadRef = useRef(false);

  const currentPath = useMemo(() => {
    if (typeof window === "undefined") {
      return pathname;
    }
    return `${window.location.pathname}${window.location.search}`;
  }, [pathname]);

  const executeDownload = useCallback(
    async (format: DownloadFormat) => {
      setIsDownloading(true);
      try {
        // DOCX is generated client-side, so the server must authorize it before generation.
        // PDF authorization and quota recording happen inside /api/generate-pdf.
        if (format === "docx") {
          const res = await fetch("/api/record-download", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ format }),
          });

          const data = await res.json().catch(() => null);

          if (!res.ok || !data?.allowed) {
            setShowModal(true);
            setModalReason(
              data?.error ||
                "You have reached your resume download limit. Please upgrade your plan to continue downloading resumes."
            );
            setIsDownloading(false);
            await refreshProfile();
            return;
          }
        }

        // Perform actual download action
        if (format === "pdf") {
          await onDownloadPdf();
        } else {
          await onDownloadDocx();
        }

        await refreshProfile();
        setDownloadSuccess(true);
        setTimeout(() => {
          setDownloadSuccess(false);
          setShowModal(false);
          setPendingFormat(null);
          setModalReason(null);
        }, 2000);
      } catch (err) {
        console.error("Download error:", err);
        const message = err instanceof Error ? err.message : "Download failed. Please try again.";
        setModalReason(message);
        if (message.toLowerCase().includes("limit") || message.toLowerCase().includes("upgrade")) {
          setShowModal(true);
        }
      } finally {
        setIsDownloading(false);
      }
    },
    [onDownloadPdf, onDownloadDocx, refreshProfile]
  );

  const requestDownload = useCallback(
    (format: DownloadFormat) => {
      if (!user) {
        if (format === "pdf") {
          void executeDownload(format);
          return;
        }

        if (typeof window !== "undefined") {
          localStorage.setItem(RETURN_PATH_KEY, currentPath);
          localStorage.setItem(PENDING_DOWNLOAD_KEY, format);
          window.location.href = `/login?next=${encodeURIComponent(currentPath)}`;
        }
        return;
      }

      const isExpired = isPlanExpired(profile?.plan_expires_at);
      const downloadsUsed = profile?.downloads_used ?? 0;
      const downloadsLimit = profile?.downloads_limit ?? 0;
      const hasActivePlan = profile?.plan && profile.plan !== "free" && !isExpired;

      // DOCX is paid-only (clean export).
      if (format === "docx" && !hasActivePlan) {
        setPendingFormat(format);
        setModalReason(
          "DOCX downloads require a paid plan. You can download a watermarked PDF for free, or upgrade for clean PDF and DOCX."
        );
        setShowModal(true);
        return;
      }

      // Paid DOCX — enforce clean-export quota in UI; server re-checks.
      if (format === "docx" && hasActivePlan && downloadsUsed >= downloadsLimit) {
        setPendingFormat(format);
        setModalReason(
          `You have reached your clean download limit (${downloadsUsed}/${downloadsLimit}). Upgrade for more DOCX downloads, or export a watermarked PDF instead.`
        );
        setShowModal(true);
        return;
      }

      // PDF: free/expired = watermarked; paid under quota = clean; paid over quota = watermarked fallback (server).
      void executeDownload(format);
    },
    [currentPath, user, profile, executeDownload]
  );

  const showUpgradeModal = useCallback((reason?: string) => {
    setModalReason(reason || "Please upgrade your plan to access this feature.");
    setShowModal(true);
  }, []);

  useEffect(() => {
    if (!user || resumedDownloadRef.current || typeof window === "undefined") {
      return;
    }

    const savedPath = localStorage.getItem(RETURN_PATH_KEY);
    const savedFormat = localStorage.getItem(PENDING_DOWNLOAD_KEY);
    const isFormat = savedFormat === "pdf" || savedFormat === "docx";

    if (savedPath !== currentPath || !isFormat) {
      return;
    }

    resumedDownloadRef.current = true;
    localStorage.removeItem(RETURN_PATH_KEY);
    localStorage.removeItem(PENDING_DOWNLOAD_KEY);

    const isExpired = isPlanExpired(profile?.plan_expires_at);
    const downloadsUsed = profile?.downloads_used ?? 0;
    const downloadsLimit = profile?.downloads_limit ?? 0;
    const hasActivePlan = profile?.plan && profile.plan !== "free" && !isExpired;

    // Resume pending download after login: PDF always OK (clean or watermarked); DOCX needs quota.
    if (savedFormat === "pdf") {
      void executeDownload(savedFormat);
      return;
    }

    if (hasActivePlan && downloadsUsed < downloadsLimit) {
      void executeDownload(savedFormat);
      return;
    }

    setPendingFormat(savedFormat);
    setModalReason(
      savedFormat === "docx" && !hasActivePlan
        ? "DOCX downloads require a paid plan. You can download a watermarked PDF for free, or upgrade below."
        : `You have reached your clean download limit (${downloadsUsed}/${downloadsLimit}). Upgrade for more DOCX downloads, or export a watermarked PDF instead.`
    );
    setShowModal(true);
  }, [currentPath, executeDownload, profile, user]);

  // Handle Razorpay payment flow
  const handlePayment = useCallback(
    async (planId: string) => {
      if (!user) return;

      try {
        const orderRes = await fetch("/api/create-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ planId }),
        });

        type OrderData = { keyId?: string; amount?: number; currency?: string; orderId?: string; plan?: { name: string }; error?: string };
        let orderData: OrderData = {};
        try {
          orderData = (await orderRes.json()) as OrderData;
        } catch {
          throw new Error(`Server returned error (${orderRes.status}). Check Razorpay configuration.`);
        }

        if (!orderRes.ok)
          throw new Error(orderData.error || "Failed to create order.");

        const Razorpay = (window as unknown as { Razorpay: unknown })
          .Razorpay as new (options: Record<string, unknown>) => {
          open: () => void;
        };

        paymentPendingRef.current = true;

        const rzp = new Razorpay({
          key: orderData.keyId,
          amount: orderData.amount,
          currency: orderData.currency,
          name: "ResumeKraft",
          description: `${orderData.plan?.name ?? "Premium"} Plan`,
          order_id: orderData.orderId,
          handler: async (response: {
            razorpay_order_id: string;
            razorpay_payment_id: string;
            razorpay_signature: string;
          }) => {
            try {
              const verifyRes = await fetch("/api/verify-payment", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                  planId,
                }),
              });

              const verified = await verifyRes.json().catch(() => null);

              if (!verifyRes.ok) {
                console.error("Payment verification failed:", verified?.error);
                paymentPendingRef.current = false;
                return;
              }

              await refreshProfile();
              paymentPendingRef.current = false;
              setShowModal(false);

              if (pendingFormat) {
                await executeDownload(pendingFormat);
              }
            } catch (err) {
              console.error("Payment verify error:", err);
              paymentPendingRef.current = false;
            }
          },
          prefill: {
            email: user.email,
            name: profile?.full_name || "",
          },
          theme: { color: "#2490FF" },
          modal: {
            ondismiss: () => {
              paymentPendingRef.current = false;
            },
          },
        });

        rzp.open();
      } catch (err) {
        console.error("Payment error:", err);
        paymentPendingRef.current = false;
        alert(err instanceof Error ? err.message : "Payment checkout failed.");
      }
    },
    [user, profile, pendingFormat, executeDownload, refreshProfile]
  );

  const goToPricing = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem(RETURN_PATH_KEY, currentPath);
    }
    window.location.href = "/dashboard/settings";
  };

  const contextValue: DownloadGateContextValue = { requestDownload, showUpgradeModal };
  const paidPlans = PLANS.filter((p) => p.price > 0);

  return (
    <DownloadGateContext.Provider value={contextValue}>
      {children}

      <Script />

      {/* Subscription / Limit Gate Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => {
                if (!isDownloading) {
                  setShowModal(false);
                  setPendingFormat(null);
                  setModalReason(null);
                }
              }}
            />

            {/* Modal */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-lg bg-white rounded-3xl border border-slate-200 shadow-2xl p-8"
            >
              {/* Close */}
              {!isDownloading && (
                <button
                  onClick={() => {
                    setShowModal(false);
                    setPendingFormat(null);
                    setModalReason(null);
                  }}
                  className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-900 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {downloadSuccess ? (
                /* Download Success */
                <div className="text-center py-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    Download Complete!
                  </h3>
                  <p className="text-slate-500 text-sm">
                    Your resume has been generated and downloaded successfully.
                  </p>
                </div>
              ) : isDownloading ? (
                /* Downloading */
                <div className="text-center py-10">
                  <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    Preparing Download...
                  </h3>
                  <p className="text-slate-500 text-sm">
                    Generating your {pendingFormat?.toUpperCase()} file.
                  </p>
                </div>
              ) : (
                /* Subscription / Upgrade Required Prompt */
                <>
                  <div className="text-center mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center mx-auto mb-4 border border-amber-200">
                      <AlertCircle className="w-7 h-7 text-amber-600" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      Upgrade Required
                    </h3>
                    <p className="text-slate-600 text-sm max-w-sm mx-auto">
                      {modalReason || "You have reached your current plan limit. Upgrade your subscription to continue using premium features."}
                    </p>
                  </div>

                  {/* Quick Plan Upgrades */}
                  <div className="grid gap-3 mb-6">
                    {paidPlans.map((plan) => {
                      const canUpgrade = canUpgradePlan(profile?.plan, profile?.plan_expires_at, plan.id);
                      const isCurrentPlan = profile?.plan === plan.id && !isPlanExpired(profile?.plan_expires_at);

                      return (
                        <button
                          key={plan.id}
                          onClick={() => canUpgrade && handlePayment(plan.id)}
                          disabled={!canUpgrade || isCurrentPlan}
                          className={`flex items-center justify-between p-4 rounded-2xl border transition-all text-left ${
                            plan.highlighted && canUpgrade
                              ? "border-blue-500/40 bg-blue-50/50 hover:border-blue-500 hover:shadow-md"
                              : canUpgrade
                                ? "border-slate-200 hover:border-slate-300 bg-white hover:shadow-sm"
                                : "border-slate-100 bg-slate-50 opacity-60 cursor-not-allowed"
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-900 text-sm">
                                {plan.name}
                              </span>
                              {plan.highlighted && (
                                <span className="text-[10px] font-bold bg-blue-600 text-white px-2 py-0.5 rounded-full">
                                  BEST VALUE
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-500 mt-1 flex items-center gap-3">
                              <span>{plan.downloadsLimit} Downloads</span>
                              <span>•</span>
                              <span>{plan.aiCreationsLimit} AI Creations</span>
                              <span>•</span>
                              <span>{plan.duration_days} Days</span>
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900 text-sm">
                              ₹{plan.price}
                            </span>
                            <div className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                              isCurrentPlan
                                ? "bg-slate-200 text-slate-600"
                                : canUpgrade
                                  ? "bg-blue-600 text-white hover:bg-blue-700"
                                  : "bg-slate-200 text-slate-400"
                            }`}>
                              {isCurrentPlan ? "Active" : canUpgrade ? "Upgrade" : "Locked"}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* View Settings Link */}
                  <button
                    onClick={goToPricing}
                    className="w-full text-center text-sm text-blue-600 hover:text-blue-700 font-semibold transition-colors"
                  >
                    Manage Billing & Subscription →
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </DownloadGateContext.Provider>
  );
}

/* ─── Download Buttons ────────────────────────────── */

export function DownloadPdfButton({
  className,
  label,
}: {
  className?: string;
  label?: string;
}) {
  const { requestDownload } = useDownloadGate();

  return (
    <button
      onClick={() => requestDownload("pdf")}
      className={
        className ??
        "flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-all shadow-md shadow-blue-500/20"
      }
    >
      <Download className="w-4 h-4" />
      {label ?? "Download PDF"}
    </button>
  );
}

export function DownloadDocxButton({
  className,
  label,
}: {
  className?: string;
  label?: string;
}) {
  const { requestDownload } = useDownloadGate();

  return (
    <button
      onClick={() => requestDownload("docx")}
      className={
        className ??
        "flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium transition-all shadow-md"
      }
    >
      <FileDown className="w-4 h-4" />
      {label ?? "Download DOCX"}
    </button>
  );
}

/* ─── Razorpay Script Loader ────────────────────── */

function Script() {
  useEffect(() => {
    if (document.getElementById("razorpay-sdk")) return;
    const script = document.createElement("script");
    script.id = "razorpay-sdk";
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return null;
}
