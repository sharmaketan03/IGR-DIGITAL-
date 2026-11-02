import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Zap,
  Globe2,
  Laptop,
  Check,
  Star,
  Users,
  Target,
  BarChart3,
  Award,
  ArrowRight,
  ChevronRight,
  Layers,
  Cpu,
  Building2,
  ShoppingCart,
  Sparkles,
  Compass,
} from "lucide-react";
import ReviewBadgesRow from "@/components/ui/ReviewBadges";
import TrustedBrands from "@/components/pages/trustedBrand";
import WhyChooseUs from "@/components/pages/whychooseus";
import DeliverablesMatrix from "@/components/services/DeliverablesMatrix";
import SprintRoadmap from "@/components/services/SprintRoadmap";
import TechStackGrid from "@/components/services/TechStackGrid";
import FAQSection from "@/components/pages/faqSection";
import FinalCtaFooterStats from "@/components/pages/finalCtaStats";
import { slugifyHeading as slugify } from "@/lib/slugify";
import { siteConfig, buildUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "SEO Services | Organic Search Growth & Technical SEO | IGR Digital",
  description:
    "Comprehensive search engine optimization services by IGR Digital: Technical SEO, On-Page optimization, Ecommerce SEO, Local SEO, Enterprise SEO, and Link Building.",
  alternates: {
    canonical: buildUrl("/services/seo/"),
  },
  openGraph: {
    title: "SEO Services | Organic Search Growth & Technical SEO | IGR Digital",
    description:
      "Comprehensive search engine optimization services by IGR Digital: Technical SEO, On-Page optimization, Ecommerce SEO, Local SEO, Enterprise SEO, and Link Building.",
    url: buildUrl("/services/seo/"),
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Services | Organic Search Growth & Technical SEO | IGR Digital",
    description:
      "Comprehensive search engine optimization services by IGR Digital: Technical SEO, On-Page optimization, Ecommerce SEO, Local SEO, Enterprise SEO, and Link Building.",
  },
};

const SEO_SOLUTIONS = [
  {
    title: "Technical SEO & Site Architecture",
    slug: "/services/seo/technical-seo/",
    badge: "Core Technical",
    desc: "Crawl budget optimization, rendering audits, robots.txt, canonical consistency, and Core Web Vitals speed remediation.",
    features: ["Server TTFB & LCP Optimization", "Crawl Error & Canonical Audits", "Faceted Navigation Control", "Schema JSON-LD Graph"],
    icon: Cpu,
    color: "from-blue-600 to-indigo-600",
  },
  {
    title: "On-Page SEO & Content Strategy",
    slug: "/services/seo/on-page-seo/",
    badge: "Search Intent",
    desc: "Commercial intent keyword mapping, metadata engineering, semantic topic clustering, and rich snippet CTR optimization.",
    features: ["High-Intent Query Mapping", "Header & Content Optimization", "Internal Linking Velocity", "Featured Snippet Win Engine"],
    icon: Layers,
    color: "from-emerald-600 to-teal-600",
  },
  {
    title: "Ecommerce & Platform SEO",
    slug: "/ecommerce-seo-services/",
    badge: "Revenue First",
    desc: "Scale organic revenue for Shopify, WordPress, and Webflow stores with category optimization and product schema.",
    features: ["Category Collection Structure", "Shopify & Webflow Tuning", "Product Rich Results Schema", "Out-of-Stock Handling"],
    icon: ShoppingCart,
    color: "from-violet-600 to-purple-600",
  },
  {
    title: "Local SEO & Multi-Location Maps",
    slug: "/services/seo/local-seo/",
    badge: "Geo-Targeted",
    desc: "Dominate Google Maps Local 3-Pack rankings and capture high-intent local customer queries in your service territories.",
    features: ["Google Business Profile Scaling", "Geo-Grid Rank Tracking", "NAP Citation Consistency", "Review Acquisition Systems"],
    icon: Globe2,
    color: "from-amber-600 to-orange-600",
  },
  {
    title: "Enterprise SEO for Large Sites",
    slug: "/services/seo/enterprise-seo/",
    badge: "Scale 10,000+ Pages",
    desc: "Engineered for complex enterprise domains, international subfolders, headless web stacks, and brand acquisitions.",
    features: ["Programmatic Page Governance", "Safe Domain Migrations", "Multi-Language Hreflang", "Custom Executive Dashboards"],
    icon: Building2,
    color: "from-rose-600 to-pink-600",
  },
  {
    title: "Strategic SEO Consulting",
    slug: "/services/seo-consulting/",
    badge: "Advisory & Audits",
    desc: "Dedicated senior SEO director advisory to align development, marketing, and leadership around organic revenue growth.",
    features: ["Quarterly Growth Roadmaps", "Algorithm Impact Recovery", "In-House Dev Alignment", "Transparent ROI Reporting"],
    icon: Compass,
    color: "from-cyan-600 to-blue-600",
  },
];

const SEO_FAQS = [
  {
    q: "What is included in IGR Digital's SEO services?",
    a: "Our SEO services cover end-to-end organic revenue generation: technical crawlability audits, Core Web Vitals remediation, on-page search intent alignment, competitor keyword gap analysis, high-tier editorial link building, and transparent monthly pipeline reporting.",
  },
  {
    q: "How long does it take to see measurable SEO results?",
    a: "Most businesses begin seeing ranking movement and indexation improvements within 60 to 90 days. Sustainable compound revenue growth, significant commercial keyword dominance, and top-tier Google rankings typically mature between months 4 and 6 of our execution sprint.",
  },
  {
    q: "Do you specialize in ecommerce, B2B, or enterprise SEO?",
    a: "We have dedicated squads for each: our ecommerce team specializes in Shopify, WooCommerce, and Magento platforms; our B2B squad focuses on high-ticket lead generation; and our enterprise team manages 10,000+ page architectures with headless frameworks.",
  },
  {
    q: "How do you measure and report SEO campaign success?",
    a: "We avoid vanity traffic metrics. We report on bottom-line business KPIs: organic sales, qualified lead volume, target commercial keyword rankings in top 3 positions, organic share of voice against rivals, and overall customer acquisition cost (CAC).",
  },
];

export default function SeoServicesHubPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://igrdigital.com/#organization",
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: "https://igrdigital.com/",
        logo: {
          "@type": "ImageObject",
          "@id": "https://igrdigital.com/#logo",
          url: "https://igrdigital.com/Brand-clean.webp",
          caption: siteConfig.name,
        },
        image: { "@id": "https://igrdigital.com/#logo" },
        description: siteConfig.description,
        telephone: siteConfig.telephone,
        email: siteConfig.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.streetAddress,
          addressLocality: siteConfig.address.addressLocality,
          addressRegion: siteConfig.address.addressRegion,
          postalCode: siteConfig.address.postalCode,
          addressCountry: siteConfig.address.addressCountry,
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://igrdigital.com/#website",
        url: "https://igrdigital.com/",
        name: siteConfig.name,
        publisher: { "@id": "https://igrdigital.com/#organization" },
      },
      {
        "@type": "WebPage",
        "@id": "https://igrdigital.com/services/seo/#webpage",
        url: "https://igrdigital.com/services/seo/",
        name: "SEO Services | Organic Search Growth & Technical SEO | IGR Digital",
        description:
          "Comprehensive search engine optimization services by IGR Digital: Technical SEO, On-Page optimization, Ecommerce SEO, Local SEO, Enterprise SEO, and Link Building.",
        isPartOf: { "@id": "https://igrdigital.com/#website" },
        about: { "@id": "https://igrdigital.com/#organization" },
        datePublished: siteConfig.datePublished,
        dateModified: siteConfig.dateModified,
      },
      {
        "@type": "Service",
        "@id": "https://igrdigital.com/services/seo/#service",
        name: "Search Engine Optimization (SEO) Services",
        provider: { "@id": "https://igrdigital.com/#organization" },
        serviceType: "SEO & Digital Marketing",
        description:
          "Full-funnel search engine optimization including Technical SEO, On-Page, Ecommerce SEO, and Authority Building to capture high-intent commercial search queries.",
        offers: {
          "@type": "Offer",
          priceCurrency: "USD",
          price: "0",
          description: "Free Website & SEO Audit Available",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://igrdigital.com/services/seo/#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://igrdigital.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: "https://igrdigital.com/services/",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "SEO Services",
            item: "https://igrdigital.com/services/seo/",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://igrdigital.com/services/seo/#faq",
        mainEntity: SEO_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-[#0041CD] selection:text-white">
        {/* =========================================================
            1. HERO SECTION: High-Performance Gradient Banner
            ========================================================= */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#00174A] via-[#00267A] to-[#0A3D78] text-white pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32">
          {/* Subtle geometric grid background */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />
          {/* Glowing ambient light */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-500/20 blur-[120px] rounded-full pointer-events-none" />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Breadcrumbs */}
            <nav aria-label="Breadcrumbs" className="mb-6 flex items-center gap-2 text-xs text-blue-200">
              <Link href="/" className="hover:text-white transition">Home</Link>
              <span>/</span>
              <Link href="/services/" className="hover:text-white transition">Services</Link>
              <span>/</span>
              <span className="text-white font-semibold">SEO Services</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Headline, Subcopy, Action CTAs */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-xs font-bold tracking-wide uppercase text-blue-200 backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5 text-blue-300" />
                  <span>Elite Organic Search Operations</span>
                </div>

                <h1
                  id={slugify("SEO Services That Turn Search Rankings Into Compounding Revenue")}
                  className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]"
                >
                  SEO Services That Turn Search Rankings Into{" "}
                  <span className="bg-gradient-to-r from-blue-300 via-emerald-300 to-teal-200 bg-clip-text text-transparent">
                    Compounding Revenue
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-blue-100/90 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  We replace vanity search traffic with commercial search equity. From Core Web Vitals and technical crawling to semantic content clustering and editorial link acquisition, we engineer organic growth that converts.
                </p>

                {/* Key Benefits Tick List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm text-blue-100">
                  <div className="flex items-center gap-2 justify-center lg:justify-start">
                    <CheckCircle2 className="h-4 w-4 text-[#34d399] shrink-0" />
                    <span>100% White-Hat Editorial Links</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center lg:justify-start">
                    <CheckCircle2 className="h-4 w-4 text-[#34d399] shrink-0" />
                    <span>Technical Architecture & Core Web Vitals</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center lg:justify-start">
                    <CheckCircle2 className="h-4 w-4 text-[#34d399] shrink-0" />
                    <span>Commercial Buyer Intent Mapping</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center lg:justify-start">
                    <CheckCircle2 className="h-4 w-4 text-[#34d399] shrink-0" />
                    <span>Real Revenue & Pipeline Reporting</span>
                  </div>
                </div>

                {/* Hero CTAs */}
                <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <Link
                    href="/free-website-audit-services/"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0041CD] hover:bg-[#0034a8] px-7 py-3.5 text-sm font-bold text-white shadow-xl hover:shadow-blue-500/30 transition transform hover:-translate-y-0.5"
                  >
                    <span>Claim Free SEO Audit</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact/"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition"
                  >
                    <span>Schedule Growth Call</span>
                  </Link>
                </div>

                {/* Trust Badges Bar */}
                <div className="pt-4 border-t border-white/10">
                  <ReviewBadgesRow />
                </div>
              </div>

              {/* Right Column: Hero Metrics Floating Card */}
              <div className="lg:col-span-5">
                <div className="relative rounded-3xl border border-white/15 bg-white/10 p-6 sm:p-8 backdrop-blur-xl shadow-2xl space-y-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-200">
                        Live Search Telemetry
                      </span>
                    </div>
                    <span className="text-xs font-mono text-emerald-300 font-semibold">
                      Verified Client ROI
                    </span>
                  </div>

                  {/* 3 Metric Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-center">
                      <div className="text-3xl sm:text-4xl font-extrabold text-white">4.8×</div>
                      <div className="text-xs text-blue-200 mt-1">Average Organic Traffic Lift</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-center">
                      <div className="text-3xl sm:text-4xl font-extrabold text-emerald-300">92%</div>
                      <div className="text-xs text-blue-200 mt-1">First-Page Keywords Reached</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-center">
                      <div className="text-3xl sm:text-4xl font-extrabold text-cyan-300">35+</div>
                      <div className="text-xs text-blue-200 mt-1">Technical Checkpoints Audited</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-center">
                      <div className="text-3xl sm:text-4xl font-extrabold text-white">24/7</div>
                      <div className="text-xs text-blue-200 mt-1">Rankings & Crawl Monitoring</div>
                    </div>
                  </div>

                  {/* Quote Mini Banner */}
                  <div className="rounded-xl border border-white/10 bg-gradient-to-r from-blue-900/60 to-indigo-900/60 p-4">
                    <div className="flex items-center gap-1 text-amber-400 mb-1.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs text-blue-100 italic">
                      &ldquo;IGR Digital doubled our organic pipeline in 4 months. Their technical SEO and content roadmap directly drove our commercial ARR.&rdquo;
                    </p>
                    <div className="mt-2 text-[11px] font-bold text-white">
                      — Head of Growth, SaaS Enterprise
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            2. CLIENT LOGOS & BRAND VALIDATION
            ========================================================= */}
        <section className="bg-white border-b border-slate-200 py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-500 mb-6">
              Trusted by 500+ High-Growth Brands, SaaS Platforms & Ecommerce Leaders
            </p>
            <TrustedBrands />
          </div>
        </section>

        {/* =========================================================
            3. CORE SEO SOLUTIONS GRID (ALL PILLARS)
            ========================================================= */}
        <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0041CD] bg-blue-100/70 px-3 py-1 rounded-full">
                Full-Spectrum SEO Architecture
              </span>
              <h2
                id={slugify("Explore Our Dedicated SEO Solutions")}
                className="text-3xl sm:text-4xl font-extrabold text-slate-900"
              >
                Specialized SEO Programs Built for Your Specific Growth Phase
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Whether you need technical code remediation, high-velocity ecommerce category growth, or local search dominance, our squads deliver tailor-made execution.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SEO_SOLUTIONS.map((sol) => {
                const Icon = sol.icon;
                return (
                  <div
                    key={sol.title}
                    className="group relative rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-blue-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className={`h-12 w-12 rounded-2xl bg-gradient-to-tr ${sol.color} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-700">
                          {sol.badge}
                        </span>
                      </div>

                      <h3
                        id={slugify(sol.title)}
                        className="mt-6 text-xl font-bold text-slate-900 group-hover:text-[#0041CD] transition-colors"
                      >
                        {sol.title}
                      </h3>

                      <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {sol.desc}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                        {sol.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                            <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-4 border-t border-slate-100">
                      <Link
                        href={sol.slug}
                        className="inline-flex items-center justify-between w-full text-xs font-bold text-[#0041CD] hover:text-blue-800 transition"
                      >
                        <span>Learn more about this service</span>
                        <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
            4. DELIVERABLES MATRIX (WHAT YOU RECEIVE)
            ========================================================= */}
        <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <DeliverablesMatrix />
          </div>
        </section>

        {/* =========================================================
            5. TRANSPARENT 90-DAY EXECUTION SPRINT ROADMAP
            ========================================================= */}
        <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SprintRoadmap />
          </div>
        </section>

        {/* =========================================================
            6. ENTERPRISE SEO TOOLS & TECH STACK
            ========================================================= */}
        <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <TechStackGrid />
          </div>
        </section>

        {/* =========================================================
            7. WHY CHOOSE IGR DIGITAL
            ========================================================= */}
        <section className="py-8 bg-slate-50 border-b border-slate-200">
          <WhyChooseUs
            eyebrow="Why Choose IGR Digital"
            title="Search Engine Optimization Engineered for Predictable Pipeline"
            description="We replace vanity rankings with deep technical precision, high-intent audience targeting, and compounding commercial search equity."
            benefits={[
              {
                icon: ShieldCheck,
                title: "100% White-Hat Search Integrity",
                description: "We follow strict Google Search essentials and sustainable crawl practices that protect your domain against core algorithm shifts.",
              },
              {
                icon: BarChart3,
                title: "Revenue & Conversion Focused",
                description: "We prioritize keywords that drive commercial leads, signups, and checkouts rather than inflating irrelevant traffic metrics.",
              },
              {
                icon: Zap,
                title: "Fast Technical Execution",
                description: "Our in-house developers and technical SEO directors provide exact code instructions and Core Web Vitals fixes to ensure fast indexation.",
              },
              {
                icon: Target,
                title: "Competitor Market Domination",
                description: "We continuously scan your top 3 to 5 rivals to identify high-margin keyword gaps and claim lucrative search market share.",
              },
              {
                icon: Users,
                title: "Dedicated Senior SEO Squad",
                description: "You work directly with dedicated SEO strategists, content editors, and technical analysts—no junior account pass-offs.",
              },
              {
                icon: Award,
                title: "Transparent Bi-Weekly Reporting",
                description: "Clear executive telemetry dashboards showing ranking movements, organic pipeline revenue, and exact tasks completed.",
              },
            ]}
          />
        </section>

        {/* =========================================================
            8. FREQUENTLY ASKED QUESTIONS
            ========================================================= */}
        <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-2 mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0041CD]">
                Clear Answers
              </span>
              <h2
                id={slugify("Frequently Asked Questions About SEO Services")}
                className="text-3xl sm:text-4xl font-extrabold text-slate-900"
              >
                Frequently Asked Questions About Our SEO Services
              </h2>
            </div>

            <div className="space-y-4">
              {SEO_FAQS.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:border-blue-200"
                >
                  <h3
                    id={slugify(faq.q)}
                    className="text-base sm:text-lg font-bold text-slate-900"
                  >
                    {faq.q}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            9. FINAL STATS & HIGH-CONVERTING CTA BANNER
            ========================================================= */}
        <section className="bg-white">
          <FinalCtaFooterStats
            primaryCtaText="Claim Free Website & SEO Audit"
            primaryCtaHref="/free-website-audit-services/"
            secondaryCtaText="Contact Growth Specialists"
            secondaryCtaHref="/contact/"
          />
        </section>
      </div>
    </>
  );
}

