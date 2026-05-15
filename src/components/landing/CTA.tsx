import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 sm:py-32 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative glass rounded-3xl p-12 sm:p-16 text-center overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 via-accent-600/5 to-primary-600/10" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary-600/20 rounded-full blur-[128px]" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 text-primary-300 text-sm mb-6">
              <Sparkles className="w-4 h-4" />
              Start Your Job Search Right
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
              Your Next Interview Is One
              <br />
              <span className="gradient-text">Tailored Resume</span> Away
            </h2>

            <p className="text-surface-400 text-lg max-w-xl mx-auto mb-10">
              Join thousands of Indian professionals who stopped sending generic
              resumes and started getting callbacks. Free to start, no credit card needed.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/signup"
                className="group inline-flex items-center gap-2 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500 text-white font-semibold px-8 py-4 rounded-2xl text-lg transition-all hover:shadow-2xl hover:shadow-primary-500/25 hover:-translate-y-1"
              >
                <Sparkles className="w-5 h-5" />
                Get Started Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <p className="text-surface-600 text-sm mt-6">
              No credit card required • Unlimited free tailoring • Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
