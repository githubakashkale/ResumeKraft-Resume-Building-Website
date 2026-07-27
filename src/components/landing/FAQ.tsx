"use client";

import { useState } from "react";
import { motion } from "framer-motion";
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
    <section id="faq" className="py-20 sm:py-28 bg-landing-bg">
      <div className="max-w-3xl mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-landing-blue-light text-landing-blue text-sm font-medium mb-6"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            FAQ
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-semibold text-landing-dark mb-4 tracking-tight"
          >
            Frequently Asked Questions
          </motion.h2>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`bg-white border rounded-2xl overflow-hidden transition-all duration-300 ${
                openIndex === index
                  ? "border-landing-blue/30 shadow-md"
                  : "border-landing-border"
              }`}
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex items-center justify-between p-5 sm:p-6 text-left group"
              >
                <span
                  className={`font-medium pr-8 transition-colors ${
                    openIndex === index
                      ? "text-landing-blue"
                      : "text-landing-dark group-hover:text-landing-blue"
                  }`}
                >
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 flex-shrink-0 transition-all duration-300 ${
                    openIndex === index
                      ? "rotate-180 text-landing-blue"
                      : "text-landing-gray"
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96 pb-5 sm:pb-6" : "max-h-0"
                }`}
              >
                <p className="px-5 sm:px-6 text-landing-gray leading-relaxed text-sm">
                  {faq.answer}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
