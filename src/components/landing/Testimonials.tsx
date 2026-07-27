"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "SDE → Flipkart (from TCS)",
    avatar: "PS",
    text: "I was stuck in TCS for 3 years applying to product companies with the same resume. ResumeKraft switched it to 'Product mode' and rewrote my bullets with impact metrics. Got 4 interview calls in 2 weeks!",
    rating: 5,
    accent: "from-blue-500 to-blue-600",
  },
  {
    name: "Rahul Deshmukh",
    role: "Fresher → Infosys",
    avatar: "RD",
    text: "As a fresher from Pune, I had no idea how to write a resume for service companies. The IT Services mode added all the right keywords. My ATS score went from 42 to 89. Placed within a month!",
    rating: 5,
    accent: "from-indigo-500 to-indigo-600",
  },
  {
    name: "Ananya Krishnan",
    role: "Career Break → Amazon",
    avatar: "AK",
    text: "After a 2-year break for my daughter, I thought my career was over. The gap reframing feature turned my weakness into a strength. The cover letter was exactly the right tone — confident but not arrogant.",
    rating: 5,
    accent: "from-purple-500 to-purple-600",
  },
  {
    name: "Vikram Patel",
    role: "UPSC → IT (Wipro)",
    avatar: "VP",
    text: "Spent 2 years on UPSC, then decided to switch to IT. ResumeKraft helped me frame my UPSC prep as 'analytical thinking + research skills'. The fresher mode was perfect for my situation.",
    rating: 5,
    accent: "from-emerald-500 to-emerald-600",
  },
  {
    name: "Sneha Reddy",
    role: "Backend Dev → Razorpay",
    avatar: "SR",
    text: "The difference between my generic resume and the tailored one was night and day. It picked up exactly the right keywords from the JD. ₹299 for a month of unlimited tailoring? Absolute steal.",
    rating: 5,
    accent: "from-amber-500 to-amber-600",
  },
  {
    name: "Arjun Nair",
    role: "QA → DevOps (Mindtree)",
    avatar: "AN",
    text: "Switching from QA to DevOps felt impossible until I used this tool. It restructured my resume highlighting my automation and scripting experience in a DevOps context. Brilliant!",
    rating: 5,
    accent: "from-rose-500 to-rose-600",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-landing-bg">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 text-amber-600 text-sm font-medium mb-6"
          >
            <Star className="w-3.5 h-3.5 fill-current" />
            Success Stories
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-semibold text-landing-dark mb-4 tracking-tight"
          >
            Real Indians. Real{" "}
            <span className="text-landing-blue">Results</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-landing-gray text-lg max-w-xl mx-auto"
          >
            From career breaks to dream companies — hear how ResumeKraft helped.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.08,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-white border border-landing-border rounded-2xl p-6 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-landing-gray text-sm leading-relaxed mb-6 flex-1">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-landing-border-light">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.accent} flex items-center justify-center text-white text-sm font-bold shadow-md`}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-landing-dark font-medium text-sm">
                    {t.name}
                  </div>
                  <div className="text-landing-gray text-xs">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
