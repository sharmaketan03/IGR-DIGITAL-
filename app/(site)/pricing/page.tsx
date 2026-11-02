import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Check,
  Zap,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  ArrowRight,
  HelpCircle,
} from "lucide-react";
import { siteConfig, buildUrl } from "@/lib/site-config";
import { slugifyHeading as slugify } from "@/lib/slugify";

export const metadata: Metadata = {
  title: "Pricing & Retainer Growth Packages | IGR Digital",
  description:
    "Transparent pricing and performance retainers for SEO, AI search optimization, link building, and PPC advertising by IGR Digital.",
  alternates: {
    canonical: buildUrl("/pricing/"),
  },
  openGraph: {
    title: "Pricing & Retainer Growth Packages | IGR Digital",
    description:
      "Transparent pricing and performance retainers for SEO, AI search optimization, link building, and PPC advertising by IGR Digital.",
    url: buildUrl("/pricing/"),
    siteName: siteConfig.name,
    type: "website",
  },
};

const PRICING_PLANS = [
  {
    name: "Growth Core",
    price: "$1,450",
    period: "per month",
    badge: "Emerging Brands",
    highlight: false,
    desc: "Designed for ambitious startups and expanding local businesses ready to build durable organic search foundations.",
    features: [
      "Up to 25 target commercial keywords",
      "Full technical audit & monthly health fixes",
      "On-page optimization across 15 money pages",
      "3 high-authority editorial link placements",
      "Bi-weekly live ranking & search telemetry",
      "Dedicated senior SEO manager",
    ],
    ctaText: "Choose Growth Core",
    ctaHref: "/contact?package=growth-core",
  },
  {
    name: "Market Leader",
    price: "$2,950",
    period: "per month",
    badge: "Most Popular",
    highlight: true,
    desc: "Engineered for high-growth ecommerce platforms and B2B SaaS firms aiming to dominate category search intent.",
    features: [
      "Up to 75 target commercial & intent keywords",
      "Full Core Web Vitals remediation & schema graphs",
      "Category architecture & weekly topic cluster additions",
      "8 tier-1 editorial & digital PR backlinks",
      "AI search (AEO / Perplexity) optimization",
      "Bi-weekly executive growth calls + Slack access",
      "Comprehensive conversion rate optimization (CRO)",
    ],
    ctaText: "Scale With Market Leader",
    ctaHref: "/contact?package=market-leader",
  },
  {
    name: "Enterprise Global",
    price: "$5,500+",
    period: "custom retainer",
    badge: "Global & Multi-Region",
    highlight: false,
    desc: "Built for complex headless frameworks, multi-language international domains, and 10,000+ page enterprise platforms.",
    features: [
      "Unlimited target keyword universe",
      "Custom headless & programmatic crawl governance",
      "Full cross-regional hreflang & country subfolder scaling",
      "15+ premium high-DA editorial placements",
      "Dedicated multi-disciplinary squad (Dev, Content, SEO)",
      "Custom Looker Studio live pipeline dashboards",
      "Priority SLA response with senior practice director",
    ],
    ctaText: "Consult Enterprise Squad",
    ctaHref: "/contact?package=enterprise",
  },
];

export default function PricingPage() {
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
            <Zap className="h-3.5 w-3.5 text-blue-300" />
            <span>Transparent, Scalable Investment</span>
          </div>

          <h1
            id={slugify("Predictable Investment Tied to Compounding Pipeline")}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight"
          >
            Predictable Investment Tied to{" "}
            <span className="bg-gradient-to-r from-blue-300 via-emerald-300 to-teal-200 bg-clip-text text-transparent">
              Compounding Pipeline
            </span>
          </h1>

          <p className="text-base sm:text-lg text-blue-100/90 leading-relaxed max-w-3xl mx-auto">
            Zero vanity charges, zero long-term lock-in traps. We build measurable digital marketing retainers aligned directly with your revenue targets.
          </p>
        </div>
      </section>

      {/* 2. PRICING CARDS */}
      <section className="py-16 sm:py-24 -mt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {PRICING_PLANS.map((plan, idx) => (
              <div
                key={idx}
                className={`rounded-3xl p-8 sm:p-10 transition-all duration-300 flex flex-col justify-between ${
                  plan.highlight
                    ? "bg-[#0B1120] text-white shadow-2xl ring-2 ring-blue-500 transform lg:-translate-y-4"
                    : "bg-white text-slate-900 border border-slate-200 shadow-sm hover:shadow-xl"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        plan.highlight
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <h3
                    id={slugify(plan.name)}
                    className="text-2xl font-extrabold mt-4"
                  >
                    {plan.name}
                  </h3>

                  <p
                    className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                      plan.highlight ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {plan.desc}
                  </p>

                  <div className="mt-6 pt-6 border-t border-slate-100/20">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl sm:text-5xl font-black">{plan.price}</span>
                      <span
                        className={`text-xs ${
                          plan.highlight ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        {plan.period}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-8 space-y-3">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                        <Check
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            plan.highlight ? "text-emerald-400" : "text-emerald-600"
                          }`}
                        />
                        <span className={plan.highlight ? "text-slate-200" : "text-slate-700"}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 pt-6">
                  <Link
                    href={plan.ctaHref}
                    className={`inline-flex items-center justify-center gap-2 w-full rounded-xl py-3.5 text-xs sm:text-sm font-bold transition shadow-sm ${
                      plan.highlight
                        ? "bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/20"
                        : "bg-[#0041CD] hover:bg-blue-800 text-white"
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="h-4 w-4" />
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

