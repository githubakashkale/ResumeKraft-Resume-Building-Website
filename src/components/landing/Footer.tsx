"use client";

import Link from "next/link";
import { FileText, Mail } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "FAQ", href: "#faq" },
  ],
  Resources: [
    { label: "Resume Tips Blog", href: "/blog" },
    { label: "ATS Guide", href: "/guides/ats" },
    { label: "Career Gap Tips", href: "/guides/career-gap" },
    { label: "Interview Prep", href: "/guides/interview" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Refund Policy", href: "/refund" },
  ],
};

const socials = [
  { icon: Mail, href: "mailto:hello@resumekraft.in", label: "Email" },
];

export function Footer() {
  return (
    <footer className="bg-landing-dark text-white">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-16">
        <div className="grid md:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-landing-blue flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-xl text-white">
                Resume<span className="text-landing-blue">Kraft</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-sm">
              AI-powered resume tailoring built specifically for the Indian job
              market. Optimize for Naukri, LinkedIn, and every ATS out there.
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/60 hover:text-white transition-all"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white text-sm mb-4">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/50 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} ResumeKraft. Made with ❤️ in Pune,
            India.
          </p>
          <p className="text-white/30 text-xs">
            Built for Indian job seekers, by an Indian developer.
          </p>
        </div>
      </div>
    </footer>
  );
}
