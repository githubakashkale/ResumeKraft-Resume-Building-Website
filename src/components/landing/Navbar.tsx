"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

const navLinks = [
  { href: "/templates", label: "Resume Templates" },
  { href: "/features", label: "Features & ATS" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#pricing", label: "Pricing" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-[0_1px_3px_rgba(0,0,0,0.08)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 flex items-center justify-between h-[48px]">
        {/* Logo */}
        <BrandLogo href="/" size="md" />

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-landing-dark/70 hover:text-landing-dark transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/login"
            className="text-[15px] font-medium text-landing-dark/70 hover:text-landing-dark transition-colors px-4 py-2"
          >
            Log in
          </Link>
          <Link
            href="/dashboard/resumes/new"
            className="text-[15px] font-semibold bg-landing-blue hover:bg-landing-blue-hover text-white px-6 py-2.5 rounded-lg transition-all hover:shadow-lg hover:shadow-landing-blue/25 hover:-translate-y-0.5"
          >
            Create Resume
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-landing-dark/70 hover:text-landing-dark p-2"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-landing-border mt-2 mx-4 rounded-2xl shadow-xl p-6 animate-scale-in">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-landing-dark/70 hover:text-landing-dark transition-colors py-2 font-medium"
              >
                {link.label}
              </Link>
            ))}
            <hr className="border-landing-border" />
            <Link
              href="/login"
              className="text-landing-dark/70 hover:text-landing-dark transition-colors py-2"
            >
              Log in
            </Link>
            <Link
              href="/dashboard/resumes/new"
              className="text-center font-semibold bg-landing-blue text-white px-5 py-3 rounded-lg"
            >
              Create Resume
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
