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
    <footer className="border-t border-surface-800/50 bg-surface-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl text-white">
                Resume<span className="gradient-text">Kraft</span>
              </span>
            </Link>
            <p className="text-surface-500 text-sm leading-relaxed mb-6 max-w-sm">
              AI-powered resume tailoring built specifically for the Indian job
              market. Optimize for Naukri, LinkedIn, and every ATS out there.
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg bg-surface-800/50 hover:bg-surface-700 flex items-center justify-center text-surface-400 hover:text-white transition-all"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white text-sm mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-surface-500 hover:text-surface-300 text-sm transition-colors"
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
        <div className="mt-12 pt-8 border-t border-surface-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-surface-600 text-sm">
            © {new Date().getFullYear()} ResumeKraft. Made with ❤️ in Pune, India.
          </p>
          <p className="text-surface-600 text-xs">
            Built for Indian job seekers, by an Indian developer.
          </p>
        </div>
      </div>
    </footer>
  );
}
