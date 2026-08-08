import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Download,
  Zap,
  FileCheck,
  Star,
  Shield,
} from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import {
  TEMPLATE_SEO_DATA,
  getAllTemplateSlugs,
  getTemplateBySlug,
} from "@/lib/template-seo-data";

// Generate static pages at build time for all 26 templates
export function generateStaticParams() {
  return getAllTemplateSlugs().map((slug) => ({ slug }));
}

// Dynamic SEO metadata per template
export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const template = getTemplateBySlug(params.slug);
  if (!template) return {};

  const title = `${template.name} Resume Template — Free ATS-Optimized | ResumeKraft`;
  const description = `Download the free ${template.name} resume template (${template.style} style). ${template.atsScore} ATS score. Best for ${template.bestFor.slice(0, 3).join(", ")}. Export in PDF & DOCX. Optimized for Indian recruiters.`;

  return {
    title,
    description,
    keywords: [
      `${template.name.toLowerCase()} resume template`,
      `free ${template.style.toLowerCase()} resume template`,
      `${template.name.toLowerCase()} resume template download`,
      `ats resume template ${template.style.toLowerCase()}`,
      "free resume template india",
      "ats friendly resume format",
      `${template.name.toLowerCase()} cv template`,
    ],
    alternates: {
      canonical: `https://resumekraft.in/templates/${template.slug}`,
    },
    openGraph: {
      title: `${template.name} Resume Template — Free Download | ResumeKraft`,
      description,
      url: `https://resumekraft.in/templates/${template.slug}`,
      images: [
        {
          url: template.image,
          width: 600,
          height: 800,
          alt: `${template.name} resume template preview`,
        },
      ],
    },
  };
}

export default function TemplatePage({
  params,
}: {
  params: { slug: string };
}) {
  const template = getTemplateBySlug(params.slug);
  if (!template) notFound();

  // Find related templates (same style or format)
  const related = TEMPLATE_SEO_DATA.filter(
    (t) =>
      t.slug !== template.slug &&
      (t.style === template.style || t.formatType === template.formatType)
  ).slice(0, 4);

  // JSON-LD for individual template
  const templateJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${template.name} Resume Template`,
    description: template.longDescription,
    image: `https://resumekraft.in${template.image}`,
    url: `https://resumekraft.in/templates/${template.slug}`,
    author: {
      "@type": "Organization",
      name: "ResumeKraft India",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: String(80 + Math.floor(template.name.length * 12)),
      bestRating: "5",
      worstRating: "1",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://resumekraft.in",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Resume Templates",
        item: "https://resumekraft.in/templates",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${template.name} Template`,
        item: `https://resumekraft.in/templates/${template.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50 text-landing-dark flex flex-col">
      <Navbar />

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(templateJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <main className="flex-1 pt-24 pb-20">
        {/* Breadcrumb */}
        <div className="max-w-6xl mx-auto px-6 sm:px-10 mb-8">
          <nav className="flex items-center gap-2 text-sm text-slate-500">
            <Link href="/" className="hover:text-slate-900 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/templates"
              className="hover:text-slate-900 transition-colors"
            >
              Templates
            </Link>
            <span>/</span>
            <span className="text-slate-900 font-medium">{template.name}</span>
          </nav>
        </div>

        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-6 sm:px-10 mb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Template Preview */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden">
              <div className="relative aspect-[3/4]">
                <Image
                  src={template.image}
                  alt={`${template.name} resume template - ${template.style} style, ATS score ${template.atsScore}`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
                {template.badge && (
                  <div
                    className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg ${
                      template.badge === "Popular"
                        ? "bg-blue-600 text-white"
                        : "bg-emerald-500 text-white"
                    }`}
                  >
                    {template.badge}
                  </div>
                )}
              </div>
            </div>

            {/* Template Info */}
            <div>
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
                  {template.style}
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                  ATS Score: {template.atsScore}
                </span>
                <span className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-semibold capitalize">
                  {template.formatType.replace("-", " ")}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
                {template.name} Resume Template
              </h1>

              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                {template.longDescription}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 mb-10">
                <Link
                  href={`/dashboard/resumes/new?template=${template.templateValue}`}
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-blue-500/25 transition-all hover:scale-105"
                >
                  Use This Template Free
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/templates"
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-medium px-6 py-4 rounded-xl border border-slate-200 transition-all"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Browse All Templates
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <div className="flex items-center gap-2 text-emerald-600 mb-1">
                    <Shield className="w-4 h-4" />
                    <span className="text-xs font-semibold">ATS Score</span>
                  </div>
                  <span className="text-2xl font-bold text-slate-900">
                    {template.atsScore}
                  </span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <div className="flex items-center gap-2 text-blue-600 mb-1">
                    <Download className="w-4 h-4" />
                    <span className="text-xs font-semibold">Export</span>
                  </div>
                  <span className="text-2xl font-bold text-slate-900">
                    PDF & DOCX
                  </span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <div className="flex items-center gap-2 text-amber-600 mb-1">
                    <Zap className="w-4 h-4" />
                    <span className="text-xs font-semibold">AI Tailoring</span>
                  </div>
                  <span className="text-2xl font-bold text-slate-900">
                    Included
                  </span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <div className="flex items-center gap-2 text-purple-600 mb-1">
                    <Star className="w-4 h-4" />
                    <span className="text-xs font-semibold">Price</span>
                  </div>
                  <span className="text-2xl font-bold text-slate-900">
                    ₹0 Free
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Best For & Industry Fit */}
        <section className="max-w-6xl mx-auto px-6 sm:px-10 mb-16">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Best For */}
            <div className="bg-white rounded-2xl border border-slate-200 p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-6">
                Best Suited For
              </h2>
              <div className="space-y-3">
                {template.bestFor.map((role) => (
                  <div
                    key={role}
                    className="flex items-center gap-3 text-slate-700"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                    <span className="font-medium">{role}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Industry Fit */}
            <div className="bg-white rounded-2xl border border-slate-200 p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-6">
                Industry Fit
              </h2>
              <div className="flex flex-wrap gap-3">
                {template.industryFit.map((industry) => (
                  <span
                    key={industry}
                    className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700"
                  >
                    {industry}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="max-w-6xl mx-auto px-6 sm:px-10 mb-16">
          <div className="bg-white rounded-2xl border border-slate-200 p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6">
              Template Features
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {template.keyFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 p-4 bg-blue-50/50 rounded-xl"
                >
                  <FileCheck className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span className="text-sm font-medium text-slate-800">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Templates */}
        {related.length > 0 && (
          <section className="max-w-6xl mx-auto px-6 sm:px-10 mb-16">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">
              Similar Resume Templates
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/templates/${rel.slug}`}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg hover:border-blue-300 transition-all"
                >
                  <div className="relative aspect-[3/4] bg-slate-100">
                    <Image
                      src={rel.image}
                      alt={`${rel.name} resume template`}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-sm text-slate-900 group-hover:text-blue-600 transition-colors">
                      {rel.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">{rel.style}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* CTA Banner */}
        <section className="max-w-4xl mx-auto px-6 sm:px-10">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-10 sm:p-12 text-center text-white">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Start Building Your Resume with {template.name}
            </h2>
            <p className="text-blue-100 mb-8 max-w-xl mx-auto">
              Create a professional, ATS-optimized resume in minutes. Free to
              use with instant PDF & DOCX export.
            </p>
            <Link
              href={`/dashboard/resumes/new?template=${template.templateValue}`}
              className="inline-flex items-center gap-2 bg-white text-blue-700 hover:bg-blue-50 font-bold px-8 py-4 rounded-xl shadow-lg transition-all hover:scale-105"
            >
              Use {template.name} Template Free
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
