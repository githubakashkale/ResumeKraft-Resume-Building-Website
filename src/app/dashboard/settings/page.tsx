"use client";

import { useEffect, useState } from "react";
import {
  Settings,
  User,
  CreditCard,
  Shield,
  Check,
  Crown,
} from "lucide-react";
import { PLANS } from "@/types/subscription";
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
    const order = await orderRes.json();

    if (!orderRes.ok) {
      setMessage(order.error || "Could not create payment order.");
      return;
    }

    if (!window.Razorpay) {
      setMessage("Razorpay checkout is unavailable.");
      return;
    }

    const razorpay = new window.Razorpay({
      key: order.keyId,
      amount: order.amount,
      currency: order.currency,
      name: "ResumeKraft",
      description: `${order.plan.name} plan`,
      order_id: order.orderId,
      prefill: {
        name: profile?.full_name ?? "",
        email: profile?.email ?? "",
      },
      handler: async (response) => {
        const verifyRes = await fetch("/api/verify-payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...response, planId }),
        });
        const verified = await verifyRes.json();
        if (!verifyRes.ok) {
          setMessage(verified.error || "Payment verification failed.");
          return;
        }
        await refreshProfile();
        setMessage("Plan upgraded.");
      },
    });

    razorpay.open();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-white flex items-center gap-3">
          <Settings className="w-7 h-7 text-surface-400" />
          Settings
        </h1>
      </div>

      {message && (
        <div className="rounded-xl border border-primary-500/20 bg-primary-500/10 px-4 py-3 text-sm text-primary-200">
          {message}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 p-1 glass rounded-xl">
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
                ? "bg-primary-600/20 text-primary-300 border border-primary-500/20"
                : "text-surface-400 hover:text-white"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Profile Tab */}
      {activeTab === "profile" && (
        <div className="glass rounded-2xl p-6 space-y-6">
          <h2 className="font-semibold text-white">Profile Information</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-surface-300 mb-2">Full Name</label>
              <input
                type="text"
                value={profileForm.full_name}
                onChange={(e) => setProfileForm({ ...profileForm, full_name: e.target.value })}
                placeholder="Your name"
                className="w-full bg-surface-900 border border-surface-700 rounded-xl px-4 py-3 text-white placeholder-surface-600 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm text-surface-300 mb-2">Email</label>
              <input
                type="email"
                value={profileForm.email}
                placeholder="you@example.com"
                disabled
                className="w-full bg-surface-900/50 border border-surface-800 rounded-xl px-4 py-3 text-surface-500 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-sm text-surface-300 mb-2">Current Role</label>
              <input
                type="text"
                value={profileForm.current_designation}
                onChange={(e) => setProfileForm({ ...profileForm, current_designation: e.target.value })}
                placeholder="e.g., Software Engineer"
                className="w-full bg-surface-900 border border-surface-700 rounded-xl px-4 py-3 text-white placeholder-surface-600 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm text-surface-300 mb-2">Experience (years)</label>
              <input
                type="number"
                value={profileForm.experience_years}
                onChange={(e) => setProfileForm({ ...profileForm, experience_years: e.target.value })}
                placeholder="e.g., 3"
                className="w-full bg-surface-900 border border-surface-700 rounded-xl px-4 py-3 text-white placeholder-surface-600 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm text-surface-300 mb-2">Notice Period</label>
              <select
                value={profileForm.notice_period}
                onChange={(e) => setProfileForm({ ...profileForm, notice_period: e.target.value })}
                className="w-full bg-surface-900 border border-surface-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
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
              <label className="block text-sm text-surface-300 mb-2">Target Role</label>
              <input
                type="text"
                value={profileForm.target_role}
                onChange={(e) => setProfileForm({ ...profileForm, target_role: e.target.value })}
                placeholder="e.g., Senior Software Engineer"
                className="w-full bg-surface-900 border border-surface-700 rounded-xl px-4 py-3 text-white placeholder-surface-600 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
              />
            </div>
          </div>
          <button
            onClick={updateProfile}
            disabled={saving}
            className="bg-gradient-to-r from-primary-600 to-accent-600 text-white font-medium px-6 py-3 rounded-xl hover:shadow-lg hover:shadow-primary-500/20 transition-all disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      )}

      {/* Billing Tab */}
      {activeTab === "billing" && (
        <div className="space-y-6">
          {/* Current Plan */}
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-white">Current Plan</h2>
              <span className="px-3 py-1 rounded-full bg-surface-800 text-surface-300 text-sm">
                {(profile?.plan ?? "free").replace(/^\w/, (char) => char.toUpperCase())} Plan
              </span>
            </div>
            <div className="p-4 rounded-xl bg-surface-900/50 border border-surface-800">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Resume Tailoring</p>
                  <p className="text-surface-400 text-sm">Unlimited on every plan</p>
                </div>
                <div className="text-right">
                  <p className="font-display font-bold text-2xl text-white">
                    Unlimited
                  </p>
                </div>
              </div>
              <div className="mt-3 h-2 bg-surface-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
                  style={{ width: "100%" }}
                />
              </div>
            </div>
          </div>

          {/* Upgrade Plans */}
          <div className="grid md:grid-cols-2 gap-4">
            {PLANS.filter((p) => p.price > 0).map((plan) => (
              <div
                key={plan.id}
                className={`glass rounded-2xl p-6 transition-all hover:glow ${
                  plan.highlighted ? "border border-primary-500/30" : ""
                }`}
              >
                {plan.highlighted && (
                  <div className="flex items-center gap-1.5 text-xs text-primary-400 mb-3">
                    <Crown className="w-3.5 h-3.5" />
                    Recommended
                  </div>
                )}
                <h3 className="font-display font-semibold text-xl text-white">
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1 mt-1 mb-4">
                  <span className="font-display font-bold text-3xl text-white">
                    ₹{plan.price}
                  </span>
                  <span className="text-surface-500 text-sm">
                    / {plan.duration_days} days
                  </span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-surface-300">
                      <Check className="w-4 h-4 text-primary-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => startCheckout(plan.id)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-primary-600 to-accent-600 text-white font-medium hover:shadow-lg hover:shadow-primary-500/20 transition-all"
                >
                  Upgrade to {plan.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Privacy Tab */}
      {activeTab === "privacy" && (
        <div className="glass rounded-2xl p-6 space-y-6">
          <h2 className="font-semibold text-white">Privacy & Security</h2>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/20">
              <div className="flex items-center gap-2 text-green-400 font-medium mb-1">
                <Shield className="w-4 h-4" />
                Your Data is Secure
              </div>
              <p className="text-surface-400 text-sm">
                All your data is encrypted and stored securely with Row Level Security.
                No one — not even our team — can access your resumes.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-surface-900/50 border border-surface-800">
              <h3 className="text-white font-medium mb-1">AI Data Usage</h3>
              <p className="text-surface-400 text-sm">
                Your resume data is sent to Google Gemini AI for processing. Google&apos;s API
                does not use your data for training. Data is processed and discarded.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-surface-900/50 border border-surface-800">
              <h3 className="text-white font-medium mb-1">Delete Account</h3>
              <p className="text-surface-400 text-sm mb-3">
                Permanently delete your account and all associated data including
                resumes, cover letters, and application history.
              </p>
              <button className="text-red-400 hover:text-red-300 text-sm font-medium transition-colors">
                Delete My Account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
