"use client";

import React from "react";
import { slugifyHeading as slugify } from "@/lib/slugify";
import Link from "next/link";
import {
  ShoppingCart,
  TrendingUp,
  Target,
  BarChart3,
  ShieldCheck,
  CheckCircle2,
  Check,
  ArrowRight,
  ArrowUpRight,
  Zap,
  Layers,
  Sparkles,
  Search,
  Settings,
  Sliders,
  MapPin,
  Globe2,
  Link2,
} from "lucide-react";
import CaseStudies from "@/components/pages/caseStudy";
import {
  CaseStudiesBentoVariant,
  CaseStudiesShowcaseVariant,
  CaseStudiesInteractiveTabsVariant,
} from "@/components/pages/CaseStudiesVariants";
import {
  CaseStudiesMetricStripVariant,
  CaseStudiesDualCardVariant,
} from "@/components/pages/CaseStudiesAlternativeVariants";
import PricingSection from "@/components/pages/pricingsection";
import TrustedBrands from "@/components/pages/trustedBrand";
import ServiceContent from "@/components/pages/serviceContent";
import TeamAbout from "@/components/pages/teamProcess";
import FAQSection from "@/components/pages/faqSection";
import BlogResourcesPreview from "@/components/pages/blogResourcesPreview";
import { getBlogsByServiceSlug } from "@/components/Data/serviceSpecificBlogs";
import FinalCtaFooterStats from "@/components/pages/finalCtaStats";
import ComparisonTable from "@/components/pages/comparison";
import WhyChooseUs from "@/components/pages/whychooseus";
import QuickMetricsBar from "@/components/services/QuickMetricsBar";
import DeliverablesMatrix from "@/components/services/DeliverablesMatrix";
import DeliverablesCardsGrid from "@/components/services/DeliverablesCardsGrid";
import SprintRoadmap from "@/components/services/SprintRoadmap";
import TechStackGrid from "@/components/services/TechStackGrid";
import AuditQuoteWidget from "@/components/services/AuditQuoteWidget";
import ServicePageBanner from "@/components/services/ServicePageBanner";
import InteractiveHeroBanner from "@/components/services/InteractiveHeroBanner";
import AdvancePerksSection from "@/components/pages/advancePerksSection";
import HowWeWork from "@/components/pages/process";
import EditorialCalloutSection from "@/components/pages/EditorialCalloutSection";
import UniversalCtaBanner from "@/components/services/UniversalCtaBanner";
import InteractiveProcessAccordion from "@/components/services/InteractiveProcessAccordion";
import DualLayerSpotlightSection from "@/components/services/DualLayerSpotlightSection";
import BannerHeaderPricing from "@/components/services/BannerHeaderPricing";
import PaidMediaRoasStrip from "@/components/services/PaidMediaRoasStrip";
import AdCreativeShowcase from "@/components/services/AdCreativeShowcase";
import ExpertInsightChecklistSection from "@/components/services/ExpertInsightChecklistSection";
import TabbedFeatureShowcase from "@/components/services/TabbedFeatureShowcase";
import DetailedMatrixPricing from "@/components/services/DetailedMatrixPricing";
import HowWeDeliverResults from "@/components/pages/HowWeDeliverResults";
import ProblemsSolutions from "@/components/pages/Problemssolutions";
import IndustriesWeServe from "@/components/pages/industriesweserve";
import StruggleVsSolutionSection from "@/components/services/StruggleVsSolutionSection";
import VerticalTabsDeliverables from "@/components/services/VerticalTabsDeliverables";
import type { ServicePageData } from "@/components/Data/servicePageData";

interface CustomServiceLayoutProps {
  data: ServicePageData;
  slug: string;
}

/* =========================================================================
   1. PLATFORM SEO (Ecommerce, Shopify, WordPress, Webflow)
   Vibe: Tech & Conversion focused, Product Siloing, Schema & Architecture
   ========================================================================= */
export function PlatformSeoLayout({ data, slug }: CustomServiceLayoutProps) {
  const isEcommerce = slug === "ecommerce-seo";
  const isShopify = slug === "shopify-seo";
  const isWordPress = slug === "wordpress-seo";
  const isWebflow = slug === "webflow-seo";

  return (
    <div className="bg-[#fcfdfd] text-slate-900">
      {/* Section 1: Hero */}
      <ServicePageBanner
        variant="ecommerce"
        categoryBadge={{
          label: isEcommerce
            ? "ECOMMERCE SEO SERVICES"
            : isShopify
            ? "SHOPIFY SEO AGENCY"
            : isWordPress
            ? "WORDPRESS SEO SERVICES"
            : isWebflow
            ? "WEBFLOW SEO AGENCY"
            : data.hero.eyebrow,
          theme: "blue",
        }}
        headlinePrefix={
          isEcommerce
            ? "Ecommerce SEO Services "
            : isShopify
            ? "Shopify SEO Agency for Stores "
            : isWordPress
            ? "WordPress SEO Services "
            : isWebflow
            ? "Webflow SEO Agency "
            : data.hero.headline.includes("That")
            ? data.hero.headline.split("That")[0]
            : data.hero.headline
        }
        headlineHighlight={
          isEcommerce
            ? "That Turn Search Traffic Into Sales"
            : isShopify
            ? "That Want More Organic Sales"
            : isWordPress
            ? "to Fix, Speed Up and Rank Your Site"
            : isWebflow
            ? "for SaaS and Service Brands"
            : data.hero.headline.includes("That")
            ? `That ${data.hero.headline.split("That")[1]}`
            : ""
        }
        separateHighlightFromH1={isEcommerce || isShopify || isWordPress}
        description={data.hero.paragraph}
        features={
          isEcommerce
            ? [
                "Revenue-focused strategy, not vanity rankings",
                "Category, product and technical SEO under one roof",
                "Transparent monthly reporting tied to sales",
              ]
            : isShopify
            ? [
                "Built for Shopify's structure, themes and apps",
                "Collection, product and technical SEO under one roof",
                "Transparent monthly reporting tied to sales",
              ]
            : isWordPress
            ? [
                "Technical, speed and on-page SEO under one roof",
                "Plugin and theme clean-up without breaking your site",
                "Transparent monthly reporting tied to leads and sales",
              ]
            : isWebflow
            ? [
                "Built for Webflow's CMS, collections and custom code",
                "Technical, schema and content SEO under one roof",
                "Transparent monthly reporting tied to leads and revenue",
              ]
            : undefined
        }
        ctaText={
          isEcommerce
            ? "Get Your Free Store Audit"
            : isShopify
            ? "Get Your Free Shopify SEO Audit"
            : isWordPress
            ? "Get Your Free WordPress SEO Audit"
            : isWebflow
            ? "Get Your Free Webflow SEO Audit"
            : data.hero.ctaLabel || "Learn More"
        }
        ctaHref="/contact"
        secondaryCtaText={
          isEcommerce
            ? "Talk to an SEO Expert"
            : isShopify
            ? "Talk to a Shopify SEO Expert"
            : isWordPress
            ? "Talk to a WordPress SEO Expert"
            : isWebflow
            ? "Talk to a Webflow SEO Expert"
            : undefined
        }
        secondaryCtaHref="/contact"
      />

      {/* Section 2: Results Strip */}
      <QuickMetricsBar
        metrics={
          isEcommerce
            ? [
                {
                  value: "+150%",
                  title: "Organic traffic growth",
                  description:
                    "Average organic traffic growth driven by category, product and technical store optimizations.",
                },
                {
                  value: "+85%",
                  title: "Non-branded keyword ranking growth",
                  description:
                    "Helping high-intent shoppers discover your collections instead of only searching brand names.",
                },
                {
                  value: "+65%",
                  title: "Organic revenue growth",
                  description:
                    "Turning organic visitors directly into transactions, higher average order value, and recurring buyers.",
                },
                {
                  value: "+90%",
                  title: "Page speed and Core Web Vitals improvement",
                  description:
                    "Eliminating render blockers and catalog latency for seamless browsing and faster checkout.",
                },
              ]
            : isShopify
            ? [
                {
                  value: "+150%",
                  title: "Organic traffic growth",
                  description:
                    "Average organic traffic growth driven by collection, product and technical Shopify optimizations.",
                },
                {
                  value: "+85%",
                  title: "Non-branded keyword ranking growth",
                  description:
                    "Helping shoppers find your collections instead of only searching for your brand name.",
                },
                {
                  value: "+65%",
                  title: "Organic revenue growth",
                  description:
                    "Turning organic visits into transactions, higher order values and repeat buyers.",
                },
                {
                  value: "+90%",
                  title: "Page speed and Core Web Vitals improvement",
                  description:
                    "Liquid theme and app script clean-ups that speed up mobile browsing and checkout.",
                },
              ]
            : isWordPress
            ? [
                {
                  value: "+150%",
                  title: "Organic traffic growth",
                  description:
                    "Average organic traffic growth across corporate sites, blogs, and high-volume portals.",
                },
                {
                  value: "+85%",
                  title: "Non-branded keyword ranking growth",
                  description:
                    "Capturing high-intent commercial and service keywords instead of relying only on brand queries.",
                },
                {
                  value: "+65%",
                  title: "Conversion-rate-led organic growth",
                  description:
                    "Turning search visits directly into qualified leads, consultations, and closed clients.",
                },
                {
                  value: "+90%",
                  title: "Page speed and Core Web Vitals improvement",
                  description:
                    "Removing plugin bloat, optimizing caching, and passing mobile and desktop Core Web Vitals.",
                },
              ]
            : isWebflow
            ? [
                {
                  value: "+150%",
                  title: "Organic traffic growth",
                  description:
                    "Average organic traffic growth driven by CMS structure, technical fixes and content.",
                },
                {
                  value: "+85%",
                  title: "Non-branded keyword ranking growth",
                  description:
                    "Helping high-intent buyers discover your SaaS solutions and service pages.",
                },
                {
                  value: "+65%",
                  title: "Organic lead growth",
                  description:
                    "Turning organic search visitors directly into demo bookings, qualified inquiries and pipeline.",
                },
                {
                  value: "+90%",
                  title: "Page speed and Core Web Vitals improvement",
                  description:
                    "Clean code, asset optimization and fast rendering that pass mobile and desktop Core Web Vitals.",
                },
              ]
            : undefined
        }
      />

      {/* Section 3: Trusted by Brands */}
      <TrustedBrands
        trustedbrands={
          isEcommerce
            ? {
                ...data.trustedBrands,
                headline: "Trusted by Brands. Proven by",
                headlineHighlight: "Results.",
                description:
                  "Online stores and D2C brands choose IGR Digital for ecommerce SEO that is measurable, honest and built around revenue. Here are some of the brands we have worked with.",
              }
            : isShopify
            ? {
                ...data.trustedBrands,
                headline: "Trusted by Brands. Proven by",
                headlineHighlight: "Results.",
                description:
                  "Shopify stores and D2C brands choose IGR Digital for SEO that is measurable, honest and built around revenue. Here are some of the brands we have worked with.",
              }
            : isWordPress
            ? {
                ...data.trustedBrands,
                headline: "Trusted by Brands. Proven by",
                headlineHighlight: "Results.",
                description:
                  "Businesses, publishers and online stores trust IGR Digital for WordPress SEO that is measurable, honest and built around growth. Here are some of the brands we have worked with.",
              }
            : isWebflow
            ? {
                ...data.trustedBrands,
                headline: "Trusted by Brands. Proven by",
                headlineHighlight: "Results.",
                description:
                  "SaaS companies, agencies and service brands trust IGR Digital for Webflow SEO that is measurable, honest and built around growth. Here are some of the brands we have worked with.",
              }
            : data.trustedBrands
        }
      />

      {/* Section 4: Why Industry Leaders Trust Us / Problem and Solution */}
      {slug === "shopify-seo" || slug === "ecommerce-seo" ? (
        <StruggleVsSolutionSection
          eyebrow={data.whyChooseUs.eyebrow}
          title={data.whyChooseUs.title}
          description={data.whyChooseUs.description}
          struggleHeaderTitle="Your Daily Struggles"
          solutionHeaderTitle="Our Proven Solution"
          items={
            isEcommerce
              ? [
                  {
                    struggleTitle: "Struggling to rank on non-branded searches",
                    struggleDesc:
                      "Your store only gets traffic from people who already know your name.",
                    solutionTitle: "Category architecture built for search",
                    solutionDesc:
                      "A clean structure so Google and shoppers reach the right page fast.",
                  },
                  {
                    struggleTitle: "Thousands of duplicate or thin pages",
                    struggleDesc:
                      "Filters, variants and URL parameters waste your crawl budget.",
                    solutionTitle: "Product page optimization",
                    solutionDesc:
                      "Titles, descriptions, schema and internal links that win clicks and sales.",
                  },
                  {
                    struggleTitle: "Weak category and product pages",
                    struggleDesc:
                      "They sit on page two and never convert.",
                    solutionTitle: "Technical clean-up",
                    solutionDesc:
                      "Crawl, index and speed issues fixed in order of revenue impact.",
                  },
                  {
                    struggleTitle: "No clear reporting",
                    struggleDesc:
                      "You can't see what SEO adds to revenue.",
                    solutionTitle: "Clear reporting",
                    solutionDesc:
                      "Organic sessions, assisted revenue and keyword growth in one dashboard.",
                  },
                ]
              : isShopify
              ? [
                  {
                    struggleTitle: "Struggling to rank on non-branded searches",
                    struggleDesc:
                      "Your store only gets traffic from people who already know your name.",
                    solutionTitle: "Collection architecture built for search",
                    solutionDesc:
                      "Clean structure and internal links so Google and shoppers reach the right page fast.",
                  },
                  {
                    struggleTitle: "Duplicate and thin pages",
                    struggleDesc:
                      "Collection filters, tags, variants and pagination create URLs that compete with each other.",
                    solutionTitle: "Product page optimization",
                    solutionDesc:
                      "Titles, descriptions, schema and image SEO that win clicks and sales.",
                  },
                  {
                    struggleTitle: "Slow, app-heavy themes",
                    struggleDesc:
                      "Too many apps and scripts drag down speed and Core Web Vitals.",
                    solutionTitle: "Technical Shopify clean-up",
                    solutionDesc:
                      "Canonicals, indexing, theme code and app scripts fixed in order of revenue impact.",
                  },
                  {
                    struggleTitle: "No clear reporting",
                    struggleDesc:
                      "You can't see what SEO adds to revenue.",
                    solutionTitle: "Clear reporting",
                    solutionDesc:
                      "Organic sessions, assisted revenue and keyword growth in one dashboard.",
                  },
                ]
              : undefined
          }
          benefits={data.whyChooseUs.benefits}
        />
      ) : (
        <section className="py-12 sm:py-16 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                {data.whyChooseUs.eyebrow}
              </span>
              <h2 id={slugify(data.whyChooseUs.title)} className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                {data.whyChooseUs.title}
              </h2>
              <p className="mt-4 text-base text-slate-600">
                {data.whyChooseUs.description}
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.whyChooseUs.benefits.map((b, idx) => {
                const Icon = b.icon;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-200 bg-slate-50/50 p-7 transition hover:border-blue-500 hover:bg-white hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 id={slugify(b.title)} className="mt-5 text-lg font-bold text-slate-900">{b.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {b.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Section 5: Enterprise Authority for CMS Platforms */}
      {slug === "shopify-seo" || slug === "ecommerce-seo" ? (
        <TabbedFeatureShowcase
          eyebrow="REVENUE BLUEPRINT"
          title="Engineered for Scalable Organic Revenue and"
          highlightText="High-AOV Search Visibility"
          description="Our blueprint rests on three things: architecture, technology and conversion. We target commercial-intent keywords that bring higher-value buyers, then optimize the full path from search result to checkout."
          tabs={
            isEcommerce
              ? [
                  {
                    id: "revenue-blueprint",
                    tabLabel: "Revenue Blueprint",
                    badge: "Tailored Growth",
                    title: "Tailored Growth Blueprints Built Around Real Revenue",
                    description:
                      "A fashion brand, an electronics seller and a skincare label each need a different plan. We build your roadmap around margins, catalogue size and best-selling categories, so your SEO budget goes where revenue is.",
                    bullets: [
                      "Catalogue and margin-focused commercial keyword targeting",
                      "Full search journey optimization from search result to checkout",
                      "Priority category siloing built around real store inventory",
                    ],
                    metricsTag: "High-AOV Focus",
                    ctaText: "Explore Our Approach",
                    ctaHref: "#process",
                    previewData: {
                      metricValue: "+65%",
                      metricLabel: "Organic Revenue",
                      subtext: "Compounding growth across category hubs",
                      chartTitle: "Organic Revenue Progression",
                    },
                  },
                ]
              : isShopify
              ? [
                  {
                    id: "revenue-blueprint",
                    tabLabel: "Revenue Blueprint",
                    badge: "Tailored Growth",
                    title: "Tailored Growth Blueprints Built Around Real Revenue",
                    description:
                      "A fashion brand, an electronics seller and a skincare label each need a different plan. We build your roadmap around margins, catalogue size and best-selling collections, so your SEO budget goes where revenue is.",
                    bullets: [
                      "Catalogue and margin-focused commercial keyword targeting",
                      "Full search journey optimization from search result to checkout",
                      "Priority collection siloing built around real store inventory",
                    ],
                    metricsTag: "High-AOV Focus",
                    ctaText: "Explore Our Approach",
                    ctaHref: "#process",
                    previewData: {
                      metricValue: "+65%",
                      metricLabel: "Organic Revenue",
                      subtext: "Compounding growth across collection hubs",
                      chartTitle: "Organic Revenue Progression",
                    },
                  },
                ]
              : undefined
          }
        />
      ) : (
        <HowWeDeliverResults
          eyebrow="ENTERPRISE AUTHORITY"
          title="How We Engineer Enterprise Authority for CMS Platforms"
          subtitle={
            isWebflow
              ? "Large Webflow sites need more than good design. We build the structure, speed and content systems that help hundreds or thousands of CMS pages rank together."
              : "Large WordPress sites need more than plugins. We build the structure, speed and content systems that help thousands of pages rank together."
          }
          cards={
            isWebflow
              ? [
                  {
                    icon: Search,
                    title: "Comprehensive Platform and Site Audit",
                    description:
                      "A full review of crawl, index, CMS, template and content health.",
                  },
                  {
                    icon: Settings,
                    title: "Technical and Architectural Optimization",
                    description:
                      "URL structure, collections, internal links and sitemaps built for scale.",
                  },
                  {
                    icon: Layers,
                    title: "Scalable CMS Content Strategy",
                    description:
                      "Templates and topic clusters that grow authority across many pages.",
                  },
                  {
                    icon: Sliders,
                    title: "Custom Code and Schema Alignment",
                    description:
                      "Structured data and custom code added cleanly, without bloat.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Ongoing Authority and Link Building",
                    description:
                      "Quality backlinks and digital PR that build lasting trust.",
                  },
                  {
                    icon: BarChart3,
                    title: "Performance Monitoring and Reporting",
                    description:
                      "Rankings, speed and conversions tracked in one clear dashboard.",
                  },
                ]
              : isWordPress
              ? [
                  {
                    icon: Search,
                    title: "Comprehensive Platform and Site Audit",
                    description:
                      "A full review of crawl, index, theme, plugin and content health.",
                  },
                  {
                    icon: Settings,
                    title: "Technical and Architectural Optimization",
                    description:
                      "URL structure, categories, internal links and sitemaps built for scale.",
                  },
                  {
                    icon: Layers,
                    title: "Enterprise-Scale Content Strategy",
                    description:
                      "Topic clusters and templates that grow authority across many pages.",
                  },
                  {
                    icon: Sliders,
                    title: "Strategic Plugin and Theme Alignment",
                    description:
                      "We keep what helps, remove what slows you down and avoid conflicts.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Ongoing Authority and Link Building",
                    description:
                      "Quality backlinks and digital PR that build lasting trust.",
                  },
                  {
                    icon: BarChart3,
                    title: "Performance Monitoring and Reporting",
                    description:
                      "Rankings, speed and conversions tracked in one clear dashboard.",
                  },
                ]
              : undefined
          }
        />
      )}

      {/* Section 6 & 7 & 8: Agency Positioning & AI Innovation */}
      <DeliverablesMatrix
        pageType={
          slug === "shopify-seo" || slug === "ecommerce-seo"
            ? "ecommerce"
            : slug === "wordpress-seo" || slug === "webflow-seo"
              ? "seo"
              : "general"
        }
        serviceName={data.hero.eyebrow}
        mainTitle={
          isEcommerce
            ? "The E-Commerce SEO Agency That Blends Architecture, Technology and Conversion to Deliver ROI"
            : isShopify
            ? "The Shopify SEO Agency That Blends Architecture, Technology and Conversion to Deliver ROI"
            : isWordPress
            ? "The WordPress SEO Company That Blends Expertise, Technology and Adaptability to Deliver ROI"
            : isWebflow
            ? "The Webflow SEO Company That Blends Expertise, Technology and Adaptability to Deliver ROI"
            : undefined
        }
        mainSubtitle={
          isEcommerce
            ? "As an ecommerce SEO agency, we don't treat your store like a blog. We understand faceted navigation, variant URLs, out-of-stock pages, seasonal collections and marketplace competition. That is what separates a specialist from a general SEO vendor."
            : isShopify
            ? "As a Shopify SEO company, we don't treat your store like a blog. We understand Liquid themes, collection and product URL patterns, variants, metafields, Shopify Markets and app conflicts. That is what separates a specialist from a general SEO vendor."
            : isWordPress
            ? "As a WordPress SEO company, we understand themes, page builders, plugins, hosting and caching, and how each one affects search. That is what separates a specialist from a general SEO vendor."
            : isWebflow
            ? "As a Webflow SEO company, we understand collections, dynamic templates, redirects, custom code and hosting settings, and how each one affects search. That is what separates a specialist from a general SEO vendor."
            : undefined
        }
        tabs={
          isEcommerce
            ? [
                {
                  id: "architecture",
                  tabLabel: "Architecture",
                  headlineTitle: "A dedicated e-commerce squad that feels like your own team",
                  headlineDescription:
                    "We don't treat your store like a blog. We assign a specialized team that understands complex catalogs, faceted URLs, and product inventory.",
                  bullets: [
                    "A strategist who owns your growth plan",
                    "Technical SEO and content specialists working on your store every week",
                    "Weekly updates and a monthly performance review",
                    "Clear priorities, so you always know what is being done and why",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact",
                  centerPerson: {
                    name: "Retail Lead",
                    role: "Dedicated E-Com Strategist",
                    avatar:
                      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                },
                {
                  id: "technology",
                  tabLabel: "Technology",
                  headlineTitle: "How Our Ecommerce SEO Experts Approach Your Store",
                  headlineDescription:
                    "We start with your Search Console, analytics, catalogue and competitors. Then we fix technical blockers, strengthen category and product pages, and build authority steadily. No shortcuts and no risky tactics.",
                  bullets: [
                    "Full Google Search Console & GA4 deep-dive audits",
                    "Automated catalog and faceted crawl waste detection",
                    "Real-time Shopify, WooCommerce and Magento data alignment",
                    "Revenue and assisted conversion attribution tracking",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact",
                  centerPerson: {
                    name: "Analytics Lead",
                    role: "Head of Retail Data",
                    avatar:
                      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                },
                {
                  id: "conversion",
                  tabLabel: "Conversion",
                  headlineTitle: "Optimizing the Complete Path from Search to Checkout",
                  headlineDescription:
                    "Ranking is only half the battle. We connect commercial search terms to intuitive product discovery, fast loading speeds, and checkout trust signals.",
                  bullets: [
                    "Category page navigation and breadcrumb hierarchy",
                    "Rich Product Schema with prices, ratings and inventory",
                    "Sub-second Core Web Vitals mobile catalog performance",
                    "Conversion-led product copy and internal linking",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact",
                  centerPerson: {
                    name: "Conversion Lead",
                    role: "Retail Growth Strategist",
                    avatar:
                      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                },
              ]
            : isShopify
            ? [
                {
                  id: "architecture",
                  tabLabel: "Architecture",
                  headlineTitle: "A dedicated Shopify squad that feels like your own team",
                  headlineDescription:
                    "We assign a specialized team that understands Shopify themes, collection structures and app ecosystems.",
                  bullets: [
                    "A strategist who owns your growth plan",
                    "Technical SEO and content specialists working on your store every week",
                    "Weekly updates and a monthly performance review",
                    "Clear priorities, so you always know what is being done and why",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact",
                  centerPerson: {
                    name: "Shopify Strategist",
                    role: "Dedicated Growth Lead",
                    avatar:
                      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                },
                {
                  id: "technology",
                  tabLabel: "Technology",
                  headlineTitle: "How Our Shopify SEO Experts Approach Your Store",
                  headlineDescription:
                    "We start with your Search Console, analytics, catalogue and competitors. Then we fix technical blockers, strengthen collection and product pages, and build authority steadily. No shortcuts and no risky tactics.",
                  bullets: [
                    "Search Console, analytics, catalogue and competitor audit",
                    "Technical blockers, Liquid canonicals and app code clean-up",
                    "Strengthening collection and product pages systematically",
                    "Steady authority and link building without shortcuts",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact",
                  centerPerson: {
                    name: "Shopify SEO Specialist",
                    role: "Technical SEO Expert",
                    avatar:
                      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                },
                {
                  id: "conversion",
                  tabLabel: "Conversion",
                  headlineTitle: "Optimizing the Complete Path from Search to Checkout",
                  headlineDescription:
                    "Connecting commercial search terms directly to intuitive collection discovery, instant product page speeds and checkout trust.",
                  bullets: [
                    "Collection page navigation, filter indexing and breadcrumbs",
                    "Rich Product Schema with prices, ratings and merchant feeds",
                    "Fast Core Web Vitals across mobile and desktop themes",
                    "Conversion-led product copy and strategic internal links",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact",
                  centerPerson: {
                    name: "Conversion Lead",
                    role: "Shopify CRO Strategist",
                    avatar:
                      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                },
              ]
            : isWordPress || isWebflow
            ? [
                {
                  id: "expertise",
                  tabLabel: "Expertise",
                  headlineTitle: "A dedicated team that feels like your own",
                  headlineDescription: isWebflow
                    ? "We assign a specialized Webflow growth squad that understands collections, dynamic templates, redirects, custom code and hosting settings."
                    : "We assign a specialized WordPress growth squad that understands themes, page builders, plugins and hosting.",
                  bullets: [
                    "A strategist who owns your growth plan",
                    "Technical SEO and content specialists working on your site every week",
                    "Weekly updates and a monthly performance review",
                    "Clear priorities, so you always know what is being done and why",
                  ],
                  ctaText: "Meet the Team →",
                  ctaHref: "/contact",
                  centerPerson: {
                    name: isWebflow ? "Webflow Lead" : "WordPress Lead",
                    role: "Senior Growth Strategist",
                    avatar:
                      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                },
                {
                  id: "technology",
                  tabLabel: "Technology",
                  headlineTitle: isWebflow
                    ? "How Our Webflow SEO Experts Approach Your Success"
                    : "How Our SEO Experts Approach Your Success",
                  headlineDescription: isWebflow
                    ? "We start with your Search Console, analytics, CMS and competitors. Then we fix technical blockers, improve speed, strengthen key pages and build authority steadily. No shortcuts and no risky tactics."
                    : "We start with your Search Console, analytics, content and competitors. Then we fix technical blockers, improve speed, strengthen key pages and build authority steadily. No shortcuts and no risky tactics.",
                  bullets: isWebflow
                    ? [
                        "Search Console, analytics, CMS and competitor audits",
                        "Collection mapping, template fixes and redirect resolution",
                        "Core Web Vitals acceleration and interaction tuning",
                        "Continuous tracking of non-branded keyword gains",
                      ]
                    : [
                        "Search Console, analytics, content and competitor audits",
                        "Plugin conflict resolution and database optimization",
                        "Core Web Vitals acceleration and caching layers",
                        "Continuous tracking of non-branded keyword gains",
                      ],
                  ctaText: "Meet the Team →",
                  ctaHref: "/contact",
                  centerPerson: {
                    name: "Technical Lead",
                    role: isWebflow ? "Webflow Architect" : "WordPress Architect",
                    avatar:
                      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                },
                {
                  id: "adaptability",
                  tabLabel: "Adaptability",
                  headlineTitle: "Scalable Search Architecture Without Bloat",
                  headlineDescription: isWebflow
                    ? "We preserve the look and interactions of your Webflow site while optimizing assets, ensuring your site stays agile through algorithm updates."
                    : "We preserve the look and functionality of your site while pruning heavy scripts, ensuring your site stays agile through algorithm updates.",
                  bullets: [
                    "Theme and builder clean-ups without design disruption",
                    "Safe updates and staging environment validations",
                    "Bi-weekly sprint deliverables and executive syncs",
                    "Transparent Looker Studio reporting and lead tracking",
                  ],
                  ctaText: "Meet the Team →",
                  ctaHref: "/contact",
                  centerPerson: {
                    name: "Strategy Lead",
                    role: "Technical SEO Expert",
                    avatar:
                      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                },
              ]
            : undefined
        }
        midFeature={
          isEcommerce || isShopify
            ? {
                videoTitle: "RETAIL ARCHITECTURE",
                title: "What Retail Architecture Means for Conversion Optimization",
                description:
                  "Strong rankings still start with strong foundations: crawlable structure, fast pages and relevant content. On top of that, we use AI-assisted analysis to spot keyword gaps, group search intent, flag thin pages and prioritize fixes faster. Our specialists review every recommendation, so you get speed without guesswork.",
                pills: [
                  "Keyword clustering by buying intent",
                  "Faster audits across large catalogues",
                  "Smarter internal linking suggestions",
                  "Content briefs reviewed by human editors",
                ],
              }
            : isWordPress
            ? {
                videoTitle: "AI AND SEARCH INNOVATION",
                badgeText: "FOUNDATIONAL SEO MEETS AI",
                title: "What's Included in Our SEO Services",
                description:
                  "Strong rankings still start with strong foundations: crawlable structure, fast pages and useful content. On top of that, we use AI-assisted analysis to find keyword gaps, group search intent, flag thin pages and prioritize fixes faster. Our specialists review every recommendation, so you get speed without guesswork.",
                pills: [
                  "Technical audits",
                  "Keyword clustering",
                  "Content briefs",
                  "Internal linking",
                  "Schema setup",
                  "Speed testing",
                ],
              }
            : isWebflow
            ? {
                videoTitle: "AI AND SEARCH INNOVATION",
                badgeText: "FOUNDATIONAL SEO MEETS AI",
                title: "What's Included in Our SEO Services",
                description:
                  "Strong rankings still start with strong foundations: crawlable structure, fast pages and useful content. On top of that, we use AI-assisted analysis to find keyword gaps, group search intent, flag thin pages and prioritize fixes faster. We also shape your content so it can be understood and cited in AI search answers. Our specialists review every recommendation, so you get speed without guesswork.",
                pills: [
                  "CMS structure",
                  "Technical audits",
                  "Keyword clustering",
                  "Schema setup",
                  "Content briefs",
                  "Speed testing",
                ],
              }
            : undefined
        }
        expertQuote={
          isEcommerce
            ? {
                title: "How Our Ecommerce SEO Experts Approach Your Store",
                quote:
                  "We start with your Search Console, analytics, catalogue and competitors. Then we fix technical blockers, strengthen category and product pages, and build authority steadily. No shortcuts and no risky tactics.",
                authorName: "Ecommerce SEO Consultant",
                authorRole: "Reviewing store performance & organic revenue",
                avatarUrl:
                  "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80&fm=webp",
              }
            : isShopify
            ? {
                title: "How Our Shopify SEO Experts Approach Your Store",
                quote:
                  "We start with your Search Console, analytics, catalogue and competitors. Then we fix technical blockers, strengthen collection and product pages, and build authority steadily. No shortcuts and no risky tactics.",
                authorName: "Shopify SEO Expert",
                authorRole: "Reviewing store performance & organic revenue",
                avatarUrl:
                  "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80&fm=webp",
              }
            : isWordPress
            ? {
                title: "How Our SEO Experts Approach Your Success",
                quote:
                  "We start with your Search Console, analytics, content and competitors. Then we fix technical blockers, improve speed, strengthen key pages and build authority steadily. No shortcuts and no risky tactics.",
                authorName: "WordPress SEO Expert",
                authorRole: "Reviewing website performance & speed improvements",
                avatarUrl:
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80&fm=webp",
              }
            : isWebflow
            ? {
                title: "How Our SEO Experts Approach Your Success",
                quote:
                  "We start with your Search Console, analytics, CMS and competitors. Then we fix technical blockers, improve speed, strengthen key pages and build authority steadily. No shortcuts and no risky tactics.",
                authorName: "Webflow SEO Expert",
                authorRole: "Reviewing website performance & CMS growth",
                avatarUrl:
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80&fm=webp",
              }
            : undefined
        }
      />

      {/* Section 9: Process (id="process") */}
      <div id="process">
        <SprintRoadmap
          eyebrow="90-DAY ROADMAP"
          title="How We Drive Predictable Growth in"
          highlightText="90 Days"
          description="SEO takes time, but a 90-day plan gives you milestones, early wins and a roadmap for the quarters ahead."
          phases={
            isEcommerce
              ? [
                  {
                    phase: "Phase 1",
                    timeframe: "Days 1-30",
                    headline: "Days 1-30: Diagnose and Fix",
                    focus: "Full store audit and competitor analysis, keyword and category mapping, and critical technical fixes.",
                    deliverables: [
                      "Full store audit and competitor analysis",
                      "Keyword and category mapping",
                      "Critical technical fixes",
                    ],
                    expectedMilestone: "Crawl errors resolved, category mapping completed.",
                    tagColor: "blue",
                    roiMetric: "Technical Clean-Up",
                    speedBadge: "Diagnose & Fix",
                  },
                  {
                    phase: "Phase 2",
                    timeframe: "Days 31-60",
                    headline: "Days 31-60: Optimize and Build",
                    focus: "Optimize priority category and product pages, improve internal linking and site structure, launch content and schema improvements.",
                    deliverables: [
                      "Optimize priority category and product pages",
                      "Improve internal linking and site structure",
                      "Launch content and schema improvements",
                    ],
                    expectedMilestone: "Priority collections ranking; schema rich snippets indexed.",
                    tagColor: "yellow",
                    roiMetric: "Category & PDP Scale",
                    speedBadge: "Optimize & Build",
                  },
                  {
                    phase: "Phase 3",
                    timeframe: "Days 61-90",
                    headline: "Days 61-90: Scale and Compound",
                    focus: "Expand to more categories and keywords, start authority and link building, review performance and refine the roadmap.",
                    deliverables: [
                      "Expand to more categories and keywords",
                      "Start authority and link building",
                      "Review performance and refine the roadmap",
                    ],
                    expectedMilestone: "Compounding organic revenue and high-margin keyword dominance.",
                    tagColor: "green",
                    roiMetric: "Compounding GMV",
                    speedBadge: "Scale & Compound",
                  },
                ]
              : isShopify
              ? [
                  {
                    phase: "Phase 1",
                    timeframe: "Days 1-30",
                    headline: "Days 1-30: Diagnose and Fix",
                    focus: "Full Shopify SEO audit and competitor analysis, keyword and collection mapping, and critical technical fixes.",
                    deliverables: [
                      "Full Shopify SEO audit and competitor analysis",
                      "Keyword and collection mapping",
                      "Critical technical fixes",
                    ],
                    expectedMilestone: "Theme crawl errors resolved, collection mapping complete.",
                    tagColor: "blue",
                    roiMetric: "Technical Clean-Up",
                    speedBadge: "Diagnose & Fix",
                  },
                  {
                    phase: "Phase 2",
                    timeframe: "Days 31-60",
                    headline: "Days 31-60: Optimize and Build",
                    focus: "Optimize priority collection and product pages, improve internal linking and navigation, launch content, schema and speed improvements.",
                    deliverables: [
                      "Optimize priority collection and product pages",
                      "Improve internal linking and navigation",
                      "Launch content, schema and speed improvements",
                    ],
                    expectedMilestone: "Priority collections ranking, Product schema rich snippets indexed.",
                    tagColor: "yellow",
                    roiMetric: "Collection & PDP Scale",
                    speedBadge: "Optimize & Build",
                  },
                  {
                    phase: "Phase 3",
                    timeframe: "Days 61-90",
                    headline: "Days 61-90: Scale and Compound",
                    focus: "Expand to more collections and keywords, start authority and link building, review performance and refine the roadmap.",
                    deliverables: [
                      "Expand to more collections and keywords",
                      "Start authority and link building",
                      "Review performance and refine the roadmap",
                    ],
                    expectedMilestone: "Compounding organic orders and high-value search visibility.",
                    tagColor: "green",
                    roiMetric: "Compounding Sales",
                    speedBadge: "Scale & Compound",
                  },
                ]
              : isWordPress
              ? [
                  {
                    phase: "Phase 1",
                    timeframe: "Days 1-30",
                    headline: "Days 1-30: Diagnose and Fix",
                    focus: "Full WordPress SEO audit and competitor analysis, keyword and page mapping, and critical technical and indexing fixes.",
                    deliverables: [
                      "Full WordPress SEO audit and competitor analysis",
                      "Keyword and page mapping",
                      "Critical technical and indexing fixes",
                    ],
                    expectedMilestone: "Crawl and indexing blockers resolved, architecture map finalized.",
                    tagColor: "blue",
                    roiMetric: "Technical Clean-Up",
                    speedBadge: "Diagnose & Fix",
                  },
                  {
                    phase: "Phase 2",
                    timeframe: "Days 31-60",
                    headline: "Days 31-60: Optimize and Build",
                    focus: "Plugin, theme and speed optimization, on-page improvements for priority pages, schema, sitemap and internal linking updates.",
                    deliverables: [
                      "Plugin, theme and speed optimization",
                      "On-page improvements for priority pages",
                      "Schema, sitemap and internal linking updates",
                    ],
                    expectedMilestone: "Core Web Vitals passed, key service and pillar pages ranking.",
                    tagColor: "yellow",
                    roiMetric: "On-Page & Speed Scale",
                    speedBadge: "Optimize & Build",
                  },
                  {
                    phase: "Phase 3",
                    timeframe: "Days 61-90",
                    headline: "Days 61-90: Scale and Compound",
                    focus: "Content expansion and new keyword targets, authority and link building, performance review and roadmap refinement.",
                    deliverables: [
                      "Content expansion and new keyword targets",
                      "Start authority and link building",
                      "Review performance and refine the roadmap",
                    ],
                    expectedMilestone: "Compounding organic traffic and non-branded search leads.",
                    tagColor: "green",
                    roiMetric: "Compounding Traffic",
                    speedBadge: "Scale & Compound",
                  },
                ]
              : isWebflow
              ? [
                  {
                    phase: "Phase 1",
                    timeframe: "Days 1-30",
                    headline: "Days 1-30: Diagnose and Fix",
                    focus: "Full Webflow SEO audit and competitor analysis, keyword and page mapping, critical technical, redirect and indexing fixes.",
                    deliverables: [
                      "Full Webflow SEO audit and competitor analysis",
                      "Keyword and page mapping",
                      "Critical technical, redirect and indexing fixes",
                    ],
                    expectedMilestone: "CMS crawl blockers and 301 redirect map resolved.",
                    tagColor: "blue",
                    roiMetric: "Technical Clean-Up",
                    speedBadge: "Diagnose & Fix",
                  },
                  {
                    phase: "Phase 2",
                    timeframe: "Days 31-60",
                    headline: "Days 31-60: Optimize and Build",
                    focus: "CMS and collection template optimization, meta, Open Graph and schema setup, site speed and Core Web Vitals improvements.",
                    deliverables: [
                      "CMS and collection template optimization",
                      "Meta, Open Graph and schema setup",
                      "Site speed and Core Web Vitals improvements",
                    ],
                    expectedMilestone: "Collection templates ranking; Open Graph & schema live.",
                    tagColor: "yellow",
                    roiMetric: "CMS & Speed Scale",
                    speedBadge: "Optimize & Build",
                  },
                  {
                    phase: "Phase 3",
                    timeframe: "Days 61-90",
                    headline: "Days 61-90: Scale and Compound",
                    focus: "Content expansion and new keyword targets, start authority and link building, review performance and refine the roadmap.",
                    deliverables: [
                      "Content expansion and new keyword targets",
                      "Start authority and link building",
                      "Review performance and refine the roadmap",
                    ],
                    expectedMilestone: "Compounding organic traffic and steady demo/inquiry pipeline.",
                    tagColor: "green",
                    roiMetric: "Compounding Inquiries",
                    speedBadge: "Scale & Compound",
                  },
                ]
              : undefined
          }
        />
      </div>

      {/* Section 10: Tech Stack */}
      <TechStackGrid
        eyebrow="TOOLING & INFRASTRUCTURE"
        title="Powered by the Industry's Most"
        highlightText="Sophisticated Tech Stack"
        description="We use trusted SEO, analytics and crawling tools to find issues faster and track results accurately."
        tools={
          isEcommerce || isShopify || isWordPress || isWebflow
            ? [
                {
                  name: "Technical Audit",
                  category: "CRAWL & SPEED",
                  description: "Finds crawl, index and speed issues across every URL.",
                  badge: "Full Crawl",
                },
                {
                  name: "Keyword Research",
                  category: "BUYING INTENT",
                  description: isWebflow
                    ? "Uncovers buying-intent and product-led search opportunities."
                    : isWordPress
                    ? "Uncovers buying-intent and local-intent opportunities."
                    : isShopify
                    ? "Uncovers buying-intent terms and collection opportunities."
                    : "Uncovers buying-intent terms and category opportunities.",
                  badge: "Intent Clustering",
                },
                {
                  name: "Rank Tracking",
                  category: "SERP MONITORING",
                  description: isWebflow || isWordPress
                    ? "Monitors non-branded and priority keywords daily."
                    : "Monitors non-branded and product keywords daily.",
                  badge: "Daily Tracking",
                },
                {
                  name: "Core Web Vitals",
                  category: "SITE PERFORMANCE",
                  description: "Tests and improves mobile and desktop speed.",
                  badge: "Speed & UX",
                },
                {
                  name: "Analytics and Reporting",
                  category: "REVENUE ATTRIBUTION",
                  description: isWebflow || isWordPress
                    ? "Connects organic traffic to leads and revenue."
                    : "Connects organic traffic to revenue.",
                  badge: "GA4 & Orders",
                },
                {
                  name: "Schema and Structured Data",
                  category: "RICH RESULTS",
                  description: isWebflow || isWordPress
                    ? "Earns rich results for articles, products, reviews and FAQs."
                    : "Earns rich results for products, reviews and FAQs.",
                  badge: "Merchant Schema",
                },
              ]
            : undefined
        }
      />

      {/* Section 11: Free Audit Form */}
      <AuditQuoteWidget
        eyebrow={
          isWebflow
            ? "FREE WEBFLOW AUDIT"
            : isWordPress
            ? "FREE WORDPRESS AUDIT"
            : isShopify
            ? "FREE SHOPIFY AUDIT"
            : "FREE STORE AUDIT"
        }
        title="Discover What's Holding Your Website Back from Page #1"
        description={
          isWebflow
            ? "Get a free Webflow SEO audit covering your technical health, CMS structure, speed and biggest keyword opportunities. You get clear, actionable findings whether or not you work with us."
            : isWordPress
            ? "Get a free WordPress SEO audit covering your technical health, speed, indexing and biggest keyword opportunities. You get clear, actionable findings whether or not you work with us."
            : isShopify
            ? "Get a free Shopify SEO audit covering your technical health, collection and product page gaps, and your biggest keyword opportunities. You get clear, actionable findings whether or not you work with us."
            : "Get a free ecommerce SEO audit covering your technical health, category and product page gaps, and your biggest keyword opportunities. You get clear, actionable findings whether or not you work with us."
        }
      />

      {/* Section 12: Pricing */}
      <div id="pricing">
        {slug === "shopify-seo" || slug === "ecommerce-seo" || slug === "wordpress-seo" || slug === "webflow-seo" ? (
          <BannerHeaderPricing
            eyebrow={data.pricing.eyebrow}
            title={data.pricing.title}
            description={data.pricing.description}
            plans={data.pricing.plans}
            footerActionText={
              isWebflow || isWordPress || isShopify
                ? "All plans include transparent reporting and no surprise lock-ins."
                : "All ecommerce SEO packages include transparent reporting and no surprise lock-ins."
            }
            footerActionHref="#contact"
          />
        ) : (
          <DetailedMatrixPricing
            eyebrow={data.pricing.eyebrow}
            title={data.pricing.title}
            description={data.pricing.description}
          />
        )}
      </div>

      {/* Section 13: Long-Form Content With Side Table of Contents */}
      <ServiceContent
        eyebrow={data.serviceContent.eyebrow}
        title={data.serviceContent.title}
        intro={data.serviceContent.intro}
        content={data.serviceContent.content}
        sidebarTitle={data.serviceContent.sidebarTitle}
        sidebarDescription={data.serviceContent.sidebarDescription}
        sidebarGroups={data.serviceContent.sidebarGroups}
      />

      {/* Section 14: Case Study Feature (id="case-studies") */}
      {isWebflow ? (
        <div id="case-studies">
          <CaseStudiesMetricStripVariant
            studyKey="webflow"
            theme="blue"
            customEyebrow="IGR Digital x SaaS Brand: Webflow CMS Case Study"
            customTitle="How a SaaS Brand Scaled Its Webflow CMS Into a Steady Source of Organic Traffic"
          />
        </div>
      ) : isWordPress ? (
        <div id="case-studies">
          <CaseStudiesMetricStripVariant
            studyKey="wordpress"
            theme="blue"
            customEyebrow="IGR Digital x Legal Portal: Enterprise Content Case Study"
            customTitle="Overhauling a 2,000-Page WordPress Portal to Capture #1 Rankings Across 450 Legal Queries"
          />
        </div>
      ) : slug === "shopify-seo" || slug === "ecommerce-seo" ? (
        <DualLayerSpotlightSection
          eyebrow="PREDICTABLE STORE SALES"
          title="Turn Organic Search Traffic into"
          highlightText="Predictable Store Sales"
          description="Consistent SEO work compounds. Each optimized page, fixed issue and earned link builds on the last, giving you growth you can forecast."
          stats={
            isEcommerce || isShopify
              ? [
                  { value: "+186%", label: "Organic traffic", subtext: "Compounding growth" },
                  { value: "+45%", label: "Organic revenue", subtext: "Higher checkout volume" },
                  { value: "1,200+", label: "Keywords on page one", subtext: "Non-branded terms" },
                ]
              : [
                  { value: "+286.4%", label: "Organic Revenue", subtext: "Within 6 months" },
                  { value: "94%", label: "Store Retention", subtext: "Long-term partners" },
                  { value: "1,200+", label: "Collection Ranks", subtext: "Page #1 Google queries" },
                ]
          }
          clientName={isShopify ? "Shopify Partner Brand" : "Aura Luxury DTC Apparel"}
          clientIndustry="Shopify / E-Commerce"
          ctaText="See Case Studies"
          ctaHref="#case-studies"
        />
      ) : (
        <CaseStudiesMetricStripVariant
          studyKey="ecommerce"
          theme="blue"
        />
      )}

      {/* Section 15: Clean Architecture vs Plugin Bloat (dark section) */}
      <EditorialCalloutSection
        theme="navy"
        badge={
          isWebflow
            ? "ORGANIC SCALE"
            : isWordPress
            ? "CLEAN ARCHITECTURE"
            : isShopify
            ? "WHY SHOPIFY SEO"
            : "ONLINE STORE ESSENTIALS"
        }
        title={
          isWebflow
            ? "Unlocking Organic Scale for"
            : isWordPress
            ? "How Clean WordPress Architecture Wins Over"
            : isShopify
            ? "Why Shopify SEO Outperforms"
            : "Why Modern Platform SEO Is a Must for"
        }
        titleHighlight={
          isWebflow
            ? "Modern Webflow Builds"
            : isWordPress
            ? "Slow Plugin Bloat"
            : isShopify
            ? "Generic Store Optimization"
            : "Your Online Store Today"
        }
        introParagraph={
          isWebflow
            ? "Modern Webflow sites are fast and flexible. The right SEO setup turns that flexibility into rankings that grow with every new page you publish."
            : isWordPress
            ? "Every extra plugin adds code, requests and risk. A lean setup loads faster, is easier for Google to crawl and is simpler to maintain."
            : isShopify
            ? "Generic SEO advice ignores how Shopify actually works. A specialist plan fits your theme, your apps and your catalogue."
            : "The rapid evolution of consumer shopping habits and search engines means online stores cannot rely solely on basic product listings or expensive ads."
        }
        bulletPoints={
          isWebflow
            ? [
                "Clear collection and URL structure helps Google understand every CMS page.",
                "Reusable templates keep titles, meta and schema consistent at scale.",
                "Clean custom code and lean interactions protect your speed.",
                "Content built for search intent and AI answers earns more visibility.",
              ]
            : isWordPress
            ? [
                "Fewer plugins mean fewer conflicts, faster pages and better Core Web Vitals.",
                "A clean theme and clear permalinks help Google understand your site.",
                "Smart caching and image handling cut load time on mobile.",
                "Regular plugin and theme reviews keep your site secure and fast.",
              ]
            : isShopify
            ? [
                "Shopify's URL structure and duplicate product paths need specific canonical and internal link handling.",
                "Theme code and app scripts decide your speed, so clean-up gives real ranking gains.",
                "Collection pages are your biggest revenue pages and need their own keyword strategy.",
                "Product schema, reviews and merchant data help you win rich results and clicks.",
              ]
            : isEcommerce
            ? [
                "Shoppers start product searches on Google before they visit any store.",
                "Paid ads get costlier every year, while organic rankings keep paying back.",
                "Fast, mobile-friendly, well-structured stores rank and convert better.",
                "Marketplaces compete hard, so your own store needs its own search visibility.",
              ]
            : [
                "Over 68% of high-intent shoppers begin product discovery directly through commercial search engines.",
                "Faceted navigation optimization prevents index bloat while indexing high-intent product filters.",
                "Rich Product Schema and Merchant Center integration boost organic CTR by up to 35%.",
                "Bespoke internal linking structures route domain authority directly to high-margin collection pages.",
              ]
        }
        ctaText={
          isWebflow
            ? "Get Your Free Webflow SEO Audit"
            : isWordPress
            ? "Get Your Free WordPress SEO Audit"
            : isShopify
            ? "Get Your Free Shopify SEO Audit"
            : "Get Your Free Store Audit"
        }
        ctaHref="/contact"
      />

      {/* Section 16: Data-Driven SEO (dark blue block with form) */}
      <UniversalCtaBanner
        variant="blue-gradient"
        eyebrow={
          isWebflow
            ? "DATA-DRIVEN WEBFLOW SEO"
            : isWordPress
            ? "DATA-DRIVEN WORDPRESS SEO"
            : isShopify
            ? "DATA-DRIVEN SHOPIFY SEO"
            : "DATA-DRIVEN ECOMMERCE SEO"
        }
        title="Turn High-Intent Searches into Confirmed Customers"
        highlightText="with Data-Driven SEO."
        description={
          isWebflow
            ? 'We focus on keywords that signal buying intent, such as "best", "pricing", "alternatives", "services" and "hire". Real search, analytics and conversion data decide what we work on next, so every decision has a reason behind it.'
            : isWordPress
            ? 'We focus on keywords that signal buying intent, such as "hire", "best", "services", "price" and "near me". Real search, analytics and conversion data decide what we work on next, so every decision has a reason behind it.'
            : isShopify
            ? 'We focus on keywords that signal buying intent, such as "buy", "best", "price" and specific product or collection names. Real search, analytics and revenue data decide what we work on next, so every decision has a reason behind it.'
            : 'We focus on keywords that signal buying intent, such as "buy", "best", "price" and specific product or category names. Real search, analytics and revenue data decide what we work on next, so every decision has a reason behind it.'
        }
        primaryCtaText="Book a Strategy Call"
        primaryCtaHref="/contact"
        secondaryCtaText="See How It Works"
        secondaryCtaHref="#process"
      />

      {/* Section 17: Comparison Table */}
      <ComparisonTable
        theme="blue"
        eyebrow={data.comparisonTable.eyebrow}
        title={data.comparisonTable.title}
        description={data.comparisonTable.description}
        usLabel={data.comparisonTable.usLabel}
        competitorsLabel={data.comparisonTable.competitorsLabel}
        inHouseLabel={data.comparisonTable.inHouseLabel}
        rows={data.comparisonTable.rows}
      />

      {/* Section 18: Growth Experts / Case Studies (id="case-studies" if not rendered above) */}
      <div id={isWordPress || isWebflow ? "growth-experts" : "case-studies"}>
        <TeamAbout
          eyebrow={data.team.eyebrow}
          title={data.team.title}
          highlightText={data.team.highlightText}
          description={data.team.description}
          cards={data.team.cards}
          footerTitle={data.team.footerTitle}
          footerDescription={data.team.footerDescription}
          ctaText={data.team.ctaText}
          ctaHref={data.team.ctaHref}
        />
      </div>

      {/* Section 19: FAQ (id="faq") */}
      <div id="faq">
        <FAQSection
          eyebrow={data.faqs?.eyebrow}
          title={data.faqs?.title}
          description={data.faqs?.description}
          faqs={data.faqs?.faqs}
        />
      </div>

      {/* Section 20: Proven Frameworks and Industry Insights */}
      <BlogResourcesPreview
        eyebrow={data.resources?.eyebrow}
        title={data.resources?.title}
        description={data.resources?.description}
        articles={data.resources?.articles || getBlogsByServiceSlug(slug)}
      />

      {/* Section 21: Final CTA */}
      <FinalCtaFooterStats
        eyebrow={data.finalCta?.eyebrow}
        headline={data.finalCta?.headline}
        subheadline={data.finalCta?.subheadline}
        primaryCtaText={data.finalCta?.primaryCtaText}
        primaryCtaHref={data.finalCta?.primaryCtaHref}
        secondaryCtaText={data.finalCta?.secondaryCtaText}
        secondaryCtaHref={data.finalCta?.secondaryCtaHref}
        stats={data.finalCta?.stats}
      />
    </div>
  );
}

/* =========================================================================
   2. OFF-PAGE & LINK BUILDING LAYOUT
   Vibe: High Domain Authority, Strict Editorial Integrity, Clean Minimalist UI
   ========================================================================= */
export function OffPageSeoLayout({ data, slug }: CustomServiceLayoutProps) {
  const isLinkBuilding = slug === "link-building";
  const isGuestPosting = slug === "guest-posting";
  const isDigitalPr = slug === "digital-pr";

  return (
    <div className="bg-[#f8fafc] text-slate-900">
      {/* Section 1: Hero */}
      <ServicePageBanner
        variant="backlinks"
        categoryBadge={{
          label: isLinkBuilding
            ? "Editorial Backlinks That Build Domain Authority and Unstoppable Rankings"
            : isGuestPosting
            ? "Contextual Guest Posts on Authoritative Industry Publications for Higher Rankings"
            : isDigitalPr
            ? "Digital PR Agency for SaaS, B2B and Startups"
            : data.hero.eyebrow,
          theme: "orange",
        }}
        headlinePrefix={
          isLinkBuilding
            ? "Link Building Services "
            : isGuestPosting
            ? "Guest Posting Services on "
            : isDigitalPr
            ? "Digital PR Services That Earn "
            : data.hero.headline.includes("That")
            ? data.hero.headline.split("That")[0]
            : data.hero.headline
        }
        headlineHighlight={
          isLinkBuilding
            ? "That Earn Relevant, High-Quality Backlinks"
            : isGuestPosting
            ? "Real Sites With Real Traffic"
            : isDigitalPr
            ? "Links, Mentions and AI Citations"
            : data.hero.headline.includes("That")
            ? `That ${data.hero.headline.split("That")[1]}`
            : ""
        }
        description={data.hero.paragraph}
        features={
          isLinkBuilding
            ? [
                "100% manual, white-hat outreach",
                "Links from relevant sites with real audiences",
                "Transparent reporting on every link placed",
              ]
            : isGuestPosting
            ? [
                "Niche-relevant sites with real traffic",
                "Original, editor-approved content included",
                "Transparent reporting on every placement",
              ]
            : isDigitalPr
            ? [
                "Editorial links from real publications, never paid link farms",
                "Campaigns built for SaaS, B2B and startup growth",
                "Transparent reporting on links, mentions and ranking impact",
              ]
            : undefined
        }
        ctaText={
          isLinkBuilding
            ? "Get a Custom Link Plan"
            : isGuestPosting
            ? "Request a Link Plan"
            : isDigitalPr
            ? "Get a Free Digital PR Audit"
            : "Learn More"
        }
        ctaHref="/contact"
        secondaryCtaText={
          isLinkBuilding
            ? "Talk to a Link Building Expert"
            : isGuestPosting
            ? "Talk to a Guest Posting Expert"
            : isDigitalPr
            ? "See Our Process"
            : undefined
        }
        secondaryCtaHref={isLinkBuilding || isGuestPosting ? "/contact" : isDigitalPr ? "#process" : undefined}
      />

      {/* Section 2: Results Strip */}
      <QuickMetricsBar
        metrics={
          isLinkBuilding
            ? [
                {
                  value: "+310%",
                  title: "Top-10 keyword rankings",
                  description:
                    "Contextual backlinks directed strategically to target URLs create authoritative surges across competitive queries.",
                },
                {
                  value: "+18",
                  title: "Average domain rating increase",
                  description:
                    "Editorial links from vetted publications increase site-wide domain authority within the first 6 months.",
                },
                {
                  value: "100%",
                  title: "Manual, white-hat outreach",
                  description:
                    "Zero PBNs or link farms. We execute personalized outreach to real publications.",
                },
                {
                  value: "+88%",
                  title: "Organic traffic growth",
                  description:
                    "Compounding referral and organic search traffic uplift across commercial landing pages.",
                },
              ]
            : isGuestPosting
            ? [
                {
                  value: "+310%",
                  title: "Top-3 Keyword Gains",
                  description:
                    "Contextual backlinks directed strategically to target URLs create authoritative surges across competitive queries.",
                },
                {
                  value: "+18 DR",
                  title: "Average Domain Rating Increase",
                  description:
                    "Editorial links from vetted publications increase site-wide domain authority within the first 6 months.",
                },
                {
                  value: "100%",
                  title: "Manual Outreach & White-Hat",
                  description:
                    "Zero PBNs or link farms. We execute personalized journalist pitching and genuine niche editorial relationships.",
                },
                {
                  value: "+88%",
                  title: "Organic Traffic Growth",
                  description:
                    "Compounding referral and organic search traffic uplift across commercial landing pages.",
                },
              ]
            : [
                {
                  value: "+310%",
                  title: "Avg. Organic Traffic Growth",
                  description:
                    "Average traffic lift across client campaigns after 12 months.",
                },
                {
                  value: "+18 DR",
                  title: "Average Domain Rating Gain",
                  description:
                    "Authority growth from earned editorial links.",
                },
                {
                  value: "100%",
                  title: "White-Hat Outreach",
                  description:
                    "Every link earned through real editorial placement.",
                },
                {
                  value: "+88%",
                  title: "Keyword Rankings Improved",
                  description:
                    "Share of tracked keywords that moved up the SERPs.",
                },
              ]
        }
      />

      {/* Section 3: White-Hat Outreach vs Traditional Link Sellers */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-700">
              {data.comparisonTable.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B132B] sm:text-4xl">
              {data.comparisonTable.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 max-w-2xl mx-auto">
              {data.comparisonTable.description}
            </p>
          </div>

          {/* Premium Modern Comparison Table Card */}
          <div className="mt-14 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[620px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80">
                    <th className="py-5 px-6 sm:px-8 text-sm font-extrabold uppercase tracking-wider text-slate-700 w-1/2">
                      What You Get
                    </th>
                    <th className="py-5 px-6 text-center text-sm font-bold text-slate-500 w-1/4">
                      {isGuestPosting ? "Typical Bulk Providers" : "Traditional Link Sellers"}
                    </th>
                    <th className="py-5 px-6 text-center text-sm font-extrabold text-blue-700 bg-blue-50/70 border-x border-blue-200/60 w-1/4">
                      <div className="inline-flex items-center gap-1.5">
                        <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                        IGR Digital
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {isLinkBuilding ? (
                    [
                      {
                        metric: "Link source",
                        traditional: "Private networks and bulk sites",
                        igrdigital: "Real, relevant publications",
                      },
                      {
                        metric: "Outreach method",
                        traditional: "Automated or none",
                        igrdigital: "Manual, personalized",
                      },
                      {
                        metric: "Content relevance",
                        traditional: "Often unrelated",
                        igrdigital: "Closely matched to your niche",
                      },
                      {
                        metric: "Quality review",
                        traditional: "Rarely",
                        igrdigital: "Every link checked",
                      },
                      {
                        metric: "Risk to your site",
                        traditional: "High",
                        igrdigital: "Low",
                      },
                      {
                        metric: "Reporting",
                        traditional: "Basic list",
                        igrdigital: "Full details and anchor plan",
                      },
                    ].map((row, idx) => (
                      <tr
                        key={idx}
                        className="transition-colors hover:bg-slate-50/70 group"
                      >
                        <td className="py-4.5 px-6 sm:px-8 font-semibold text-slate-800 flex items-center gap-3">
                          <span className="flex h-1.5 w-1.5 rounded-full bg-slate-300 group-hover:bg-blue-600 transition-colors" />
                          <span>{row.metric}</span>
                        </td>
                        <td className="py-4.5 px-6 text-center font-medium text-slate-500">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                            {row.traditional}
                          </span>
                        </td>
                        <td className="py-4.5 px-6 text-center font-bold text-emerald-700 bg-blue-50/30 border-x border-blue-100/60">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 border border-emerald-200/80 shadow-2xs">
                            <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                            {row.igrdigital}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : isGuestPosting ? (
                    [
                      {
                        metric: "Site selection",
                        traditional: "Any site that accepts payment",
                        igrdigital: "Niche-relevant, real-traffic sites",
                      },
                      {
                        metric: "Content",
                        traditional: "Thin or reused articles",
                        igrdigital: "Original, useful, editor-ready",
                      },
                      {
                        metric: "Outreach",
                        traditional: "Automated or none",
                        igrdigital: "Manual and personalized",
                      },
                      {
                        metric: "Link placement",
                        traditional: "Footer or sidebar",
                        igrdigital: "Contextual, inside the article",
                      },
                      {
                        metric: "Quality review",
                        traditional: "Rarely",
                        igrdigital: "Every placement checked",
                      },
                      {
                        metric: "Reporting",
                        traditional: "Basic URL list",
                        igrdigital: "Live URLs, anchors and site metrics",
                      },
                    ].map((row, idx) => (
                      <tr
                        key={idx}
                        className="transition-colors hover:bg-slate-50/70 group"
                      >
                        <td className="py-4.5 px-6 sm:px-8 font-semibold text-slate-800 flex items-center gap-3">
                          <span className="flex h-1.5 w-1.5 rounded-full bg-slate-300 group-hover:bg-blue-600 transition-colors" />
                          <span>{row.metric}</span>
                        </td>
                        <td className="py-4.5 px-6 text-center font-medium text-slate-500">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                            {row.traditional}
                          </span>
                        </td>
                        <td className="py-4.5 px-6 text-center font-bold text-emerald-700 bg-blue-50/30 border-x border-blue-100/60">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 border border-emerald-200/80 shadow-2xs">
                            <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                            {row.igrdigital}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    data.comparisonTable.rows.map((row, idx) => {
                      const competitorText =
                        typeof row.competitors === "string"
                          ? row.competitors
                          : row.competitors
                          ? "Varies"
                          : "✕ Low Quality / Risky";

                      return (
                        <tr
                          key={idx}
                          className="transition-colors hover:bg-slate-50/70 group"
                        >
                          <td className="py-4.5 px-6 sm:px-8 font-semibold text-slate-800 flex items-center gap-3">
                            <span className="flex h-1.5 w-1.5 rounded-full bg-slate-300 group-hover:bg-blue-600 transition-colors" />
                            <span>{row.feature}</span>
                          </td>
                          <td className="py-4.5 px-6 text-center font-medium text-slate-500">
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                              {competitorText}
                            </span>
                          </td>
                          <td className="py-4.5 px-6 text-center font-bold text-emerald-700 bg-blue-50/30 border-x border-blue-100/60">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 border border-emerald-200/80 shadow-2xs">
                              <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                              Guaranteed
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Bottom Guarantee Banner */}
            <div className="border-t border-slate-100 bg-[#FBFBFA] px-6 py-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-600">
              <span className="flex items-center gap-2">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
                100% White-Hat Editorial Outreach & Quality Checked
              </span>
              <span className="font-bold text-blue-700">Zero Private Blog Networks (PBNs)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: How We Secure Tier-1 Editorial Backlinks */}
      <HowWeWork
        eyebrow={data.process.eyebrow}
        title={data.process.title}
        highlightText={data.process.highlightText}
        description={data.process.description}
        steps={data.process.steps}
      />

      {/* Section 5, 6, 7: DeliverablesMatrix (Agency Positioning, Foundational SEO Meets AI, How Our Experts Approach) */}
      <DeliverablesMatrix
        pageType="backlinks"
        serviceName="High-Authority Link Acquisition & Digital PR"
        mainTitle={
          isLinkBuilding
            ? "The Digital PR and Link Building Agency That Blends Editorial Authority, Tech and High Trust to Deliver ROI"
            : isGuestPosting
            ? "The Digital PR and Link Agency That Blends Editorial Authority, Tech and High Trust to Deliver ROI"
            : isDigitalPr
            ? "The Digital PR Agency That Blends Editorial Authority, Data and High Trust to Deliver ROI"
            : undefined
        }
        mainSubtitle={
          isLinkBuilding
            ? "As a link building company, we focus on links that move rankings and bring real referral visits. Our backlink building for brands pairs experienced outreach specialists with smart tools, so campaigns are faster, safer and easier to measure."
            : isGuestPosting
            ? "As a guest posting company, we focus on placements that move rankings and send real referral traffic. We pair experienced outreach specialists with smart tools, so campaigns are faster, safer and easier to measure."
            : isDigitalPr
            ? "As a digital PR agency, we get your brand featured in trusted news sites, industry publications and high-authority blogs. We build data-led stories journalists want to cover, so you earn editorial backlinks, brand mentions and AI search citations."
            : undefined
        }
        tabs={
          isLinkBuilding || isGuestPosting || isDigitalPr
            ? [
                {
                  id: isGuestPosting ? "expertise" : "legitimacy",
                  tabLabel: isGuestPosting ? "Expertise" : isDigitalPr ? "Media Reach" : "Legitimacy",
                  headlineTitle: "A dedicated PR and media outreach squad",
                  headlineDescription: isGuestPosting
                    ? "Our outreach specialists and writers build relationships with editors to earn trusted, high-value guest post coverage."
                    : isDigitalPr
                    ? "Our digital PR specialists build relationships with national news reporters, tech editors and niche journalists to earn high-tier editorial coverage."
                    : "Our outreach specialists build relationships with editors and bloggers to earn trusted, high-value coverage.",
                  bullets: isGuestPosting
                    ? [
                        "A strategist who owns your guest posting plan",
                        "Writers and outreach specialists who work with editors every week",
                        "Weekly updates and a monthly performance review",
                        "Clear priorities, so you always know what is being done and why",
                      ]
                    : isDigitalPr
                    ? [
                        "A dedicated digital PR director who owns your media campaign",
                        "Outreach specialists who pitch tier-1, national and trade publications",
                        "Weekly updates and live coverage tracking dashboard",
                        "Transparent reporting on links, mentions and AI citation impact",
                      ]
                    : [
                        "A strategist who owns your link plan",
                        "Outreach specialists who build relationships with editors and bloggers",
                        "Weekly updates and a monthly performance review",
                        "Clear priorities, so you always know what is being done and why",
                      ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact",
                  centerPerson: {
                    name: "PR Director",
                    role: "Head of Media Outreach",
                    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                  teamMembers: [
                    { role: "Strategist", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80&fm=webp" },
                    { role: "Outreach Specialist", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80&fm=webp" },
                    { role: "Content Pitcher", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&q=80&fm=webp" },
                    { role: "Quality Reviewer", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80&fm=webp" },
                  ],
                },
                {
                  id: "technology",
                  tabLabel: "Technology",
                  headlineTitle: "Proprietary Prospecting & Quality Metrics",
                  headlineDescription:
                    "AI-assisted research identifies relevant prospects and backlink gaps without risky automation.",
                  bullets: [
                    "Backlink gap analysis benchmarking competitor referring domains",
                    "Target prospecting for genuine organic search traffic",
                    "Automated live link indexation status monitoring",
                    "Spam signal and outbound link screening",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact",
                  centerPerson: {
                    name: "Outreach Lead",
                    role: "Senior PR Strategist",
                    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                  teamMembers: [
                    { role: "Link Radar Engineer", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80&fm=webp" },
                    { role: "Toxic Link Auditor", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80&fm=webp" },
                  ],
                },
                {
                  id: "adaptability",
                  tabLabel: "Adaptability",
                  headlineTitle: "Agile Outreach & Linkable Asset Campaigns",
                  headlineDescription:
                    "We adapt pitches to trending industry stories and publisher editorial requirements for maximum placement rate.",
                  bullets: [
                    "Newsjacking and commentary outreach",
                    "Original research and linkable data stories",
                    "Weekly updates and monthly performance reviews",
                    "Transparent anchor text distribution planning",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact",
                  centerPerson: {
                    name: "Media Lead",
                    role: "VP of Digital PR",
                    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                  teamMembers: [
                    { role: "Newsjack Strategist", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80&fm=webp" },
                    { role: "Editorial Writer", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80&fm=webp" },
                  ],
                },
              ]
            : undefined
        }
        midFeature={
          isLinkBuilding
            ? {
                videoTitle: "OUR LINK SERVICES",
                title: "Where Foundational SEO Meets AI-Powered Outreach",
                subheading: "What's Included in Our Digital PR and Link Building Services",
                description:
                  "Strong SEO backlinks for websites start with strong SEO foundations. We use AI-assisted research to find relevant prospects, spot link gaps and shape pitches faster. Every site, pitch and placement is reviewed by a human specialist, so you get speed without risky automation.",
                pills: [
                  "Link gap analysis",
                  "Prospect research",
                  "Manual outreach",
                  "Digital PR",
                  "Linkable assets",
                  "Link quality checks",
                ],
              }
            : isGuestPosting
            ? {
                videoTitle: "OUR GUEST POST SERVICES",
                title: "Where Foundational SEO Meets AI-Powered Outreach",
                subheading: "What's Included in Our Digital PR and Link Building Services",
                description:
                  "Strong guest posts start with strong SEO foundations. We use AI-assisted research to find relevant sites, spot topic gaps and speed up pitching. Every site, article and placement is reviewed by a human specialist, so you get speed without risky automation.",
                pills: [
                  "Site research",
                  "Topic planning",
                  "Manual outreach",
                  "Content writing",
                  "Contextual placement",
                  "Link quality checks",
                ],
              }
            : isDigitalPr
            ? {
                videoTitle: "OUR DIGITAL PR SERVICES",
                title: "Where Foundational SEO Meets AI-Powered Outreach",
                subheading: "What's Included in Our Digital PR Services",
                description:
                  "Strong digital PR campaigns combine research, media relationships and tracking in one campaign. We turn your data into studies that earn natural links, AI citations and ranking lifts.",
                pills: [
                  "Data-led campaigns",
                  "Original research",
                  "Journalist outreach",
                  "Expert commentary",
                  "Newsjacking",
                  "Mention tracking",
                ],
              }
            : undefined
        }
        expertQuote={
          isLinkBuilding
            ? {
                title: "How Our Digital PR Experts Approach Your Success",
                quote:
                  "We start with your site, your competitors and your goals. Then we build a link plan around the pages that matter most, earn placements steadily and track the impact on rankings and traffic. Our backlinks for website pages are chosen for relevance, with no shortcuts and no risky tactics.",
                authorName: "Liam Vance",
                authorRole: "Head of Editorial Outreach & Digital PR",
                avatarUrl:
                  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80&fm=webp",
                avatarAlt: "Digital PR expert planning a link building campaign",
              }
            : isGuestPosting
            ? {
                title: "How Our Digital PR Experts Approach Your Success",
                quote:
                  "We start with your site, your competitors and your goals. Then we build a guest posting plan around the pages that matter most, earn placements steadily and track the impact on rankings and traffic. No shortcuts and no risky tactics.",
                authorName: "Liam Vance",
                authorRole: "Head of Editorial Outreach & Digital PR",
                avatarUrl:
                  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80&fm=webp",
                avatarAlt: "Digital PR expert planning a guest posting campaign",
              }
            : isDigitalPr
            ? {
                title: "How Our Digital PR Experts Approach Your Success",
                quote:
                  "IGR Digital helped us earn coverage in publications we had been trying to reach for years. Our rankings and demo requests both moved within a quarter.",
                authorName: "Liam Vance",
                authorRole: "Head of Editorial Outreach & Digital PR",
                avatarUrl:
                  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80&fm=webp",
                avatarAlt: "Digital PR expert planning an editorial outreach campaign",
              }
            : undefined
        }
      />

      {/* Section 8: Editorial Standards Banner */}
      <ExpertInsightChecklistSection
        headlineMain="Strict Editorial Standards and"
        headlineHighlight="100% White-Hat Outreach"
        checklistItems={[
          "Minimum DR verified publications with real human organic search traffic.",
          "Strict zero PBNs, private blog networks, sponsored tags, or link farm guarantees.",
          "Natural in-content editorial anchors integrated seamlessly within native high-value articles.",
          "Transparent reporting and continuous live link verification.",
        ]}
        expertInsight={{
          expertName: "Liam Vance",
          expertRole: "Head of Editorial Outreach & Digital PR",
          companyName: "IGR Digital Outreach Squad",
          quote:
            "We never buy links, use private blog networks or run link schemes. Every placement is earned on editorial merit, follows Google's spam policies and is reviewed for topical relevance, real traffic and brand safety.",
        }}
      />

      {/* Section 9: Process (id="process") */}
      <SprintRoadmap
        id="process"
        eyebrow="90-DAY PREDICTABLE GROWTH"
        title="Our Digital PR Process:"
        highlightText="From Audit to Compounding Results"
        description="Our process is built to show progress in the first 90 days and compound results afterwards. Each phase has clear deliverables, so you always know what is happening and why."
        phases={
          isLinkBuilding
            ? [
                {
                  phase: "Phase 01",
                  timeframe: "Days 1-30: Audit and Plan",
                  headline: "Audit and Plan",
                  focus: "Backlink audit, competitor gap analysis and prospect mapping.",
                  deliverables: [
                    "Backlink audit and competitor gap analysis",
                    "Target page and keyword mapping for backlink building for website pages",
                    "Prospect list and pitch angles",
                  ],
                  expectedMilestone: "Complete competitor link gap audit and targeted prospect database ready for pitching.",
                  tagColor: "blue",
                  roiMetric: "Link Audit Complete",
                  speedBadge: "Sprint 01",
                },
                {
                  phase: "Phase 02",
                  timeframe: "Days 31-60: Outreach and Placement",
                  headline: "Outreach and Placement",
                  focus: "Manual outreach to relevant sites and securing first placements.",
                  deliverables: [
                    "Manual outreach to relevant sites",
                    "First editorial and blog placements",
                    "Link quality checks on every placement",
                  ],
                  expectedMilestone: "First wave of live contextual editorial backlinks verified and indexed.",
                  tagColor: "yellow",
                  roiMetric: "Live Placements",
                  speedBadge: "Sprint 02",
                },
                {
                  phase: "Phase 03",
                  timeframe: "Days 61-90: Scale and Compound",
                  headline: "Scale and Compound",
                  focus: "Expanding target assets and measuring ranking impact.",
                  deliverables: [
                    "Expand to more targets and linkable assets",
                    "Track ranking and traffic movement",
                    "Review results and refine the plan",
                  ],
                  expectedMilestone: "Compounding rank increases and quarterly roadmap optimization.",
                  tagColor: "green",
                  roiMetric: "Authority Compounding",
                  speedBadge: "Sprint 03",
                },
              ]
            : isGuestPosting
            ? [
                {
                  phase: "Phase 01",
                  timeframe: "Days 1-30: Audit and Plan",
                  headline: "Days 1-30: Audit and Plan",
                  focus: "Backlink audit, competitor gap analysis, target page mapping and topic ideas.",
                  deliverables: [
                    "Backlink audit and competitor gap analysis",
                    "Target page and keyword mapping",
                    "Site list and topic ideas",
                  ],
                  expectedMilestone: "Target URLs mapped and verified site prospect list approved.",
                  tagColor: "blue",
                  roiMetric: "Strategy Approved",
                  speedBadge: "Sprint 01",
                },
                {
                  phase: "Phase 02",
                  timeframe: "Days 31-60: Write and Place",
                  headline: "Days 31-60: Write and Place",
                  focus: "Original articles written for each site and manual outreach to editors.",
                  deliverables: [
                    "Original articles written for each site",
                    "Manual outreach and editor follow-up",
                    "First contextual placements go live",
                  ],
                  expectedMilestone: "First batch of guest post articles drafted, approved and published.",
                  tagColor: "yellow",
                  roiMetric: "Placements Live",
                  speedBadge: "Sprint 02",
                },
                {
                  phase: "Phase 03",
                  timeframe: "Days 61-90: Scale and Compound",
                  headline: "Days 61-90: Scale and Compound",
                  focus: "Expand to more relevant sites and topics, track movements and refine plan.",
                  deliverables: [
                    "Expand to more relevant sites and topics",
                    "Track ranking and traffic movement",
                    "Review results and refine the plan",
                  ],
                  expectedMilestone: "Compounding referral visits and keyword rank gains across target pages.",
                  tagColor: "green",
                  roiMetric: "Scale & Traffic",
                  speedBadge: "Sprint 03",
                },
              ]
            : [
                {
                  phase: "Phase 01",
                  timeframe: "Days 1 to 14: Backlink Audit & Competitor Gap",
                  headline: "Backlink Audit and Competitor Gap",
                  focus: "Audit your backlink profile, brand mentions and top competitors.",
                  deliverables: [
                    "Backlink profile and mention audit",
                    "Competitor publication gap analysis",
                    "Authority gap identification",
                  ],
                  expectedMilestone: "Clear view of which publications link to rivals and your biggest authority gaps.",
                  tagColor: "blue",
                  roiMetric: "Audit Complete",
                  speedBadge: "Sprint 01",
                },
                {
                  phase: "Phase 02",
                  timeframe: "Days 15 to 30: Link Strategy & Target List",
                  headline: "Link Strategy and Target List",
                  focus: "Set campaign goals, choose story angles and build a prioritised target list.",
                  deliverables: [
                    "Campaign goals and revenue page mapping",
                    "Data-led story angles and news hooks",
                    "Prioritised target list of media publications",
                  ],
                  expectedMilestone: "Angles matched to commercial pages for revenue-driving keyword impact.",
                  tagColor: "yellow",
                  roiMetric: "Strategy Approved",
                  speedBadge: "Sprint 02",
                },
                {
                  phase: "Phase 03",
                  timeframe: "Days 31 to 75: Outreach and Placement",
                  headline: "Outreach and Placement",
                  focus: "Create assets, launch outreach and manage journalist relationships.",
                  deliverables: [
                    "Create research assets and data graphics",
                    "Launch personalised journalist pitches",
                    "Verify live placements for relevance & authority",
                  ],
                  expectedMilestone: "Live coverage landing across national, tech and trade media.",
                  tagColor: "green",
                  roiMetric: "Coverage Live",
                  speedBadge: "Sprint 03",
                },
              ]
        }
        closingLine={
          isGuestPosting
            ? "Guest posting takes time, but a 90-day plan gives you milestones, early placements and a roadmap for the quarters ahead."
            : isDigitalPr
            ? "Days 76 to 90, then monthly: We report on links earned, referring domain quality, brand mentions, ranking movement and lead impact."
            : "Link building takes time, but a 90-day plan gives you milestones, early placements and a roadmap for the quarters ahead."
        }
      />

      {/* Section 10: Tech Stack */}
      <TechStackGrid
        eyebrow="ENTERPRISE TOOLING & INFRASTRUCTURE"
        title="Powered by the Industry's Most"
        highlightText="Sophisticated Tech Stack"
        description="We use trusted SEO, outreach and analytics tools to find the right sites faster and track results accurately."
        tools={
          isLinkBuilding
            ? [
                {
                  name: "Backlink Analysis",
                  category: "LINK & GAP ANALYSIS",
                  description: "Reviews your link profile and competitor links.",
                  badge: "Enterprise API",
                },
                {
                  name: "Prospecting Tools",
                  category: "TARGET PROSPECTING",
                  description: "Finds relevant sites, blogs and journalists.",
                  badge: "Verified Traffic",
                },
                {
                  name: "Outreach Management",
                  category: "PITCH & EDITORIAL CRM",
                  description: "Tracks pitches, replies and placements.",
                  badge: "Outreach CRM",
                },
                {
                  name: "Link Quality Metrics",
                  category: "QUALITY ASSURANCE",
                  description: "Checks relevance, traffic and spam signals.",
                  badge: "Zero Spam",
                },
                {
                  name: "Rank Tracking",
                  category: "SERP PERFORMANCE",
                  description: "Monitors keyword movement after each placement.",
                  badge: "Daily Tracking",
                },
                {
                  name: "Reporting Dashboard",
                  category: "TRANSPARENT REPORTING",
                  description: "Shows every link, anchor and result in one place.",
                  badge: "Live Dashboards",
                },
              ]
            : isGuestPosting
            ? [
                {
                  name: "Backlink Analysis",
                  category: "LINK PROFILE",
                  description: "Reviews your link profile and competitor links.",
                  badge: "Gap Analysis",
                },
                {
                  name: "Site Prospecting",
                  category: "SITE RESEARCH",
                  description: "Finds relevant sites that accept quality contributions.",
                  badge: "Real Traffic",
                },
                {
                  name: "Outreach Management",
                  category: "EDITOR CRM",
                  description: "Tracks pitches, replies and placements.",
                  badge: "Pitch Tracking",
                },
                {
                  name: "Site Quality Metrics",
                  category: "QUALITY ASSURANCE",
                  description: "Checks relevance, real traffic and spam signals.",
                  badge: "Spam Checked",
                },
                {
                  name: "Rank Tracking",
                  category: "RANKING IMPACT",
                  description: "Monitors keyword movement after each placement.",
                  badge: "SERP Tracking",
                },
                {
                  name: "Reporting Dashboard",
                  category: "REPORTING",
                  description: "Shows every link, anchor and result in one place.",
                  badge: "Live URLs",
                },
              ]
            : [
                {
                  name: "Backlink Analysis",
                  category: "LINK & GAP AUDIT",
                  description: "Analyzes competitor referring domains and press links.",
                  badge: "Gap Analysis",
                },
                {
                  name: "Media Databases",
                  category: "JOURNALIST RESEARCH",
                  description: "Connects with reporters covering your exact topic.",
                  badge: "Media CRM",
                },
                {
                  name: "Outreach Management",
                  category: "PITCH TRACKING",
                  description: "Manages pitch schedules and editorial calendars.",
                  badge: "Outreach CRM",
                },
                {
                  name: "Brand & AI Mentions",
                  category: "CITATION TRACKING",
                  description: "Monitors brand citations in ChatGPT, Perplexity and Google.",
                  badge: "AI Visibility",
                },
                {
                  name: "Rank Tracking",
                  category: "SERP TRACKING",
                  description: "Measures ranking movement after each press placement.",
                  badge: "Daily SERP",
                },
                {
                  name: "Live Dashboard",
                  category: "TRANSPARENT REPORTING",
                  description: "Real-time reporting on links, mentions and leads.",
                  badge: "Live URLs",
                },
              ]
        }
      />

      {/* Section 11: Free Link Audit / Link Plan Form */}
      <AuditQuoteWidget
        eyebrow={isGuestPosting ? "FREE LINK PLAN" : isDigitalPr ? "FREE DIGITAL PR AUDIT" : "FREE BACKLINK AUDIT"}
        title={
          isDigitalPr
            ? "Ready to Build Authority Through Digital PR?"
            : "Discover What's Holding Your Website Back from Page #1"
        }
        description={
          isGuestPosting
            ? "Get a free review of your link profile, competitor gaps and the best guest post opportunities for your site. You get clear, actionable findings whether or not you work with us."
            : isDigitalPr
            ? "Stop guessing and start earning the coverage that moves rankings, drives leads and gets your brand cited by AI search. Tell us about your goals and we will show you the opportunities your competitors are already using."
            : "Get a free backlink audit covering your link profile, competitor link gaps and your best link opportunities. You get clear, actionable findings whether or not you work with us."
        }
        formTitle={
          isGuestPosting
            ? "Request Your Free Link Plan"
            : isDigitalPr
            ? "Get My Free Digital PR Audit"
            : "Request Your Free Link Audit"
        }
        buttonText={
          isGuestPosting
            ? "Request My Link Plan"
            : isDigitalPr
            ? "Get My Free Digital PR Audit"
            : "Request My Free Audit"
        }
        isLinkAudit={isLinkBuilding || isGuestPosting || isDigitalPr}
      />

      {/* Section 12: Pricing (id="pricing") */}
      <div id="pricing">
        {slug === "guest-posting" || slug === "digital-pr" ? (
          <PricingSection
            eyebrow={data.pricing.eyebrow}
            title={data.pricing.title}
            description={data.pricing.description}
            plans={data.pricing.plans}
            bottomNote={
              isGuestPosting
                ? "All plans include original content, manual outreach, site quality review and transparent reporting."
                : isDigitalPr
                ? "What affects digital PR cost: Campaign type (reactive commentary is lighter than original research), industry competitiveness and media demand, target publication authority and region, and volume of links and mentions required."
                : undefined
            }
          />
        ) : (
          <PricingSection
            eyebrow={data.pricing.eyebrow}
            title={data.pricing.title}
            description={data.pricing.description}
            plans={data.pricing.plans}
            bottomNote={
              isLinkBuilding
                ? "All plans include manual outreach, link quality review and transparent reporting. Looking for affordable link building services? Start with the Starter plan and scale as results come in. Our high authority backlinks service is built on relevance, so we target sites with strong authority and real audiences, including DA 50+ backlinks where your niche allows, but we never guarantee a specific metric."
                : undefined
            }
          />
        )}
      </div>

      {/* Section 13: Long-Form Content With Side Table of Contents */}
      <ServiceContent
        eyebrow={data.serviceContent.eyebrow}
        title={data.serviceContent.title}
        intro={data.serviceContent.intro}
        content={data.serviceContent.content}
        sidebarTitle={data.serviceContent.sidebarTitle}
        sidebarDescription={data.serviceContent.sidebarDescription}
        sidebarGroups={data.serviceContent.sidebarGroups}
      />

      {/* Section 14: Case Study Feature (id="case-studies") */}
      <CaseStudiesShowcaseVariant
        id="case-studies"
        studyKey="content"
        theme="orange"
        customEyebrow={
          isGuestPosting
            ? "IGR Digital x Wealth Tech Brand: Guest Posting Case Study"
            : isDigitalPr
            ? "Case Study: Wealth Tech Brand"
            : "IGR Digital x Wealth Tech Brand: Digital PR Case Study"
        }
        customTitle="Capturing Monthly Readers and AI Citations in a Competitive Wealth Tech Niche"
        ctaText="Read the Full Case Study"
        ctaHref="/case-studies"
      />

      {/* Section 15: CTA Banner */}
      <UniversalCtaBanner
        variant="navy-consult"
        eyebrow={isGuestPosting ? "HIGH-AUTHORITY GUEST POSTING" : isDigitalPr ? "DIGITAL PR AGENCY" : "HIGH-AUTHORITY EDITORIAL ACQUISITION"}
        title={
          isGuestPosting
            ? "Ready to Build Authority Through Guest Posting and High-Tier Backlinks?"
            : isDigitalPr
            ? "Ready to Build Authority Through Digital PR?"
            : "Ready to Build Authority Through Blogger Outreach and High-Tier Backlinks?"
        }
        description={
          isDigitalPr
            ? "Stop guessing and start earning the coverage that moves rankings, drives leads and gets your brand cited by AI search. Tell us about your goals and we will show you the opportunities your competitors are already using."
            : "Tell us about your site and goals. We will review your link profile, show you the gaps and share a clear plan, free of charge."
        }
        primaryCtaText={isGuestPosting ? "Request a Link Plan" : isDigitalPr ? "Get My Free Digital PR Audit" : "Get a Custom Link Plan"}
        primaryCtaHref="/contact"
        secondaryCtaText={isDigitalPr ? "Book a Strategy Call" : "Talk to an Expert"}
        secondaryCtaHref="/contact"
      />

      {/* Section 16: Comparison Table */}
      <ComparisonTable
        theme="navy"
        title={
          isGuestPosting
            ? "SEO Built for Sustainable Growth"
            : isDigitalPr
            ? "Digital PR vs Traditional Link Building"
            : "Our White-Hat Outreach vs Traditional Link Sellers"
        }
        description=""
        usLabel={isDigitalPr ? "IGR Digital PR" : "IGR Digital"}
        competitorsLabel={isGuestPosting ? "Typical Bulk Providers" : isDigitalPr ? "Typical Link Building" : "Traditional Link Sellers"}
        inHouseLabel={isLinkBuilding || isGuestPosting || isDigitalPr ? undefined : data.comparisonTable.inHouseLabel}
        rows={
          isLinkBuilding
            ? [
                {
                  feature: "Manual, personalized outreach",
                  competitors: false,
                  us: true,
                },
                {
                  feature: "Relevant, real-audience sites",
                  competitors: "Rarely",
                  us: true,
                },
                {
                  feature: "Link quality review",
                  competitors: false,
                  us: true,
                },
                {
                  feature: "Safe, guideline-friendly methods",
                  competitors: "Risky",
                  us: true,
                },
                {
                  feature: "Transparent reporting",
                  competitors: "Basic",
                  us: "Detailed",
                },
              ]
            : isGuestPosting
            ? [
                {
                  feature: "Real-traffic, relevant sites",
                  competitors: "Rarely",
                  us: true,
                },
                {
                  feature: "Original content included",
                  competitors: "Thin or reused",
                  us: true,
                },
                {
                  feature: "Manual, personalized outreach",
                  competitors: false,
                  us: true,
                },
                {
                  feature: "Contextual links inside the article",
                  competitors: "Sometimes",
                  us: true,
                },
                {
                  feature: "Site quality review",
                  competitors: false,
                  us: true,
                },
                {
                  feature: "Transparent reporting",
                  competitors: "Basic",
                  us: "Detailed",
                },
              ]
            : isDigitalPr
            ? [
                {
                  feature: "Link source: Editorial coverage on news and industry sites",
                  competitors: "Directories, guest posts, paid placements",
                  us: "Editorial news & industry sites",
                },
                {
                  feature: "Approach: Newsworthy story and data",
                  competitors: "Template outreach",
                  us: "Newsworthy story and data",
                },
                {
                  feature: "Brand mentions: Included and tracked",
                  competitors: "Rarely considered",
                  us: "Included & tracked",
                },
                {
                  feature: "AI search impact: Builds citations and entity trust",
                  competitors: "Limited",
                  us: "Builds citations & entity trust",
                },
                {
                  feature: "Risk level: Low, white-hat only",
                  competitors: "Medium to high",
                  us: "Low, white-hat only",
                },
                {
                  feature: "Reporting: Links, mentions, rankings and leads",
                  competitors: "Link count only",
                  us: "Links, mentions, rankings, leads",
                },
              ]
            : data.comparisonTable.rows
        }
      />

      {/* Section 17: Relationships / Growth Experts */}
      <VerticalTabsDeliverables
        eyebrow={data.team.eyebrow}
        title={
          isGuestPosting
            ? "Guest Posting Engineered by Dedicated Growth Experts"
            : isDigitalPr
            ? "Digital PR Engineered by Dedicated Media & Outreach Experts"
            : "Relationships Built by Senior Link Strategists"
        }
        description={data.team.description}
        cards={data.team.cards}
        footerTitle={data.team.footerTitle}
        footerDescription={data.team.footerDescription}
        ctaText={data.team.ctaText}
        ctaHref={data.team.ctaHref}
      />

      {/* Section 18: FAQ (id="faq") */}
      <div id="faq">
        <FAQSection
          eyebrow={data.faqs?.eyebrow}
          title={data.faqs?.title}
          description={data.faqs?.description}
          faqs={data.faqs?.faqs}
          supportTitle="Still have questions?"
          supportSubtitle="Speak directly with our senior growth strategists for a custom audit and tailored answers."
          supportCtaText="Talk to an Expert"
          supportCtaHref="/contact"
        />
      </div>

      {/* Section 19: Proven Frameworks and Industry Insights */}
      <BlogResourcesPreview
        eyebrow={data.resources?.eyebrow}
        title={data.resources?.title}
        description={data.resources?.description}
        articles={data.resources?.articles || getBlogsByServiceSlug(slug)}
      />

      {/* Section 20: Final CTA */}
      <FinalCtaFooterStats
        eyebrow={data.finalCta?.eyebrow}
        headline={data.finalCta?.headline}
        subheadline={data.finalCta?.subheadline}
        primaryCtaText={data.finalCta?.primaryCtaText}
        primaryCtaHref={data.finalCta?.primaryCtaHref}
        secondaryCtaText={data.finalCta?.secondaryCtaText}
        secondaryCtaHref={data.finalCta?.secondaryCtaHref}
        stats={data.finalCta?.stats}
      />

      {/* Section 21: Footer Tagline */}
      <section className="bg-[#04202C] text-white py-14 border-t border-cyan-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            The Sun Never Sets on IGR Digital
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-cyan-200 max-w-2xl mx-auto">
            Our team supports brands across time zones, so your SEO keeps moving every day of the week.
          </p>
        </div>
      </section>
    </div>
  );
}

/* =========================================================================
   3. LOCAL SEO LAYOUT
   Vibe: Map Focus, Google Business Profile (GBP), Geo-grid Pinpoint visuals
   ========================================================================= */
export function LocalSeoLayout({ data, slug }: CustomServiceLayoutProps) {
  return (
    <div className="bg-[#fcfdfd] text-slate-900">
      {/* Section 1: Geo-Grid Visual Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-slate-950 to-[#07111e] pt-28 pb-20 text-white lg:pt-36 lg:pb-28">
        <div className="pointer-events-none absolute -top-40 right-10 h-[450px] w-[450px] rounded-full bg-emerald-500/20 blur-[120px]" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Local SEO Services for Service and Multi-Location Businesses
              </h1>

              <p className="mt-3 text-lg font-bold text-emerald-400 sm:text-xl">
                Dominate the Google Local 3-Pack and Drive High-Intent Local Customers
              </p>

              <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
                When someone nearby searches for what you offer, you want to be the business they see first. IGR Digital helps you show up in Google Maps and local search by improving your Google Business Profile, local listings, reviews and location pages, so more nearby customers call, visit and book.
              </p>

              <ul className="mt-5 space-y-2">
                {[
                  "Google Business Profile and Maps visibility",
                  "Calls, directions and bookings tracked",
                  "Built for single and multi-location businesses",
                ].map((bullet, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-200">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white font-bold text-[10px]">
                      ✓
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/free-website-audit-services/"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-8 py-4 text-sm font-bold text-white shadow-xl transition hover:bg-emerald-400"
                >
                  <span>Get a Free Local SEO Audit</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-white/10 px-8 py-4 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  <span>Talk to a Local SEO Expert</span>
                </Link>
              </div>
            </div>

            {/* Google Map 3-Pack Graphic Simulation */}
            <div className="lg:col-span-5">
              <div
                className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl shadow-2xl"
                role="img"
                aria-label="Local SEO dashboard showing Google Maps rankings and local leads"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                    Google Maps Simulation
                  </span>
                  <span className="text-xs text-slate-400">Geo-Grid Active</span>
                </div>

                <div className="mt-4 space-y-3">
                  {[
                    { rank: "#1", name: "Your Business", rating: "5.0 ★★★★★ (184)", status: "Top 3-Pack Leader", active: true },
                    { rank: "#2", name: "Local Competitor A", rating: "4.4 ★★★★☆ (42)", status: "Below Your Profile", active: false },
                    { rank: "#3", name: "Local Competitor B", rating: "4.1 ★★★★☆ (18)", status: "Below Your Profile", active: false },
                  ].map((store, i) => (
                    <div
                      key={i}
                      className={`rounded-2xl p-4 transition ${store.active
                        ? "bg-emerald-500/20 border border-emerald-400/40 text-white"
                        : "bg-white/5 border border-white/5 text-slate-400"
                        }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-white">{store.name}</span>
                        <span className={`text-xs font-black ${store.active ? "text-emerald-400" : "text-slate-500"}`}>
                          {store.rank} Rank
                        </span>
                      </div>
                      <p className="text-xs text-amber-300 mt-1">{store.rating}</p>
                      <p className="text-[11px] text-slate-300 mt-1">{store.status}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Local SEO Solution */}
      <StruggleVsSolutionSection
        eyebrow="Local SEO solution"
        title="We Focus on Real Phone Calls, Store Directions and Booked Appointments"
        description="Ranking in Google's local results is only useful when it brings customers through the door. We track the actions that matter to your business, not just map positions."
        struggleHeaderTitle="Your Local Search Struggles"
        solutionHeaderTitle="Our Proven Solution"
        benefits={data.whyChooseUs.benefits}
      />

      {/* Section 3: Interactive Process Accordion */}
      <InteractiveProcessAccordion
        title="Our Step-by-Step Process as the"
        titleHighlight="Best SEO Agency"
        titleSuffix="for Small Businesses"
        subtitle="Small and growing businesses need a clear plan they can follow. We work through the same eight steps for every location, so nothing is missed."
        defaultOpenId="step-1"
        steps={[
          {
            id: "step-1",
            title: "Optimizing Your Website",
            icon: <Search className="w-5 h-5 text-white" />,
            themeColor: "blue",
            introText:
              "Fix titles, headings, location pages, speed and mobile experience so your site supports your local rankings.",
            checklist: [
              "Titles and meta descriptions",
              "Heading hierarchy",
              "Location page structure",
              "Speed and mobile experience",
            ],
            previewImage:
              "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=80&fm=webp",
            imageAlt: "Optimizing Your Website",
            statsTag: "Step 01",
          },
          {
            id: "step-2",
            title: "Citation Management",
            icon: <MapPin className="w-5 h-5 text-white" />,
            themeColor: "mint",
            introText:
              "Build and clean up listings so your business name, address and phone number match across the web.",
            checklist: [
              "Audit inconsistent citations",
              "Clean up duplicate profiles",
              "Sync name, address and phone (NAP)",
              "Submit to trusted directories",
            ],
            previewImage:
              "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=80&fm=webp",
            imageAlt: "Citation Management",
            statsTag: "Step 02",
          },
          {
            id: "step-3",
            title: "FAQ and Blog Optimization",
            icon: <Target className="w-5 h-5 text-white" />,
            themeColor: "blue",
            introText:
              "Add local questions and helpful content that answers what nearby customers ask.",
            checklist: [
              "Targeted local question intent",
              "Structured FAQ schema",
              "Helpful community guides",
              "Direct internal links to services",
            ],
            previewImage:
              "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=700&q=80&fm=webp",
            imageAlt: "FAQ and Blog Optimization",
            statsTag: "Step 03",
          },
          {
            id: "step-4",
            title: "Reviews and Reputation Management",
            icon: <CheckCircle2 className="w-5 h-5 text-white" />,
            themeColor: "mint",
            introText:
              "Make it easy for happy customers to leave honest reviews, and reply to every review professionally.",
            checklist: [
              "Review request workflows",
              "Professional replies to all reviews",
              "Strict adherence to review policies",
              "Never buy, fake or gate reviews",
            ],
            previewImage:
              "https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=700&q=80&fm=webp",
            imageAlt: "Reviews and Reputation Management",
            statsTag: "Step 04",
          },
          {
            id: "step-5",
            title: "Local Search Ads",
            icon: <Zap className="w-5 h-5 text-white" />,
            themeColor: "blue",
            introText:
              "Support organic results with local search ads where they make sense for your budget and goals.",
            checklist: [
              "Google Local Services Ads",
              "Hyper-local radius geofencing",
              "Call-only campaign optimization",
              "Direct lead attribution",
            ],
            previewImage:
              "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=700&q=80&fm=webp",
            imageAlt: "Local Search Ads",
            statsTag: "Step 05",
          },
          {
            id: "step-6",
            title: "Tracking Tools Setup and Optimization",
            icon: <BarChart3 className="w-5 h-5 text-white" />,
            themeColor: "mint",
            introText:
              "Set up call tracking, direction tracking and conversion goals so results are measurable.",
            checklist: [
              "Call tracking setup",
              "Direction request tracking",
              "Conversion goal configuration",
              "Transparent monthly reporting",
            ],
            previewImage:
              "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=700&q=80&fm=webp",
            imageAlt: "Tracking Tools Setup and Optimization",
            statsTag: "Step 06",
          },
          {
            id: "step-7",
            title: "Press Release and Event Posting",
            icon: <Globe2 className="w-5 h-5 text-white" />,
            themeColor: "blue",
            introText:
              "Share news, offers and events through trusted local channels and your Google Business Profile.",
            checklist: [
              "News, offers and event updates",
              "Google Business Profile updates",
              "Trusted local channels",
              "Local buzz reinforcement",
            ],
            previewImage:
              "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=700&q=80&fm=webp",
            imageAlt: "Press Release and Event Posting",
            statsTag: "Step 07",
          },
          {
            id: "step-8",
            title: "High-Quality Backlinks",
            icon: <Link2 className="w-5 h-5 text-white" />,
            themeColor: "mint",
            introText:
              "Earn relevant local and industry links that strengthen your authority.",
            checklist: [
              "Relevant local business directories",
              "Industry associations",
              "Editorial mentions",
              "White-hat link building only",
            ],
            previewImage:
              "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=700&q=80&fm=webp",
            imageAlt: "High-Quality Backlinks",
            statsTag: "Step 08",
          },
        ]}
      />

      {/* Section 4: Why Local Businesses Lose Customers */}
      <ProblemsSolutions
        content={{
          eyebrow: "Local visibility pitfalls and fixes",
          headline: "Why Most Local Businesses Lose Customers to Nearby Competitors",
          description:
            "Most local visibility problems come from the same three causes. Each one has a clear fix.",
          items: [
            {
              problem: "Invisible in Google 3-Pack Map Results",
              problemDetail:
                "Your competitors appear in the map results while you are hard to find.",
              solutionTitle: "Geo-Grid Google Business Profile Optimization",
              solutionDetail:
                "We optimize your profile categories, services, photos and posts, and use geo-grid tracking to see how you rank block by block around your location.",
              stat: "Google 3-Pack Fix",
            },
            {
              problem: "Inconsistent NAP Directory Citations",
              problemDetail:
                "Wrong details and duplicate profiles confuse customers and search engines.",
              solutionTitle: "Automated Multi-Platform Citation Sync",
              solutionDetail:
                "We keep your name, address and phone number consistent across major directories and fix duplicates, so search engines trust your details.",
              stat: "NAP Consistency Fix",
            },
            {
              problem: "Low Review Velocity and Negative Star Drag",
              problemDetail:
                "Competitors with more reviews win trust and calls.",
              solutionTitle: "Automated Local Review Generation",
              solutionDetail:
                "We set up a simple, policy-friendly process to ask every happy customer for a review and respond quickly to feedback. We never buy or fake reviews.",
              stat: "Review Velocity Fix",
            },
          ],
        }}
      />

      {/* Section 5: Free Audit Form (dark block) */}
      <AuditQuoteWidget
        eyebrow="FREE LOCAL AUDIT"
        title="Discover What's Holding Your Website Back from Page #1"
        description="Get a free local SEO audit covering your Google Business Profile, listings, reviews, location pages and biggest local opportunities. You get clear, actionable findings whether or not you work with us."
        formTitle="Request Your Free Local Audit"
        buttonText="Request My Free Audit"
        isLinkAudit={false}
      />

      {/* Section 6: Pricing */}
      <PricingSection
        eyebrow={data.pricing.eyebrow}
        title={data.pricing.title}
        description={data.pricing.description}
        plans={data.pricing.plans}
      />

      {/* Section 7: Long-Form Content With Side Table of Contents */}
      <ServiceContent
        eyebrow={data.serviceContent.eyebrow}
        title={data.serviceContent.title}
        intro={data.serviceContent.intro}
        content={data.serviceContent.content}
        sidebarTitle={data.serviceContent.sidebarTitle}
        sidebarDescription={data.serviceContent.sidebarDescription}
        sidebarGroups={data.serviceContent.sidebarGroups}
      />

      {/* Section 8: Case Studies (id="case-studies") */}
      <CaseStudiesDualCardVariant
        id="case-studies"
        eyebrow="Real proof"
        title="Real Proof Across Distinct Business Models"
        description="Different industries, different local challenges. Here is how our local approach helps."
        primaryKey="local"
        secondaryKey="b2b"
        ctaText="View All Case Studies"
        ctaHref="/case-studies/"
      />

      {/* Section 9: CTA Banner (blue) */}
      <UniversalCtaBanner
        variant="blue-gradient"
        eyebrow="Local growth"
        title="Ready to Rank in Google's Top 3-Pack and Attract Local Customers?"
        description="We optimize your Google Business Profile, geo-targeted pages and reviews so nearby customers find you first. Tell us about your business and get a free local audit. Free local audit | Clear local plan | No long-term contracts"
        primaryCtaText="Claim My Free Audit"
        primaryCtaHref="/free-website-audit-services/"
        secondaryCtaText="Chat on WhatsApp"
        secondaryCtaHref="https://wa.me/919772925270"
      />

      {/* Section 10: Comparison Table */}
      <ComparisonTable
        theme="emerald"
        eyebrow={data.comparisonTable.eyebrow}
        title={data.comparisonTable.title}
        description={data.comparisonTable.description}
        usLabel={data.comparisonTable.usLabel}
        competitorsLabel={data.comparisonTable.competitorsLabel}
        inHouseLabel={data.comparisonTable.inHouseLabel}
        rows={data.comparisonTable.rows}
      />

      {/* Team Section */}
      <TeamAbout
        eyebrow={data.team.eyebrow}
        title={data.team.title}
        highlightText={data.team.highlightText}
        description={data.team.description}
        cards={data.team.cards}
        footerTitle={data.team.footerTitle}
        footerDescription={data.team.footerDescription}
        ctaText={data.team.ctaText}
        ctaHref={data.team.ctaHref}
      />

      {/* FAQs Section */}
      <FAQSection
        eyebrow={data.faqs?.eyebrow}
        title={data.faqs?.title}
        description={data.faqs?.description}
        faqs={data.faqs?.faqs}
      />

      {/* Blog & Resources Preview */}
      <BlogResourcesPreview
        eyebrow={data.resources?.eyebrow}
        title={data.resources?.title}
        description={data.resources?.description}
        articles={data.resources?.articles || getBlogsByServiceSlug(slug)}
      />

      {/* Final CTA + Big Numbers Closing Stats */}
      <FinalCtaFooterStats
        eyebrow={data.finalCta?.eyebrow}
        headline={data.finalCta?.headline}
        subheadline={data.finalCta?.subheadline}
        primaryCtaText={data.finalCta?.primaryCtaText}
        primaryCtaHref={data.finalCta?.primaryCtaHref}
        secondaryCtaText={data.finalCta?.secondaryCtaText}
        secondaryCtaHref={data.finalCta?.secondaryCtaHref}
        stats={data.finalCta?.stats}
      />
    </div>
  );
}

/* =========================================================================
   4. TECHNICAL AUDIT & CONSULTING LAYOUT
   Vibe: Code Diagnostics, Engineering Excellence, Dark & Monospace Elements
   ========================================================================= */
export function TechnicalAuditLayout({ data, slug }: CustomServiceLayoutProps) {
  const isConsultancy = slug === "consultancy" || slug === "seo-consulting";

  return (
    <div className="bg-[#0b101b] text-white">
      {/* Interactive Diagnostic Console Hero matching high-end technical audit design */}
      <InteractiveHeroBanner
        pageType="technical-audit"
        eyebrow={data.hero.eyebrow}
        headlineTitle={data.hero.headline}
        headlineHighlight=""
        description={data.hero.paragraph}
        bullets={
          isConsultancy
            ? [
                "Senior-level SEO strategy without the cost of a full-time hire",
                "Clear priorities, owners and timelines",
                "A plan your team can run, or we can run it with you",
              ]
            : [
                "Deep crawl, indexing and rendering analysis",
                "Core Web Vitals and speed improvements",
                "Developer-ready tickets, not vague reports",
              ]
        }
        trustLine={
          isConsultancy
            ? "Rated 4.9/5 by growth-focused brands"
            : "Rated 4.9/5 by growth-focused brands"
        }
        primaryCtaText={
          isConsultancy
            ? "Book a Consultation"
            : "Get a Free Technical Audit"
        }
        primaryCtaHref={isConsultancy ? "/contact/" : "/free-website-audit-services/"}
        secondaryCtaText={
          isConsultancy
            ? "Get a Free SEO Audit"
            : "Talk to a Technical SEO Expert"
        }
        secondaryCtaHref="/contact/"
      />

      {/* Real Impact Metrics Cards (Hero Stats Strip) */}
      <QuickMetricsBar
        metrics={[
          {
            value: "92%",
            title: "Average Technical Health Score",
            description: "Typical site health score after recommended fixes.",
          },
          {
            value: "-60%",
            title: "Page Load Time Reduction",
            description: "Faster pages through prioritised code and asset improvements.",
          },
          {
            value: "+100%",
            title: "Indexation Parity",
            description: "Priority pages indexed and eligible to rank.",
          },
          {
            value: "+75%",
            title: "Crawl Efficiency Uplift",
            description: "Less crawl waste, more attention on valuable pages.",
          },
        ]}
      />

      {/* Technical Process Steps */}
      <section className="py-20 bg-[#0f172a] border-y border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">
              {isConsultancy ? "Consulting Roadmap" : "Diagnostic Method"}
            </span>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              {data.process.title} {data.process.highlightText}
            </h2>
            {data.process.description && (
              <p className="mt-3 text-sm text-slate-400 max-w-xl mx-auto">
                {data.process.description}
              </p>
            )}
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {data.process.steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-cyan-400 font-bold">{step.number}</span>
                  <h3 className="mt-2 text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {step.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800 space-y-1 text-[11px] text-slate-500">
                  {step.details?.map((d, i) => (
                    <div key={i}>• {d}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing in Contrast */}
      <div className="bg-white text-slate-950">
        {/* Technical Deliverables Scope Grid */}
        <DeliverablesCardsGrid
          eyebrow="TECHNICAL ARCHITECTURE REVIEW"
          title="Everything Included in Our"
          highlightText="Technical Architecture Review"
          description={
            isConsultancy
              ? "Strong SEO starts with a strong foundation. Our consulting covers the technical architecture that helps search engines and AI tools understand your site."
              : "Our technical architecture review audits rendering, site structure, entities and code so search engines and bots see the exact content your users do."
          }
          cards={
            isConsultancy
              ? [
                  {
                    badge: "Schema & Entity",
                    title: "Schema and Entity Architecture",
                    description:
                      "We design structured data and entity signals so search engines clearly understand your brand, products and content.",
                    bullets: [
                      "Organisation, product and service schema",
                      "Entity and brand consistency",
                      "Rich result eligibility",
                    ],
                    linkHref: "/services/seo/",
                  },
                  {
                    badge: "Page Optimization",
                    title: "Category and Product Optimization",
                    description:
                      "We review how your key pages are structured and optimised so they match what buyers search for.",
                    bullets: [
                      "Page and template review",
                      "Keyword-to-page mapping",
                      "Internal linking recommendations",
                    ],
                    linkHref: "/services/seo/technical-seo/",
                  },
                  {
                    badge: "Authority",
                    title: "High-Domain Backlink Building",
                    description:
                      "We define the authority-building plan that supports your most important pages, using only white-hat methods.",
                    bullets: [
                      "Competitor link gap analysis",
                      "Target publication lists",
                      "Digital PR and outreach guidance",
                    ],
                    linkHref: "/case-studies/",
                  },
                  {
                    badge: "Revenue Pages",
                    title: "Revenue-Driven Pages and Assets",
                    description:
                      "We identify which pages should be generating leads and show you how to improve them.",
                    bullets: [
                      "Commercial and comparison page opportunities",
                      "Conversion-focused content recommendations",
                      "Priority page roadmap",
                    ],
                    linkHref: "/b2b-marketing-services/",
                  },
                  {
                    badge: "Technical SEO",
                    title: "Code, Crawl and Indexation Fixes",
                    description:
                      "We find the technical issues that block rankings and give your developers clear, prioritised tickets. For deeper implementation, see our technical SEO services.",
                    bullets: [
                      "Crawl and indexation review",
                      "Core Web Vitals and speed recommendations",
                      "Developer-ready fix lists",
                    ],
                    linkHref: "/services/seo/technical-seo/",
                  },
                  {
                    badge: "Global Growth",
                    title: "Local and International Visibility",
                    description:
                      "We plan how to reach customers in new cities, countries and languages without creating duplicate or conflicting pages.",
                    bullets: [
                      "Hreflang and structure advice",
                      "Market prioritisation",
                      "Localisation guidance",
                    ],
                    linkHref: "/services/seo/",
                  },
                ]
              : [
                  {
                    badge: "Architecture",
                    title: "Keyword and Entity Architecture",
                    description:
                      "We check that your site structure, page titles and entities clearly signal what each page is about.",
                    bullets: [
                      "Keyword-to-page mapping and cannibalisation checks",
                      "Heading and title structure review",
                      "Entity and brand consistency",
                    ],
                    linkHref: "/services/seo/",
                  },
                  {
                    badge: "Ecommerce",
                    title: "Category and Product Optimization",
                    description:
                      "For stores and catalogues we review templates, filters and variants so key pages are crawled and ranked. See our ecommerce SEO service.",
                    bullets: [
                      "Category and product template review",
                      "Faceted navigation and parameter control",
                      "Pagination and canonical handling",
                    ],
                    linkHref: "/ecommerce-seo-services/",
                  },
                  {
                    badge: "Authority",
                    title: "High-Domain Backlink Opportunities",
                    description:
                      "Technical fixes work best with authority. We highlight link gaps and lost links that could be recovered.",
                    bullets: [
                      "Broken backlink reclamation",
                      "Redirect chain clean-up",
                      "Competitor link gap highlights",
                    ],
                    linkHref: "/case-studies/",
                  },
                  {
                    badge: "Revenue",
                    title: "Revenue-Driven Copy and Assets",
                    description:
                      "We find where technical issues hide your best commercial pages and fix how they are served.",
                    bullets: [
                      "Priority revenue page review",
                      "Image and media optimisation",
                      "Page experience improvements",
                    ],
                    linkHref: "/services/seo/enterprise-seo/",
                  },
                  {
                    badge: "Rendering",
                    title: "Code, Crawl and JavaScript Fixes",
                    description:
                      "We review rendering, server responses and scripts so search engines see the same content your users do.",
                    bullets: [
                      "Server-side and client-side rendering review",
                      "Status code and redirect audit",
                      "Blocked resources and script impact",
                    ],
                    linkHref: "/services/seo/technical-seo/",
                  },
                  {
                    badge: "Dashboards",
                    title: "Leader Studio Live Dashboards",
                    description:
                      "We set up simple dashboards so you can monitor technical health, indexing and speed over time.",
                    bullets: [
                      "Indexation and crawl dashboards",
                      "Core Web Vitals trend reports",
                      "Alerts for new errors",
                    ],
                    linkHref: "/contact/",
                  },
                ]
          }
        />

        {/* Technical 90-Day Execution Timeline */}
        <SprintRoadmap
          title="How We Drive Predictable Growth in"
          highlightText="90 Days"
          description={
            isConsultancy
              ? "Our 90-day framework shows early progress and sets your foundation for compounding growth."
              : "Our 90-day framework turns audit findings into confirmed improvements."
          }
          closingLine="Note: Technical fixes can show results within weeks, but ranking recovery depends on how often search engines recrawl your pages. Most sites see clearer gains within 2 to 4 months."
          phases={
            isConsultancy
              ? [
                  {
                    phase: "Phase 01",
                    timeframe: "Days 1 to 30",
                    headline: "Diagnostic, Rapid Fixes and Quick Wins",
                    focus:
                      "We audit your site, review analytics and competitors, and identify the fixes that will have the biggest impact fastest.",
                    deliverables: [
                      "Technical and content audit",
                      "Keyword and competitor analysis",
                      "Quick-win fix list",
                    ],
                    expectedMilestone: "Audit completed, gaps mapped, and quick-win fix list delivered.",
                    tagColor: "blue",
                    roiMetric: "Diagnostic Cleanliness",
                    speedBadge: "Days 1 to 30",
                  },
                  {
                    phase: "Phase 02",
                    timeframe: "Days 31 to 60",
                    headline: "Topical Authority, Content and Site Structure",
                    focus:
                      "We help you build the content, structure and internal linking that prove expertise on your core topics.",
                    deliverables: [
                      "Content roadmap and briefs",
                      "Site structure recommendations",
                      "Priority page improvements",
                    ],
                    expectedMilestone: "Content roadmap delivered, site structure and internal links aligned.",
                    tagColor: "yellow",
                    roiMetric: "Authority Surge",
                    speedBadge: "Days 31 to 60",
                  },
                  {
                    phase: "Phase 03",
                    timeframe: "Days 61 to 90",
                    headline: "Compounding Authority and Measurable Results",
                    focus:
                      "We plan authority building, review early results and set the next quarter's priorities.",
                    deliverables: [
                      "Link and digital PR plan",
                      "Ranking, traffic and lead review",
                      "Next 90-day roadmap",
                    ],
                    expectedMilestone: "Authority building active, early results reviewed, next quarter planned.",
                    tagColor: "green",
                    roiMetric: "Pipeline ROI",
                    speedBadge: "Days 61 to 90",
                  },
                ]
              : [
                  {
                    phase: "Phase 01",
                    timeframe: "Days 1 to 30",
                    headline: "Diagnostic, Rapid Fixes and Quick Wins",
                    focus:
                      "We crawl and audit your site, then ship the highest-impact fixes first.",
                    deliverables: [
                      "Full technical audit and scoring",
                      "Critical indexing and crawl fixes",
                      "Quick-win speed improvements",
                    ],
                    expectedMilestone: "Full audit complete, critical crawl & speed quick-wins deployed.",
                    tagColor: "blue",
                    roiMetric: "Index Readiness",
                    speedBadge: "Days 1 to 30",
                  },
                  {
                    phase: "Phase 02",
                    timeframe: "Days 31 to 60",
                    headline: "Architecture, Structure and Performance",
                    focus:
                      "We improve site structure, internal links and page experience on your key templates.",
                    deliverables: [
                      "Internal linking and architecture updates",
                      "Core Web Vitals improvements",
                      "Schema and structured data rollout",
                    ],
                    expectedMilestone: "Key templates pass Web Vitals, schema validated, architecture aligned.",
                    tagColor: "yellow",
                    roiMetric: "Core Web Vitals Pass",
                    speedBadge: "Days 31 to 60",
                  },
                  {
                    phase: "Phase 03",
                    timeframe: "Days 61 to 90",
                    headline: "Validation, Monitoring and Compounding Results",
                    focus:
                      "We verify fixes, monitor indexing and ranking recovery and plan the next stage.",
                    deliverables: [
                      "Fix validation and re-crawl",
                      "Indexing and ranking review",
                      "Next quarter technical roadmap",
                    ],
                    expectedMilestone: "Fixes verified via re-crawl, ranking recovery tracked, roadmap set.",
                    tagColor: "green",
                    roiMetric: "Compounding Traffic",
                    speedBadge: "Days 61 to 90",
                  },
                ]
          }
        />

        {/* Diagnostic Spiders & Analysis Suite */}
        <TechStackGrid
          eyebrow="TECH STACK"
          title="Powered by the Industry's Most"
          highlightText="Sophisticated Tech Stack"
          description={
            isConsultancy
              ? "The right tools help us find opportunities faster and back every recommendation with data."
              : "We use professional-grade tools and manual review so every finding is accurate and every fix is testable."
          }
          tools={
            isConsultancy
              ? [
                  {
                    name: "Site crawling and technical audits",
                    category: "CRAWLING & TECHNICAL AUDITS",
                    description: "Find issues that limit rankings",
                    badge: "Audit Spider",
                  },
                  {
                    name: "Rank and visibility tracking",
                    category: "RANK & VISIBILITY TRACKING",
                    description: "Monitor keyword movement over time",
                    badge: "Daily Tracking",
                  },
                  {
                    name: "Keyword and competitor research",
                    category: "KEYWORD & COMPETITOR RESEARCH",
                    description: "Reveal gaps and high-intent opportunities",
                    badge: "Revenue Gaps",
                  },
                  {
                    name: "Analytics and reporting",
                    category: "ANALYTICS & REPORTING",
                    description: "Connect SEO to leads and revenue",
                    badge: "Lead Telemetry",
                  },
                  {
                    name: "Content analysis tools",
                    category: "CONTENT ANALYSIS",
                    description: "Align pages with search intent",
                    badge: "Intent Modeling",
                  },
                  {
                    name: "AI search monitoring",
                    category: "AI SEARCH MONITORING",
                    description: "Track brand mentions in AI-generated answers. See our AI search service.",
                    badge: "LLM Tracking",
                  },
                ]
              : [
                  {
                    name: "Enterprise crawlers and log analysers",
                    category: "CRAWL & LOG ANALYSIS",
                    description: "See how bots really behave on your site",
                    badge: "Bot Telemetry",
                  },
                  {
                    name: "Search Console and analytics",
                    category: "INDEXING & SEARCH CONSOLE",
                    description: "Confirm indexing, queries and traffic changes",
                    badge: "Google GSC",
                  },
                  {
                    name: "Performance testing tools",
                    category: "CORE WEB VITALS",
                    description: "Measure lab and real-user Core Web Vitals",
                    badge: "LCP / INP / CLS",
                  },
                  {
                    name: "Rendering and JavaScript testing",
                    category: "JAVASCRIPT & SSR",
                    description: "Compare raw and rendered pages",
                    badge: "DOM Inspection",
                  },
                  {
                    name: "Schema validators",
                    category: "STRUCTURED DATA",
                    description: "Check structured data before launch",
                    badge: "JSON-LD QA",
                  },
                  {
                    name: "Monitoring and alerts",
                    category: "CONTINUOUS MONITORING",
                    description: "Catch new errors early",
                    badge: "Error Sentinel",
                  },
                ]
          }
        />

        {/* Free Code & Architecture Audit Request */}
        <AuditQuoteWidget
          eyebrow="FREE TECHNICAL AUDIT"
          title="Discover What's Holding Your Website Back From Page #1"
          description="Request a free technical audit and we will review your site's crawlability, indexing and speed. Get your free SEO audit and receive a clear action list."
          formTitle="Get My Free Technical Audit"
          buttonText="Get My Free Technical Audit"
          isLinkAudit={false}
          bullets={
            isConsultancy
              ? [
                  "Technical health check",
                  "Top keyword opportunities",
                  "Competitor comparison",
                  "Priority action plan",
                ]
              : [
                  "Crawl and indexing health check",
                  "Core Web Vitals snapshot",
                  "Top technical issues ranked by impact",
                  "Priority fix list for developers",
                ]
          }
        />

        <PricingSection
          eyebrow={data.pricing.eyebrow}
          title={data.pricing.title}
          description={data.pricing.description}
          plans={data.pricing.plans}
          bottomNote="What affects technical SEO audit cost: Number of pages and templates • Platform and framework complexity • Number of markets and languages • Migration or replatforming needs • Level of developer support required"
        />

        {/* Why Consultancy / Why Technical Audits */}
        {data.whyChooseUs && (
          <WhyChooseUs
            eyebrow={data.whyChooseUs.eyebrow}
            title={data.whyChooseUs.title}
            description={data.whyChooseUs.description}
            benefits={data.whyChooseUs.benefits}
          />
        )}

        {/* Deep Content */}
        <ServiceContent
          eyebrow={data.serviceContent.eyebrow}
          title={data.serviceContent.title}
          intro={data.serviceContent.intro}
          content={data.serviceContent.content}
          sidebarTitle={data.serviceContent.sidebarTitle}
          sidebarDescription={data.serviceContent.sidebarDescription}
          sidebarGroups={data.serviceContent.sidebarGroups}
        />

        {/* Case Studies */}
        <CaseStudiesBentoVariant
          studyKey="enterpriseCloud"
          theme="dark-navy"
          customEyebrow="Technical SEO Case Study"
          customTitle="Case Study: Engineering a 5.4X Pipeline Expansion for Enterprise Cloud Infrastructure"
        />

        {/* Comparison Table */}
        <ComparisonTable
          theme="emerald"
          eyebrow={data.comparisonTable.eyebrow}
          title={data.comparisonTable.title}
          description={data.comparisonTable.description}
          usLabel={data.comparisonTable.usLabel}
          competitorsLabel={data.comparisonTable.competitorsLabel}
          inHouseLabel={data.comparisonTable.inHouseLabel}
          rows={data.comparisonTable.rows}
        />

        {/* Team Section */}
        <TeamAbout
          eyebrow={data.team.eyebrow}
          title={data.team.title}
          highlightText={data.team.highlightText}
          description={data.team.description}
          cards={data.team.cards}
          footerTitle={data.team.footerTitle}
          footerDescription={data.team.footerDescription}
          ctaText={data.team.ctaText}
          ctaHref={data.team.ctaHref}
        />

        {/* FAQs Section */}
        <FAQSection
          eyebrow={data.faqs?.eyebrow}
          title={data.faqs?.title}
          description={data.faqs?.description}
          faqs={data.faqs?.faqs}
        />

        {/* Blog & Resources Preview */}
        <BlogResourcesPreview
          eyebrow={data.resources?.eyebrow}
          title={data.resources?.title}
          description={data.resources?.description}
          articles={data.resources?.articles || getBlogsByServiceSlug(slug)}
        />

        {/* Final CTA + Big Numbers Closing Stats */}
        <FinalCtaFooterStats
          eyebrow={data.finalCta?.eyebrow}
          headline={data.finalCta?.headline}
          subheadline={data.finalCta?.subheadline}
          primaryCtaText={data.finalCta?.primaryCtaText}
          primaryCtaHref={data.finalCta?.primaryCtaHref}
          secondaryCtaText={data.finalCta?.secondaryCtaText}
          secondaryCtaHref={data.finalCta?.secondaryCtaHref}
          stats={data.finalCta?.stats}
        />
      </div>
    </div>
  );
}

/* =========================================================================
   5. AI SEO & ANSWER ENGINE (AEO) SPECIALIZED LAYOUT
   Vibe: Future-facing, Neural Graphs, LLM Citation Readiness, High-Tech Violet/Blue
   ========================================================================= */
export function AiAeoServiceLayout({ data, slug }: CustomServiceLayoutProps) {
  const isAiSeo = slug === "ai-seo" || slug === "ai-search";

  return (
    <div className="bg-[#0c0f1d] text-white">
      {/* Dynamic High-End Interactive Hero (Perplexity Smartphone UI for AEO, Neural Knowledge Graph for AI SEO) */}
      <InteractiveHeroBanner
        pageType={slug === "aeo" ? "aeo" : "ai-seo"}
        eyebrow={data.hero.eyebrow}
        headlineTitle={isAiSeo ? "AI SEO Services: Get Cited in " : data.hero.headline.includes("That") ? data.hero.headline.split("That")[0] : data.hero.headline}
        headlineHighlight={isAiSeo ? "ChatGPT, AI Overviews and Perplexity" : data.hero.headline.includes("That") ? `That ${data.hero.headline.split("That")[1]}` : ""}
        subheading={isAiSeo ? "Dominate AI Overviews, Gemini and Generative Search Engines" : undefined}
        description={data.hero.paragraph}
        bullets={
          isAiSeo
            ? [
                "Visibility across ChatGPT, Gemini, Perplexity and Google AI Overviews",
                "Entity, content and authority work in one plan",
                "Honest tracking of AI mentions and citations",
              ]
            : undefined
        }
        primaryCtaText={data.hero.ctaLabel}
        primaryCtaHref={isAiSeo ? "/free-website-audit-services/" : "https://wa.me/919772925270"}
        secondaryCtaText={isAiSeo ? "Talk to an AI SEO Expert" : slug === "aeo" ? "Book a Strategy Call" : "Explore SGE Roadmap"}
        secondaryCtaHref="/contact/"
        imageAlt={isAiSeo ? "AI SEO dashboard showing brand mentions and citations in AI search results" : undefined}
      />

      {/* Quick Metrics Bar */}
      <QuickMetricsBar
        headline="AI SEARCH ENGINE BENCHMARK METRICS"
        metrics={
          isAiSeo
            ? [
                {
                  value: "4+",
                  title: "AI platforms tracked",
                  description: "ChatGPT, Gemini, Perplexity and Google AI Overviews",
                },
                {
                  value: "100%",
                  title: "White-hat, ethical methods",
                  description: "White-hat, ethical methods that build sustainable entity authority.",
                },
                {
                  value: "Monthly",
                  title: "AI visibility reports",
                  description: "Transparent regular reporting on prompt queries and brand citations.",
                },
                {
                  value: "Free",
                  title: "AI visibility audit to start",
                  description: "Actionable diagnostic review across major conversational search engines.",
                },
              ]
            : [
                {
                  value: "410%",
                  label: "AI Overview Citation Growth",
                  sublabel: "Featured in Google SGE & Gemini answers",
                  change: "+85% MoM",
                  highlightColor: "blue",
                },
                {
                  value: "Position #0",
                  label: "Answer Engine Dominance",
                  sublabel: "Primary source in Perplexity & SearchGPT",
                  change: "Direct Citations",
                  highlightColor: "green",
                },
                {
                  value: "82.4%",
                  label: "Knowledge Graph Authority",
                  sublabel: "Wikidata & entity correlation score",
                  change: "Top Tier",
                  highlightColor: "yellow",
                },
                {
                  value: "15 Days",
                  label: "Time to First AI Citation",
                  sublabel: "Rapid entity grounding & schema ingestion",
                  change: "Guaranteed SLA",
                  highlightColor: "red",
                },
              ]
        }
      />

      {/* Trusted Brands */}
      <TrustedBrands trustedbrands={data.trustedBrands} />

      {/* Deliverables Matrix */}
      <DeliverablesMatrix
        pageType="ai"
        serviceName="AI SEO & Answer Engine Optimization"
        eyebrow="AI & AEO SCOPE OF WORK"
        mainTitle={isAiSeo ? "The AI Search Agency That Blends Entity Grounding, Vector Tech and Knowledge Graphs to Deliver ROI" : undefined}
        mainSubtitle={isAiSeo ? "As an AI SEO agency, we focus on how machines understand your brand: who you are, what you offer and why you can be trusted. We pair experienced strategists with smart tools, so the work is faster, safer and easier to measure." : undefined}
        tabs={
          isAiSeo
            ? [
                {
                  id: "expertise",
                  tabLabel: "Expertise",
                  headlineTitle: "A dedicated AI knowledge graph and entity modeling squad",
                  headlineDescription:
                    "Our specialists focus on how machines understand your brand: who you are, what you offer and why you can be trusted.",
                  bullets: [
                    "A strategist who owns your AI visibility plan",
                    "Entity, schema and content specialists working on your brand every week",
                    "Weekly updates and a monthly performance review",
                    "Clear priorities, so you always know what is being done and why",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact/",
                  centerPerson: {
                    name: "AI Strategist",
                    role: "Head of Entity Modeling",
                    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                  teamMembers: [
                    { role: "Entity Graph Architect", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80&fm=webp" },
                    { role: "Prompt Engineer", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80&fm=webp" },
                    { role: "RAG Retrieval SME", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80&fm=webp" },
                    { role: "Vector Content Lead", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80&fm=webp" },
                  ],
                },
                {
                  id: "technology",
                  tabLabel: "Technology",
                  headlineTitle: "Vector Analysis & Prompt Radar",
                  headlineDescription:
                    "We monitor brand citations and test prompt questions across major AI tools to find coverage gaps.",
                  bullets: [
                    "Multi-platform prompt testing across ChatGPT and Gemini",
                    "Entity distance and knowledge graph gap analysis",
                    "AI Overview carousel visibility telemetry",
                    "Brand mention tracking and sentiment analysis",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact/",
                  centerPerson: {
                    name: "Data Lead",
                    role: "Chief AI Data Scientist",
                    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                  teamMembers: [
                    { role: "LLM Pipeline Dev", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80&fm=webp" },
                    { role: "Citation Analyst", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80&fm=webp" },
                  ],
                },
                {
                  id: "adaptability",
                  tabLabel: "Adaptability",
                  headlineTitle: "Continuous Model Calibration",
                  headlineDescription:
                    "As AI search engines roll out updates, we adapt your entity signals and structured data in regular sprints.",
                  bullets: [
                    "Rapid schema alignment with updated LLM web crawlers",
                    "Direct answer formatting for new zero-click queries",
                    "Bi-weekly sprint reviews and ongoing prompt iteration",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact/",
                  centerPerson: {
                    name: "Strategy Lead",
                    role: "VP of Generative Search",
                    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                  teamMembers: [
                    { role: "AEO Specialist", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80&fm=webp" },
                    { role: "Search Architect", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80&fm=webp" },
                  ],
                },
              ]
            : undefined
        }
        midFeature={
          isAiSeo
            ? {
                videoTitle: "OUR AI SEO SERVICES",
                title: "Where Entity Knowledge Meets Conversational Dominance",
                subheading: "What's Included in Our AI SEO Services",
                description:
                  "AI assistants build answers from sources they can understand and trust. Strong SEO foundations, clear entity signals, structured data and credible mentions across the web make your brand easier to include. We combine all of these with specialist review, so you get a plan built on evidence, not guesswork.",
                pills: [
                  "AI visibility audit",
                  "Generative engine optimization",
                  "Answer engine optimization",
                  "Entity optimization",
                  "Schema markup",
                  "Citation tracking",
                ],
              }
            : undefined
        }
        expertQuote={
          isAiSeo
            ? {
                title: "How Our AI and Answer Engine Strategists Position Your Brand in LLMs",
                quote:
                  "We start by finding out how AI tools describe your brand today, where they get that information and who they cite instead of you. Then we close the gaps with better content, clearer entities, stronger structured data and relevant third-party mentions. No shortcuts, no manipulation and no promises we cannot keep.",
                authorName: "Elena Rostova",
                authorRole: "Head of AI Search & Vector Modeling",
                avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80&fm=webp",
                avatarAlt: "AI search strategist reviewing brand mentions across AI assistants",
              }
            : undefined
        }
      />

      {/* Sprint Roadmap */}
      <SprintRoadmap
        id="process"
        eyebrow="90-DAY AI SEO SPRINT ROADMAP"
        title="How We Ground Your Brand in"
        highlightText="AI Overviews"
        description="A clear sprint-by-sprint protocol to achieve persistent citations in ChatGPT, Perplexity, and Google AI."
        closingLine={isAiSeo ? "AI search visibility builds over time, but a 90-day plan gives you clear milestones, early wins and a roadmap for the quarters ahead." : undefined}
        phases={
          isAiSeo
            ? [
                {
                  phase: "Phase 01",
                  timeframe: "Days 1-30",
                  headline: "Diagnose and Fix",
                  focus: "AI search audit, competitor prompt gaps and critical technical access.",
                  deliverables: [
                    "AI search visibility audit across major AI platforms",
                    "Competitor citation and prompt analysis",
                    "Critical technical and crawl access fixes",
                  ],
                  expectedMilestone: "Audit completed, competitor citation gaps mapped, crawl access verified.",
                  tagColor: "blue",
                  roiMetric: "Audit & Fixes",
                  speedBadge: "Days 1-30",
                },
                {
                  phase: "Phase 02",
                  timeframe: "Days 31-60",
                  headline: "Optimize and Build",
                  focus: "Entity modeling, structured schema and answer-ready content updates.",
                  deliverables: [
                    "Entity, schema and answer-ready content updates",
                    "Improve internal linking and page structure",
                    "Start brand mention and authority building",
                  ],
                  expectedMilestone: "Entities aligned, schema live, initial brand citations seeded.",
                  tagColor: "yellow",
                  roiMetric: "Entity Grounding",
                  speedBadge: "Days 31-60",
                },
                {
                  phase: "Phase 03",
                  timeframe: "Days 61-90",
                  headline: "Scale and Compound",
                  focus: "Content topic expansion, third-party authority citations and digital PR.",
                  deliverables: [
                    "Expand content to more questions and topics",
                    "Strengthen third-party citations and digital PR",
                    "Review AI visibility and refine the roadmap",
                  ],
                  expectedMilestone: "Multi-platform AI citations, increased referral reach, compounding authority.",
                  tagColor: "green",
                  roiMetric: "Scale & Citations",
                  speedBadge: "Days 61-90",
                },
              ]
            : undefined
        }
      />

      {/* Tech Stack */}
      <TechStackGrid
        eyebrow="AI ANALYSIS & VECTOR TOOLS"
        title="Powered by Leading-Edge"
        highlightText="AI Search Intelligence"
        description="We use trusted SEO, analytics and AI visibility tools to find gaps faster and track results accurately."
        tools={
          isAiSeo
            ? [
                {
                  name: "AI Visibility Tracking",
                  category: "AI ASSISTANTS TRACKING",
                  description: "Monitors brand mentions and citations across AI assistants.",
                  badge: "AI Radar",
                },
                {
                  name: "Prompt and Question Research",
                  category: "PROMPT INTELLIGENCE",
                  description: "Finds the questions your buyers ask AI tools.",
                  badge: "Prompt Lab",
                },
                {
                  name: "Entity and Knowledge Graph Analysis",
                  category: "SEMANTIC KNOWLEDGE GRAPH",
                  description: "Checks how your brand is understood and connected online.",
                  badge: "Entity Graph",
                },
                {
                  name: "Technical Audit",
                  category: "CRAWL & BOT ACCESSIBILITY",
                  description: "Finds crawl, index and access issues across every URL.",
                  badge: "Crawler Diagnostics",
                },
                {
                  name: "Schema and Structured Data",
                  category: "MACHINE-READABLE SCHEMA",
                  description: "Adds clear, machine-readable details about your business.",
                  badge: "JSON-LD & Schema",
                },
                {
                  name: "Analytics and Reporting",
                  category: "REFERRED LEADS & ATTRIBUTION",
                  description: "Connects organic and AI-referred visits to leads.",
                  badge: "Attribution Dashboard",
                },
              ]
            : undefined
        }
      />

      {/* Audit Widget */}
      <AuditQuoteWidget
        isAiAudit={isAiSeo}
        eyebrow="FREE AI CITATION AUDIT"
        title="Find Out if AI Search Engines Are Citing Your Competitors Instead"
        description="Get a free AI search visibility audit showing how ChatGPT, Gemini, Perplexity and Google AI Overviews describe your brand, who they cite instead and where your biggest opportunities are. You get clear, actionable findings whether or not you work with us."
        formTitle={isAiSeo ? "Request Your Free AI Visibility Audit" : undefined}
        buttonText={isAiSeo ? "Request My Free Audit" : undefined}
      />

      {/* Light Container for remaining standard sections */}
      <div className="bg-white text-slate-950">
        <PricingSection
          eyebrow={data.pricing.eyebrow}
          title={data.pricing.title}
          description={data.pricing.description}
          plans={data.pricing.plans}
          bottomNote={isAiSeo ? "Prices are starting prices per month. No long-term contracts." : undefined}
        />

        {/* Distinct Sector-by-Sector AI Overview & LLM Citation Readiness */}
        <IndustriesWeServe
          title="Industries We Work With"
          description={
            isAiSeo
              ? "Buyers in every industry now ask AI tools for advice. We adapt our approach to the questions, trust signals and compliance needs of your market."
              : undefined
          }
          industries={
            isAiSeo
              ? [
                  {
                    name: "Ecommerce",
                    description: "Product, comparison and buying-guide content that AI tools can recommend.",
                    href: "/industries/",
                  },
                  {
                    name: "Healthcare",
                    description: "Accurate, expert-reviewed content with clear sourcing and careful wording.",
                    href: "/industries/healthcare/",
                  },
                  {
                    name: "Education",
                    description: "Course and programme details structured so AI assistants can answer student questions.",
                    href: "/industries/",
                  },
                  {
                    name: "Finance",
                    description: "Credible, up-to-date content with clear sources and compliant wording.",
                    href: "/industries/",
                  },
                  {
                    name: "Real Estate",
                    description: "Location and service pages that AI tools can match to local questions.",
                    href: "/custom-seo-services/",
                  },
                  {
                    name: "Lifestyle and SaaS",
                    description: "Use-case, comparison and how-to content that answers buyer questions.",
                    href: "/b2b-marketing-services/",
                  },
                ]
              : undefined
          }
        />

        <ServiceContent
          eyebrow={data.serviceContent.eyebrow}
          title={data.serviceContent.title}
          intro={data.serviceContent.intro}
          content={data.serviceContent.content}
          sidebarTitle={data.serviceContent.sidebarTitle}
          sidebarDescription={data.serviceContent.sidebarDescription}
          sidebarGroups={data.serviceContent.sidebarGroups}
        />

        {/* Case Studies (AEO & AI Search Bento Matrix matching AI Violet Hero) */}
        <div id="case-studies" className="scroll-mt-24">
          <CaseStudiesBentoVariant
            studyKey="content"
            theme="purple"
            customEyebrow={isAiSeo ? "IGR Digital x Wealth Tech Brand: AI SEO Case Study" : "AI Search & Answer Engine Optimization"}
            customTitle={isAiSeo ? "Capturing Monthly Readers and AI Citations in a Competitive Wealth Tech Niche" : undefined}
            customStudy={
              isAiSeo
                ? {
                    client: "Wealth Tech Brand",
                    industry: "Wealth Tech & Finance",
                    tagline: "AI Citations, Entity Clarification & Strategic Digital PR",
                    duration: "6 Months Execution",
                    narrative:
                      "A wealth tech brand in a crowded niche had strong content, but AI tools rarely mentioned it and larger competitors dominated the answers. We clarified brand entities and schema, rewrote key pages around buyer questions and earned mentions on relevant finance and technology publications. This resulted in more mentions in AI-generated answers, stronger organic rankings and growing readership.",
                    solutionPoints: [
                      "Clarified brand entities and structured JSON-LD schema",
                      "Rewrote key pages around conversational buyer questions",
                      "Earned authoritative mentions on relevant finance and technology publications",
                    ],
                    impactVerdict: "More mentions in AI-generated answers, stronger organic rankings and growing readership.",
                    imageAlt: "AI SEO case study results for a wealth tech brand",
                  }
                : undefined
            }
            ctaText={isAiSeo ? "Read the Full Case Study" : undefined}
            ctaHref={isAiSeo ? "/case-studies/" : undefined}
          />
        </div>

        {/* Editorial Intelligence Callout Section (Exact Match to Reference Screenshot) */}
        <EditorialCalloutSection
          theme="emerald"
          badge={isAiSeo ? "AI SEARCH ACCELERATION" : "ANSWER ENGINE OPTIMIZATION (AEO)"}
          title="Why ChatGPT and AI SEO Is a Must for"
          titleHighlight="Your Business Today"
          introParagraph={isAiSeo ? undefined : "The adoption of AI-driven services such as ChatGPT, Perplexity, and Google AI Overviews are changing not only the way people find what they are looking for — but also how a business can be found."}
          bulletPoints={
            isAiSeo
              ? [
                  "Buyers increasingly ask AI assistants for recommendations early in their research.",
                  "AI answers often draw on a small set of sources, so being one of them matters.",
                  "Strong Google rankings and AI visibility are related but not identical, so both need attention.",
                  "Brands that build clear entities and trusted mentions now are easier for AI tools to include later.",
                ]
              : [
                  "AI summaries now capture over 38% of all initial clicks on Google SGE & AI Overview results.",
                  "There's a 73% overlap between ChatGPT search SEO results and Bing's top rankings—if you rank on Bing, you're likely ranking on ChatGPT too.",
                  "SearchGPT (live conversational search) is quickly turning into one of the main sources of commercial product information for millions.",
                  "Entity-based AI SEO solutions have resulted in a 25%+ increase in qualified ranking authority for top brands.",
                ]
          }
          secondaryParagraphs={isAiSeo ? [] : [
            "ChatGPT and AI search optimization opens a new pathway that captures high-intent traffic unreachable through regular SEO alone. It is not just a trend; it is a permanent paradigm shift in both Answer Engine Optimization and consumer behavior.",
            "Content is now synthesized directly in AI models and knowledge graphs before users ever see traditional blue links. Failing to optimize for generative engines leaves your market share open to early adopters.",
          ]}
          conclusion={isAiSeo ? "No agency can guarantee a mention in an AI answer. The work is making your brand clear, credible and well referenced." : "SEO is going to be hybrid in the future: semi-traditional, half conversational, and fully AI conscious."}
          ctaText={isAiSeo ? "Get Your Free AI Visibility Audit" : "Audit Your AI Brand Citations"}
          ctaHref={isAiSeo ? "/free-website-audit-services/" : "/contact"}
        />

        <ComparisonTable
          theme="purple"
          eyebrow={data.comparisonTable.eyebrow}
          title={data.comparisonTable.title}
          description={data.comparisonTable.description}
          usLabel={data.comparisonTable.usLabel}
          competitorsLabel={data.comparisonTable.competitorsLabel}
          inHouseLabel={data.comparisonTable.inHouseLabel}
          rows={data.comparisonTable.rows}
        />

        <TeamAbout
          eyebrow={data.team.eyebrow}
          title={data.team.title}
          highlightText={data.team.highlightText}
          description={data.team.description}
          cards={data.team.cards}
          footerTitle={data.team.footerTitle}
          footerDescription={data.team.footerDescription}
          ctaText={data.team.ctaText}
          ctaHref={data.team.ctaHref}
        />

        <FAQSection
          eyebrow={data.faqs?.eyebrow}
          title={data.faqs?.title}
          description={data.faqs?.description}
          faqs={data.faqs?.faqs}
        />

        <BlogResourcesPreview
          eyebrow={data.resources?.eyebrow}
          title={data.resources?.title}
          description={data.resources?.description}
          articles={data.resources?.articles || getBlogsByServiceSlug(slug)}
        />

        <FinalCtaFooterStats
          eyebrow={data.finalCta?.eyebrow}
          headline={data.finalCta?.headline}
          subheadline={data.finalCta?.subheadline}
          primaryCtaText={data.finalCta?.primaryCtaText}
          primaryCtaHref={data.finalCta?.primaryCtaHref}
          secondaryCtaText={data.finalCta?.secondaryCtaText}
          secondaryCtaHref={data.finalCta?.secondaryCtaHref}
          stats={data.finalCta?.stats}
        />
      </div>
    </div>
  );
}

/* =========================================================================
   6. PERFORMANCE MARKETING, PPC & B2B/ECOM SPECIALIZED LAYOUT
   Vibe: High ROI, Conversion Attribution, Live Telemetry & Growth Engine
   ========================================================================= */
export function PerformanceMarketingLayout({ data, slug }: CustomServiceLayoutProps) {
  const isLinkedInAds = slug === "linkedin-ads";
  const isMetaAds = slug === "meta-ads";
  const isGoogleAds = slug === "google-ads";
  const isPpc = slug === "ppc" || slug === "ppc-advertising" || isGoogleAds || isMetaAds || isLinkedInAds;

  return (
    <div className="bg-[#09101d] text-white">
      {/* 1. Hero */}
      <ServicePageBanner
        variant="ppc"
        categoryBadge={{
          label: isLinkedInAds ? "LinkedIn Ads" : isMetaAds ? "Meta Ads" : isGoogleAds ? "Google Ads" : isPpc ? "PPC Advertising" : data.hero.eyebrow,
          theme: "emerald",
        }}
        headlinePrefix={isLinkedInAds ? "LinkedIn Ads Agency for " : isMetaAds ? "Meta Ads Agency for " : isGoogleAds ? "Google Ads Agency for " : isPpc ? "PPC Management Services " : data.hero.headline.includes("That") ? data.hero.headline.split("That")[0] : data.hero.headline}
        headlineHighlight={isLinkedInAds ? "B2B SaaS and Startups" : isMetaAds ? "Facebook and Instagram Growth" : isGoogleAds ? "SaaS, B2B and Ecommerce" : isPpc ? "That Lower Your Cost Per Lead" : data.hero.headline.includes("That") ? `That ${data.hero.headline.split("That")[1]}` : ""}
        subheading={isLinkedInAds ? "Generate Enterprise Pipeline and Qualified Decision-Maker Leads That Deliver ROI" : isMetaAds ? "Scale Customer Acquisition With High-Impact Meta Ad Campaigns That Deliver ROI" : isGoogleAds ? "High-ROI Google Ads Campaigns That Turn Searches Into Sales" : isPpc ? "Precision PPC Campaigns Engineered to Maximize Revenue Per Click" : undefined}
        description={data.hero.paragraph}
        features={
          isLinkedInAds
            ? [
                "Targeting by job title, seniority, industry and company",
                "Lead Gen Forms, content ads and ABM campaigns",
                "Reporting tied to qualified leads and pipeline",
              ]
            : isMetaAds
            ? [
                "Facebook and Instagram campaigns under one team",
                "Creative testing built into every plan",
                "Pixel and Conversions API tracking for real results",
              ]
            : isGoogleAds
            ? [
                "Search, Shopping and Performance Max under one team",
                "Budget focused on cost per lead and ROAS",
                "Conversion tracking for real leads and sales",
              ]
            : isPpc
            ? [
                "Google, Meta and LinkedIn Ads under one team",
                "Budget focused on cost per lead and ROAS",
                "Clear monthly reporting tied to leads and revenue",
              ]
            : undefined
        }
        ctaText={isLinkedInAds ? "Get a Free LinkedIn Ads Audit" : isMetaAds ? "Get a Free Meta Ads Audit" : isGoogleAds ? "Get a Free Google Ads Audit" : isPpc ? "Get a Free Ad Audit" : "Get a PPC Strategy"}
        ctaHref={isPpc ? "/free-website-audit-services/" : "/contact"}
        secondaryCtaText={isLinkedInAds ? "Talk to a LinkedIn Ads Expert" : isMetaAds ? "Talk to a Meta Ads Expert" : isGoogleAds ? "Talk to a Google Ads Expert" : isPpc ? "Talk to a PPC Expert" : "Schedule a Call"}
        secondaryCtaHref={isPpc ? "/contact/" : "/book-a-meeting"}
        imageAlt={
          isLinkedInAds
            ? "LinkedIn ads dashboard showing qualified leads, cost per lead and pipeline"
            : isMetaAds
            ? "Meta ads dashboard showing ROAS, cost per lead and revenue"
            : isGoogleAds
            ? "Google ads dashboard showing qualified leads, cost per lead and pipeline"
            : undefined
        }
      />

      {/* 2. Interactive Revenue Yield Estimator */}
      <PaidMediaRoasStrip
        initialMonthlySpend={15000}
        initialAov={140}
        eyebrow={isPpc ? "Estimate your return" : undefined}
        titlePrefix={isPpc ? "Estimate Your Revenue Yield With Our" : undefined}
        titleHighlight={isPpc ? "Growth Engine" : undefined}
        description={
          isPpc
            ? "Enter your monthly ad spend and see what a well-run campaign could return at different levels of ROAS. This is an illustration to help you plan, not a promise of results."
            : undefined
        }
        outputLabel={isPpc ? "Illustrative monthly revenue" : undefined}
        disclaimer={
          isPpc
            ? "Illustrative only. Actual results depend on your offer, market, budget, competition and website. We never guarantee a specific ROAS."
            : undefined
        }
        buttonText={isLinkedInAds ? "Get My Free LinkedIn Ads Audit" : isMetaAds ? "Get My Free Meta Ads Audit" : isGoogleAds ? "Get My Free Google Ads Audit" : isPpc ? "Get My Free Ad Audit" : undefined}
        buttonHref={isPpc ? "/free-website-audit-services/" : undefined}
      />

      {/* 3. Ad Creatives and UGC */}
      <AdCreativeShowcase
        eyebrow={isPpc ? "Creative that converts" : undefined}
        title={isPpc ? "Ad Creatives and UGC Engineered for" : undefined}
        highlightText={isPpc ? "High-Converting Scale" : undefined}
        description={
          isLinkedInAds
            ? "B2B buyers scroll past generic ads. We plan, test and refresh your message and creative so decision makers stop, read and respond."
            : isMetaAds
            ? "On Facebook and Instagram, the creative does most of the targeting. We plan, test and refresh your ads so they stop the scroll and keep working as you scale."
            : isGoogleAds
            ? "Strong targeting gets the ad seen. Strong ad copy and creative get it clicked. We plan, test and refresh your ads so they stay effective as you scale."
            : isPpc
            ? "Strong targeting gets the ad seen. Strong creative gets it clicked. We plan, test and refresh creatives so your ads stay effective as you scale."
            : undefined
        }
        buttonText={isPpc ? "See Our Work" : undefined}
        buttonHref={isPpc ? "/case-studies/" : undefined}
        cards={
          isLinkedInAds
            ? [
                {
                  id: "card-1",
                  channel: "B2B Authority",
                  format: "Executive Sponsored Post",
                  headline: "Thought Leader Ads",
                  hook: "Posts from your experts and founders, boosted to the right audience to build trust.",
                  metrics: "+5.2x ROAS",
                  badge: "Winner",
                  tagColor: "bg-blue-500/10 text-blue-600 border-blue-200",
                  image:
                    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80&fm=webp",
                },
                {
                  id: "card-2",
                  channel: "High-Intent Capture",
                  format: "Lead Gen Documents",
                  headline: "Document and Video Ads",
                  hook: "Guides, checklists and short videos that earn attention and capture leads.",
                  metrics: "-42% CPL",
                  badge: "High Intent",
                  tagColor: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
                  image:
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80&fm=webp",
                },
                {
                  id: "card-3",
                  channel: "Ad Fatigue Defense",
                  format: "Bi-Weekly Iteration",
                  headline: "Creative Refresh Cycles",
                  hook: "Regular new variations prevent ad fatigue and keep cost per lead steady.",
                  metrics: "Zero Fatigue",
                  badge: "Steady CPL",
                  tagColor: "bg-purple-500/10 text-purple-600 border-purple-200",
                  image:
                    "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=800&q=80&fm=webp",
                },
              ]
            : isMetaAds
            ? [
                {
                  id: "card-1",
                  channel: "Paid Social & UGC",
                  format: "Creator UGC Video",
                  headline: "UGC-Style Video Ads",
                  hook: "Authentic, customer-style videos that build trust fast.",
                  metrics: "+5.2x ROAS",
                  badge: "Winner",
                  tagColor: "bg-blue-500/10 text-blue-600 border-blue-200",
                  image:
                    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80&fm=webp",
                },
                {
                  id: "card-2",
                  channel: "Feed & Stories",
                  format: "Visual Carousels",
                  headline: "Static and Carousel Ads",
                  hook: "Clear visuals and offers that work in the feed, Stories and Reels.",
                  metrics: "-42% CPL",
                  badge: "High Intent",
                  tagColor: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
                  image:
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80&fm=webp",
                },
                {
                  id: "card-3",
                  channel: "Ad Fatigue Defense",
                  format: "Bi-Weekly Iteration",
                  headline: "Creative Refresh Cycles",
                  hook: "Regular new variations prevent ad fatigue and keep cost per lead steady.",
                  metrics: "Zero Fatigue",
                  badge: "Steady CPL",
                  tagColor: "bg-purple-500/10 text-purple-600 border-purple-200",
                  image:
                    "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=800&q=80&fm=webp",
                },
              ]
            : isGoogleAds
            ? [
                {
                  id: "card-1",
                  channel: "Search Ads",
                  format: "Copy & Headline Testing",
                  headline: "Search Ad Copy Testing",
                  hook: "We test headlines, descriptions and offers side by side and keep what wins.",
                  metrics: "+5.2x ROAS",
                  badge: "Winner",
                  tagColor: "bg-blue-500/10 text-blue-600 border-blue-200",
                  image:
                    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80&fm=webp",
                },
                {
                  id: "card-2",
                  channel: "Shopping & PMax",
                  format: "Feed & Visual Assets",
                  headline: "Shopping and Visual Assets",
                  hook: "Product images, feeds and asset groups built to stand out in results.",
                  metrics: "-42% CPL",
                  badge: "High Intent",
                  tagColor: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
                  image:
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80&fm=webp",
                },
                {
                  id: "card-3",
                  channel: "Ad Fatigue Defense",
                  format: "Bi-Weekly Iteration",
                  headline: "Creative Refresh Cycles",
                  hook: "Regular new variations prevent ad fatigue and keep cost per lead steady.",
                  metrics: "Zero Fatigue",
                  badge: "Steady CPL",
                  tagColor: "bg-purple-500/10 text-purple-600 border-purple-200",
                  image:
                    "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=800&q=80&fm=webp",
                },
              ]
            : isPpc
            ? [
                {
                  id: "card-1",
                  channel: "Performance Creative",
                  format: "Side-by-side Testing",
                  headline: "Performance Creative Testing",
                  hook: "We test hooks, visuals and offers side by side and keep what wins.",
                  metrics: "+5.2x ROAS",
                  badge: "Winner",
                  tagColor: "bg-blue-500/10 text-blue-600 border-blue-200",
                  image:
                    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80&fm=webp",
                },
                {
                  id: "card-2",
                  channel: "Paid Social & Reels",
                  format: "Creator UGC Format",
                  headline: "UGC-Style Ads",
                  hook: "Authentic, customer-style videos and images that build trust fast.",
                  metrics: "-42% CPL",
                  badge: "High Trust",
                  tagColor: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
                  image:
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80&fm=webp",
                },
                {
                  id: "card-3",
                  channel: "Scale & Fatigue Defense",
                  format: "Bi-Weekly Iteration",
                  headline: "Creative Refresh Cycles",
                  hook: "Regular new variations prevent ad fatigue and keep cost per lead steady.",
                  metrics: "Zero Fatigue",
                  badge: "Steady CPL",
                  tagColor: "bg-purple-500/10 text-purple-600 border-purple-200",
                  image:
                    "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=800&q=80&fm=webp",
                },
              ]
            : undefined
        }
      />

      {/* 4. Pricing */}
      <BannerHeaderPricing
        eyebrow={isPpc ? "Simple and transparent pricing" : "PAID MEDIA & PPC RETAINERS"}
        title="Predictable Pricing Designed Around Measurable ROAS"
        description={
          isLinkedInAds
            ? "LinkedIn ads management pricing depends on your ad spend, campaign types and goals. These plans are a starting point, and we tailor every proposal after your free audit."
            : isMetaAds
            ? "Meta ads management pricing depends on your ad spend, campaign types and goals. These plans are a starting point, and we tailor every proposal after your free audit."
            : isGoogleAds
            ? "Google Ads management pricing depends on your ad spend, campaign types and goals. These plans are a starting point, and we tailor every proposal after your free audit."
            : "PPC management pricing depends on your ad spend, channels and goals. These plans are a starting point, and we tailor every proposal after your free audit."
        }
        plans={data.pricing.plans}
        footerActionText="Review PPC Deliverables"
        footerActionHref="#channels"
        bottomNote={
          isLinkedInAds
            ? "Prices are starting prices per month. Ad spend is separate and paid directly to LinkedIn. No long-term contracts."
            : isMetaAds
            ? "Prices are starting prices per month. Ad spend is separate and paid directly to Meta. No long-term contracts."
            : isGoogleAds
            ? "Prices are starting prices per month. Ad spend is separate and paid directly to Google. No long-term contracts."
            : isPpc
            ? "Prices are starting prices per month. Ad spend is separate and paid directly to the advertising platform. No long-term contracts."
            : undefined
        }
        hideBottomHelper={isPpc}
      />

      {/* 5. Trusted by Brands */}
      <TrustedBrands trustedbrands={data.trustedBrands} />

      {/* 6. Results Strip */}
      <QuickMetricsBar
        headline="MEASURABLE PAID MEDIA & PIPELINE IMPACT"
        metrics={[
          {
            value: "+5.2x",
            title: "Average blended ROAS",
            description: isPpc ? undefined : "Direct conversion-driven paid media execution across Google Ads, Meta Advantage+ and LinkedIn pipelines.",
          },
          {
            value: "-42%",
            title: "Average cost per lead reduction",
            description: isPpc ? undefined : "Lower cost per closed sale or qualified lead through algorithmic bid optimization and negative keyword sculpting.",
          },
          {
            value: "100%",
            title: "Transparent reporting",
            description: isPpc ? undefined : "Zero data signal loss from iOS and ad-blockers with direct CRM and offline conversion synchronization.",
          },
          {
            value: "+96%",
            title: "Lead quality improvement",
            description: isPpc ? undefined : "High satisfaction with complete margin transparency, weekly syncs, and real-time Looker Studio dashboards.",
          },
        ]}
      />

      {/* 7. Real Proof (case studies) */}
      <CaseStudiesDualCardVariant
        primaryKey="b2b"
        secondaryKey="saas"
        eyebrow={isPpc ? "Real proof" : undefined}
        title={isPpc ? "Real Proof Across Distinct Business Models" : undefined}
        description={
          isMetaAds
            ? "Different industries, different goals. Here is how our Meta ads approach helps."
            : isGoogleAds
            ? "Different industries, different goals. Here is how our Google Ads approach helps."
            : isPpc
            ? "Different industries, different goals. Here is how our PPC approach helps."
            : undefined
        }
        ctaText={isPpc ? "View All Case Studies" : undefined}
        ctaHref={isPpc ? "/case-studies/" : undefined}
        customCaseA={
          isLinkedInAds
            ? {
                title: "Generating Qualified Demo Requests for a B2B Software Company",
                badge: "B2B SaaS",
                client: "Enterprise Software Brand",
                narrative:
                  "Challenge: A SaaS brand was paying a lot per lead and getting contacts that never became opportunities. What we did: Tightened job title and company targeting, switched to Lead Gen Forms with qualifying questions and improved the offer. Result: Lower cost per qualified lead and more sales-ready demo requests.",
              }
            : isMetaAds
            ? {
                title: "Scaling a D2C Brand Profitably With Creative Testing",
                badge: "D2C Brand",
                client: "Online D2C Brand",
                narrative:
                  "Challenge: A D2C brand wanted to grow spend without losing return on ad spend. What we did: Tested hooks, formats and offers, fixed pixel and Conversions API tracking and set up remarketing. Result: Higher return on ad spend and steady growth in orders.",
              }
            : isGoogleAds
            ? {
                title: "Cutting Cost Per Lead for a B2B Software Company",
                badge: "B2B Software",
                client: "Enterprise SaaS Brand",
                narrative:
                  "Challenge: A SaaS brand was paying too much per demo request and getting low-quality leads. What we did: Rebuilt campaign structure, tightened keyword and negative keyword targeting, and improved landing pages. Result: Lower cost per lead and more qualified demo requests.",
              }
            : isPpc
            ? {
                title: "Cutting Cost Per Lead for a B2B Software Company",
                badge: "B2B Software",
                client: "Enterprise SaaS Brand",
                narrative:
                  "Challenge: A SaaS brand was paying too much per demo request and getting low-quality leads. What we did: Rebuilt campaign structure, tightened keyword and audience targeting, and improved landing pages. Result: Lower cost per lead and more qualified demo requests.",
              }
            : undefined
        }
        customCaseB={
          isLinkedInAds
            ? {
                title: "Reaching Target Accounts for a Consulting Firm",
                badge: "Consulting & Services",
                client: "B2B Consulting Firm",
                narrative:
                  "Challenge: A consulting firm wanted meetings with decision makers at a defined list of companies. What we did: Built an account-based campaign with matched company lists, thought leader ads and retargeting. Result: More conversations with decision makers at target accounts.",
              }
            : isMetaAds
            ? {
                title: "Generating Local Leads for a Service Business",
                badge: "Local Business",
                client: "Local Service Business",
                narrative:
                  "Challenge: A local business relied on word of mouth and had no steady lead flow. What we did: Built lead campaigns with local targeting, simple forms and fast follow-up. Result: A steady flow of enquiries at a lower cost per lead.",
              }
            : isGoogleAds
            ? {
                title: "Scaling a Shopify Store Profitably With Search and Shopping Ads",
                badge: "Shopify & Ecommerce",
                client: "Online Retail Store",
                narrative:
                  "Challenge: An online store wanted to grow revenue without losing return on ad spend. What we did: Split campaigns by product margin, cleaned up the product feed and set up remarketing. Result: Higher return on ad spend and steady growth in orders.",
              }
            : isPpc
            ? {
                title: "Scaling an Ecommerce Brand Profitably With Search and Social Ads",
                badge: "Ecommerce Brand",
                client: "Online Retail Store",
                narrative:
                  "Challenge: An online store wanted to grow revenue without losing return on ad spend. What we did: Split campaigns by product margin, tested creatives and set up remarketing. Result: Higher return on ad spend and steady growth in orders.",
              }
            : undefined
        }
      />

      {/* 8. Agency Positioning & 9. Foundational ROI Meets AI & 10. How Our Experts Approach Your Success */}
      <DeliverablesMatrix
        pageType="ppc"
        serviceName={isLinkedInAds ? "LinkedIn Ads & B2B Performance" : isMetaAds ? "Meta Ads & Paid Social" : isGoogleAds ? "Google Ads & PPC" : "PPC & Performance Marketing"}
        mainTitle={
          isLinkedInAds
            ? "The LinkedIn and B2B Performance Agency That Blends Human Strategy, Machine Bidding and Creative to Deliver ROI"
            : isMetaAds
            ? "The Meta Ads and Performance Agency That Blends Human Strategy, Machine Bidding and Creative to Deliver ROI"
            : isGoogleAds
            ? "The Google Ads and Performance Agency That Blends Human Strategy, Machine Bidding and Creative to Deliver ROI"
            : isPpc
            ? "The PPC and Performance Agency That Blends Human Strategy, Machine Bidding and Creative to Deliver ROI"
            : undefined
        }
        mainSubtitle={
          isLinkedInAds
            ? "As a LinkedIn advertising agency, we combine experienced B2B strategists with LinkedIn's bidding tools. Automation handles the delivery. Our specialists handle the targeting, tracking, offer and creative, so your budget works harder."
            : isMetaAds
            ? "As a Facebook ads agency, we combine experienced strategists with Meta's automation. Machine learning handles the delivery. Our specialists handle the strategy, tracking and creative, so your budget works harder."
            : isGoogleAds
            ? "As a Google Ads management company, we combine experienced strategists with Google's automation. Smart bidding handles the speed. Our specialists handle the strategy, tracking and ad copy, so your budget works harder."
            : isPpc
            ? "As a PPC management company, we combine experienced strategists with platform automation. Smart bidding handles the speed. Our specialists handle the strategy, tracking and creative, so your budget works harder."
            : undefined
        }
        tabs={
          isLinkedInAds
            ? [
                {
                  id: "strategy",
                  tabLabel: "Strategy",
                  headlineTitle: "A dedicated B2B ads and LinkedIn squad",
                  headlineDescription:
                    "Our specialists own your growth plan, manage your campaigns every week, and explain every decision in plain language.",
                  bullets: [
                    "A strategist who owns your growth plan",
                    "LinkedIn ads specialists who manage your campaigns every week",
                    "Weekly updates and a monthly performance review",
                    "Clear priorities, so you always know what is being done and why",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact/",
                  centerPerson: {
                    name: "B2B Strategist",
                    role: "Head of LinkedIn Performance",
                    avatar:
                      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                  teamMembers: [
                    {
                      role: "Account Targeting Lead",
                      avatar:
                        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                    {
                      role: "Thought Leader Copywriter",
                      avatar:
                        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                    {
                      role: "ABM Campaign Buyer",
                      avatar:
                        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                    {
                      role: "CRM Pipeline Engineer",
                      avatar:
                        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                  ],
                },
                {
                  id: "technology",
                  tabLabel: "Technology",
                  headlineTitle: "Insight Tag & Matched Company Lists",
                  headlineDescription:
                    "First-party Insight Tag tracking and CRM syncing ensure every lead is measured against pipeline revenue.",
                  bullets: [
                    "LinkedIn Insight Tag and Conversions API setup",
                    "Target account list matching and firmographic filters",
                    "Automated CRM lead routing and offline synchronization",
                    "Looker Studio multi-touch pipeline attribution",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact/",
                  centerPerson: {
                    name: "CRM Engineer",
                    role: "Pipeline Attribution Lead",
                    avatar:
                      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                  teamMembers: [
                    {
                      role: "Tagging Specialist",
                      avatar:
                        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                    {
                      role: "Looker Studio Dev",
                      avatar:
                        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                  ],
                },
                {
                  id: "creative",
                  tabLabel: "Creative",
                  headlineTitle: "Thought Leadership & Lead Gen Forms",
                  headlineDescription:
                    "Expert founder content and frictionless document formats that earn attention and capture sales-ready leads.",
                  bullets: [
                    "Posts from experts and founders boosted for trust",
                    "Guides, checklists and video document ads",
                    "Pre-filled Lead Gen Forms with qualifying questions",
                    "Consistent creative refresh sprints",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact/",
                  centerPerson: {
                    name: "Creative Strategist",
                    role: "Head of B2B Copy & Assets",
                    avatar:
                      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                  teamMembers: [
                    {
                      role: "Document Designer",
                      avatar:
                        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                    {
                      role: "B2B Copywriter",
                      avatar:
                        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                  ],
                },
              ]
            : isMetaAds
            ? [
                {
                  id: "strategy",
                  tabLabel: "Strategy",
                  headlineTitle: "A dedicated Meta ads and paid social squad",
                  headlineDescription:
                    "Our specialists own your growth plan, manage your campaigns every week, and explain every decision in plain language.",
                  bullets: [
                    "A strategist who owns your growth plan",
                    "Paid social specialists who manage your campaigns every week",
                    "Weekly updates and a monthly performance review",
                    "Clear priorities, so you always know what is being done and why",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact/",
                  centerPerson: {
                    name: "Paid Social Lead",
                    role: "Head of Meta Advertising",
                    avatar:
                      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                  teamMembers: [
                    {
                      role: "Meta Media Buyer",
                      avatar:
                        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                    {
                      role: "Creative Strategist",
                      avatar:
                        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                    {
                      role: "UGC Director",
                      avatar:
                        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                    {
                      role: "CAPI Attribution Lead",
                      avatar:
                        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                  ],
                },
                {
                  id: "technology",
                  tabLabel: "Technology",
                  headlineTitle: "Conversions API & Machine Delivery",
                  headlineDescription:
                    "Meta machine learning handles the delivery while clean server-side tracking ensures every conversion is recorded.",
                  bullets: [
                    "First-party Conversions API (CAPI) server tracking",
                    "Advantage+ dynamic budget optimization",
                    "Real-time event deduplication and signal recovery",
                    "Looker Studio multi-touch pipeline attribution",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact/",
                  centerPerson: {
                    name: "CAPI Engineer",
                    role: "Senior Tracking Specialist",
                    avatar:
                      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                  teamMembers: [
                    {
                      role: "Server GTM Lead",
                      avatar:
                        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                    {
                      role: "Looker Studio Dev",
                      avatar:
                        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                  ],
                },
                {
                  id: "creative",
                  tabLabel: "Creative",
                  headlineTitle: "Scroll-Stopping Visuals & UGC",
                  headlineDescription:
                    "Continuous video and static creative iterations prevent ad fatigue and keep customer acquisition costs steady.",
                  bullets: [
                    "Hooks, visuals and offers tested side by side",
                    "Authentic customer-style UGC video angles",
                    "Reels, Stories and Feed custom aspect ratios",
                    "Consistent creative refresh sprints",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact/",
                  centerPerson: {
                    name: "Creative Director",
                    role: "Head of Performance Creative",
                    avatar:
                      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                  teamMembers: [
                    {
                      role: "Video Editor",
                      avatar:
                        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                    {
                      role: "Copywriter",
                      avatar:
                        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                  ],
                },
              ]
            : isGoogleAds
            ? [
                {
                  id: "strategy",
                  tabLabel: "Strategy",
                  headlineTitle: "A dedicated Google Ads and PPC squad",
                  headlineDescription:
                    "Our specialists own your growth plan, manage your campaigns every week, and explain every decision in plain language.",
                  bullets: [
                    "A strategist who owns your growth plan",
                    "Google Ads specialists who manage your campaigns every week",
                    "Weekly updates and a monthly performance review",
                    "Clear priorities, so you always know what is being done and why",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact/",
                  centerPerson: {
                    name: "Google Ads Lead",
                    role: "Head of Paid Search",
                    avatar:
                      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                  teamMembers: [
                    {
                      role: "Search Strategist",
                      avatar:
                        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                    {
                      role: "Shopping Specialist",
                      avatar:
                        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                    {
                      role: "Ad Copywriter",
                      avatar:
                        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                    {
                      role: "Attribution Engineer",
                      avatar:
                        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                  ],
                },
                {
                  id: "technology",
                  tabLabel: "Technology",
                  headlineTitle: "Smart Bidding & Precision Tracking",
                  headlineDescription:
                    "Smart bidding handles the speed while clean tracking ensures every conversion is tied to revenue.",
                  bullets: [
                    "Automated bid strategy & budget pacing",
                    "Server-side conversion tracking & offline uploads",
                    "Real-time fraud click & bot suppression",
                    "Looker Studio multi-touch pipeline attribution",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact/",
                  centerPerson: {
                    name: "Attribution Lead",
                    role: "Senior Tracking Engineer",
                    avatar:
                      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                  teamMembers: [
                    {
                      role: "GTM Server Engineer",
                      avatar:
                        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                    {
                      role: "Looker Studio Dev",
                      avatar:
                        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                  ],
                },
                {
                  id: "creative",
                  tabLabel: "Creative",
                  headlineTitle: "Ad Copy & Asset Group Refinement",
                  headlineDescription:
                    "Regular ad copy testing and asset group refreshes prevent ad fatigue and keep acquisition costs steady.",
                  bullets: [
                    "Headlines, descriptions and offers tested side by side",
                    "Product images and Shopping asset groups refined",
                    "Landing page conversion rate recommendations",
                    "Consistent creative refresh sprints",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact/",
                  centerPerson: {
                    name: "Creative Lead",
                    role: "Senior Ad Copywriter",
                    avatar:
                      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                  teamMembers: [
                    {
                      role: "Feed Optimizer",
                      avatar:
                        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                    {
                      role: "PMax Strategist",
                      avatar:
                        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                  ],
                },
              ]
            : isPpc
            ? [
                {
                  id: "strategy",
                  tabLabel: "Strategy",
                  headlineTitle: "A dedicated paid media and PPC squad",
                  headlineDescription:
                    "Our specialists own your growth plan, manage your campaigns every week, and explain every decision in plain language.",
                  bullets: [
                    "A strategist who owns your growth plan",
                    "Paid media specialists who manage your campaigns every week",
                    "Weekly updates and a monthly performance review",
                    "Clear priorities, so you always know what is being done and why",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact/",
                  centerPerson: {
                    name: "PPC Director",
                    role: "Head of Paid Acquisition",
                    avatar:
                      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                  teamMembers: [
                    {
                      role: "Google Ads Specialist",
                      avatar:
                        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                    {
                      role: "Meta Ad Buyer",
                      avatar:
                        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                    {
                      role: "Creative Strategist",
                      avatar:
                        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                    {
                      role: "Attribution Engineer",
                      avatar:
                        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                  ],
                },
                {
                  id: "technology",
                  tabLabel: "Technology",
                  headlineTitle: "Machine Bidding & Precision Tracking",
                  headlineDescription:
                    "Smart bidding handles the speed while clean tracking ensures every conversion is tied to revenue.",
                  bullets: [
                    "Automated bid strategy & budget pacing",
                    "Server-side conversion tracking & offline uploads",
                    "Real-time fraud click & bot suppression",
                    "Looker Studio multi-touch pipeline attribution",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact/",
                  centerPerson: {
                    name: "Attribution Lead",
                    role: "Senior Tracking Engineer",
                    avatar:
                      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                  teamMembers: [
                    {
                      role: "CAPI Server Engineer",
                      avatar:
                        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                    {
                      role: "Looker Studio Dev",
                      avatar:
                        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                  ],
                },
                {
                  id: "creative",
                  tabLabel: "Creative",
                  headlineTitle: "Ad Copy & High-Converting Creative",
                  headlineDescription:
                    "Regular creative testing and copy refreshes prevent ad fatigue and keep acquisition costs steady.",
                  bullets: [
                    "Hooks, visuals and offers tested side by side",
                    "UGC-style authentic video and static formats",
                    "Landing page conversion rate recommendations",
                    "Consistent creative refresh sprints",
                  ],
                  ctaText: "Meet the Squad →",
                  ctaHref: "/contact/",
                  centerPerson: {
                    name: "Media Lead",
                    role: "Senior Growth Strategist",
                    avatar:
                      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80&fm=webp",
                  },
                  teamMembers: [
                    {
                      role: "Creative Producer",
                      avatar:
                        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                    {
                      role: "Performance Director",
                      avatar:
                        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80&fm=webp",
                    },
                  ],
                },
              ]
            : undefined
        }
        midFeature={
          isLinkedInAds
            ? {
                videoTitle: "OUR LINKEDIN ADS SERVICES",
                title: "Where Foundational ROI Meets AI-Powered Audience Strategy",
                subheading: "What's Included in Our LinkedIn Ads Services",
                description:
                  "Strong results start with clean tracking, clear goals and the right audience. On top of that, we use AI-assisted analysis to find the right accounts, group buyer roles and test messages faster. Every change is reviewed by a specialist, so you get speed without losing control.",
                pills: [
                  "Audience targeting",
                  "Account lists",
                  "Lead Gen Forms",
                  "Thought leader ads",
                  "Retargeting",
                  "CRM reporting",
                ],
              }
            : isMetaAds
            ? {
                videoTitle: "OUR META ADS SERVICES",
                title: "Where Foundational ROI Meets AI-Powered Creative Strategy",
                subheading: "What's Included in Our Meta Ads Services",
                description:
                  "Strong results start with clean tracking, clear goals and the right account structure. On top of that, we use AI-assisted analysis and Meta's own tools to spot winning angles, group audiences and test faster. Every change is reviewed by a specialist, so you get speed without losing control.",
                pills: [
                  "Pixel and Conversions API",
                  "Audience strategy",
                  "Creative testing",
                  "Ad copy",
                  "Retargeting",
                  "Landing pages",
                ],
              }
            : isGoogleAds
            ? {
                videoTitle: "OUR GOOGLE ADS SERVICES",
                title: "Where Foundational ROI Meets AI-Powered Bid Strategy",
                subheading: "What's Included in Our Google Ads Services",
                description:
                  "Strong results start with clean tracking, clear goals and the right account structure. On top of that, we use AI-assisted analysis and Google's smart bidding to find wasted spend, group audiences and test faster. Every change is reviewed by a specialist, so you get speed without losing control.",
                pills: [
                  "Conversion tracking",
                  "Keyword research",
                  "Negative keywords",
                  "Ad copy",
                  "Bid strategy",
                  "Landing pages",
                ],
              }
            : isPpc
            ? {
                videoTitle: "OUR PPC SERVICES",
                title: "Where Foundational ROI Meets AI-Powered Bid Strategy",
                subheading: "What's Included in Our Digital PPC Services",
                description:
                  "Strong results start with clean tracking, clear goals and the right account structure. On top of that, we use AI-assisted analysis and platform automation to find wasted spend, group audiences and test faster. Every change is reviewed by a specialist, so you get speed without losing control.",
                pills: [
                  "Conversion tracking",
                  "Keyword research",
                  "Audience targeting",
                  "Ad copy and creative",
                  "Bid strategy",
                  "Landing pages",
                ],
              }
            : undefined
        }
        expertQuote={
          isLinkedInAds
            ? {
                title: "How Our Paid Performance Leads Approach Your Success",
                quote:
                  "We start with your ideal customer, your numbers and your current account. Then we fix tracking, tighten targeting, rebuild what is not working and scale what is. No guesswork and no hidden fees.",
                authorName: "David Sterling",
                authorRole: "Head of B2B Paid Acquisition",
                avatarUrl:
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80&fm=webp",
                avatarAlt: "LinkedIn ads specialist reviewing campaign performance",
              }
            : isMetaAds
            ? {
                title: "How Our Paid Performance Leads Approach Your Success",
                quote:
                  "We start with your goals, your numbers and your current account. Then we fix tracking, cut waste, rebuild what is not working and scale what is. No guesswork and no hidden fees.",
                authorName: "Sarah Thorne",
                authorRole: "Head of Paid Social Performance",
                avatarUrl:
                  "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80&fm=webp",
                avatarAlt: "Meta ads specialist reviewing campaign performance",
              }
            : isGoogleAds
            ? {
                title: "How Our Paid Performance Leads Approach Your Success",
                quote:
                  "We start with your goals, your numbers and your current account. Then we fix tracking, cut waste, rebuild what is not working and scale what is. No guesswork and no hidden fees.",
                authorName: "Marcus Vance",
                authorRole: "Head of Google Ads Performance",
                avatarUrl:
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80&fm=webp",
                avatarAlt: "Google Ads specialist reviewing campaign performance",
              }
            : isPpc
            ? {
                title: "How Our Paid Performance Leads Approach Your Success",
                quote:
                  "We start with your goals, your numbers and your current accounts. Then we fix tracking, cut waste, rebuild what is not working and scale what is. No guesswork and no hidden fees.",
                authorName: "Kayla Jenkins",
                authorRole: "Senior Director of Paid Performance",
                avatarUrl:
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80&fm=webp",
                avatarAlt: "PPC specialist reviewing campaign performance",
              }
            : undefined
        }
      />

      {/* 11. Process (id="process") */}
      <SprintRoadmap
        id="process"
        eyebrow={isLinkedInAds ? "OUR 90-DAY LINKEDIN ADS SPRINT ROADMAP" : isMetaAds ? "OUR 90-DAY META ADS SPRINT ROADMAP" : isGoogleAds ? "OUR 90-DAY GOOGLE ADS SPRINT ROADMAP" : isPpc ? "OUR 90-DAY PPC SPRINT ROADMAP" : "90-DAY PROFITABLE SCALE TIMELINE"}
        title="From Pilot to High-ROAS"
        highlightText="Scale Sprints"
        description={
          isPpc
            ? "A clear 90-day plan helps you test, learn and scale with confidence."
            : "How we eliminate wasted budget in month 1, optimize conversions in month 2, and double down on profit in month 3."
        }
        phases={
          isLinkedInAds
            ? [
                {
                  phase: "Phase 01",
                  timeframe: "Days 1-30",
                  headline: "Audit and Launch",
                  focus: "Account audit, Insight Tag tracking, and target audience definition.",
                  deliverables: [
                    "Account audit and goal setting",
                    "Insight Tag and conversion tracking setup",
                    "Audience, offer and first campaign launch",
                  ],
                  expectedMilestone: "Clean Insight Tag tracking live, audience structure built, first campaigns launched.",
                  tagColor: "blue",
                  roiMetric: "Audit & Baseline",
                  speedBadge: "Days 1-30",
                },
                {
                  phase: "Phase 02",
                  timeframe: "Days 31-60",
                  headline: "Optimize and Test",
                  focus: "Audience and message testing with lead qualification reviews.",
                  deliverables: [
                    "Audience and message testing",
                    "Lead quality review with your sales team",
                    "Landing page and form improvements",
                  ],
                  expectedMilestone: "Cost per qualified lead reduced, sales-ready leads verified, form CTR optimized.",
                  tagColor: "yellow",
                  roiMetric: "Testing & Lift",
                  speedBadge: "Days 31-60",
                },
                {
                  phase: "Phase 03",
                  timeframe: "Days 61-90",
                  headline: "Scale and Compound",
                  focus: "Budget scaling on winners, account-based lists and retargeting.",
                  deliverables: [
                    "Increase budget on winning campaigns",
                    "Add retargeting and account-based campaigns",
                    "Review results and refine the roadmap",
                  ],
                  expectedMilestone: "Higher opportunity rate, predictable sales pipeline, refined scaling roadmap.",
                  tagColor: "green",
                  roiMetric: "Scale & Pipeline",
                  speedBadge: "Days 61-90",
                },
              ]
            : isMetaAds
            ? [
                {
                  phase: "Phase 01",
                  timeframe: "Days 1-30",
                  headline: "Audit and Launch",
                  focus: "Account audit, goal setting and foundational conversion tracking.",
                  deliverables: [
                    "Account audit and goal setting",
                    "Pixel and Conversions API setup",
                    "Campaign structure and first creative launch",
                  ],
                  expectedMilestone: "Clean CAPI tracking live, audience structure built, first creative launched.",
                  tagColor: "blue",
                  roiMetric: "Audit & Baseline",
                  speedBadge: "Days 1-30",
                },
                {
                  phase: "Phase 02",
                  timeframe: "Days 31-60",
                  headline: "Optimize and Test",
                  focus: "Creative and audience testing with budget shifted to winning ad sets.",
                  deliverables: [
                    "Creative and audience testing",
                    "Budget moved to winning ad sets",
                    "Landing page improvements",
                  ],
                  expectedMilestone: "Cost per result reduced, winning creative identified, CTR optimized.",
                  tagColor: "yellow",
                  roiMetric: "Testing & Lift",
                  speedBadge: "Days 31-60",
                },
                {
                  phase: "Phase 03",
                  timeframe: "Days 61-90",
                  headline: "Scale and Compound",
                  focus: "Budget scaling on winners, retargeting expansion and fresh angles.",
                  deliverables: [
                    "Increase budget on winning campaigns",
                    "Add retargeting and new creative angles",
                    "Review results and refine the roadmap",
                  ],
                  expectedMilestone: "Higher return on ad spend, predictable pipeline, refined scaling roadmap.",
                  tagColor: "green",
                  roiMetric: "Scale & ROAS",
                  speedBadge: "Days 61-90",
                },
              ]
            : isGoogleAds
            ? [
                {
                  phase: "Phase 01",
                  timeframe: "Days 1-30",
                  headline: "Audit and Launch",
                  focus: "Account audit, goal setting and foundational conversion tracking.",
                  deliverables: [
                    "Account audit and goal setting",
                    "Conversion tracking setup",
                    "Campaign structure and first launch",
                  ],
                  expectedMilestone: "Clean conversion tracking live, search structure rebuilt, first campaigns launched.",
                  tagColor: "blue",
                  roiMetric: "Audit & Baseline",
                  speedBadge: "Days 1-30",
                },
                {
                  phase: "Phase 02",
                  timeframe: "Days 31-60",
                  headline: "Optimize and Test",
                  focus: "Search term sculpting, negative keyword expansion and ad copy testing.",
                  deliverables: [
                    "Search term and negative keyword clean-up",
                    "Ad copy testing",
                    "Landing page improvements",
                  ],
                  expectedMilestone: "Cost per lead reduced, winning ad copy identified, conversion rate improved.",
                  tagColor: "yellow",
                  roiMetric: "Testing & Lift",
                  speedBadge: "Days 31-60",
                },
                {
                  phase: "Phase 03",
                  timeframe: "Days 61-90",
                  headline: "Scale and Compound",
                  focus: "Budget scaling on winners, Shopping/PMax expansion and remarketing.",
                  deliverables: [
                    "Increase budget on winning campaigns",
                    "Add Shopping, Performance Max or remarketing",
                    "Review results and refine the roadmap",
                  ],
                  expectedMilestone: "Higher return on ad spend, predictable pipeline, refined scaling roadmap.",
                  tagColor: "green",
                  roiMetric: "Scale & ROAS",
                  speedBadge: "Days 61-90",
                },
              ]
            : isPpc
            ? [
                {
                  phase: "Phase 01",
                  timeframe: "Days 1-30",
                  headline: "Audit and Launch",
                  focus: "Account audit, goal setting and foundational conversion tracking.",
                  deliverables: [
                    "Account audit and goal setting",
                    "Tracking and conversion setup",
                    "Campaign structure and first launch",
                  ],
                  expectedMilestone: "Clean tracking live, wasted spend cut, first campaigns launched.",
                  tagColor: "blue",
                  roiMetric: "Audit & Baseline",
                  speedBadge: "Days 1-30",
                },
                {
                  phase: "Phase 02",
                  timeframe: "Days 31-60",
                  headline: "Optimize and Test",
                  focus: "Search term sculpting, audience refinement and creative variation.",
                  deliverables: [
                    "Search term and audience clean-up",
                    "Ad copy and creative testing",
                    "Landing page improvements",
                  ],
                  expectedMilestone: "Cost per lead reduced, winning creative identified, CTR optimized.",
                  tagColor: "yellow",
                  roiMetric: "Testing & Lift",
                  speedBadge: "Days 31-60",
                },
                {
                  phase: "Phase 03",
                  timeframe: "Days 61-90",
                  headline: "Scale and Compound",
                  focus: "Scaling winning ad sets, multi-channel rollout and remarketing.",
                  deliverables: [
                    "Increase budget on winning campaigns",
                    "Add channels and remarketing",
                    "Review results and refine the roadmap",
                  ],
                  expectedMilestone: "Higher return on ad spend, predictable pipeline, refined scaling roadmap.",
                  tagColor: "green",
                  roiMetric: "Scale & ROAS",
                  speedBadge: "Days 61-90",
                },
              ]
            : undefined
        }
        closingLine={
          isLinkedInAds
            ? "LinkedIn can bring decision-maker leads quickly, and a 90-day plan helps you scale the right campaigns with clear milestones."
            : isMetaAds
            ? "Meta ads can bring leads quickly, and a 90-day plan helps you scale the right campaigns with clear milestones."
            : isGoogleAds
            ? "Google Ads can bring leads quickly, and a 90-day plan helps you scale the right campaigns with clear milestones."
            : isPpc
            ? "PPC can bring leads quickly, and a 90-day plan helps you scale the right campaigns with clear milestones."
            : undefined
        }
      />

      {/* 12. Advanced Advertising Perks */}
      <AdvancePerksSection
        headlineLine1="Advanced Advertising"
        headlineHighlight="Perks You Get From"
        headlineLine2={isLinkedInAds ? "Our LinkedIn Ads Agency" : isMetaAds ? "Our Meta Ads Agency" : isGoogleAds ? "Our Google Ads Agency" : "Our PPC Agency"}
        description={
          isPpc
            ? "Every plan includes the checks and tools that protect your budget and improve results."
            : "We don't just hit 'publish' on your ads and walk away. At our PPC agency, we believe in full-service management that covers everything—from planning your campaign to tracking every result. You won't have to sit and wonder if your ad budget is working. We're all about performance. Our strategies are tested, refined, and made to deliver real results that help your business grow. Here's a closer look at what you get:"
        }
        items={
          isLinkedInAds
            ? [
                {
                  title: "Account Structure Review",
                  icon: "📊",
                  description: "A full check of campaigns, audiences and settings.",
                },
                {
                  title: "Audience Precision",
                  icon: "👥",
                  description: "Targeting by job title, seniority, industry and company size.",
                },
                {
                  title: "Matched Audiences",
                  icon: "🎯",
                  description: "Company lists and website retargeting for account-based reach.",
                },
                {
                  title: "Lead Gen Form Optimization",
                  icon: "📋",
                  description: "Short, qualifying forms that cut low-intent leads.",
                },
                {
                  title: "Thought Leader Ad Setup",
                  icon: "💡",
                  description: "Expert posts turned into ads that build trust.",
                },
                {
                  title: "Offer and Message Testing",
                  icon: "🧪",
                  description: "One variable at a time, so you know what works.",
                },
                {
                  title: "Insight Tag and Conversion Tracking",
                  icon: "⚡",
                  description: "Track leads and actions across your site.",
                },
                {
                  title: "CRM and Lead Quality Review",
                  icon: "🔄",
                  description: "Check leads with your sales team and optimize toward real pipeline.",
                },
                {
                  title: "Attribution and Reporting",
                  icon: "📈",
                  description: "See which campaigns drive qualified leads and pipeline.",
                },
              ]
            : isMetaAds
            ? [
                {
                  title: "Account Structure Review",
                  icon: "📊",
                  description: "A full check of campaigns, ad sets and settings.",
                },
                {
                  title: "Audience Strategy",
                  icon: "👥",
                  description: "Broad, interest and lookalike audiences tested against your goals.",
                },
                {
                  title: "Creative Testing Framework",
                  icon: "🧪",
                  description: "One variable at a time, so you know what works.",
                },
                {
                  title: "Retargeting Setup",
                  icon: "🔄",
                  description: "Bring back visitors who did not buy the first time.",
                },
                {
                  title: "Placement and Budget Control",
                  icon: "🎯",
                  description: "Spend moved to the placements that perform.",
                },
                {
                  title: "Lead Form Optimization",
                  icon: "📋",
                  description: "Simple, high-quality forms that cut low-intent leads.",
                },
                {
                  title: "Pixel and Conversions API Setup",
                  icon: "⚡",
                  description: "Stronger, more accurate event tracking.",
                },
                {
                  title: "Landing Page Guidance",
                  icon: "📈",
                  description: "Clear recommendations to lift conversion rate.",
                },
                {
                  title: "Attribution and Reporting",
                  icon: "💡",
                  description: "See which campaigns drive real leads and revenue.",
                },
              ]
            : isGoogleAds
            ? [
                {
                  title: "Account Structure Review",
                  icon: "📊",
                  description: "A full check of campaigns, ad groups and settings.",
                },
                {
                  title: "Search Term and Negative Keyword Control",
                  icon: "🚫",
                  description: "Wasted clicks blocked every week.",
                },
                {
                  title: "Smart Bidding Setup",
                  icon: "🤖",
                  description: "The right bid strategy for your goal, with limits that protect budget.",
                },
                {
                  title: "Shopping Feed Optimization",
                  icon: "🛒",
                  description: "Cleaner titles, images and data for product campaigns.",
                },
                {
                  title: "Performance Max Guidance",
                  icon: "⚡",
                  description: "Asset groups and signals set up to avoid wasted spend.",
                },
                {
                  title: "Remarketing",
                  icon: "🔄",
                  description: "Bring back visitors who did not convert the first time.",
                },
                {
                  title: "Landing Page Guidance",
                  icon: "🎯",
                  description: "Clear recommendations to lift conversion rate.",
                },
                {
                  title: "Conversion and Call Tracking",
                  icon: "📈",
                  description: "Track forms, calls and sales, not just clicks.",
                },
                {
                  title: "Attribution and Reporting",
                  icon: "💡",
                  description: "See which campaigns drive real leads and revenue.",
                },
              ]
            : isPpc
            ? [
                {
                  title: "Account-Level Advertising Review",
                  icon: "📊",
                  description: "A full check of structure, settings and waste.",
                },
                {
                  title: "Budget and Bid Management",
                  icon: "📋",
                  description:
                    "Spend moved to what converts and away from what does not.",
                },
                {
                  title: "Remarketing Setup",
                  icon: "🔄",
                  description:
                    "Bring back visitors who did not convert the first time.",
                },
                {
                  title: "Landing Page Guidance",
                  icon: "🎯",
                  description: "Clear recommendations to lift conversion rate.",
                },
                {
                  title: "Conversion and Call Tracking",
                  icon: "📈",
                  description: "Track forms, calls and sales, not just clicks.",
                },
                {
                  title: "Attribution and Reporting",
                  icon: "💡",
                  description:
                    "See which channels and campaigns drive real leads.",
                },
              ]
            : undefined
        }
      />

      {/* 13. Tech Stack */}
      <TechStackGrid
        eyebrow={isLinkedInAds ? "ENTERPRISE AD TECH & ATTRIBUTION" : isMetaAds ? "ENTERPRISE AD TECH & ATTRIBUTION" : isGoogleAds ? "ENTERPRISE AD TECH & ATTRIBUTION" : isPpc ? "ENTERPRISE AD TECH & ATTRIBUTION" : "PERFORMANCE MARKETING SUITE"}
        title="Powered by Enterprise"
        highlightText="Ad Tech and Attribution"
        description={
          isPpc
            ? "We use trusted advertising, analytics and tracking tools to manage campaigns precisely and report accurately."
            : "TripleWhale, Looker Studio, Google Ads API, Meta Conversions API (CAPI), and automated fraud click protection."
        }
        tools={
          isLinkedInAds
            ? [
                {
                  name: "LinkedIn Campaign Manager",
                  category: "CAMPAIGN MANAGEMENT",
                  description:
                    "Campaign management, audience building and creative testing.",
                  badge: "Campaign Manager",
                },
                {
                  name: "LinkedIn Insight Tag",
                  category: "WEBSITE TRACKING",
                  description:
                    "Website tracking and conversion measurement.",
                  badge: "Insight Tag",
                },
                {
                  name: "Google Analytics and Tag Manager",
                  category: "CONVERSION TRACKING",
                  description: "Accurate conversion and event tracking.",
                  badge: "GA4 & GTM",
                },
                {
                  name: "Account List Tools",
                  category: "ABM TARGETING",
                  description: "Build and match target account lists.",
                  badge: "ABM Match",
                },
                {
                  name: "CRM Integration",
                  category: "PIPELINE ATTRIBUTION",
                  description: "Trace leads through to opportunities where possible.",
                  badge: "CRM Sync",
                },
                {
                  name: "Reporting Dashboards",
                  category: "LIVE REPORTING",
                  description:
                    "Spend, leads, cost per qualified lead and pipeline in one view.",
                  badge: "Looker Studio",
                },
              ]
            : isMetaAds
            ? [
                {
                  name: "Meta Ads Manager",
                  category: "CAMPAIGN MANAGEMENT",
                  description:
                    "Campaign management, audience building and creative testing.",
                  badge: "Meta Ads",
                },
                {
                  name: "Meta Pixel and Conversions API",
                  category: "SERVER & BROWSER TRACKING",
                  description:
                    "Browser and server-side event tracking.",
                  badge: "CAPI & Pixel",
                },
                {
                  name: "Google Analytics and Tag Manager",
                  category: "CONVERSION TRACKING",
                  description: "Accurate conversion and event tracking.",
                  badge: "GA4 & GTM",
                },
                {
                  name: "Creative Analytics",
                  category: "CREATIVE PERFORMANCE",
                  description: "Compare hooks, formats and offers side by side.",
                  badge: "Creative Lab",
                },
                {
                  name: "CRM Integration",
                  category: "OFFLINE CONVERSIONS",
                  description: "Trace leads through to customers where possible.",
                  badge: "CRM Sync",
                },
                {
                  name: "Reporting Dashboards",
                  category: "LIVE REPORTING",
                  description:
                    "Spend, leads, cost per lead and ROAS in one view.",
                  badge: "Looker Studio",
                },
              ]
            : isGoogleAds
            ? [
                {
                  name: "Google Ads and Keyword Planner",
                  category: "SEARCH & PMAX",
                  description:
                    "Campaign management, keyword planning and search term analysis.",
                  badge: "Search Suite",
                },
                {
                  name: "Google Merchant Center",
                  category: "SHOPPING & FEEDS",
                  description:
                    "Product feed management for Shopping campaigns.",
                  badge: "Merchant Center",
                },
                {
                  name: "Google Analytics and Tag Manager",
                  category: "CONVERSION TRACKING",
                  description: "Accurate conversion and event tracking.",
                  badge: "GA4 & GTM",
                },
                {
                  name: "Call and Lead Tracking",
                  category: "ATTRIBUTION TELEMETRY",
                  description: "Connect calls and forms back to campaigns.",
                  badge: "Lead Sync",
                },
                {
                  name: "CRM Integration",
                  category: "OFFLINE CONVERSIONS",
                  description: "Trace leads through to customers where possible.",
                  badge: "CRM Sync",
                },
                {
                  name: "Reporting Dashboards",
                  category: "LIVE REPORTING",
                  description:
                    "Spend, leads, cost per lead and ROAS in one view.",
                  badge: "Looker Studio",
                },
              ]
            : isPpc
            ? [
                {
                  name: "Google Ads and Search Tools",
                  category: "SEARCH & PMAX",
                  description:
                    "Campaign management, keyword planning and search term analysis.",
                  badge: "Search Suite",
                },
                {
                  name: "Meta Ads Manager",
                  category: "PAID SOCIAL",
                  description:
                    "Audience building, creative testing and remarketing.",
                  badge: "Meta API",
                },
                {
                  name: "LinkedIn Campaign Manager",
                  category: "B2B ACCOUNT TARGETING",
                  description: "B2B targeting by role, industry and company.",
                  badge: "B2B Lead Gen",
                },
                {
                  name: "Analytics and Tag Management",
                  category: "CONVERSION TRACKING",
                  description: "Accurate conversion and event tracking.",
                  badge: "GA4 & GTM",
                },
                {
                  name: "Call and Lead Tracking",
                  category: "ATTRIBUTION TELEMETRY",
                  description: "Connect calls and forms back to campaigns.",
                  badge: "Lead Sync",
                },
                {
                  name: "Reporting Dashboards",
                  category: "LIVE REPORTING",
                  description:
                    "Spend, leads, cost per lead and ROAS in one view.",
                  badge: "Looker Studio",
                },
              ]
            : undefined
        }
      />

      {/* 14. Free Ad Audit Form */}
      <AuditQuoteWidget
        isPpcAudit={true}
        eyebrow={isLinkedInAds ? "FREE LINKEDIN ADS AUDIT" : isMetaAds ? "FREE META ADS AUDIT" : isGoogleAds ? "FREE GOOGLE ADS AUDIT" : isPpc ? "FREE PPC AD AUDIT" : "FREE AD ACCOUNT & ROAS AUDIT"}
        title="Uncover Wasted Ad Spend and High-Converting Growth Opportunities"
        description={
          isLinkedInAds
            ? "Get a free LinkedIn ads audit covering your account structure, targeting, tracking, wasted spend and biggest growth opportunities. You get clear, actionable findings whether or not you work with us."
            : isMetaAds
            ? "Get a free Meta ads audit covering your account structure, tracking, creative, wasted spend and biggest growth opportunities. You get clear, actionable findings whether or not you work with us."
            : isGoogleAds
            ? "Get a free Google Ads audit covering your account structure, tracking, wasted spend and biggest growth opportunities. You get clear, actionable findings whether or not you work with us."
            : isPpc
            ? "Get a free PPC audit covering your account structure, tracking, wasted spend and biggest growth opportunities. You get clear, actionable findings whether or not you work with us."
            : "Receive a confidential 12-point audit of your Google, Meta, or LinkedIn ad accounts with clear action items."
        }
        formTitle={isLinkedInAds ? "Request Your Free LinkedIn Ads Audit" : isMetaAds ? "Request Your Free Meta Ads Audit" : isGoogleAds ? "Request Your Free Google Ads Audit" : isPpc ? "Request Your Free Ad Audit" : undefined}
        buttonText={isPpc ? "Request My Free Audit" : undefined}
      />

      {/* Light Container for remaining distinct editorial & trust sections */}
      <div className="bg-white text-slate-950">
        {/* 15. Why Industry Leaders Trust Us */}
        <StruggleVsSolutionSection
          eyebrow={data.whyChooseUs.eyebrow}
          title={data.whyChooseUs.title}
          description={data.whyChooseUs.description}
          struggleHeaderTitle="Your Paid Media Struggles"
          solutionHeaderTitle="Our Proven Solution"
          benefits={data.whyChooseUs.benefits}
        />

        {/* 16. Long-Form Content With Side Table of Contents */}
        <ServiceContent
          eyebrow={data.serviceContent.eyebrow}
          title={data.serviceContent.title}
          intro={data.serviceContent.intro}
          content={data.serviceContent.content}
          sidebarTitle={data.serviceContent.sidebarTitle}
          sidebarDescription={data.serviceContent.sidebarDescription}
          sidebarGroups={data.serviceContent.sidebarGroups}
        />

        {/* 17. Comparison Table */}
        <ComparisonTable
          theme="emerald"
          eyebrow={data.comparisonTable.eyebrow}
          title={data.comparisonTable.title}
          description={data.comparisonTable.description}
          usLabel={data.comparisonTable.usLabel}
          competitorsLabel={data.comparisonTable.competitorsLabel}
          inHouseLabel={data.comparisonTable.inHouseLabel}
          rows={data.comparisonTable.rows}
        />

        {/* 18. Dedicated Growth Experts */}
        <VerticalTabsDeliverables
          eyebrow={data.team.eyebrow}
          title={data.team.title}
          highlightText={data.team.highlightText}
          description={data.team.description}
          cards={data.team.cards}
          footerTitle={data.team.footerTitle}
          footerDescription={data.team.footerDescription}
          ctaText={data.team.ctaText}
          ctaHref={data.team.ctaHref}
        />

        {/* 19. FAQ (id="faq") */}
        <FAQSection
          id="faq"
          eyebrow={data.faqs?.eyebrow}
          title={data.faqs?.title}
          highlightText=""
          description={data.faqs?.description}
          faqs={data.faqs?.faqs}
          supportTitle="Still have questions?"
          supportSubtitle="Speak directly with our senior PPC strategists for honest answers and custom ad account recommendations."
          supportCtaText="Talk to an Expert"
          supportCtaHref="/contact/"
        />

        {/* 20. Proven Frameworks and Industry Insights */}
        <BlogResourcesPreview
          eyebrow={data.resources?.eyebrow}
          title={data.resources?.title}
          description={data.resources?.description}
          articles={data.resources?.articles || getBlogsByServiceSlug(slug)}
        />

        {/* 21. Final CTA */}
        <FinalCtaFooterStats
          eyebrow={data.finalCta?.eyebrow}
          headline={data.finalCta?.headline}
          subheadline={data.finalCta?.subheadline}
          primaryCtaText={data.finalCta?.primaryCtaText}
          primaryCtaHref={data.finalCta?.primaryCtaHref}
          secondaryCtaText={data.finalCta?.secondaryCtaText}
          secondaryCtaHref={data.finalCta?.secondaryCtaHref}
          stats={data.finalCta?.stats}
        />
      </div>
    </div>
  );
}
