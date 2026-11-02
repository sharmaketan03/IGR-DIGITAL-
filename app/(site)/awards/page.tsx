import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Trophy,
  Award,
  Medal,
  Star,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Crown,
  Sparkles,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { siteConfig, buildUrl } from "@/lib/site-config";
import { slugifyHeading as slugify } from "@/lib/slugify";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

export const metadata: Metadata = {
  title: "Awards & Industry Honors | Agency Recognition | IGR Digital",
  description:
    "Explore the industry awards, partner recognitions, and client ROI benchmarks earned by IGR Digital across SEO, search engineering, and performance marketing.",
  alternates: {
    canonical: buildUrl("/awards/"),
  },
  openGraph: {
    title: "Awards & Industry Honors | Agency Recognition | IGR Digital",
    description:
      "Explore the industry awards, partner recognitions, and client ROI benchmarks earned by IGR Digital across SEO, search engineering, and performance marketing.",
    url: buildUrl("/awards/"),
    siteName: siteConfig.name,
    type: "website",
  },
};

const AWARDS_LIST = [
  {
    year: "2026",
    badge: "Search Excellence",
    title: "Best Enterprise Technical SEO Campaign",
    presenter: "Global Digital Performance Forum",
    category: "Technical Architecture",
    desc: "Recognized for architecting a 420% organic traffic turnaround for a multi-regional headless ecommerce platform without indexing penalties.",
    icon: Trophy,
    color: "from-amber-500 to-yellow-500",
    metrics: "420% Organic Lift",
    tag: "1st Place Winner",
  },
  {
    year: "2025",
    badge: "Verified Authority",
    title: "Premier Partner Accreditation",
    presenter: "International Search Marketing Summit",
    category: "Paid & Organic Alignment",
    desc: "Awarded for exceptional cross-funnel integration between zero-click AI search visibility, high-intent Google Ads, and commercial SEO.",
    icon: Medal,
    color: "from-blue-600 to-indigo-600",
    metrics: "Top 3% Globally",
    tag: "Summit Honors",
  },
  {
    year: "2025",
    badge: "Client Satisfaction",
    title: "B2B SaaS Growth Partner of the Year",
    presenter: "B2B SaaS Marketing Awards",
    category: "Pipeline & ARR Impact",
    desc: "Honored for delivering verifiable pipeline ARR growth for 45+ venture-backed tech startups across the US, UK, and APAC corridors.",
    icon: Crown,
    color: "from-emerald-500 to-teal-600",
    metrics: "$18M+ Pipeline Generated",
    tag: "Gold Trophy",
  },
  {
    year: "2024",
    badge: "Quality Engineering",
    title: "Top Rated Digital Growth Firm",
    presenter: "Independent Agency Review Council",
    category: "White-Hat Integrity",
    desc: "Recognized for 100% white-hat editorial link acquisition standards, data protection protocols, and zero algorithmic penalty track record.",
    icon: ShieldCheck,
    color: "from-purple-600 to-indigo-600",
    metrics: "99.4% Client Retention",
    tag: "Verified Integrity",
  },
];

export default function AwardsPage() {
  const awardsSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Awards & Industry Honors | IGR Digital",
    description:
      "Explore industry awards and recognitions earned by IGR Digital across enterprise SEO, generative engine optimization (GEO), and answer engine optimization (AEO).",
    url: buildUrl("/awards/"),
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/Brand-clean.webp`,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: AWARDS_LIST.map((award, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Award",
          name: award.title,
          category: award.category,
          datePublished: award.year,
          description: award.desc,
        },
      })),
    },
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-[#0041CD] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(awardsSchema) }}
      />
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#00174A] via-[#00267A] to-[#0A3D78] text-white py-16 sm:py-24 lg:py-28">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Trophy className="h-3.5 w-3.5 text-amber-300" />
            <span>Honors, Accreditations & Verified Results</span>
          </div>

          <h1
            id={slugify("Awards & Industry Recognition")}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight"
          >
            Built on Measurable ROI,{" "}
            <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-white bg-clip-text text-transparent">
              Validated by the Industry
            </span>
          </h1>

          <p className="text-base sm:text-lg text-blue-100/90 leading-relaxed max-w-3xl mx-auto">
            We don&apos;t chase vanity trophies. Every honor our team receives is a reflection of hard engineering, rigorous technical audits, and revenue compounding for the brands we serve.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/case-studies/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0041CD] hover:bg-[#0034a8] px-7 py-3.5 text-sm font-bold text-white shadow-xl transition transform hover:-translate-y-0.5"
            >
              <span>Explore Client Case Studies</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition"
            >
              <span>Partner With Us</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. STATS BANNER */}
      <section className="bg-white border-b border-slate-200 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="p-4 border-r last:border-r-0 border-slate-100">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#0041CD]">
                <AnimatedCounter value="15+" />
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-700 mt-1">Global Industry Honors</div>
              <div className="text-[11px] text-slate-500">Search & Engineering Awards</div>
            </div>
            <div className="p-4 border-r last:border-r-0 border-slate-100">
              <div className="text-3xl sm:text-4xl font-extrabold text-emerald-600">
                <AnimatedCounter value="500+" />
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-700 mt-1">Growth Projects Delivered</div>
              <div className="text-[11px] text-slate-500">Across 10+ Commercial Hubs</div>
            </div>
            <div className="p-4 border-r last:border-r-0 border-slate-100">
              <div className="text-3xl sm:text-4xl font-extrabold text-amber-500">
                <AnimatedCounter value="4.9/5" />
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-700 mt-1">Independent Review Rating</div>
              <div className="text-[11px] text-slate-500">Verified Client Feedback</div>
            </div>
            <div className="p-4">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#0B1120]">
                <AnimatedCounter value="100%" />
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-700 mt-1">White-Hat Compliant</div>
              <div className="text-[11px] text-slate-500">Zero Algorithmic Penalties</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. AWARDS SHOWCASE CARDS */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0041CD]">
              Hall of Honors
            </span>
            <h2
              id={slugify("Recognized for Technical Depth & Search Precision")}
              className="text-3xl sm:text-4xl font-extrabold text-slate-900"
            >
              Recognized for Technical Depth & Search Precision
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              A chronological timeline of milestones, industry recognition, and performance benchmarks achieved by our squads.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {AWARDS_LIST.map((award, idx) => {
              const Icon = award.icon;
              return (
                <div
                  key={idx}
                  className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`h-12 w-12 rounded-2xl bg-gradient-to-tr ${award.color} text-white flex items-center justify-center shadow-md`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block">
                            {award.presenter}
                          </span>
                          <span className="text-[11px] text-slate-500">Year {award.year}</span>
                        </div>
                      </div>
                      <span className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-bold text-amber-700">
                        {award.tag}
                      </span>
                    </div>

                    <h3
                      id={slugify(award.title)}
                      className="text-xl font-bold text-slate-900 pt-2"
                    >
                      {award.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {award.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      <span className="text-xs font-bold text-slate-800">{award.category}</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg">
                      {award.metrics}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. VERIFIED PARTNER BADGES */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2
            id={slugify("Official Standards & Compliance Accreditations")}
            className="text-2xl sm:text-3xl font-extrabold text-slate-900"
          >
            Official Standards & Compliance Accreditations
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
            Our search architecture follows certified quality management principles, security compliance, and direct advertising partner protocols.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 text-center">
              <div className="text-lg font-black text-slate-900">Google</div>
              <div className="text-xs text-blue-600 font-semibold mt-1">Premier Partner</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 text-center">
              <div className="text-lg font-black text-[#1877F2]">Meta</div>
              <div className="text-xs text-slate-600 font-semibold mt-1">Marketing Partner</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 text-center">
              <div className="text-lg font-black text-[#008272]">Microsoft</div>
              <div className="text-xs text-slate-600 font-semibold mt-1">Select Partner</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 text-center">
              <div className="text-lg font-black text-amber-600">Semrush</div>
              <div className="text-xs text-slate-600 font-semibold mt-1">Agency Partner</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

