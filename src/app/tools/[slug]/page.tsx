import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { AdSlot } from "@/components/ads/AdSlot";
import { ToolPageClient } from "@/components/tools/ToolPageClient";
import { FREE_TOOLS, getFreeTool, toClientTool } from "@/lib/free-tools";

export function generateStaticParams() {
  return FREE_TOOLS.map((tool) => ({ slug: tool.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const tool = getFreeTool(params.slug);
  if (!tool) return {};

  return {
    title: `${tool.title} - Free Tool | ResumeKraft`,
    description: tool.metaDescription,
    alternates: {
      canonical: `https://resumekraft.in/tools/${tool.slug}`,
    },
    openGraph: {
      title: `${tool.title} - ResumeKraft`,
      description: tool.metaDescription,
      url: `https://resumekraft.in/tools/${tool.slug}`,
      type: "website",
    },
  };
}

export default function ToolPage({ params }: { params: { slug: string } }) {
  const tool = getFreeTool(params.slug);
  if (!tool) notFound();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-[1400px] px-6 pb-20 pt-32 sm:px-10">
        <Link
          href="/tools"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          All free tools
        </Link>
        <ToolPageClient tool={toClientTool(tool)} />
        <div className="mt-12 max-w-3xl mx-auto">
          <AdSlot placement="tools" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
