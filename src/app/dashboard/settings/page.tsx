"use client";

import { useEffect, useState } from "react";
import {
  Settings,
  User,
  CreditCard,
  Shield,
  Check,
  X,
  Crown,
  Sparkles,
  Download,
} from "lucide-react";
import { PLANS, canUpgradePlan, getEffectiveBenefits } from "@/types/subscription";
import { createClient } from "@/lib/supabase/client";
import { useUser } from "@/components/AuthContext";

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => { open: () => void };
  }
}

type RazorpayResponse = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

type RazorpayOptions = {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: {
    name: string;
    email: string;
  };
  handler: (response: RazorpayResponse) => Promise<void>;
};

export default function SettingsPage() {
  const { user, profile, refreshProfile } = useUser();
  const [activeTab, setActiveTab] = useState<"profile" | "billing" | "privacy">(
    "profile"
  );
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [checkoutPlanId, setCheckoutPlanId] = useState<string | null>(null);
  const [profileForm, setProfileForm] = useState({
    full_name: "",
    email: "",
    current_designation: "",
    experience_years: "",
    notice_period: "",
    target_role: "",
  });

  useEffect(() => {
    if (!profile) return;
    setProfileForm({
      full_name: profile.full_name ?? "",
      email: profile.email ?? "",
      current_designation: profile.current_designation ?? "",
      experience_years: profile.experience_years?.toString() ?? "",
      notice_period: profile.notice_period ?? "",
      target_role: profile.target_role ?? "",
    });
  }, [profile]);

  const updateProfile = async () => {
    if (!user) return;
    setSaving(true);
    const supabase = createClient();
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: profileForm.full_name || null,
        current_designation: profileForm.current_designation || null,
        experience_years: profileForm.experience_years
          ? Number(profileForm.experience_years)
          : null,
        notice_period: profileForm.notice_period || null,
        target_role: profileForm.target_role || null,
      })
      .eq("id", user.id);

    setSaving(false);
    if (error) {
      setMessage(error.message);
      return;
    }
    await refreshProfile();
    setMessage("Profile saved.");
  };

  const loadRazorpay = () =>
    new Promise<boolean>((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const startCheckout = async (planId: string) => {
    setMessage("");
    setCheckoutPlanId(planId);

    try {
      const loaded = await loadRazorpay();
      if (!loaded) {
        setMessage("Could not load Razorpay checkout.");
        return;
      }

      const orderRes = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId }),
      });

      type CreateOrderResult = {
        keyId?: string;
        amount?: number;
        currency?: string;
        orderId?: string;
        plan?: { name: string };
        error?: string;
      };

      let orderResData: CreateOrderResult = {};
      try {
        orderResData = (await orderRes.json()) as CreateOrderResult;
      } catch {
        setMessage(`Server error (${orderRes.status}). Check server env keys or logs.`);
        return;
      }

      if (!orderRes.ok || !orderResData.keyId || !orderResData.orderId || !orderResData.plan || !orderResData.amount) {
        setMessage(orderResData.error || "Could not create payment order.");
        return;
      }

      if (!window.Razorpay) {
        setMessage("Razorpay checkout is unavailable.");
        return;
      }

      const razorpay = new window.Razorpay({
        key: orderResData.keyId,
        amount: orderResData.amount,
        currency: orderResData.currency || "INR",
        name: "ResumeKraft",
        description: `${orderResData.plan.name} plan`,
        order_id: orderResData.orderId,
        prefill: {
          name: profile?.full_name ?? "",
          email: profile?.email ?? user?.email ?? "",
        },
        handler: async (response) => {
          try {
            const verifyRes = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ ...response, planId }),
            });
            type VerifyResult = { planName?: string; error?: string };
            let verifiedResData: VerifyResult = {};
            try {
              verifiedResData = (await verifyRes.json()) as VerifyResult;
            } catch {
              setMessage(`Verification server error (${verifyRes.status}). Reload page.`);
              return;
            }
            if (!verifyRes.ok) {
              setMessage(verifiedResData.error || "Payment verification failed.");
              return;
            }
            await refreshProfile();
            setActiveTab("billing");
            setMessage(
              `${verifiedResData.planName || "Plan"} activated on your profile. Enjoy your premium features!`
            );
          } catch {
            setMessage("Payment succeeded but profile refresh failed. Reload the page.");
          }
        },
      });

      razorpay.open();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Checkout failed.");
    } finally {
      setCheckoutPlanId(null);
    }
  };

  // Get active benefits
  const activeBenefits = getEffectiveBenefits(
    profile?.plan,
    profile?.plan_expires_at
  );

  const isExpired =
    profile?.plan !== "free" &&
    profile?.plan_expires_at &&
    new Date(profile.plan_expires_at) <= new Date();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 flex items-center gap-3">
          <Settings className="w-7 h-7 text-slate-400" />
          Settings
        </h1>
      </div>

      {message && (
        <div className="rounded-xl border border-brand/20 bg-brand-light px-4 py-3 text-sm text-brand-dark">
          {message}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-slate-100 rounded-xl">
        {[
          { key: "profile" as const, label: "Profile", icon: User },
          { key: "billing" as const, label: "Billing & Plan", icon: CreditCard },
          { key: "privacy" as const, label: "Privacy", icon: Shield },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.key
                ? "bg-white text-brand shadow-sm"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Profile Tab */}
      {activeTab === "profile" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
          <h2 className="font-semibold text-slate-900">Profile Information</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-slate-600 mb-2">Full Name</label>
              <input
                type="text"
                value={profileForm.full_name}
                onChange={(e) => setProfileForm({ ...profileForm, full_name: e.target.value })}
                placeholder="Your name"
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-600 mb-2">Email</label>
              <input
                type="email"
                value={profileForm.email}
                placeholder="you@example.com"
                disabled
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-400 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-600 mb-2">Current Role</label>
              <input
                type="text"
                value={profileForm.current_designation}
                onChange={(e) => setProfileForm({ ...profileForm, current_designation: e.target.value })}
                placeholder="e.g., Software Engineer"
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-600 mb-2">Experience (years)</label>
              <input
                type="number"
                value={profileForm.experience_years}
                onChange={(e) => setProfileForm({ ...profileForm, experience_years: e.target.value })}
                placeholder="e.g., 3"
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-600 mb-2">Notice Period</label>
              <select
                value={profileForm.notice_period}
                onChange={(e) => setProfileForm({ ...profileForm, notice_period: e.target.value })}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all"
              >
                <option value="">Not specified</option>
                <option value="Immediate">Immediate</option>
                <option value="15 days">15 days</option>
                <option value="30 days">30 days</option>
                <option value="60 days">60 days</option>
                <option value="90 days">90 days</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-600 mb-2">Target Role</label>
              <input
                type="text"
                value={profileForm.target_role}
                onChange={(e) => setProfileForm({ ...profileForm, target_role: e.target.value })}
                placeholder="e.g., Senior Software Engineer"
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all"
              />
            </div>
          </div>
          <button
            onClick={updateProfile}
            disabled={saving}
            className="bg-brand text-white font-medium px-6 py-3 rounded-xl hover:bg-brand-hover transition-all disabled:opacity-60 shadow-md shadow-brand/20"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      )}

      {/* Billing Tab */}
      {activeTab === "billing" && (
        <div className="space-y-6">
          {/* Current Plan Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-semibold text-slate-900">Current Plan & Usage</h2>
              <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${
                isExpired
                  ? "bg-red-50 text-red-600"
                  : profile?.plan === "free" || !profile?.plan
                    ? "bg-slate-100 text-slate-600"
                    : "bg-brand-light text-brand"
              }`}>
                {isExpired ? "Expired" : profile?.plan ?? "free"} Plan
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 mb-6">
              <div className="flex items-center justify-between mb-1">
                <div>
                  <p className="text-slate-900 font-medium capitalize">
                    {PLANS.find((plan) => plan.id === (profile?.plan ?? "free"))?.name ?? "Free"}
                  </p>
                  <p className="text-slate-500 text-sm">
                    {isExpired
                      ? "Your plan has expired. Upgrade to continue downloading resumes and creating resumes with AI."
                      : profile?.plan_expires_at
                        ? `Active until ${new Date(profile.plan_expires_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}`
                        : profile?.plan === "free" || !profile?.plan
                          ? "Purchase a plan to unlock resume downloads & AI resume creations"
                          : "Subscription active"}
                  </p>
                </div>
              </div>
            </div>

            {/* Usage Progress Cards */}
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              {/* Resume Downloads */}
              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                <div className="flex items-center justify-between text-sm font-medium">
                  <span className="text-slate-700 flex items-center gap-2">
                    <Download className="w-4 h-4 text-blue-600" />
                    Resume Downloads
                  </span>
                  <span className="text-slate-900 font-bold">
                    {profile?.downloads_used ?? 0} / {profile?.downloads_limit ?? activeBenefits.downloadsLimit}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full transition-all"
                    style={{
                      width: `${Math.min(
                        100,
                        ((profile?.downloads_used ?? 0) /
                          Math.max(1, (profile?.downloads_limit ?? activeBenefits.downloadsLimit) || 1)) *
                          100
                      )}%`,
                    }}
                  />
                </div>
                <p className="text-xs text-slate-400">
                  {Math.max(0, (profile?.downloads_limit ?? activeBenefits.downloadsLimit) - (profile?.downloads_used ?? 0))} remaining
                </p>
              </div>

              {/* AI Resume Creations */}
              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                <div className="flex items-center justify-between text-sm font-medium">
                  <span className="text-slate-700 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    AI Resume Creations
                  </span>
                  <span className="text-slate-900 font-bold">
                    {profile?.ai_creations_used ?? 0} / {profile?.ai_creations_limit ?? activeBenefits.aiCreationsLimit}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-amber-500 rounded-full transition-all"
                    style={{
                      width: `${Math.min(
                        100,
                        ((profile?.ai_creations_used ?? 0) /
                          Math.max(1, (profile?.ai_creations_limit ?? activeBenefits.aiCreationsLimit) || 1)) *
                          100
                      )}%`,
                    }}
                  />
                </div>
                <p className="text-xs text-slate-400">
                  {Math.max(0, (profile?.ai_creations_limit ?? activeBenefits.aiCreationsLimit) - (profile?.ai_creations_used ?? 0))} remaining
                </p>
              </div>
            </div>

            {/* Active Plan Benefits */}
            <div className="pt-4 border-t border-slate-100">
              <h3 className="text-sm font-semibold text-slate-700 mb-3">Your Plan Includes</h3>
              <div className="grid sm:grid-cols-2 gap-2">
                <BenefitItem label="Watermarked PDF" active={activeBenefits.watermarkedPdf || activeBenefits.watermarkFree} />
                <BenefitItem label="Clean PDF (no watermark)" active={activeBenefits.watermarkFree} />
                <BenefitItem label="DOCX Export" active={activeBenefits.docxExport} />
                <BenefitItem label="Ad-free experience" active={activeBenefits.adFree} />
                <BenefitItem label="Premium Templates" active={activeBenefits.premiumTemplates} />
                <BenefitItem label="Cover Letters" active={activeBenefits.coverLetters} />
                <BenefitItem label="Full ATS Feedback" active={activeBenefits.fullAtsFeedback} />
                <BenefitItem label="AI Suggestions" active={activeBenefits.aiSuggestions} />
              </div>
            </div>
          </div>

          {/* Upgrade Plans */}
          <div className="grid md:grid-cols-3 gap-4">
            {PLANS.filter((p) => p.price > 0).map((plan) => {
              const isCurrentActivePlan = profile?.plan === plan.id && !isExpired;
              const canUpgrade = canUpgradePlan(profile?.plan, profile?.plan_expires_at, plan.id);

              return (
                <div
                  key={plan.id}
                  className={`bg-white rounded-2xl border p-6 flex flex-col justify-between transition-all ${
                    plan.highlighted ? "border-brand/40 ring-2 ring-brand/10 shadow-lg" : "border-slate-200 hover:shadow-md"
                  }`}
                >
                  <div>
                    {plan.highlighted && (
                      <div className="flex items-center gap-1 text-xs font-bold text-brand mb-2 uppercase tracking-wide">
                        <Crown className="w-3.5 h-3.5" />
                        Best Value
                      </div>
                    )}
                    <h3 className="font-display font-semibold text-lg text-slate-900">
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline gap-1.5 mt-1 mb-4">
                      <span className="font-display font-bold text-3xl text-slate-900">
                        ₹{plan.price}
                      </span>
                      {plan.originalPrice && (
                        <span className="text-slate-400 line-through text-xs font-medium">
                          ₹{plan.originalPrice}
                        </span>
                      )}
                      <span className="text-slate-500 text-xs">
                        / {plan.duration_days} day{plan.duration_days > 1 ? "s" : ""}
                      </span>
                    </div>

                    <ul className="space-y-2.5 mb-6 text-xs text-slate-600">
                      <li className="flex items-center gap-2 font-medium text-slate-900">
                        <Download className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                        {plan.downloadsLimit} Resume Downloads
                      </li>
                      <li className="flex items-center gap-2 font-medium text-slate-900">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                        {plan.aiCreationsLimit} AI Resume Creations
                      </li>
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-slate-600">
                          <Check className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => startCheckout(plan.id)}
                    disabled={checkoutPlanId === plan.id || !canUpgrade}
                    className={`w-full py-3 rounded-xl text-sm font-semibold transition-all shadow-md ${
                      isCurrentActivePlan
                        ? "bg-slate-100 text-slate-500 cursor-not-allowed border border-slate-200"
                        : canUpgrade
                          ? "bg-brand text-white hover:bg-brand-hover shadow-brand/20"
                          : "bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200"
                    }`}
                  >
                    {isCurrentActivePlan
                      ? "Active Plan"
                      : !canUpgrade
                        ? "Lower Tier"
                        : checkoutPlanId === plan.id
                          ? "Opening checkout…"
                          : `Pay ₹${plan.price} — Upgrade`}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Privacy Tab */}
      {activeTab === "privacy" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
          <h2 className="font-semibold text-slate-900">Privacy & Security</h2>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-green-50 border border-green-200">
              <div className="flex items-center gap-2 text-green-600 font-medium mb-1">
                <Shield className="w-4 h-4" />
                Your Data is Secure
              </div>
              <p className="text-slate-600 text-sm">
                All your data is encrypted and stored securely with Row Level Security.
                No one — not even our team — can access your resumes.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <h3 className="text-slate-900 font-medium mb-1">AI Data Usage</h3>
              <p className="text-slate-500 text-sm">
                Your resume data is sent to Google Gemini AI for processing. Google&apos;s API
                does not use your data for training. Data is processed and discarded.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <h3 className="text-slate-900 font-medium mb-1">Delete Account</h3>
              <p className="text-slate-500 text-sm mb-3">
                Permanently delete your account and all associated data including
                resumes, cover letters, and application history.
              </p>
              <button className="text-red-500 hover:text-red-600 text-sm font-medium transition-colors">
                Delete My Account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Benefit Item Component ─────────────────────── */

function BenefitItem({ label, active }: { label: string; active: boolean }) {
  return (
    <div className={`flex items-center gap-2 text-sm py-1 ${active ? "text-slate-700" : "text-slate-300"}`}>
      {active ? (
        <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
      ) : (
        <X className="w-4 h-4 text-slate-300 flex-shrink-0" />
      )}
      <span className={active ? "" : "line-through"}>{label}</span>
    </div>
  );
}
