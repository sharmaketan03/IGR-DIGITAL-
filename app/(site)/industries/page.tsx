import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  Cpu,
  Layers,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { siteConfig, buildUrl } from "@/lib/site-config";
import { slugifyHeading as slugify } from "@/lib/slugify";

export const metadata: Metadata = {
  title: "Industry Verticals & Sector Specializations | IGR Digital",
  description:
    "Explore how IGR Digital tailors organic search architecture and performance marketing for Healthcare, Real Estate, SaaS, Ecommerce, and B2B Industrial sectors.",
  alternates: {
    canonical: buildUrl("/industries/"),
  },
  openGraph: {
    title: "Industry Verticals & Sector Specializations | IGR Digital",
    description:
      "Explore how IGR Digital tailors organic search architecture and performance marketing for Healthcare, Real Estate, SaaS, Ecommerce, and B2B Industrial sectors.",
    url: buildUrl("/industries/"),
    siteName: siteConfig.name,
    type: "website",
  },
};

const INDUSTRIES = [
  {
    title: "Healthcare, Clinics & Aesthetics",
    slug: "/industries/healthcare/",
    desc: "Medical SEO, HIPAA-compliant patient acquisition funnels, local Google Maps 3-pack dominance, and doctor reputation architecture.",
    features: ["Local Medical Schema & Maps", "Speciality Treatment Landing Pages", "Doctor & Clinic Authority", "High-Intent Patient Search"],
    icon: ShieldCheck,
  },
  {
    title: "B2B SaaS & Tech Startups",
    slug: "/b2b-marketing-services/",
    desc: "Target high-intent enterprise buyers, capture non-branded software comparison queries, and reduce CAC with full-funnel content.",
    features: ["Competitor Alternative Topic Clusters", "High-ARR Account Targeting", "Product Feature Landing Pages", "Bottom-of-Funnel Conversion"],
    icon: Cpu,
  },
  {
    title: "Ecommerce & D2C Brands",
    slug: "/ecommerce-marketing-services/",
    desc: "Scale Shopify, Magento, and WooCommerce stores with category architecture, collection SEO, and multi-channel Google Shopping ads.",
    features: ["Faceted Navigation Indexing Control", "Product Rich Snippet Schema", "High-ROAS Shopping Feeds", "Seasonal Search Arbitrage"],
    icon: Zap,
  },
  {
    title: "Commercial Real Estate & Developers",
    slug: "/custom-seo-services/",
    desc: "Generate qualified high-ticket property inquiries with geo-targeted search campaigns, neighborhood clusters, and project microsites.",
    features: ["Local High-Net-Worth Targeting", "Neighborhood Search Dominance", "Project Landing Experience", "Lead Verification Tracking"],
    icon: Building2,
  },
];

export default function IndustriesDirectoryPage() {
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
            <Building2 className="h-3.5 w-3.5 text-blue-300" />
            <span>Vertical Specialization</span>
          </div>

          <h1
            id={slugify("Tailored Search Architecture for High-Stake Industries")}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight"
          >
            Tailored Search Architecture for{" "}
            <span className="bg-gradient-to-r from-blue-300 via-emerald-300 to-teal-200 bg-clip-text text-transparent">
              High-Stake Industries
            </span>
          </h1>

          <p className="text-base sm:text-lg text-blue-100/90 leading-relaxed max-w-3xl mx-auto">
            Search behavior and customer intent vary widely between B2B SaaS, healthcare, and ecommerce. We engineer sector-specific search playbooks built for your commercial buying journey.
          </p>
        </div>
      </section>

      {/* 2. INDUSTRIES GRID */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {INDUSTRIES.map((ind, idx) => {
              const Icon = ind.icon;
              return (
                <div
                  key={idx}
                  className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="h-12 w-12 rounded-2xl bg-blue-50 text-[#0041CD] flex items-center justify-center mb-6">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3
                      id={slugify(ind.title)}
                      className="text-2xl font-bold text-slate-900"
                    >
                      {ind.title}
                    </h3>

                    <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {ind.desc}
                    </p>

                    <ul className="mt-6 space-y-2 border-t border-slate-100 pt-4">
                      {ind.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4 border-t border-slate-100">
                    <Link
                      href={ind.slug}
                      className="inline-flex items-center gap-2 text-xs font-bold text-[#0041CD] hover:text-blue-800 transition"
                    >
                      <span>Explore {ind.title} Strategy</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

