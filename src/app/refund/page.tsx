import Link from "next/link";
import { FileText, ArrowLeft, RefreshCw } from "lucide-react";

export const metadata = {
  title: "Refund & Cancellation Policy — ResumeKraft",
  description: "Refund and cancellation terms for ResumeKraft subscriptions.",
};

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-[#0b0f19] text-white selection:bg-blue-500 selection:text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0b0f19]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-lg text-white">
              Resume<span className="text-blue-500">Kraft</span>
            </span>
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="flex items-center gap-3 mb-4 text-blue-400 font-medium text-sm">
          <RefreshCw className="w-5 h-5" />
          <span>Payment Policies</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">Cancellation & Refund Policy</h1>
        <p className="text-slate-400 text-sm mb-12">Last updated: July 29, 2026</p>

        <div className="space-y-8 text-slate-300 leading-relaxed text-sm">
          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white mb-3">1. Subscription Cancellation</h2>
            <p className="text-slate-400 leading-relaxed">
              You can cancel your ResumeKraft paid subscription at any time directly through your account settings or by contacting support. Upon cancellation, you will continue to have access to your paid tier features until the end of your current billing period.
            </p>
          </section>

          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white mb-3">2. Refund Eligibility</h2>
            <p className="mb-3 text-slate-400">
              We strive to deliver exceptional value with our AI resume tailoring tools. We offer refunds under the following guidelines:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-400">
              <li><strong>7-Day Money-Back Guarantee:</strong> If you are unsatisfied with your paid subscription for any technical issue, you can request a full refund within 7 days of purchase provided less than 3 AI resume tailoring credits have been consumed.</li>
              <li><strong>Failed Transactions:</strong> If your bank account was debited via Razorpay but your subscription failed to activate, a full automatic or manual refund will be issued promptly.</li>
            </ul>
          </section>

          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white mb-3">3. Refund Processing Time</h2>
            <p className="text-slate-400 leading-relaxed">
              Approved refunds are initiated within 2 business days. The refunded amount typically reflects back in your original payment method (Bank Account, UPI, or Debit/Credit Card via Razorpay) within 5 to 7 working days, depending on your bank processing speed.
            </p>
          </section>

          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white mb-3">4. How to Request a Refund</h2>
            <p className="text-slate-400">
              To submit a refund request, please email us at{" "}
              <a href="mailto:support@resumekraft.in" className="text-blue-400 hover:underline">
                support@resumekraft.in
              </a>{" "}
              with your registered email address, transaction reference ID, and reason for refund.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
