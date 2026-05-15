import { motion } from "framer-motion";
import {
  Zap,
  Target,
  BarChart3,
  Briefcase,
  Cpu,
  Rocket,
} from "lucide-react";

const features = [
  {
    icon: Target,
    title: "India-Specific ATS Optimization",
    description: "Tuned for Naukri, Foundit, and LinkedIn. Smart keyword density for IT services vs product company resumes.",
    color: "from-blue-500 to-cyan-500",
    className: "md:col-span-2",
  },
  {
    icon: Rocket,
    title: "Career Gap Reframing",
    description: "UPSC prep, medical, or family breaks — AI reframes gaps positively.",
    color: "from-purple-500 to-pink-500",
    className: "md:col-span-1",
  },
  {
    icon: Briefcase,
    title: "IT Services vs Product Mode",
    description: "TCS-style (process, team size) vs Google-style (impact, metrics). One click to switch.",
    color: "from-amber-500 to-orange-500",
    className: "md:col-span-1",
  },
  {
    icon: Cpu,
    title: "Smart Keyword Injection",
    description: "Automatically inject missing critical keywords from the job description without keyword stuffing.",
    color: "from-green-500 to-emerald-500",
    className: "md:col-span-2",
  },
  {
    icon: BarChart3,
    title: "Application Tracker",
    description: "Keep track of all your applications, follow-up dates, and versions in one beautiful board.",
    color: "from-indigo-500 to-violet-500",
    className: "md:col-span-3",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light text-primary-400 text-sm mb-6"
          >
            <Zap className="w-4 h-4" />
            <span className="font-semibold tracking-wide uppercase text-xs">Features</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-white mb-6 tracking-tight"
          >
            Not Just Another <br className="hidden sm:block" /><span className="gradient-text">Resume Builder</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-surface-400 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed"
          >
            Deep Indian market intelligence baked into every feature.
            Built for the modern developer aiming for top-tier Indian tech roles.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className={`group relative glass rounded-[2.5rem] p-8 sm:p-10 overflow-hidden transition-all hover:bg-white/[0.04] flex flex-col justify-end min-h-[320px] ${feature.className}`}
            >
              {/* Feature Background Glow */}
              <div className={`absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-[0.08] blur-[80px] transition-opacity duration-700`} />
              
              <div className="relative z-10">
                <div className={`w-16 h-16 rounded-[1.25rem] bg-gradient-to-br ${feature.color} flex items-center justify-center mb-8 shadow-2xl shadow-black/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary-300 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-surface-400 leading-relaxed text-base sm:text-lg max-w-sm">
                  {feature.description}
                </p>
              </div>

              {/* Decorative line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
