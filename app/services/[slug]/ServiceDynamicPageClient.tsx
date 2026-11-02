"use client";

import React from "react";
import ServicePageBanner from "@/components/services/ServicePageBanner";
import Awards from "@/components/pages/award_section";
import GoalBasedServiceSelector from "@/components/pages/servicepage";
import TrustedBrands from "@/components/pages/trustedBrand";
import WhyChooseUsSection from "@/components/pages/whychoose";
import ComparisonSection from "@/components/services/comparisonSection";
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
import WhyChooseUs from "@/components/pages/whychooseus";
import StruggleVsSolutionSection from "@/components/services/StruggleVsSolutionSection";
import ComparisonTable from "@/components/pages/comparison";
import HowWeWork from "@/components/pages/process";
import ServiceContent from "@/components/pages/serviceContent";
import FreeAuditLandingClient from "@/components/pages/FreeAuditLandingClient";
import TeamAbout from "@/components/pages/teamProcess";
import FAQSection from "@/components/pages/faqSection";
import BlogResourcesPreview from "@/components/pages/blogResourcesPreview";
import { getBlogsByServiceSlug } from "@/components/Data/serviceSpecificBlogs";
import FinalCtaFooterStats from "@/components/pages/finalCtaStats";
import QuickMetricsBar from "@/components/services/QuickMetricsBar";
import DeliverablesMatrix from "@/components/services/DeliverablesMatrix";
import SprintRoadmap from "@/components/services/SprintRoadmap";
import TechStackGrid from "@/components/services/TechStackGrid";
import AuditQuoteWidget from "@/components/services/AuditQuoteWidget";
import UniversalCtaBanner from "@/components/services/UniversalCtaBanner";
import TabbedFeatureShowcase from "@/components/services/TabbedFeatureShowcase";
import SearchMarketingIntro from "@/components/pages/SearchMarketingIntro";
import { getServiceDataBySlug } from "@/components/Data/services";
import type { ServicePageData } from "@/components/Data/servicePageData";
import {
  PlatformSeoLayout,
  OffPageSeoLayout,
  LocalSeoLayout,
  TechnicalAuditLayout,
  AiAeoServiceLayout,
  PerformanceMarketingLayout,
} from "@/components/services/CustomServiceLayouts";

interface ServiceDynamicPageClientProps {
  slug: string;
}

export default function ServiceDynamicPageClient({
  slug,
}: ServiceDynamicPageClientProps) {
  const data = getServiceDataBySlug(slug);

  /* =======================================================================
     DISTINCT THEMATIC LAYOUTS PER SERVICE TYPE
     ======================================================================= */

  // 1. Platform SEO Layout (Ecommerce, Shopify, WordPress, Webflow)
  if (
    slug === "ecommerce-seo" ||
    slug === "shopify-seo" ||
    slug === "wordpress-seo" ||
    slug === "webflow-seo"
  ) {
    return <PlatformSeoLayout data={data} slug={slug} />;
  }

  // 2. Off-Page & Authority Building Layout (Link Building, Guest Posting, Digital PR)
  if (
    slug === "link-building" ||
    slug === "guest-posting" ||
    slug === "digital-pr"
  ) {
    return <OffPageSeoLayout data={data} slug={slug} />;
  }

  // 3. Local SEO Layout (Local SEO, Geo-targeting)
  if (slug === "local-seo") {
    return <LocalSeoLayout data={data} slug={slug} />;
  }

  // 4. Free Website Audit Dedicated Interactive Landing Page
  if (slug === "free-audit") {
    return <FreeAuditLandingClient />;
  }

  // 5. Technical Audit & Consulting Layout (Technical Audit, Code diagnostics, Consultancy)
  if (
    slug === "technical-audit" ||
    slug === "consultancy" ||
    slug === "seo-consulting"
  ) {
    return <TechnicalAuditLayout data={data} slug={slug} />;
  }

  // 5. AI SEO & Answer Engine Optimization Layout (AI SEO, AEO, Perplexity/SearchGPT)
  if (slug === "ai-seo" || slug === "aeo" || slug === "ai-search") {
    return <AiAeoServiceLayout data={data} slug={slug} />;
  }

  // 6. Paid Media & Performance Marketing Layout (PPC, Performance Marketing, Ecommerce & B2B)
  if (
    slug === "ppc" ||
    slug === "ppc-advertising" ||
    slug === "performance-marketing" ||
    slug === "ecommerce-marketing" ||
    slug === "b2b-marketing" ||
    slug === "google-ads" ||
    slug === "meta-ads" ||
    slug === "linkedin-ads"
  ) {
    return <PerformanceMarketingLayout data={data} slug={slug} />;
  }

  // 7. Default Enterprise & Core SEO Layout (Custom SEO, Enterprise SEO, etc.)
  return (
    <>
      {/* 1. Results Hero matching the modern reference design */}
      <ServicePageBanner
        variant={
          slug === "custom-seo" || slug === "on-page-seo" || slug === "enterprise-seo"
            ? "custom-seo"
            : slug === "case-studies"
              ? "case-study"
              : "ecommerce"
        }
        categoryBadge={{
          label: data.hero.eyebrow,
          theme: "blue",
        }}
        headlinePrefix={data.hero.headline.includes("That") ? data.hero.headline.split("That")[0] : data.hero.headline}
        headlineHighlight={data.hero.headline.includes("That") ? `That ${data.hero.headline.split("That")[1]}` : ""}
        description={data.hero.paragraph}
        features={
          slug === "enterprise-seo"
            ? [
                "Technical SEO built for sites with 10,000+ pages",
                "Safe migrations that protect your rankings and revenue",
                "Reporting your leadership team can trust",
              ]
            : slug === "on-page-seo"
            ? [
                "Keyword research mapped to search intent",
                "Titles, headings and content that earn clicks",
                "Clear reporting on rankings and conversions",
              ]
            : slug === "custom-seo"
            ? [
                "Strategy designed around revenue, not vanity rankings",
                "Technical, content and authority work in one coordinated plan",
                "Clear monthly reporting tied to leads and pipeline",
              ]
            : undefined
        }
        ctaText={slug === "enterprise-seo" ? "Request a Consultation" : slug === "on-page-seo" ? "Get a Free On-Page SEO Audit" : slug === "custom-seo" ? "Get a Free SEO Audit" : data.hero.ctaLabel || "Learn More"}
        ctaHref={slug === "on-page-seo" ? "/free-website-audit-services/" : "/contact"}
        secondaryCtaText={slug === "enterprise-seo" ? "Get a Free SEO Audit" : slug === "on-page-seo" ? "Talk to an On-Page SEO Expert" : slug === "custom-seo" ? "View Our Process" : undefined}
        secondaryCtaHref={slug === "on-page-seo" ? "/contact/" : slug === "enterprise-seo" ? "/contact" : slug === "custom-seo" ? "#process" : undefined}
        trustLine={slug === "enterprise-seo" ? "Rated 4.9/5 by growth-focused brands" : undefined}
      />

      {/* 2. Quick Trust Metrics & ROI Data Bar */}
      <QuickMetricsBar
        metrics={
          slug === "enterprise-seo"
            ? [
                {
                  value: "+150%",
                  title: "Average Organic Traffic Growth",
                  description: "Typical lift across enterprise programmes within 12 to 18 months.",
                },
                {
                  value: "+85%",
                  title: "Keyword Ranking Improvements",
                  description: "Share of tracked keywords that moved up the search results.",
                },
                {
                  value: "+65%",
                  title: "Increase in Qualified Leads",
                  description: "Growth in organic enquiries, demos and sales conversations.",
                },
                {
                  value: "+90%",
                  title: "Client Retention",
                  description: "Brands that continue with us after the first year.",
                },
              ]
            : slug === "on-page-seo"
            ? [
                {
                  value: "+150%",
                  title: "Organic traffic growth",
                  description: "Keep only figures you can prove with client data.",
                },
                {
                  value: "+85%",
                  title: "Non-branded keyword ranking growth",
                  description: "Rankings growth across key commercial search terms.",
                },
                {
                  value: "+65%",
                  title: "Conversion rate growth from organic",
                  description: "Measurable conversion rate lift from organic visitors.",
                },
                {
                  value: "+90%",
                  title: "Page experience improvement",
                  description: "Enhanced user engagement and core web vitals.",
                },
              ]
            : slug === "custom-seo"
            ? [
                {
                  value: "+150%",
                  title: "Average Organic Traffic Growth",
                  description: "Typical traffic lift for clients within the first 12 months.",
                },
                {
                  value: "+85%",
                  title: "Keyword Ranking Improvements",
                  description: "Share of tracked keywords that moved up the search results.",
                },
                {
                  value: "+65%",
                  title: "Increase in Non-Paid Leads",
                  description: "Growth in enquiries and demo requests from organic search.",
                },
                {
                  value: "+90%",
                  title: "Client Retention",
                  description: "Brands that continue working with us after year one.",
                },
              ]
            : undefined
        }
      />

      {/* 3. Search Marketing Editorial Authority Intro */}
      <SearchMarketingIntro
        heading={
          slug === "enterprise-seo"
            ? "Your Trusted Enterprise SEO Partner to Grow Your Business"
            : slug === "on-page-seo"
            ? "Your Trusted Search Engine Marketing Partner to Grow Your Business"
            : slug === "custom-seo"
            ? "Your Trusted Search Engine Marketing Partner to Grow Your Results"
            : undefined
        }
        paragraph1={
          slug === "enterprise-seo"
            ? "IGR Digital is an enterprise SEO company that works with large websites, global brands and fast-scaling platforms. We combine deep technical expertise, scalable content systems and clear stakeholder reporting, so your organic channel becomes predictable and easy to defend in the boardroom."
            : slug === "on-page-seo"
            ? "For over 8 years, IGR Digital has helped businesses grow through SEO, paid search, content and conversion-focused strategies. As an on page SEO company, we make sure every page on your site is clear, useful and ready to rank."
            : slug === "custom-seo"
            ? "IGR Digital is a search-first growth agency helping startups, SaaS companies and established businesses win in organic search. Our custom SEO services combine technical expertise, content strategy and authority building, then measure everything against the metric that matters: qualified leads."
            : undefined
        }
        paragraph2={
          slug === "enterprise-seo"
            ? "Enterprise sites face problems small sites never see: crawl budget limits, duplicate templates, faceted navigation, international structures and slow release cycles. We solve these with a structured programme, not a one-off checklist. If you want a broader view of our work, see our SEO services."
            : slug === "on-page-seo"
            ? "We do not sell one-size-fits-all packages. Every plan starts with your goals, customers, competitors and budget, then becomes a practical roadmap with measurable targets."
            : slug === "custom-seo"
            ? "We start by understanding how your customers search, where competitors are winning and which pages should be generating revenue. From there, we build a plan that fits your resources and timeline, then execute it with a dedicated team."
            : undefined
        }
        ctaStatement={
          slug === "enterprise-seo" || slug === "custom-seo" || slug === "on-page-seo"
            ? "Ready to turn search visibility into measurable business growth?"
            : undefined
        }
        ctaText={slug === "enterprise-seo" ? "Talk to an Enterprise SEO Expert" : slug === "on-page-seo" ? "Get a Free SEO Audit" : slug === "custom-seo" ? "Get Your Free Strategy Call" : undefined}
        ctaHref={slug === "on-page-seo" ? "/free-website-audit-services/" : "/contact"}
      />

      {/* 4. Trusted Brands */}
      <TrustedBrands trustedbrands={data.trustedBrands} />

      {/* 5. Tabbed Feature Showcase (Enterprise Keyword & Revenue Modeling) */}
      <TabbedFeatureShowcase
        eyebrow={slug === "enterprise-seo" ? "TAILORED GROWTH BLUEPRINTS" : slug === "on-page-seo" ? "SEARCH VISIBILITY AND REVENUE" : slug === "custom-seo" ? "CUSTOM ORGANIC GROWTH BLUEPRINTS" : "ENTERPRISE SEARCH ARCHITECTURE"}
        title={slug === "enterprise-seo" ? "Tailored Growth Blueprints Built Around Real Revenue" : "Custom Organic Growth Blueprints Designed Around Real Revenue"}
        highlightText=""
        description={
          slug === "enterprise-seo"
            ? "Every enterprise has its own technology, teams and targets. We build an enterprise SEO strategy around yours, linking each task to traffic, leads and revenue."
            : slug === "on-page-seo"
            ? "Every website is different. We build your plan around your pages, your customers and your goals, so the work goes where it will matter most."
            : "Good SEO starts with a clear blueprint. We map your keywords, pages and competitors to your sales funnel, so every task supports search visibility and revenue, not just traffic."
        }
        tabs={
          slug === "enterprise-seo"
            ? [
                {
                  id: "strategy",
                  tabLabel: "Strategy",
                  badge: "Enterprise Strategy",
                  title: "Prioritised Roadmaps Built for Scale",
                  description:
                    "We map your site architecture, markets and competitors, then build a prioritised roadmap that fits your release cycles and resources.",
                  bullets: [
                    "Full architecture and crawl budget mapping",
                    "Prioritised roadmap aligned with engineering sprints",
                    "Commercial focus on highest-yield templates",
                  ],
                  metricsTag: "Scale-Ready Strategy",
                  ctaText: "Build My Enterprise SEO Roadmap",
                  ctaHref: "/contact",
                  previewData: {
                    metricValue: "+150%",
                    metricLabel: "Organic Traffic Growth",
                    subtext: "Validated across enterprise brands",
                    chartTitle: "Enterprise Visibility",
                  },
                },
                {
                  id: "execution",
                  tabLabel: "Execution",
                  badge: "Cross-Functional",
                  title: "Collaborative Implementation with Internal Teams",
                  description:
                    "Our specialists work with your developers, content teams and product owners to ship fixes and new pages at scale.",
                  bullets: [
                    "Direct sprint integration and developer tickets",
                    "Template and taxonomy optimization across millions of URLs",
                    "High-authority digital PR and editorial link acquisition",
                  ],
                  metricsTag: "Enterprise Execution",
                  ctaText: "Build My Enterprise SEO Roadmap",
                  ctaHref: "/contact",
                  previewData: {
                    metricValue: "+85%",
                    metricLabel: "Rankings Progression",
                    subtext: "Movement across tracked keywords",
                    chartTitle: "SERP Velocity",
                  },
                },
                {
                  id: "governance",
                  tabLabel: "Governance",
                  badge: "Quality Control",
                  title: "Consistent SEO Standards Across All Teams",
                  description:
                    "We set SEO standards, templates and approval flows so quality stays consistent as more people publish.",
                  bullets: [
                    "Enterprise publishing playbooks and QA checklists",
                    "Cross-department team training and workshops",
                    "Automated risk monitoring and regression alerts",
                  ],
                  metricsTag: "Scalable Governance",
                  ctaText: "Build My Enterprise SEO Roadmap",
                  ctaHref: "/contact",
                  previewData: {
                    metricValue: "+65%",
                    metricLabel: "Qualified Leads",
                    subtext: "Growth in enquiries and enterprise pipeline",
                    chartTitle: "Pipeline Attribution",
                  },
                },
              ]
            : slug === "on-page-seo"
            ? [
                {
                  id: "strategy",
                  tabLabel: "Strategy",
                  badge: "Search Intent Mapping",
                  title: "Tailored Growth Blueprints Built Around Real Revenue",
                  description:
                    "We map keywords to pages, fix what is weak and expand what works. Every change has a reason and a measure behind it.",
                  bullets: [
                    "Page-by-page keyword mapping",
                    "Priority fixes first, so you see early wins",
                    "Clear targets for traffic and conversions",
                  ],
                  metricsTag: "Strategy",
                  ctaText: "Explore Our Approach",
                  ctaHref: "#process",
                  previewData: {
                    metricValue: "+150%",
                    metricLabel: "Organic Revenue Growth",
                    subtext: "From on-page SEO improvements",
                    chartTitle: "Organic revenue growth chart from on-page SEO improvements",
                  },
                },
                {
                  id: "page-optimization",
                  tabLabel: "Page Optimization",
                  badge: "Granular Optimization",
                  title: "Priority Fixes First for Immediate Wins",
                  description:
                    "We optimize titles, meta tags, headings, content and internal links so search engines understand them and visitors take action.",
                  bullets: [
                    "Titles, headings and copy rewritten for search intent",
                    "Internal linking architecture to distribute equity",
                    "Schema markup, image alts and clean URL structure",
                  ],
                  metricsTag: "Page Optimization",
                  ctaText: "Explore Our Approach",
                  ctaHref: "#process",
                  previewData: {
                    metricValue: "+85%",
                    metricLabel: "Keyword Rankings",
                    subtext: "Non-branded commercial rankings",
                    chartTitle: "Page Optimization Impact",
                  },
                },
                {
                  id: "reporting",
                  tabLabel: "Reporting",
                  badge: "Measurable Impact",
                  title: "Clear Targets for Traffic and Conversions",
                  description:
                    "Transparent reporting that connects on-page improvements directly to keyword movement, organic traffic and qualified leads.",
                  bullets: [
                    "Rank tracking across every mapped page",
                    "Organic conversion and lead telemetry",
                    "Monthly performance reviews with a dedicated specialist",
                  ],
                  metricsTag: "Reporting",
                  ctaText: "Explore Our Approach",
                  ctaHref: "#process",
                  previewData: {
                    metricValue: "+65%",
                    metricLabel: "Conversion Lift",
                    subtext: "From commercial organic search traffic",
                    chartTitle: "Conversion Telemetry",
                  },
                },
              ]
            : slug === "custom-seo"
            ? [
                {
                  id: "strategy",
                  tabLabel: "Strategy",
                  badge: "Tailored SEO",
                  title: "Tailored SEO Built Around Real Revenue",
                  description:
                    "We analyse your market, audience intent and competitor gaps, then create a prioritised SEO roadmap with clear targets for the next 90 days and the next 12 months.",
                  bullets: [
                    "Keyword targets chosen for buyer intent, not just search volume",
                    "Page-level plans for your highest-value services and products",
                    "Priorities adjusted every quarter based on results",
                  ],
                  metricsTag: "Intent-Led Keyword Targeting",
                  ctaText: "Build My SEO Roadmap",
                  ctaHref: "/contact",
                  previewData: {
                    metricValue: "+150%",
                    metricLabel: "Organic Traffic Growth",
                    subtext: "Validated across growth-focused brands",
                    chartTitle: "High-Intent Search Growth",
                  },
                },
                {
                  id: "execution",
                  tabLabel: "Execution",
                  badge: "All-in-One Team",
                  title: "One Dedicated Team Instead of Managing Freelancers",
                  description:
                    "Our specialists handle technical fixes, on-page optimisation, content creation and link acquisition. You get a single team instead of managing several freelancers.",
                  bullets: [
                    "Full technical and indexation health fixes",
                    "On-page optimisation and content creation at scale",
                    "White-hat editorial link acquisition and digital PR",
                  ],
                  metricsTag: "Full Marketing Capability",
                  ctaText: "Build My SEO Roadmap",
                  ctaHref: "/contact",
                  previewData: {
                    metricValue: "+85%",
                    metricLabel: "Keyword Rankings Up",
                    subtext: "Movement on commercial priority terms",
                    chartTitle: "Rankings Progression",
                  },
                },
                {
                  id: "reporting",
                  tabLabel: "Reporting",
                  badge: "Live Telemetry",
                  title: "Clear Attribution Tied to Qualified Leads & Pipeline",
                  description:
                    "A live dashboard and monthly review show rankings, traffic, leads and revenue influenced, so you always know what is working.",
                  bullets: [
                    "Live dashboard tracking rankings and organic traffic",
                    "Enquiry, demo request and revenue attribution",
                    "Quarterly roadmap refreshes based on real data",
                  ],
                  metricsTag: "+65% Non-Paid Leads",
                  ctaText: "Build My SEO Roadmap",
                  ctaHref: "/contact",
                  previewData: {
                    metricValue: "+65%",
                    metricLabel: "Lead Growth",
                    subtext: "Qualified enquiries & demo requests",
                    chartTitle: "Lead & Revenue Attribution",
                  },
                },
              ]
            : undefined
        }
      />

      {/* 6. Services Comparison Cards */}
      <ComparisonSection data={data.comparisonSection} />

      {/* 8. Dynamic Case Studies Section */}
      {(() => {
        if (slug === "enterprise-seo") {
          return (
            <CaseStudiesDualCardVariant
              primaryKey="enterpriseEcommerce"
              secondaryKey="enterpriseMigration"
              eyebrow="REAL PROOF ACROSS DISTINCT BUSINESS MODELS"
              title="Real Proof Across Distinct Business Models"
              description="Enterprise SEO looks different for every business model. These examples show how our approach adapts. See more in our case studies."
              ctaText="Read All Case Studies"
              ctaHref="/case-studies/"
            />
          );
        }
        if (slug === "on-page-seo") {
          return (
            <CaseStudiesShowcaseVariant
              studyKey="onPageFashionEcommerce"
              theme="blue"
              customEyebrow="PROVEN RESULTS"
              customTitle="Real Results Built for Your Exact Industry"
              ctaText="Read the Full Case Study"
              ctaHref="/case-studies/"
            />
          );
        }
        if (slug === "custom-seo") {
          return (
            <CaseStudiesShowcaseVariant
              studyKey="saas"
              theme="blue"
              customEyebrow="CASE STUDY HIGHLIGHT"
              customTitle="How one brand grew organic revenue by 280% in 12 months"
              ctaText="Read the Full Case Study"
              ctaHref="/contact"
            />
          );
        }
        if (slug.includes("saas") || slug.includes("technical") || slug.includes("audit")) {
          return <CaseStudiesBentoVariant studyKey="saas" theme="dark-navy" />;
        }
        if (slug.includes("ai") || slug.includes("aeo")) {
          return <CaseStudiesBentoVariant studyKey="content" theme="purple" />;
        }
        if (slug.includes("local") || slug.includes("near-me") || slug.includes("google-my-business")) {
          return <CaseStudiesDualCardVariant primaryKey="local" secondaryKey="b2b" />;
        }
        if (slug.includes("b2b") || slug.includes("enterprise") || slug.includes("manufacturing")) {
          return <CaseStudiesDualCardVariant primaryKey="b2b" secondaryKey="saas" />;
        }
        if (slug.includes("content") || slug.includes("link") || slug.includes("guest") || slug.includes("pr")) {
          return <CaseStudiesShowcaseVariant studyKey="content" theme="orange" />;
        }
        if (slug.includes("commerce") || slug.includes("shopify") || slug.includes("store")) {
          return <CaseStudiesMetricStripVariant studyKey="ecommerce" theme="blue" />;
        }
        if (slug.includes("social") || slug.includes("media") || slug.includes("meta")) {
          return <CaseStudiesShowcaseVariant studyKey="ecommerce" theme="pink" />;
        }
        return <CaseStudiesInteractiveTabsVariant initialCategory="ecommerce" theme="blue" />;
      })()}

      {/* 9. Deliverables Matrix / Granular Scope Tabs */}
      <DeliverablesMatrix
        pageType={
          slug.includes("commerce") || slug.includes("shopify")
            ? "ecommerce"
            : slug.includes("link") || slug.includes("guest")
              ? "backlinks"
              : slug.includes("ppc") || slug.includes("ads") || slug.includes("marketing")
                ? "ppc"
                : slug.includes("ai") || slug.includes("aeo")
                  ? "ai"
                  : "seo"
        }
        serviceName={data.hero.eyebrow || slug}
        mainTitle={
          slug === "enterprise-seo"
            ? "The Scale-Ready Enterprise SEO Agency That Blends Expertise, Technology and Adaptability to Deliver ROI"
            : slug === "on-page-seo"
            ? "The Precision On-Page Optimization Agency That Blends Expertise, Technology and Adaptability to Deliver ROI"
            : slug === "custom-seo"
            ? "The Bespoke SEO Strategy Agency That Blends Expertise, Technology and Adaptability to Deliver ROI"
            : `The ${data.hero.eyebrow ? data.hero.eyebrow.split(" ").slice(0, 3).join(" ") : "SEO"} Agency That Blends Expertise, Technology & Adaptability to Deliver ROI`
        }
        mainSubtitle={
          slug === "enterprise-seo"
            ? "Large websites need more than ideas. They need processes that work across teams and technology that keeps pace with your site. Our enterprise SEO agency blends senior expertise, proven frameworks and the right tools to deliver steady returns."
            : slug === "on-page-seo"
            ? "As an on page SEO agency, we focus on the details that decide rankings: intent, structure, content and clarity. We pair experienced specialists with smart tools, so changes are faster, safer and easier to measure."
            : slug === "custom-seo"
            ? "Search changes constantly, and so do your business goals. Our approach blends senior SEO expertise with the right tools and the flexibility to adjust your plan when the market moves."
            : undefined
        }
        tabs={
          slug === "enterprise-seo"
            ? [
                {
                  id: "expertise",
                  tabLabel: "Expertise",
                  headlineTitle: "A Dedicated Team That Feels Like Your Own",
                  headlineDescription:
                    "You work with a named strategist, technical lead and content specialist who understand your platform and stakeholders.",
                  bullets: [
                    "Dedicated enterprise SEO strategist",
                    "Regular developer and stakeholder syncs",
                    "Clear task tracking and ownership",
                    "Direct access to senior specialists",
                  ],
                  ctaText: "About Our Enterprise SEO Team →",
                  ctaHref: "/contact",
                },
                {
                  id: "technology",
                  tabLabel: "Technology",
                  headlineTitle: "Where Foundational SEO Meets AI-Powered Innovation",
                  headlineDescription:
                    "Strong fundamentals still decide who ranks. We pair them with AI-assisted analysis for large datasets, content patterns and AI search visibility, so your brand appears in Google and in AI-generated answers.",
                  bullets: [
                    "Enterprise technical audit and prioritised fixes",
                    "Migration and replatforming support",
                    "Template, category and content optimisation at scale",
                    "International and multi-site SEO",
                    "Link building and digital PR",
                    "Governance, training and reporting",
                  ],
                  ctaText: "Explore Tech Stack →",
                  ctaHref: "/contact",
                },
                {
                  id: "adaptability",
                  tabLabel: "Adaptability",
                  headlineTitle: "Scale-Ready Frameworks That Fit Your Sprints",
                  headlineDescription:
                    "Our philosophy is to understand your organisation first and the algorithm second. Enterprise SEO fails when it ignores people, processes and priorities, so we design programmes that fit how your teams actually work.",
                  bullets: [
                    "Sprint-aligned execution roadmap",
                    "Cross-team governance & approval workflows",
                    "Quarterly strategy & leadership updates",
                  ],
                  ctaText: "See 90-Day Roadmap →",
                  ctaHref: "/contact",
                },
              ]
            : slug === "on-page-seo"
            ? [
                {
                  id: "expertise",
                  tabLabel: "Expertise",
                  headlineTitle: "A dedicated team that feels like your own",
                  headlineDescription:
                    "You work with seasoned on-page specialists who analyze search intent and execute high-impact page refinements every week.",
                  bullets: [
                    "A strategist who owns your growth plan",
                    "On-page SEO and content specialists working on your site every week",
                    "Weekly updates and a monthly performance review",
                    "Clear priorities, so you always know what is being done and why",
                  ],
                  ctaText: "Meet the Team",
                  ctaHref: "/contact/",
                },
                {
                  id: "technology",
                  tabLabel: "Technology",
                  headlineTitle: "Where Foundational SEO Meets AI-Powered Innovation",
                  headlineDescription:
                    "Strong rankings still start with strong foundations: clear structure, useful content and fast pages. On top of that, we use AI-assisted analysis to find keyword gaps, group search intent and flag thin pages faster. We also shape content so it is easy for AI assistants to understand and quote. Our specialists review every recommendation, so you get speed without guesswork.",
                  bullets: [
                    "Keyword research",
                    "Title and meta tags",
                    "Headings",
                    "Content optimization",
                    "Internal linking",
                    "Schema markup",
                  ],
                  ctaText: "Explore Our Stack",
                  ctaHref: "#process",
                },
                {
                  id: "adaptability",
                  tabLabel: "Adaptability",
                  headlineTitle: "Responsive Optimization Based on Data",
                  headlineDescription:
                    "We monitor keyword movement and search intent updates closely, adapting metadata and content in real time to sustain top positions.",
                  bullets: [
                    "Regular intent and search query alignment",
                    "Content refresh for underperforming pages",
                    "Data-backed roadmap iteration every month",
                  ],
                  ctaText: "Talk to an Expert",
                  ctaHref: "/contact/",
                },
              ]
            : slug === "custom-seo"
            ? [
                {
                  id: "expertise",
                  tabLabel: "Expertise",
                  headlineTitle: "A Dedicated Team That Feels Like Your Own",
                  headlineDescription:
                    "You work with a named strategist, technical lead and content specialist who know your business. No hand-offs, no unreturned emails.",
                  bullets: [
                    "Dedicated account strategist",
                    "Weekly progress updates",
                    "Direct access to your specialists",
                    "Transparent task tracking",
                  ],
                  ctaText: "About Our SEO Team →",
                  ctaHref: "/contact",
                },
                {
                  id: "technology",
                  tabLabel: "Technology",
                  headlineTitle: "Where Foundational SEO Meets AI-Powered Innovation",
                  headlineDescription:
                    "Strong SEO fundamentals still decide who ranks. We pair them with AI-assisted research, content optimisation and AI search visibility work, so your brand is found in Google and in AI-generated answers.",
                  bullets: [
                    "Full technical SEO audit and fixes",
                    "Keyword and competitor research",
                    "On-page and content optimisation",
                    "Link building and digital PR",
                    "Local and international SEO where relevant",
                    "Conversion tracking and reporting",
                  ],
                  ctaText: "Explore Tech Stack →",
                  ctaHref: "/contact",
                },
                {
                  id: "adaptability",
                  tabLabel: "Adaptability",
                  headlineTitle: "Agile SEO Plans That Adjust When the Market Moves",
                  headlineDescription:
                    "We build plans that your leadership team can understand and your sales team can feel. Priorities shift based on actual conversion data and algorithm shifts.",
                  bullets: [
                    "Quarterly strategy refreshes",
                    "Agile bi-weekly sprint deliverables",
                    "Zero long lock-in contracts",
                  ],
                  ctaText: "See Sprint Roadmap →",
                  ctaHref: "/contact",
                },
              ]
            : undefined
        }
        midFeature={
          slug === "enterprise-seo"
            ? {
                videoTitle: "ENTERPRISE SEO SERVICES",
                title: "Where Foundational SEO Meets AI-Powered Innovation: What Is Included in Our Enterprise SEO Services",
                description:
                  "Strong fundamentals still decide who ranks. We pair them with AI-assisted analysis for large datasets, content patterns and AI search visibility, so your brand appears in Google and in AI-generated answers.",
                pills: [
                  "Enterprise technical audit and prioritised fixes",
                  "Migration and replatforming support",
                  "Template, category and content optimisation at scale",
                  "International and multi-site SEO",
                  "Link building and digital PR",
                  "Governance, training and reporting",
                ],
              }
            : slug === "on-page-seo"
            ? {
                videoTitle: "WHAT'S INCLUDED IN OUR SEO SERVICES",
                title: "Where Foundational SEO Meets AI-Powered Innovation",
                description:
                  "Strong rankings still start with strong foundations: clear structure, useful content and fast pages. On top of that, we use AI-assisted analysis to find keyword gaps, group search intent and flag thin pages faster. We also shape content so it is easy for AI assistants to understand and quote. Our specialists review every recommendation, so you get speed without guesswork.",
                pills: [
                  "Keyword research",
                  "Title and meta tags",
                  "Headings",
                  "Content optimization",
                  "Internal linking",
                  "Schema markup",
                ],
              }
            : slug === "custom-seo"
            ? {
                videoTitle: "OUR CUSTOM SEO",
                title: "Where Foundational SEO Meets AI-Powered Innovation: What Is Included in Our Custom SEO Services",
                description:
                  "Strong SEO fundamentals still decide who ranks. We pair them with AI-assisted research, content optimisation and AI search visibility work, so your brand is found in Google and in AI-generated answers.",
                pills: [
                  "Full technical SEO audit and fixes",
                  "Keyword and competitor research",
                  "On-page and content optimisation",
                  "Link building and digital PR",
                  "Local and international SEO where relevant",
                  "Conversion tracking and reporting",
                  "AI search visibility",
                  "Topical authority clusters",
                ],
              }
            : undefined
        }
        expertQuote={
          slug === "enterprise-seo"
            ? {
                title: "How Our Experts Approach Your Success",
                quote:
                  "IGR Digital understood our platform and our internal teams. They turned a messy technical backlog into a clear roadmap, and our organic leads grew steadily.",
                authorName: "Head of Digital",
                authorRole: "Enterprise Brand",
              }
            : slug === "on-page-seo"
            ? {
                title: "How Our SEO Experts Approach Your Success",
                quote:
                  "We start with your Search Console, analytics, pages and competitors. Then we fix the pages that matter most, improve the rest in order of impact and track the results. No shortcuts and no risky tactics.",
                authorName: "SEO Specialist",
                authorRole: "IGR Digital",
              }
            : slug === "custom-seo"
            ? {
                title: "How Our Experts Approach Your Success",
                quote:
                  "IGR Digital gave us a plan that matched how our customers actually search. Within a few months our organic leads were up and our cost per lead was down.",
                authorName: "Marketing Director",
                authorRole: "Growth-Focused Brand",
              }
            : undefined
        }
      />

      {/* 10. Sprint Roadmap / 90-Day Execution Timeline */}
      <SprintRoadmap
        title="How We Drive Predictable Growth in"
        highlightText="90 Days"
        description="Our 90-day framework shows early progress and sets up compounding growth across your whole site."
        closingLine={
          slug === "enterprise-seo"
            ? "Note: Early improvements are common in 90 days. Competitive enterprise keywords usually need 6 to 12 months of consistent work."
            : slug === "on-page-seo"
            ? "SEO takes time, but a 90-day plan gives you milestones, early wins and a roadmap for the quarters ahead."
            : "Note: Early ranking movement is common within 90 days, while competitive keywords typically need 4 to 6 months of consistent work."
        }
        phases={
          slug === "enterprise-seo"
            ? [
                {
                  phase: "Phase 01",
                  timeframe: "Days 1 to 30",
                  headline: "Diagnostic, Rapid Fixes and Quick Wins",
                  focus: "We crawl and audit your site, identify the biggest blockers and ship early fixes on your highest-value templates.",
                  deliverables: [
                    "Full technical and indexation audit",
                    "Crawl budget and duplicate content review",
                    "Priority fixes for key templates",
                  ],
                  expectedMilestone: "Crawl blockers eliminated and priority template fixes live.",
                  tagColor: "blue",
                  roiMetric: "Diagnostic Cleanliness",
                  speedBadge: "Days 1 to 30",
                },
                {
                  phase: "Phase 02",
                  timeframe: "Days 31 to 60",
                  headline: "Topical Authority, Content and Site Structure",
                  focus: "We build the structure and content that prove expertise at scale, improving internal linking, hubs and templates.",
                  deliverables: [
                    "Site architecture and internal linking plan",
                    "Template and metadata optimisation",
                    "Content roadmap for priority topics",
                  ],
                  expectedMilestone: "Site architecture expanded and template metadata streamlined.",
                  tagColor: "yellow",
                  roiMetric: "Authority Surge",
                  speedBadge: "Days 31 to 60",
                },
                {
                  phase: "Phase 03",
                  timeframe: "Days 61 to 90",
                  headline: "Compounding Authority and Measurable Results",
                  focus: "We add authority through editorial links, review early results and plan the next quarter with your stakeholders.",
                  deliverables: [
                    "Digital PR and link building",
                    "Ranking, traffic and lead review",
                    "Quarterly roadmap and governance update",
                  ],
                  expectedMilestone: "High-tier editorial links secured; quarterly roadmap presented to stakeholders.",
                  tagColor: "green",
                  roiMetric: "Pipeline ROI",
                  speedBadge: "Days 61 to 90",
                },
              ]
            : slug === "on-page-seo"
            ? [
                {
                  phase: "Phase 01",
                  timeframe: "Days 1-30",
                  headline: "Diagnose and Plan",
                  focus: "On-page SEO audit, competitor analysis, keyword research and page mapping.",
                  deliverables: [
                    "On-page SEO audit and competitor analysis",
                    "Keyword research and page mapping",
                    "Priority list of page fixes",
                  ],
                  expectedMilestone: "Audit completed, keywords mapped, and priority page fixes determined.",
                  tagColor: "blue",
                  roiMetric: "Diagnose and Plan",
                  speedBadge: "Days 1-30",
                },
                {
                  phase: "Phase 02",
                  timeframe: "Days 31-60",
                  headline: "Optimize and Build",
                  focus: "Optimize titles, meta tags, headings, copy, internal linking, URLs, schema and images.",
                  deliverables: [
                    "Optimize titles, meta tags, headings and copy",
                    "Improve internal linking and URL structure",
                    "Add schema and image optimization",
                  ],
                  expectedMilestone: "Metadata, content, schema and internal links optimized across priority pages.",
                  tagColor: "yellow",
                  roiMetric: "Optimize and Build",
                  speedBadge: "Days 31-60",
                },
                {
                  phase: "Phase 03",
                  timeframe: "Days 61-90",
                  headline: "Scale and Compound",
                  focus: "Expand to more pages, refresh decaying content, and review rankings and conversions.",
                  deliverables: [
                    "Expand to more pages and keywords",
                    "Refresh content that is losing traffic",
                    "Review results and refine the roadmap",
                  ],
                  expectedMilestone: "Compounding keyword rankings and organic traffic growth across catalog.",
                  tagColor: "green",
                  roiMetric: "Scale and Compound",
                  speedBadge: "Days 61-90",
                },
              ]
            : slug === "custom-seo"
            ? [
                {
                  phase: "Phase 01",
                  timeframe: "Days 1 to 30",
                  headline: "Diagnostic, Rapid Fixes and Quick Wins",
                  focus: "Audit, critical technical issues, competitor gaps and early high-value page optimisations.",
                  deliverables: [
                    "Technical and indexation audit",
                    "Keyword and competitor gap analysis",
                    "Priority page fixes",
                    "Conversion tracking calibration",
                  ],
                  expectedMilestone: "Crawl errors fixed, competitor gaps mapped, initial priority page updates live.",
                  tagColor: "blue",
                  roiMetric: "Diagnostic Cleanliness",
                  speedBadge: "Days 1 to 30",
                },
                {
                  phase: "Phase 02",
                  timeframe: "Days 31 to 60",
                  headline: "Topical Authority, Content and Site Structure",
                  focus: "Proving expertise on core topics, improving internal linking and page experience.",
                  deliverables: [
                    "Content calendar and new page creation",
                    "Site architecture and internal links",
                    "On-page optimisation at scale",
                    "Commercial intent alignment",
                  ],
                  expectedMilestone: "Core topic clusters published, internal equity consolidated, rankings moving up.",
                  tagColor: "yellow",
                  roiMetric: "Authority Surge",
                  speedBadge: "Days 31 to 60",
                },
                {
                  phase: "Phase 03",
                  timeframe: "Days 61 to 90",
                  headline: "Compounding Authority and Measurable Results",
                  focus: "Editorial links, brand mentions, and comprehensive goal review against pipeline.",
                  deliverables: [
                    "Link building and digital PR campaigns",
                    "Ranking, traffic and lead review",
                    "Quarterly strategy refresh",
                    "Next 6-month scale roadmap",
                  ],
                  expectedMilestone: "Compounding organic revenue and qualified non-paid leads; refreshed quarterly targets.",
                  tagColor: "green",
                  roiMetric: "Pipeline ROI",
                  speedBadge: "Days 61 to 90",
                },
              ]
            : undefined
        }
      />

      {/* 11. Tech Stack & Enterprise Tooling Ecosystem */}
      <TechStackGrid
        eyebrow={slug === "on-page-seo" ? "TECH STACK" : "ENTERPRISE TOOLING ECOSYSTEM"}
        title="Powered by the Industry's Most"
        highlightText="Sophisticated Tech Stack"
        description={
          slug === "enterprise-seo"
            ? "Large sites need tools that can handle millions of URLs. Our stack helps us find issues faster and prove impact."
            : slug === "on-page-seo"
            ? "We use trusted SEO, analytics and crawling tools to find issues faster and track results accurately."
            : "The right tools help us find opportunities faster and prove the impact of every action."
        }
        tools={
          slug === "enterprise-seo"
            ? [
                {
                  name: "Enterprise Crawling & Log File Analysis",
                  category: "ENTERPRISE CRAWLING & LOG ANALYSIS",
                  description: "See how search bots actually move through your site across millions of dynamic URLs.",
                  badge: "Log Telemetry",
                },
                {
                  name: "Rank & Visibility Tracking",
                  category: "RANK & VISIBILITY TRACKING",
                  description: "Monitor keywords across global markets, regional locations, and mobile devices.",
                  badge: "Global SERP",
                },
                {
                  name: "Keyword & Competitor Research",
                  category: "KEYWORD & COMPETITOR RESEARCH",
                  description: "Reveal gaps and high-intent opportunities across complex industry verticals.",
                  badge: "Revenue Gap Analysis",
                },
                {
                  name: "Analytics & BI Dashboards",
                  category: "ANALYTICS & BI DASHBOARDS",
                  description: "Connect SEO to leads and revenue with executive and task-level telemetry.",
                  badge: "Pipeline Attribution",
                },
                {
                  name: "Content & Template Analysis",
                  category: "CONTENT & TEMPLATE ANALYSIS",
                  description: "Optimise thousands of pages with consistent logic, NLP entities, and schema.",
                  badge: "Scale Optimization",
                },
                {
                  name: "AI Search Monitoring",
                  category: "AI SEARCH MONITORING",
                  description: "Track brand mentions and citations in AI-generated answers.",
                  badge: "LLM Tracking",
                },
              ]
            : slug === "on-page-seo"
            ? [
                {
                  name: "On-Page Audit",
                  category: "ON-PAGE AUDIT",
                  description: "Finds title, heading, content and linking issues across every URL.",
                  badge: "URL Audit",
                },
                {
                  name: "Keyword Research",
                  category: "KEYWORD RESEARCH",
                  description: "Uncovers search intent and keyword gaps.",
                  badge: "Search Intent",
                },
                {
                  name: "Content Analysis",
                  category: "CONTENT ANALYSIS",
                  description: "Compares your pages with top-ranking results.",
                  badge: "Page Comparison",
                },
                {
                  name: "Rank Tracking",
                  category: "RANK TRACKING",
                  description: "Monitors keyword movement for every mapped page.",
                  badge: "SERP Tracking",
                },
                {
                  name: "Analytics and Reporting",
                  category: "ANALYTICS AND REPORTING",
                  description: "Connects organic traffic to leads and revenue.",
                  badge: "Lead Telemetry",
                },
                {
                  name: "Schema and Structured Data",
                  category: "SCHEMA AND STRUCTURED DATA",
                  description: "Earns rich results for articles, products, reviews and FAQs.",
                  badge: "Rich Snippets",
                },
              ]
            : slug === "custom-seo"
            ? [
                {
                  name: "Crawling & Technical Audits",
                  category: "CRAWLING & TECHNICAL AUDITS",
                  description: "Find and fix site issues before they cost rankings across all search engines.",
                  badge: "Deep Spider",
                },
                {
                  name: "Rank & Visibility Tracking",
                  category: "RANK & VISIBILITY TRACKING",
                  description: "Monitor keyword movement daily across desktop, mobile, and geo-specific SERPs.",
                  badge: "Daily Sync",
                },
                {
                  name: "Keyword & Competitor Research",
                  category: "KEYWORD & COMPETITOR RESEARCH",
                  description: "Reveal gaps and high-intent opportunities your competitors have missed.",
                  badge: "Intent Modeling",
                },
                {
                  name: "Analytics & Reporting",
                  category: "ANALYTICS & REPORTING",
                  description: "Connect SEO activity directly to leads, pipeline, and closed revenue.",
                  badge: "Closed-Loop Attribution",
                },
                {
                  name: "Content Optimisation",
                  category: "CONTENT OPTIMISATION",
                  description: "Align pages with search intent, semantic NLP depth, and buyer needs.",
                  badge: "Topical Depth",
                },
                {
                  name: "AI Search Monitoring",
                  category: "AI SEARCH MONITORING",
                  description: "Track brand mentions and citations in AI-generated answers.",
                  badge: "LLM Tracking",
                },
              ]
            : undefined
        }
      />

      {/* 12. Free Interactive Audit & Blueprint Quote Intake */}
      <AuditQuoteWidget
        eyebrow={slug === "on-page-seo" ? "FREE AUDIT" : "FREE WEBSITE AUDIT"}
        title={slug === "on-page-seo" ? "Discover What's Holding Your Website Back from Page #1" : "Discover What's Holding Your Website Back From Page #1"}
        description={
          slug === "enterprise-seo"
            ? "Get a free audit from our enterprise SEO team. We will review your site and share the technical, content and authority gaps limiting your growth."
            : slug === "on-page-seo"
            ? "Get a free on-page SEO audit covering your titles, meta tags, headings, content and internal links, plus your biggest keyword opportunities. You get clear, actionable findings whether or not you work with us."
            : "Get a free, no-obligation SEO audit from our team. We will review your site and send a clear list of the technical, content and authority gaps limiting your rankings."
        }
        formTitle={slug === "enterprise-seo" ? "Get Your Free Enterprise SEO Audit" : slug === "on-page-seo" ? "Request Your Free On-Page SEO Audit" : "Get Your Free SEO Audit"}
        buttonText={slug === "on-page-seo" ? "Request My Free Audit" : "Get My Free SEO Audit"}
        isLinkAudit={false}
        bullets={
          slug === "enterprise-seo"
            ? [
                "Technical health and crawl review",
                "Top keyword and template opportunities",
                "Competitor comparison",
                "Priority action plan",
              ]
            : slug === "on-page-seo"
            ? [
                "Titles, meta tags and headings review",
                "Content depth and keyword mapping",
                "Internal linking and schema audit",
                "Actionable priority fix roadmap",
              ]
            : undefined
        }
      />

      {/* 13. Pricing Section */}
      <PricingSection
        eyebrow={data.pricing.eyebrow}
        title={data.pricing.title}
        description={data.pricing.description}
        plans={data.pricing.plans}
      />

      {/* 14. Why Choose Us (Struggle vs Solution for Custom/B2B SEO vs Standard 6-Card Grid) */}
      {slug === "custom-seo" || slug === "enterprise-seo" || slug === "content-marketing" ? (
        <StruggleVsSolutionSection
          eyebrow={data.whyChooseUs.eyebrow}
          title={data.whyChooseUs.title}
          description={data.whyChooseUs.description}
          struggleHeaderTitle="Your Search Market Struggles"
          solutionHeaderTitle="Our Enterprise-Grade Solution"
          benefits={data.whyChooseUs.benefits}
        />
      ) : (
        <WhyChooseUs
          eyebrow={data.whyChooseUs.eyebrow}
          title={data.whyChooseUs.title}
          description={data.whyChooseUs.description}
          benefits={data.whyChooseUs.benefits}
        />
      )}

      {/* Mid-Funnel Conversion Banner */}
      <UniversalCtaBanner
        variant="navy-consult"
        eyebrow={slug === "enterprise-seo" ? "PROVEN ENTERPRISE SEO" : slug === "on-page-seo" ? "PROVEN ON-PAGE SEO" : slug === "custom-seo" ? "READY TO BUILD SUSTAINABLE AUTHORITY?" : `READY TO ACCELERATE YOUR ${slug.replace(/-/g, " ").toUpperCase()}?`}
        title={
          slug === "enterprise-seo"
            ? "Ready to Build Sustainable Authority Through Proven Enterprise SEO?"
            : slug === "on-page-seo"
            ? "Ready to Build Sustainable Authority Through Proven On-Page SEO?"
            : slug === "custom-seo"
            ? "Ready to Build Sustainable Authority Through Proven Custom SEO?"
            : `Ready to Build Sustainable Authority Through Proven ${slug.replace(/-/g, " ")}?`
        }
        description={
          slug === "enterprise-seo"
            ? "Stop managing SEO as a list of disconnected tasks. Work with a team that brings strategy, technology and governance together to grow your organic revenue."
            : slug === "on-page-seo"
            ? "Tell us about your site and goals. We will review your pages, show you the gaps and share a clear plan, free of charge."
            : slug === "custom-seo"
            ? "Stop relying on generic SEO packages. Get a plan built for your market, measured against your revenue, and delivered by specialists who treat your growth as their own."
            : "Our expert growth consultants secure measurable ranking improvements, qualified search traffic, and predictable long-term ROI."
        }
        primaryCtaText={slug === "enterprise-seo" ? "Request an Enterprise SEO Consultation" : slug === "on-page-seo" ? "Get a Free SEO Audit" : slug === "custom-seo" ? "Book My Free SEO Strategy Call" : "Get a Free Consultation"}
        primaryCtaHref={slug === "on-page-seo" ? "/free-website-audit-services/" : "/contact"}
        secondaryCtaText={slug === "on-page-seo" ? "Talk to an Expert" : "Chat on WhatsApp"}
        secondaryCtaHref={slug === "on-page-seo" ? "/contact/" : "https://wa.me/919772925270"}
      />

      {/* 15. Comparison Table */}
      <ComparisonTable
        theme={
          slug.includes("link") || slug.includes("guest") || slug.includes("pr")
            ? "orange"
            : slug.includes("local")
              ? "emerald"
              : slug.includes("audit") || slug.includes("consult")
                ? "emerald"
                : slug.includes("ai") || slug.includes("aeo")
                  ? "purple"
                  : slug.includes("ppc") || slug.includes("performance")
                    ? "emerald"
                    : "blue"
        }
        eyebrow={data.comparisonTable.eyebrow}
        title={data.comparisonTable.title}
        description={data.comparisonTable.description}
        usLabel={data.comparisonTable.usLabel}
        competitorsLabel={data.comparisonTable.competitorsLabel}
        inHouseLabel={data.comparisonTable.inHouseLabel}
        rows={data.comparisonTable.rows}
      />

      {/* 16. Process (How We Work) */}
      <HowWeWork
        eyebrow={data.process.eyebrow}
        title={data.process.title}
        highlightText={data.process.highlightText}
        description={data.process.description}
        steps={data.process.steps}
        ctaText={data.process.ctaText}
        ctaButtonText={data.process.ctaButtonText}
        ctaHref={data.process.ctaHref}
      />

      {/* 17. Service Content & Sidebar */}
      <ServiceContent
        eyebrow={data.serviceContent.eyebrow}
        title={data.serviceContent.title}
        intro={data.serviceContent.intro}
        content={data.serviceContent.content}
        sidebarTitle={data.serviceContent.sidebarTitle}
        sidebarDescription={data.serviceContent.sidebarDescription}
        sidebarGroups={data.serviceContent.sidebarGroups}
      />

      {/* 18. Team About */}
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

      {/* 19. Mid-Bottom Conversion Banner */}
      <UniversalCtaBanner
        variant="blue-gradient"
        eyebrow="FULL-FUNNEL EXECUTION SQUAD"
        title="Ready to Scale Your Inbound Pipeline With Predictable Revenue Growth?"
        description="Stop leaving search revenue on the table. Our performance specialists audit your funnel and deploy proven acquisition systems."
        primaryCtaText="Claim Free Strategy Session"
        primaryCtaHref="https://wa.me/919772925270"
        secondaryCtaText="Chat on WhatsApp"
        secondaryCtaHref="https://wa.me/919772925270"
      />

      {/* 20. FAQs Section */}
      <FAQSection
        eyebrow={data.faqs?.eyebrow}
        title={data.faqs?.title}
        description={data.faqs?.description}
        faqs={data.faqs?.faqs}
      />

      {/* 21. Blog & Resources Preview */}
      <BlogResourcesPreview
        eyebrow={data.resources?.eyebrow}
        title={data.resources?.title}
        description={data.resources?.description}
        articles={data.resources?.articles || getBlogsByServiceSlug(slug)}
      />

      {/* 22. Final CTA + Big Numbers Closing Stats */}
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
    </>
  );
}
