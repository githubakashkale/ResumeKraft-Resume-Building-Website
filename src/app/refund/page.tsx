import Link from "next/link";
import { ArrowLeft, RefreshCw, HelpCircle, Clock, CreditCard, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Footer } from "@/components/landing/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy — ResumeKraft",
  description:
    "ResumeKraft refund and cancellation policy. 7-day money-back guarantee for Pro subscriptions. Learn about eligibility, Razorpay refund timelines, and how to request a refund.",
  alternates: {
    canonical: "https://resumekraft.in/refund",
  },
  openGraph: {
    title: "Refund & Cancellation Policy — ResumeKraft",
    description:
      "7-day money-back guarantee. Transparent refund process for all ResumeKraft paid plans via Razorpay.",
    url: "https://resumekraft.in/refund",
    type: "website",
  },
};

const refundFaqs = [
  {
    question: "Can I get a refund for my ResumeKraft Pro subscription?",
    answer:
      "Yes. ResumeKraft offers a 7-day money-back guarantee for Pro subscriptions. If you request a refund within 7 days of purchase and have used fewer than 3 AI resume tailoring credits, you are eligible for a full refund.",
  },
  {
    question: "How long does a ResumeKraft refund take to process?",
    answer:
      "Once approved, refunds are initiated within 2 business days. The amount typically reflects in your original payment method (UPI, bank account, or card via Razorpay) within 5 to 7 working days depending on your bank.",
  },
  {
    question: "What happens to my subscription after I cancel?",
    answer:
      "After cancellation, you will retain access to all Pro features until the end of your current billing period. Once the period expires, your account will revert to the Free tier with standard download and AI credit limits.",
  },
  {
    question: "What if my payment was debited but my subscription was not activated?",
    answer:
      "If your payment was deducted via Razorpay but your ResumeKraft Pro plan did not activate, a full automatic or manual refund will be issued promptly. Please email support@resumekraft.in with your transaction ID for faster resolution.",
  },
  {
    question: "Can I get a refund after 7 days?",
    answer:
      "Refund requests beyond the 7-day window are reviewed on a case-by-case basis. We may offer partial refunds or account credits for documented technical issues that prevented normal use of the service.",
  },
];

export default function RefundPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: refundFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-white selection:bg-blue-500 selection:text-white">
      {/* FAQ JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Header */}
      <header className="border-b border-white/10 bg-[#0b0f19]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <BrandLogo href="/" size="md" variant="inverse" />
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
        <div className="flex items-center gap-3 mb-4 text-emerald-400 font-medium text-sm">
          <RefreshCw className="w-5 h-5" />
          <span>Payment Policies</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-3">
          Cancellation & Refund Policy
        </h1>
        <p className="text-slate-400 text-base mb-4 max-w-2xl">
          We believe in transparency and fairness. If ResumeKraft doesn&apos;t
          meet your expectations, here&apos;s exactly how our refund process
          works — no hidden clauses.
        </p>
        <p className="text-slate-500 text-sm mb-12">
          Last updated: July 29, 2026 &middot; Effective for all purchases made
          on or after this date
        </p>

        {/* Quick Summary Banner */}
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-6 mb-10 flex items-start gap-4">
          <CheckCircle2 className="w-6 h-6 text-emerald-400 mt-0.5 flex-shrink-0" />
          <div>
            <h2 className="text-lg font-semibold text-emerald-300 mb-1">
              Quick Summary
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              <strong>7-day money-back guarantee</strong> on all Pro
              subscriptions. Cancel anytime and keep access until your billing
              period ends. Refunds processed via Razorpay within 5–7 working
              days.
            </p>
          </div>
        </div>

        <div className="space-y-8 text-slate-300 leading-relaxed text-sm">
          {/* Section 1: Cancellation */}
          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <XCircle className="w-4 h-4 text-blue-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                1. Subscription Cancellation
              </h2>
            </div>
            <p className="text-slate-400 leading-relaxed mb-4">
              You can cancel your ResumeKraft paid subscription at any time
              directly through your account settings or by contacting our
              support team. No cancellation fees or penalties apply.
            </p>
            <div className="bg-white/5 rounded-xl p-4 border border-white/5">
              <h3 className="text-sm font-medium text-white mb-2">
                What happens after cancellation:
              </h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>
                    You retain full access to Pro features until your current
                    billing cycle ends
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>
                    All resumes you created remain accessible in your account
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>
                    Your account automatically reverts to the Free tier — no
                    data is lost
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>
                    You can re-subscribe to Pro anytime at the current plan
                    price
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* Section 2: Eligibility */}
          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                2. Refund Eligibility
              </h2>
            </div>
            <p className="mb-4 text-slate-400">
              We want every user to be satisfied with ResumeKraft. Refunds are
              offered under the following guidelines:
            </p>

            {/* Eligibility Table */}
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-white font-medium">
                      Scenario
                    </th>
                    <th className="text-left py-3 px-4 text-white font-medium">
                      Refund
                    </th>
                    <th className="text-left py-3 px-4 text-white font-medium">
                      Conditions
                    </th>
                  </tr>
                </thead>
                <tbody className="text-slate-400">
                  <tr className="border-b border-white/5">
                    <td className="py-3 px-4">Within 7 days of purchase</td>
                    <td className="py-3 px-4 text-emerald-400 font-medium">
                      Full refund
                    </td>
                    <td className="py-3 px-4">
                      Less than 3 AI credits consumed
                    </td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-3 px-4">Failed payment / plan not activated</td>
                    <td className="py-3 px-4 text-emerald-400 font-medium">
                      Full refund
                    </td>
                    <td className="py-3 px-4">Automatic or manual processing</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-3 px-4">After 7 days — technical issues</td>
                    <td className="py-3 px-4 text-amber-400 font-medium">
                      Case-by-case
                    </td>
                    <td className="py-3 px-4">
                      Partial refund or account credit
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4">
                      After 7 days — change of mind
                    </td>
                    <td className="py-3 px-4 text-red-400 font-medium">
                      Not eligible
                    </td>
                    <td className="py-3 px-4">
                      Cancellation available; no refund
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 3: Refund Process */}
          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <CreditCard className="w-4 h-4 text-purple-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                3. How to Request a Refund
              </h2>
            </div>

            {/* Step-by-step process */}
            <div className="space-y-4 mb-6">
              {[
                {
                  step: "1",
                  title: "Send an email",
                  desc: 'Email support@resumekraft.in with the subject line "Refund Request — [Your Name]"',
                },
                {
                  step: "2",
                  title: "Include your details",
                  desc: "Provide your registered email address, Razorpay transaction/order ID, and reason for refund",
                },
                {
                  step: "3",
                  title: "We review within 48 hours",
                  desc: "Our team reviews your request and responds with approval or follow-up questions",
                },
                {
                  step: "4",
                  title: "Refund processed",
                  desc: "Approved refunds are initiated within 2 business days via Razorpay",
                },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center flex-shrink-0 text-purple-300 text-sm font-bold">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-white font-medium text-sm">
                      {item.title}
                    </h3>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: Processing Time */}
          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                <Clock className="w-4 h-4 text-cyan-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                4. Refund Processing Timeline
              </h2>
            </div>
            <p className="text-slate-400 leading-relaxed mb-4">
              Approved refunds are initiated within 2 business days. The
              timeline for funds to appear depends on your payment method:
            </p>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { method: "UPI (GPay, PhonePe, etc.)", time: "1–3 working days" },
                { method: "Debit / Credit Card", time: "5–7 working days" },
                { method: "Net Banking", time: "5–10 working days" },
              ].map((item) => (
                <div
                  key={item.method}
                  className="bg-white/5 rounded-xl p-4 border border-white/5 text-center"
                >
                  <p className="text-white text-sm font-medium mb-1">
                    {item.method}
                  </p>
                  <p className="text-cyan-400 text-xs font-medium">
                    {item.time}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-slate-500 text-xs mt-4">
              Processing times are estimates and may vary based on your bank or
              payment provider. All refunds are processed through Razorpay&apos;s
              secure payment infrastructure.
            </p>
          </section>

          {/* Section 5: Non-refundable */}
          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center">
                <XCircle className="w-4 h-4 text-red-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                5. Non-Refundable Situations
              </h2>
            </div>
            <ul className="space-y-2 text-slate-400">
              <li className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-400/60 mt-0.5 flex-shrink-0" />
                <span>
                  Refund requests made after 7 days with no documented technical
                  issues
                </span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-400/60 mt-0.5 flex-shrink-0" />
                <span>
                  Accounts where 3 or more AI resume tailoring credits have
                  been consumed
                </span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-400/60 mt-0.5 flex-shrink-0" />
                <span>
                  Violation of Terms of Service leading to account suspension
                </span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-400/60 mt-0.5 flex-shrink-0" />
                <span>
                  Promotional or discounted plan purchases (unless specified in
                  the offer terms)
                </span>
              </li>
            </ul>
          </section>

          {/* FAQ Section */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <HelpCircle className="w-5 h-5 text-emerald-400" />
              <h2 className="text-2xl font-bold text-white">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="space-y-3">
              {refundFaqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-xl p-5"
                >
                  <h3 className="text-white font-medium text-sm mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Contact CTA */}
          <section className="bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 rounded-2xl p-6 sm:p-8 text-center">
            <h2 className="text-xl font-semibold text-white mb-2">
              Still have questions about refunds?
            </h2>
            <p className="text-slate-400 text-sm mb-4">
              Our support team typically responds within 24 hours on business
              days.
            </p>
            <a
              href="mailto:support@resumekraft.in"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Contact Support
            </a>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
