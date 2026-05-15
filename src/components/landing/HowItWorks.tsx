import { Upload, Wand2, Download, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Upload Your Resume",
    description:
      "Upload your existing resume (PDF/DOCX) or fill in the smart form. We parse everything automatically.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
  },
  {
    number: "02",
    icon: Wand2,
    title: "Paste Job Description & Pick Mode",
    description:
      "Paste the JD from Naukri/LinkedIn. Select your mode — IT Services, Product Company, Government, Fresher, or Startup.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
  },
  {
    number: "03",
    icon: Download,
    title: "Get Tailored Resume + ATS Score",
    description:
      "AI rewrites your resume for that specific job. See ATS match score, cover letter, and download beautiful PDF instantly.",
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/10 text-accent-400 text-sm mb-4">
            3 Simple Steps
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
            From Generic to <span className="gradient-text">Tailored</span> in 60 Seconds
          </h2>
          <p className="text-surface-400 text-lg max-w-xl mx-auto">
            No complicated setup. No learning curve. Just paste and go.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connection line */}
          <div className="hidden md:block absolute top-24 left-[20%] right-[20%] h-px bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-green-500/30" />

          {steps.map((step, index) => (
            <div key={step.number} className="relative group">
              <div
                className={`glass rounded-2xl p-8 hover:glow transition-all duration-500 hover:-translate-y-2 border ${step.border}`}
              >
                {/* Step number */}
                <div className="flex items-center justify-between mb-6">
                  <span
                    className={`font-display font-bold text-5xl ${step.color} opacity-20`}
                  >
                    {step.number}
                  </span>
                  <div
                    className={`w-14 h-14 rounded-2xl ${step.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}
                  >
                    <step.icon className={`w-7 h-7 ${step.color}`} />
                  </div>
                </div>

                <h3 className="font-semibold text-xl text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-surface-400 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Arrow between cards */}
              {index < steps.length - 1 && (
                <div className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10">
                  <ArrowRight className="w-8 h-8 text-surface-700" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
