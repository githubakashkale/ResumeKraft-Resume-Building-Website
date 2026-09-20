"use client";

import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { TrustEvidence } from "@/components/landing/TrustEvidence";
import { ResumeTransformations } from "@/components/landing/ResumeTransformations";
import { ProductProof } from "@/components/landing/ProductProof";
import { FreeToolsSection } from "@/components/landing/FreeToolsSection";
import { Features } from "@/components/landing/Features";
import { TemplateShowcase } from "@/components/landing/TemplateShowcase";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Testimonials } from "@/components/landing/Testimonials";
import { AboutTrust } from "@/components/landing/AboutTrust";
import { InsightsStrategy } from "@/components/landing/InsightsStrategy";
import { FAQ } from "@/components/landing/FAQ";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";
import { AdSlot } from "@/components/ads/AdSlot";

export function HomePageClient() {
  return (
    <main className="min-h-screen bg-white text-landing-dark relative overflow-hidden landing-page">
      <Navbar />
      <Hero />
      <TrustEvidence />
      <ResumeTransformations />
      <ProductProof />
      <FreeToolsSection />
      <Features />
      <TemplateShowcase />
      <HowItWorks />
      <Testimonials />
      <AboutTrust />
      <InsightsStrategy />
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-6">
        <AdSlot placement="homepage" className="max-w-3xl mx-auto" />
      </div>
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
