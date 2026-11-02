import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Star,
  Quote,
  CheckCircle2,
  TrendingUp,
  Building2,
  ArrowRight,
  ShieldCheck,
  Award,
} from "lucide-react";
import { siteConfig, buildUrl } from "@/lib/site-config";
import { slugifyHeading as slugify } from "@/lib/slugify";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

export const metadata: Metadata = {
  title: "Client Testimonials & Executive Reviews | IGR Digital",
  description:
    "Read real testimonials, executive quotes, and verifiable client success stories from businesses partnering with IGR Digital for organic and paid growth.",
  alternates: {
    canonical: buildUrl("/testimonials/"),
  },
  openGraph: {
    title: "Client Testimonials & Executive Reviews | IGR Digital",
    description:
      "Read real testimonials, executive quotes, and verifiable client success stories from businesses partnering with IGR Digital for organic and paid growth.",
    url: buildUrl("/testimonials/"),
    siteName: siteConfig.name,
    type: "website",
  },
};

const TESTIMONIALS_DATA = [
  {
    quote:
      "IGR Digital completely revamped our enterprise website architecture. Our crawl efficiency tripled in two months, and we captured position #1 for our highest-margin commercial keywords. Our ARR growth has been unprecedented.",
    name: "Vikram Rathore",
    role: "VP of Growth & Acquisition",
    company: "SaaS Cloud Infrastructure",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80&fm=webp",
    rating: 5,
    metrics: "+340% Pipeline ARR",
    tags: ["Technical SEO", "Enterprise Architecture"],
  },
  {
    quote:
      "Finding an agency that understands white-hat link acquisition without using automated PBNs seemed impossible until we partnered with IGR Digital. Every placement is editorial, high-authority, and genuinely moves the needle.",
    name: "Sarah Jenkins",
    role: "Director of Digital Marketing",
    company: "Fintech B2B Solutions (London)",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80&fm=webp",
    rating: 5,
    metrics: "+280% High-Intent Leads",
    tags: ["Digital PR", "Authority Building"],
  },
  {
    quote:
      "Our Shopify store had flatlined after a poorly managed redesign by another firm. The IGR Digital team diagnosed our faceted indexing duplication and speed bottlenecks within 48 hours. Sales surged by 4x over the holiday peak.",
    name: "Aman Agarwal",
    role: "Founder & CEO",
    company: "Direct-to-Consumer Lifestyle Brand",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80&fm=webp",
    rating: 5,
    metrics: "4.2× Revenue Lift",
    tags: ["Shopify SEO", "Core Web Vitals"],
  },
  {
    quote:
      "Their cross-channel coordination between Google Ads search arbitrage and SEO clustering gave us an unfair competitive advantage in Austin and Dallas. Transparent bi-weekly reports and zero fluff.",
    name: "Michael Sterling",
    role: "Managing Partner",
    company: "Commercial Real Estate Advisory (US)",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80&fm=webp",
    rating: 5,
    metrics: "+190% Deal Inquiries",
    tags: ["Local Maps SEO", "Google Ads PPC"],
  },
];

export default function TestimonialsPage() {
  const testimonialsSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Client Testimonials & Executive Reviews | IGR Digital",
    description:
      "Verified client testimonials, executive reviews, and ROI case results for IGR Digital across SEO, GEO, AEO, and performance marketing.",
    url: buildUrl("/testimonials/"),
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/Brand-clean.webp`,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: TESTIMONIALS_DATA.map((t, index) => ({
        "@type": "Review",
        position: index + 1,
        author: {
          "@type": "Person",
          name: t.name,
          jobTitle: t.role,
        },
        reviewRating: {
          "@type": "Rating",
          ratingValue: t.rating,
          bestRating: 5,
        },
        reviewBody: t.quote,
      })),
    },
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-[#0041CD] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(testimonialsSchema) }}
      />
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
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
            <Star className="h-3.5 w-3.5 fill-emerald-300 text-emerald-300" />
            <span>Verified Client Endorsements</span>
          </div>

          <h1
            id={slugify("Trusted by Ambitious Brands Across the Globe")}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight"
          >
            Trusted by Ambitious Brands{" "}
            <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-white bg-clip-text text-transparent">
              Across the Globe
            </span>
          </h1>

          <p className="text-base sm:text-lg text-blue-100/90 leading-relaxed max-w-3xl mx-auto">
            Discover why growth leaders, founders, and marketing directors rely on IGR Digital for sustainable organic visibility and predictable customer pipeline.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/free-website-audit-services/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0041CD] hover:bg-[#0034a8] px-7 py-3.5 text-sm font-bold text-white shadow-xl transition transform hover:-translate-y-0.5"
            >
              <span>Request Your Free Audit</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/case-studies/"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition"
            >
              <span>View In-Depth ROI Data</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. REPUTATION STRIP */}
      <section className="bg-white border-b border-slate-200 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-4 border-r last:border-r-0 border-slate-100">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#0041CD]">
                <AnimatedCounter value="4.9 / 5" />
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-700 mt-1">Average Review Score</div>
              <div className="text-[11px] text-slate-500">Across 200+ Client Ratings</div>
            </div>
            <div className="p-4 border-r last:border-r-0 border-slate-100">
              <div className="text-3xl sm:text-4xl font-extrabold text-emerald-600">
                <AnimatedCounter value="94%" />
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-700 mt-1">Client Retention Rate</div>
              <div className="text-[11px] text-slate-500">Long-Term Partnerships</div>
            </div>
            <div className="p-4 border-r last:border-r-0 border-slate-100">
              <div className="text-3xl sm:text-4xl font-extrabold text-amber-500">
                <AnimatedCounter value="500+" />
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-700 mt-1">Verified Campaigns</div>
              <div className="text-[11px] text-slate-500">US, UK, UAE & Australia</div>
            </div>
            <div className="p-4">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#0B1120]">Zero</div>
              <div className="text-xs sm:text-sm font-bold text-slate-700 mt-1">Hidden Lock-in Contracts</div>
              <div className="text-[11px] text-slate-500">Performance-Driven Retainers</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TESTIMONIALS GRID */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0041CD]">
              Executive Quotes
            </span>
            <h2
              id={slugify("What Leaders Say About Working With IGR Digital")}
              className="text-3xl sm:text-4xl font-extrabold text-slate-900"
            >
              What Leaders Say About Working With Us
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Verifiable feedback from the business leaders trusting our search and digital marketing team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS_DATA.map((t, idx) => (
              <div
                key={idx}
                className="relative rounded-3xl border border-slate-200 bg-white p-7 sm:p-9 shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                      {t.metrics}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 flex items-center gap-4">
                  <div className="relative h-12 w-12 rounded-full overflow-hidden shrink-0 border border-slate-200 shadow-sm">
                    <Image
                      src={t.image}
                      alt={t.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3
                      id={slugify(t.name)}
                      className="text-sm font-bold text-slate-900"
                    >
                      {t.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">{t.role}</p>
                    <p className="text-[11px] text-blue-600 font-semibold">{t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

