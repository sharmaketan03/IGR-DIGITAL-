import type { ServicePageData } from "@/components/Data/servicePageData";
import { digitalMarketingServiceData } from "@/components/Data/servicePageData";
import { ecommerceSeoData } from "./ecommerceSeo";
import { shopifySeoData } from "./shopifySeo";
import { wordpressSeoData } from "./wordpressSeo";
import { webflowSeoData } from "./webflowSeo";
import { linkBuildingData } from "./linkBuilding";
import { guestPostingData } from "./guestPosting";
import { digitalPrData } from "./digitalPr";
import { customSeoData } from "./customSeo";
import { enterpriseSeoData } from "./enterpriseSeo";
import { onPageSeoData } from "./onPageSeo";
import { localSeoData } from "./localSeo";
import { technicalAuditData } from "./technicalAudit";
import { seoConsultingData } from "./seoConsulting";
import { ppcData } from "./ppc";
import { googleAdsData } from "./googleAds";
import { metaAdsData } from "./metaAds";
import { linkedinAdsData } from "./linkedinAds";
import { aiSeoData } from "./aiSeo";

/* =========================================================================
   GENERATE DERIVED SERVICE DATA FOR ALL SERVICES
   ========================================================================= */

function createServiceData(
  title: string,
  eyebrow: string,
  headline: string,
  paragraph: string,
  stat1: { value: number; suffix: string; label: string; sub?: string },
  stat2: { value: number; suffix: string; label: string; sub?: string },
  stat3: { value: number; suffix: string; label: string; sub?: string },
  pricingTitle: string,
  pricingDesc: string,
  contentBullets: string[],
  relatedLinks: { label: string; href: string }[]
): ServicePageData {
  return {
    ...digitalMarketingServiceData,
    hero: {
      ...digitalMarketingServiceData.hero,
      eyebrow,
      headline,
      paragraph,
      circles: [
        {
          id: "stat-1",
          value: stat1.value,
          suffix: stat1.suffix,
          label: stat1.label,
          sub: stat1.sub,
          backText: "Measurable impact on organic visibility and business growth.",
          className: "circle-blue",
        },
        {
          id: "stat-2",
          value: stat2.value,
          suffix: stat2.suffix,
          label: stat2.label,
          sub: stat2.sub,
          backText: "Focused on conversion-driven search engine outcomes.",
          className: "circle-violet",
        },
        {
          id: "stat-3",
          value: stat3.value,
          suffix: stat3.suffix,
          label: stat3.label,
          sub: stat3.sub,
          backText: "Managed end-to-end by dedicated search specialists.",
          className: "circle-navy",
        },
      ],
    },
    pricing: {
      ...digitalMarketingServiceData.pricing,
      title: pricingTitle,
      description: pricingDesc,
    },
    whyChooseUs: {
      ...digitalMarketingServiceData.whyChooseUs,
      eyebrow: `${title.toUpperCase()} EXPERTISE`,
      title: `Why Industry Leaders Trust Our ${title}`,
      description: `We build sustainable search visibility and commercial acquisition channels engineered specifically around ${title}.`,
    },
    team: {
      eyebrow: `${title} Strategists`,
      title: `${title} engineered by`,
      highlightText: "dedicated growth experts.",
      description: `Our specialized team brings decades of combined hands-on experience driving search velocity and technical precision for ${title}.`,
      cards: [
        {
          eyebrow: `${title} Architecture`,
          title: "Strategic execution from day one.",
          description: `Custom roadmap tailored to high-converting buyer intent and algorithm shifts in ${title}.`,
          image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80&fm=webp",
          className: "lg:col-span-5 lg:row-span-2 min-h-[560px]",
        },
        {
          eyebrow: "Technical Audit",
          title: "Eliminating crawl & UX roadblocks.",
          description: "Ensuring frictionless rendering, high speed, and clean semantic architecture.",
          image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80&fm=webp",
          className: "lg:col-span-3 min-h-[270px]",
        },
        {
          eyebrow: "Content & E-E-A-T",
          title: "High-authority topic clusters.",
          description: "Crafting authoritative editorial assets that build brand equity and earn backlinks.",
          image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80&fm=webp",
          className: "lg:col-span-4 min-h-[270px]",
        },
        {
          eyebrow: "Performance Tracking",
          title: "Measurable revenue attribution.",
          description: "Continuous telemetry monitoring conversions, organic inquiries, and commercial ROI.",
          image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80&fm=webp",
          className: "lg:col-span-4 min-h-[270px]",
        },
        {
          eyebrow: "Dedicated Partnership",
          title: "Transparent sprint communication.",
          description: "Bi-weekly syncs and dedicated Slack channel with senior strategists.",
          image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80&fm=webp",
          className: "lg:col-span-3 min-h-[270px]",
        },
      ],
      footerTitle: `Ready to accelerate your ${title} results?`,
      footerDescription: "Request a custom competitive teardown and opportunity blueprint today.",
      ctaText: `Schedule ${title} Consultation`,
      ctaHref: "/contact",
    },
    serviceContent: {
      ...digitalMarketingServiceData.serviceContent,
      eyebrow,
      title: `${title} built around your business growth goals.`,
      intro: paragraph,
      content: [
        {
          heading: `What Makes Our ${title} Different?`,
          paragraphs: [
            `${title} is designed to give your business an undeniable organic advantage. We align search intent with technical best practices to build sustainable search market share.`,
            `Our approach connects audience research, competitor intelligence, and on-page precision to attract visitors ready to engage and convert.`,
          ],
          bullets: contentBullets,
        },
        {
          heading: `Strategic Execution & Measurable Results`,
          paragraphs: [
            `We continuously analyze search trends, user engagement, and algorithmic shifts to refine your strategy and defend your market visibility against aggressive competitors.`,
          ],
        },
      ],
      sidebarGroups: [
        {
          title: "Related Services",
          links: relatedLinks,
        },
        ...digitalMarketingServiceData.serviceContent.sidebarGroups,
      ],
    },
  };
}

/* =========================================================================
   SERVICES REGISTRY MAP (MATCHES ALL MENU & MEGA MENU SLUGS)
   ========================================================================= */

export const servicesRegistry: Record<string, ServicePageData> = {
  // 1. Digital Marketing Main
  "digital-marketing": digitalMarketingServiceData,

  // 2. Platform SEO
  "ecommerce-seo": ecommerceSeoData,
  "shopify-seo": shopifySeoData,
  "wordpress-seo": wordpressSeoData,
  "webflow-seo": webflowSeoData,

  // 3. Off-Page SEO
  "link-building": linkBuildingData,
  "guest-posting": guestPostingData,
  "digital-pr": digitalPrData,

  // 4. Core SEO
  "custom-seo": customSeoData,
  "local-seo": localSeoData,
  "enterprise-seo": enterpriseSeoData,
  "on-page-seo": onPageSeoData,

  // 5. Consulting
  "consultancy": seoConsultingData,
  "seo-consulting": seoConsultingData,
  "free-audit": createServiceData(
    "Free Website Audit",
    "INSTANT SEARCH DIAGNOSTICS & GAP ANALYSIS",
    "Claim Your Comprehensive Website & Competitor SEO Audit",
    "Discover what is holding your website back from top rankings. We analyze your technical health, keyword opportunities, and backlink gaps.",
    { value: 48, suffix: "hr", label: "DELIVERY TIMELINE" },
    { value: 35, suffix: "+", label: "POINTS INSPECTED" },
    { value: 100, suffix: "%", label: "FREE & NO OBLIGATION" },
    "Actionable audit delivered by real search strategists",
    "Identify your top 3 lowest-hanging organic growth opportunities immediately.",
    ["Indexation & crawl health overview", "Top competitor keyword gap comparison", "Mobile speed & Core Web Vitals score", "Prioritized quick-win checklist"],
    [
      { label: "Technical Audit", href: "/services/seo/technical-seo/" },
      { label: "SEO Consultancy", href: "/services/seo-consulting/" },
      { label: "Custom SEO", href: "/custom-seo-services/" },
    ]
  ),
  "technical-audit": technicalAuditData,

  // 6. Paid Media & Digital Marketing (from MegaMenu)
  "google-ads": googleAdsData,
  "meta-ads": metaAdsData,
  "linkedin-ads": linkedinAdsData,

  "content-marketing": createServiceData(
    "Content Marketing",
    "AUTHORITY CONTENT & INBOUND REVENUE",
    "Content Marketing That Educates, Ranks, and Converts Readers Into Buyers",
    "Stop publishing generic blogs that nobody reads. We engineer high-value data studies, strategic topic clusters, and customer acquisition copy that drives organic pipelines.",
    { value: 340, suffix: "%", label: "INBOUND TRAFFIC GROWTH", sub: "Over 12 months" },
    { value: 45, suffix: "%", label: "MORE LEADS CAPTURED", sub: "Through contextual lead magnets" },
    { value: 1200, suffix: "+", label: "HIGH-RANKING ASSETS PUBLISHED" },
    "Content marketing retainers focused on customer acquisition",
    "End-to-end editorial calendar, expert writing, graphic design, and search syndication.",
    [
      "Topic cluster & content pillar strategy",
      "Original industry research, whitepapers, and reports",
      "Conversion-focused copywriting with embedded CTAs",
      "Multi-channel content syndication and newsletter repurposing",
    ],
    [
      { label: "Social Media Management", href: "/social-media-services/" },
      { label: "On-Page SEO", href: "/services/seo/on-page-seo/" },
      { label: "Digital PR", href: "/digital-pr-services/" },
    ]
  ),

  "social-media": createServiceData(
    "Social Media Management",
    "BRAND ENGAGEMENT & COMMUNITY BUILDING",
    "Transform Casual Followers Into Loyal, Repeat Brand Advocates",
    "Build a magnetic social media presence. We take care of viral short-form video production, daily community management, brand voice consistency, and high-engagement reels.",
    { value: 380, suffix: "%", label: "ENGAGEMENT RATE LIFT", sub: "Across all channels" },
    { value: 250, suffix: "K+", label: "REACH PER CAMPAIGN", sub: "Organic discovery" },
    { value: 98, suffix: "%", label: "COMMUNITY RESPONSE RATE" },
    "Social media management plans for modern brands",
    "Daily posting, reels production, influencer partnerships, and audience interaction.",
    [
      "Short-form video scripting, editing, and reels production",
      "Daily community engagement and direct message management",
      "Brand aesthetic & cohesive visual feed curation",
      "Social listening, trend-jacking, and viral format testing",
    ],
    [
      { label: "Content Marketing", href: "/content-marketing-services/" },
      { label: "Meta Ads", href: "/services/ppc/meta-ads/" },
      { label: "Digital PR", href: "/digital-pr-services/" },
    ]
  ),

  /* =========================================================================
     NEW REQUESTED SERVICES: AI-SEO, AEO, PPC, ECOM-MARKETING, B2B, PERF-MKTG
     ========================================================================= */

  "ai-seo": aiSeoData,
  "ai-search": aiSeoData,

  "aeo": createServiceData(
    "Answer Engine Optimization (AEO)",
    "ZERO-CLICK CITATIONS & AI ANSWER DOMINANCE",
    "Win Position Zero Across Perplexity, SearchGPT & Voice Assistants",
    "Users don't just click blue links anymore—they ask conversational questions. We structure your digital assets so AI answer engines quote your brand as the definitive answer.",
    { value: 3.8, suffix: "x", label: "ZERO-CLICK BRAND REACH", sub: "Conversational answer capture" },
    { value: 89, suffix: "%", label: "FAQ SCHEMA ACCREDITATION", sub: "Direct answer ingestion" },
    { value: 24, suffix: "/7", label: "AI BOT TELEMETRY MONITORING" },
    "Answer Engine Optimization (AEO) strategy & deployment",
    "Conversational intent mapping, direct answer blocks, nested JSON-LD, and authoritative consensus building.",
    [
      "Perplexity AI & SearchGPT source inclusion engineering",
      "Direct answer concise formatting & microdata injection",
      "Entity graph validation on Wikidata, Crunchbase & Schema.org",
      "Voice search & conversational prompt modeling",
    ],
    [
      { label: "AI Search Optimization", href: "/services/ai-search/" },
      { label: "Content Marketing", href: "/content-marketing-services/" },
      { label: "Custom SEO", href: "/custom-seo-services/" },
    ]
  ),

  ppc: ppcData,
  "ppc-advertising": ppcData,

  "ecommerce-marketing": createServiceData(
    "Full-Funnel E-commerce Marketing",
    "D2C & STOREFRONT REVENUE ACCELERATION",
    "Turn Browsers Into Buyers With High-Converting Full-Funnel E-commerce Marketing",
    "Scale your online store profitably. We integrate high-ROAS Meta and Google Shopping campaigns with automated email/SMS retention flows and store conversion rate optimization.",
    { value: 460, suffix: "%", label: "GMV REVENUE INCREASE", sub: "Average first 6 months" },
    { value: 3.8, suffix: "x", label: "BLENDED STORE ROAS", sub: "Paid + Organic + Retention" },
    { value: 32, suffix: "%", label: "REPEAT CUSTOMER RATE", sub: "Via Klaviyo automation" },
    "End-to-end ecommerce growth retainers for modern brands",
    "Google Shopping, Meta Advantage+ catalogs, TikTok Shop, Klaviyo email/SMS, and checkout CRO.",
    [
      "Google Performance Max & Shopping product feed optimization",
      "High-converting UGC video creatives & Instagram Shopping funnels",
      "Klaviyo automated flows: abandoned cart, browse abandonment, post-purchase winback",
      "Average Order Value (AOV) upsell and cross-sell architecture",
    ],
    [
      { label: "E-commerce SEO", href: "/ecommerce-seo-services/" },
      { label: "Shopify SEO", href: "/shopify-seo-services/" },
      { label: "Performance Marketing", href: "/performance-marketing-services/" },
    ]
  ),

  "b2b-marketing": createServiceData(
    "B2B & Account-Based Marketing (ABM)",
    "QUALIFIED PIPELINE & HIGH-TICKET DEALS",
    "Win High-Value Enterprise Deals with Targeted Account-Based Marketing",
    "Shorten sales cycles and engage real decision-makers. We build unified B2B demand generation funnels across LinkedIn, Google Ads, executive thought leadership, and gated assets.",
    { value: 72, suffix: "%", label: "SALES-QUALIFIED PIPELINE", sub: "Enterprise accounts" },
    { value: 4.2, suffix: "x", label: "OPPORTUNITY VELOCITY", sub: "Faster deal closing" },
    { value: 92, suffix: "%", label: "DECISION-MAKER MATCH RATE", sub: "Target account lists" },
    "Full-funnel B2B demand generation and ABM retainers",
    "LinkedIn Ads, programmatic IP account targeting, HubSpot CRM syncing, and high-ticket sales collateral.",
    [
      "Named account Account-Based Marketing (ABM) targeting by company and tier",
      "Executive thought leadership and LinkedIn sponsored content",
      "High-converting B2B whitepapers, calculators, and demo booking pages",
      "Lead scoring, automated qualification, and multi-touch pipeline attribution",
    ],
    [
      { label: "LinkedIn Ads", href: "/services/ppc/linkedin-ads/" },
      { label: "Content Marketing", href: "/content-marketing-services/" },
      { label: "PPC Advertising", href: "/services/ppc-advertising/" },
    ]
  ),

  "performance-marketing": createServiceData(
    "Data-Driven Performance Marketing",
    "CROSS-CHANNEL SCALE & MAXIMUM ROAS",
    "Scale Your Business with Scientific, Data-Backed Performance Marketing",
    "No vanity metrics. We deploy cross-channel paid media (Search, Social, Display, Retargeting) tightly synchronized to your customer acquisition costs (CAC) and customer lifetime value (LTV).",
    { value: 5.2, suffix: "x", label: "BLENDED CAMPAIGN ROAS", sub: "Profitable scaling" },
    { value: 42, suffix: "%", label: "LOWER BLENDED CAC", sub: "Customer acquisition cost" },
    { value: 100, suffix: "%", label: "REVENUE ATTRIBUTION TRANSPARENCY" },
    "Performance marketing retainers built for rapid scale",
    "Media buying, multi-variant creative testing, server-side tracking, and Looker Studio real-time dashboards.",
    [
      "Omnichannel budget allocation across Google, Meta, TikTok, and Bing",
      "Continuous creative testing sprints (50+ hooks & angles per month)",
      "Server-side tracking (CAPI) and multi-touch algorithmic attribution",
      "Weekly strategic pacing calls and transparent margin monitoring",
    ],
    [
      { label: "PPC Advertising", href: "/services/ppc-advertising/" },
      { label: "E-commerce Marketing", href: "/ecommerce-marketing-services/" },
      { label: "B2B Marketing", href: "/b2b-marketing-services/" },
    ]
  ),
};

/* =========================================================================
   HELPER FUNCTION TO RETRIEVE DATA BY SLUG WITH FALLBACK
   ========================================================================= */

export function getServiceDataBySlug(slug: string): ServicePageData {
  return servicesRegistry[slug] || digitalMarketingServiceData;
}
