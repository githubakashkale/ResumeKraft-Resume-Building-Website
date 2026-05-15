import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "SDE → Flipkart (from TCS)",
    avatar: "PS",
    text: "I was stuck in TCS for 3 years applying to product companies with the same resume. ResumeKraft switched it to 'Product mode' and rewrote my bullets with impact metrics. Got 4 interview calls in 2 weeks!",
    rating: 5,
    gradient: "from-pink-500 to-rose-500",
  },
  {
    name: "Rahul Deshmukh",
    role: "Fresher → Infosys",
    avatar: "RD",
    text: "As a fresher from Pune, I had no idea how to write a resume for service companies. The IT Services mode added all the right keywords. My ATS score went from 42 to 89. Placed within a month!",
    rating: 5,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    name: "Ananya Krishnan",
    role: "Career Break → Amazon",
    avatar: "AK",
    text: "After a 2-year break for my daughter, I thought my career was over. The gap reframing feature turned my weakness into a strength. The cover letter was exactly the right tone — confident but not arrogant.",
    rating: 5,
    gradient: "from-purple-500 to-violet-500",
  },
  {
    name: "Vikram Patel",
    role: "UPSC → IT (Wipro)",
    avatar: "VP",
    text: "Spent 2 years on UPSC, then decided to switch to IT. ResumeKraft helped me frame my UPSC prep as 'analytical thinking + research skills'. The fresher mode was perfect for my situation.",
    rating: 5,
    gradient: "from-amber-500 to-orange-500",
  },
  {
    name: "Sneha Reddy",
    role: "Backend Dev → Razorpay",
    avatar: "SR",
    text: "The difference between my generic resume and the tailored one was night and day. It picked up exactly the right keywords from the JD. ₹299 for a month of unlimited tailoring? Absolute steal.",
    rating: 5,
    gradient: "from-green-500 to-emerald-500",
  },
  {
    name: "Arjun Nair",
    role: "QA → DevOps (Mindtree)",
    avatar: "AN",
    text: "Switching from QA to DevOps felt impossible until I used this tool. It restructured my resume highlighting my automation and scripting experience in a DevOps context. Brilliant!",
    rating: 5,
    gradient: "from-indigo-500 to-blue-500",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-sm mb-4">
            <Star className="w-3.5 h-3.5 fill-current" />
            Success Stories
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
            Real Indians. Real <span className="gradient-text">Results</span>.
          </h2>
          <p className="text-surface-400 text-lg max-w-xl mx-auto">
            From career breaks to dream companies — hear how ResumeKraft helped.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="glass rounded-2xl p-6 hover:glow transition-all duration-500 hover:-translate-y-1 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-amber-400 fill-current"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-surface-300 text-sm leading-relaxed mb-6 flex-1">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-surface-800/50">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white text-sm font-bold`}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-white font-medium text-sm">
                    {t.name}
                  </div>
                  <div className="text-surface-500 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
