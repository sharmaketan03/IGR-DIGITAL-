import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  ArrowRight,
  TrendingUp,
  Clock,
  Sparkles,
  Search,
  CheckCircle2,
} from "lucide-react";
import { siteConfig, buildUrl } from "@/lib/site-config";
import { slugifyHeading as slugify } from "@/lib/slugify";

export const metadata: Metadata = {
  title: "Growth Knowledge Hub & SEO Engineering Insights | IGR Digital",
  description:
    "Actionable search engine optimization guides, Core Web Vitals remediation tactics, and performance marketing strategies written by IGR Digital specialists.",
  alternates: {
    canonical: buildUrl("/blog/"),
  },
  openGraph: {
    title: "Growth Knowledge Hub & SEO Engineering Insights | IGR Digital",
    description:
      "Actionable search engine optimization guides, Core Web Vitals remediation tactics, and performance marketing strategies written by IGR Digital specialists.",
    url: buildUrl("/blog/"),
    siteName: siteConfig.name,
    type: "website",
  },
};

const ARTICLES = [
  {
    title: "How to Fix Interaction to Next Paint (INP) On Complex Web Apps",
    category: "Technical SEO",
    readTime: "7 min read",
    desc: "A breakdown of main-thread blocking JavaScript, heavy DOM mutation listeners, and real-user Core Web Vitals optimization techniques.",
    slug: "/services/seo/technical-seo/",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80&fm=webp",
  },
  {
    title: "Faceted Navigation Architecture: Eliminating Crawl Waste for 10K+ SKU Stores",
    category: "Ecommerce SEO",
    readTime: "9 min read",
    desc: "How to safely configure canonical tags, robots.txt exclusions, and parameterized filter crawling without hurting category search rankings.",
    slug: "/ecommerce-seo-services/",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80&fm=webp",
  },
  {
    title: "Answer Engine Optimization (AEO): Winning Citations in Perplexity & SearchGPT",
    category: "AI Search",
    readTime: "6 min read",
    desc: "Structuring schema entity definitions, direct question-answer headers, and semantic data graphs to dominate LLM search engine citations.",
    slug: "/aeo-services/",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80&fm=webp",
  },
  {
    title: "White-Hat Digital PR: Earning Editorial Backlinks From Tier-1 Publications",
    category: "Link Building",
    readTime: "8 min read",
    desc: "Why automated guest posting fails modern spam updates, and how to execute data-driven original surveys journalists actively cite.",
    slug: "/digital-pr-services/",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80&fm=webp",
  },
];

export default function BlogHubPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-[#0041CD] selection:text-white">
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#00174A] via-[#00267A] to-[#0A3D78] text-white py-16 sm:py-24 lg:py-28">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-200">
            <BookOpen className="h-3.5 w-3.5 text-blue-300" />
            <span>Search & Growth Knowledge Hub</span>
          </div>

          <h1
            id={slugify("Deep-Dive Engineering & Search Strategy Guides")}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight"
          >
            Deep-Dive Engineering &{" "}
            <span className="bg-gradient-to-r from-blue-300 via-emerald-300 to-teal-200 bg-clip-text text-transparent">
              Search Strategy Guides
            </span>
          </h1>

          <p className="text-base sm:text-lg text-blue-100/90 leading-relaxed max-w-3xl mx-auto">
            Practical, no-fluff case studies and technical playbooks written by senior search directors and performance marketing engineers.
          </p>
        </div>
      </section>

      {/* 2. ARTICLES GRID */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ARTICLES.map((article, idx) => (
              <div
                key={idx}
                className="group rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 rounded-full bg-white/95 backdrop-blur-md px-3.5 py-1 text-xs font-bold text-slate-800 shadow-sm">
                      {article.category}
                    </div>
                  </div>

                  <div className="p-7 sm:p-8 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                      <Clock className="h-3.5 w-3.5 text-blue-600" />
                      <span>{article.readTime}</span>
                    </div>

                    <h2
                      id={slugify(article.title)}
                      className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-[#0041CD] transition-colors leading-snug"
                    >
                      {article.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {article.desc}
                    </p>
                  </div>
                </div>

                <div className="p-7 sm:p-8 pt-0">
                  <Link
                    href={article.slug}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#0041CD] hover:text-blue-800 transition group-hover:underline"
                  >
                    <span>Read in-depth guide</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

