"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Is this different from Naukri's resume builder?",
    answer:
      "Yes! Naukri's builder creates generic resumes tied to their platform. ResumeKraft tailors your resume for each specific job description, with smart career gap handling, IT Services vs Product mode, and works across all platforms — Naukri, LinkedIn, Foundit, and company portals.",
  },
  {
    question: "Does it work for freshers with no experience?",
    answer:
      "Absolutely! Our Fresher mode emphasizes projects, internships, hackathons, and relevant coursework. It frames your college projects as real-world problem-solving and highlights skills that recruiters look for in fresh graduates.",
  },
  {
    question: "How does career gap handling work?",
    answer:
      "Our AI detects gaps in your resume and helps reframe them positively. Whether it's UPSC preparation, family responsibilities, higher studies, or a layoff — we suggest professional language that turns potential weaknesses into strengths, along with certifications or projects you did during the gap.",
  },
  {
    question: "What's the difference between IT Services and Product mode?",
    answer:
      "IT Services mode (TCS, Infosys, Wipro) emphasizes process adherence, certifications, team sizes, and delivery metrics with heavy keyword density. Product mode (Google, Flipkart, startups) focuses on impact, quantified achievements, system design, and ownership. The AI completely restructures your bullets based on the mode.",
  },
  {
    question: "Is my data safe? Who can see my resume?",
    answer:
      "Your data is completely private. We use Supabase with Row Level Security — no one, not even our team, can access your resumes. Your data is never used for AI training. You can delete your account and all data anytime.",
  },
  {
    question: "Why one-time payment instead of subscription?",
    answer:
      "Because job searching is intense but temporary. Most people search actively for 1-3 months. We don't believe in trapping you in a subscription you'll forget to cancel. Pay once, use it for your entire job search campaign, and cancel nothing.",
  },
  {
    question: "Can I use UPI to pay?",
    answer:
      "Yes! We use Razorpay which supports UPI (GPay, PhonePe, Paytm), all debit/credit cards, net banking, and wallets. The payment is instant and your premium access is activated immediately.",
  },
  {
    question: "How accurate is the ATS score?",
    answer:
      "Our ATS scoring simulates popular systems used by Indian companies (Zoho Recruit, Freshteam, SAP SuccessFactors). It checks keyword matching, format compatibility, section completeness, and gives actionable suggestions. Most users see a 20-40 point improvement after tailoring.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 sm:py-32 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-500/10 text-surface-400 text-sm mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            FAQ
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="glass rounded-2xl overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex items-center justify-between p-6 text-left group"
              >
                <span className="font-medium text-white pr-8 group-hover:text-primary-300 transition-colors">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-surface-400 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180 text-primary-400" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96 pb-6" : "max-h-0"
                }`}
              >
                <p className="px-6 text-surface-400 leading-relaxed text-sm">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
