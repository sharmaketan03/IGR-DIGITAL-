import { siteConfig } from "@/lib/site-config";
import { getServiceUrl } from "@/components/Data/serviceRoutes";
import { buildUrl } from "@/lib/site-config";

export interface PageMetadataConfig {
  slug: string;
  cleanUrl: string;
  title: string;
  description: string;
  serviceType: string;
  serviceName: string;
  datePublished: string;
  dateModified: string;
  keywords: string[];
}

export const PAGES_CONFIG: Record<string, PageMetadataConfig> = {
  "ecommerce-seo": {
    slug: "ecommerce-seo",
    cleanUrl: "/ecommerce-seo-services/",
    title: "Ecommerce SEO Services for Online Stores | IGR Digital",
    description: "Ecommerce SEO services are strategic optimizations designed to increase organic search visibility, qualified traffic, and online sales for digital retail stores. Request a free store audit.",
    serviceType: "Ecommerce SEO Services",
    serviceName: "Ecommerce SEO Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "ecommerce SEO services",
      "ecommerce SEO agency",
      "ecommerce SEO company",
      "product page SEO",
      "category page SEO",
      "ecommerce technical SEO",
      "ecommerce link building",
      "ecommerce content marketing",
      "SEO for online stores"
    ]
  },
  "shopify-seo": {
    slug: "shopify-seo",
    cleanUrl: "/shopify-seo-services/",
    title: "Shopify SEO Agency for Stores | IGR Digital",
    description: "Shopify SEO services for collection pages, product pages, speed and structured data. Get more organic traffic and orders. Free Shopify SEO audit.",
    serviceType: "Shopify SEO Services",
    serviceName: "Shopify SEO Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "Shopify SEO agency",
      "Shopify SEO services",
      "Shopify SEO expert",
      "Shopify SEO audit",
      "Shopify SEO consultant",
      "Shopify collection page SEO",
      "Shopify SEO company"
    ]
  },
  "wordpress-seo": {
    slug: "wordpress-seo",
    cleanUrl: "/wordpress-seo-services/",
    title: "WordPress SEO Services | Fix, Speed & Rank | IGR Digital",
    description: "WordPress SEO services to fix crawl traps, improve Core Web Vitals, and scale keyword rankings. Technical and on-page optimization. Free audit.",
    serviceType: "WordPress SEO Services",
    serviceName: "WordPress SEO Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "WordPress SEO services",
      "WordPress SEO agency",
      "WordPress SEO company",
      "WooCommerce SEO services",
      "WordPress technical SEO"
    ]
  },
  "webflow-seo": {
    slug: "webflow-seo",
    cleanUrl: "/webflow-seo-services/",
    title: "Webflow SEO Agency | SaaS & Modern Brands | IGR Digital",
    description: "Webflow SEO services for SaaS, startups, and tech companies. Clean architecture, CMS collection SEO, and technical performance. Free audit.",
    serviceType: "Webflow SEO Services",
    serviceName: "Webflow SEO Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "Webflow SEO agency",
      "Webflow SEO services",
      "Webflow SEO consultant",
      "Webflow technical SEO"
    ]
  },
  "link-building": {
    slug: "link-building",
    cleanUrl: "/link-building-services/",
    title: "Link Building Services | High-Authority Editorial Backlinks | IGR Digital",
    description: "High-authority link building services designed to improve domain authority, organic rankings, and referral traffic. Safe, manual outreach.",
    serviceType: "Link Building Services",
    serviceName: "Link Building Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "link building services",
      "link building agency",
      "editorial backlinks",
      "contextual link building"
    ]
  },
  "guest-posting": {
    slug: "guest-posting",
    cleanUrl: "/guest-posting-services/",
    title: "Guest Posting Services | Niche Relevant Outreach | IGR Digital",
    description: "Contextual guest posting services on genuine industry blogs. Manual outreach, editorial content, and contextual backlinks.",
    serviceType: "Guest Posting Services",
    serviceName: "Guest Posting Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "guest posting services",
      "guest post agency",
      "blogger outreach services"
    ]
  },
  "digital-pr": {
    slug: "digital-pr",
    cleanUrl: "/digital-pr-services/",
    title: "Digital PR Services | Authority & Brand Citations | IGR Digital",
    description: "Data-driven digital PR campaigns that earn top-tier media coverage, authoritative brand mentions, and organic backlinks.",
    serviceType: "Digital PR Services",
    serviceName: "Digital PR Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "digital PR services",
      "digital PR agency",
      "brand citations",
      "editorial press coverage"
    ]
  },
  "custom-seo": {
    slug: "custom-seo",
    cleanUrl: "/custom-seo-services/",
    title: "Custom SEO Services | Tailored Growth Solutions | IGR Digital",
    description: "Tailored SEO strategies built around your commercial goals, tech stack, and market competition. No cookie-cutter packages.",
    serviceType: "Custom SEO Services",
    serviceName: "Custom SEO Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "custom SEO services",
      "bespoke SEO agency",
      "tailored SEO strategies"
    ]
  },
  "ai-seo": {
    slug: "ai-seo",
    cleanUrl: "/services/ai-search/",
    title: "AI SEO Services | GEO & ChatGPT Visibility | IGR Digital",
    description: "AI SEO services to get your brand cited in ChatGPT, Google AI Overviews and Perplexity. GEO, AEO and entity optimization.",
    serviceType: "AI SEO Services",
    serviceName: "AI SEO Optimization Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "AI SEO services",
      "generative engine optimization",
      "GEO services",
      "ChatGPT SEO"
    ]
  },
  "aeo": {
    slug: "aeo",
    cleanUrl: "/aeo-services/",
    title: "Answer Engine Optimization (AEO) Services | IGR Digital",
    description: "Position your brand as the primary source in conversational AI search engines, voice search, and Google AI answers.",
    serviceType: "Answer Engine Optimization",
    serviceName: "AEO Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "AEO services",
      "answer engine optimization",
      "voice search SEO"
    ]
  },
  "ppc": {
    slug: "ppc",
    cleanUrl: "/services/ppc-advertising/",
    title: "PPC Management Services | Paid Media & Ads | IGR Digital",
    description: "High-ROI PPC advertising across Google, Meta, and LinkedIn designed to reduce cost per lead and maximize return on ad spend.",
    serviceType: "PPC Advertising Services",
    serviceName: "PPC Advertising Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "PPC management services",
      "paid search agency",
      "PPC agency"
    ]
  },
  "google-ads": {
    slug: "google-ads",
    cleanUrl: "/services/ppc/google-ads/",
    title: "Google Ads Management Services | High-Converting Search | IGR Digital",
    description: "Certified Google Ads partner management for Search, Shopping, Performance Max, and Remarketing campaigns.",
    serviceType: "Google Ads Management",
    serviceName: "Google Ads Management",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "Google Ads agency",
      "Google Ads management",
      "PMax management"
    ]
  },
  "meta-ads": {
    slug: "meta-ads",
    cleanUrl: "/services/ppc/meta-ads/",
    title: "Meta Ads Agency | Facebook & Instagram Growth | IGR Digital",
    description: "Scale paid social acquisition on Facebook and Instagram with conversion creative, full-funnel targeting, and attribution tracking.",
    serviceType: "Meta Ads Management",
    serviceName: "Meta Ads Management",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "Meta ads agency",
      "Facebook ads agency",
      "Instagram ads agency"
    ]
  },
  "linkedin-ads": {
    slug: "linkedin-ads",
    cleanUrl: "/services/ppc/linkedin-ads/",
    title: "LinkedIn Ads Agency | B2B Demand Generation | IGR Digital",
    description: "Target enterprise decision-makers, senior buyers, and B2B accounts with high-intent LinkedIn ad campaigns and ABM strategies.",
    serviceType: "LinkedIn Ads Management",
    serviceName: "LinkedIn Ads Management",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "LinkedIn ads agency",
      "B2B LinkedIn marketing",
      "ABM advertising"
    ]
  },
  "content-marketing": {
    slug: "content-marketing",
    cleanUrl: "/content-marketing-services/",
    title: "Content Marketing Services | Commercial Authority | IGR Digital",
    description: "Strategic content marketing that drives organic search rankings, answers buyer questions, and turns readers into customers.",
    serviceType: "Content Marketing Services",
    serviceName: "Content Marketing Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "content marketing services",
      "content marketing agency",
      "SEO content strategy"
    ]
  },
  "social-media": {
    slug: "social-media",
    cleanUrl: "/social-media-services/",
    title: "Social Media Marketing Services | Brand Engagement | IGR Digital",
    description: "Full-service social media management, organic community growth, and content distribution across key platforms.",
    serviceType: "Social Media Marketing",
    serviceName: "Social Media Marketing",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "social media marketing services",
      "social media management agency"
    ]
  },
  "ecommerce-marketing": {
    slug: "ecommerce-marketing",
    cleanUrl: "/ecommerce-marketing-services/",
    title: "Ecommerce Marketing Services | Multi-Channel Growth | IGR Digital",
    description: "Integrated ecommerce marketing combining search, paid media, and conversion optimization for digital storefronts.",
    serviceType: "Ecommerce Marketing",
    serviceName: "Ecommerce Marketing Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "ecommerce marketing services",
      "ecommerce growth agency"
    ]
  },
  "b2b-marketing": {
    slug: "b2b-marketing",
    cleanUrl: "/b2b-marketing-services/",
    title: "B2B Marketing Services | Pipeline & Account Growth | IGR Digital",
    description: "Drive qualified sales pipeline, account-based demand, and qualified meetings for high-ticket B2B businesses.",
    serviceType: "B2B Marketing Services",
    serviceName: "B2B Marketing Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "B2B marketing services",
      "B2B demand generation",
      "ABM services"
    ]
  },
  "performance-marketing": {
    slug: "performance-marketing",
    cleanUrl: "/performance-marketing-services/",
    title: "Performance Marketing Services | Scalable Revenue | IGR Digital",
    description: "Data-led performance marketing designed to scale customer acquisition, lower blended CAC, and increase return on investment.",
    serviceType: "Performance Marketing",
    serviceName: "Performance Marketing Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "performance marketing services",
      "performance marketing agency"
    ]
  },
  "local-seo": {
    slug: "local-seo",
    cleanUrl: "/services/seo/local-seo/",
    title: "Local SEO Services | Google Maps & Local Pack Visibility | IGR Digital",
    description: "Local SEO services to rank in the Google Map Pack and local search. Google Business Profile optimization, local citations, and geo-targeted landing pages.",
    serviceType: "Local SEO Services",
    serviceName: "Local SEO Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "local SEO services",
      "local SEO agency",
      "Google Business Profile optimization",
      "map pack rankings"
    ]
  },
  "enterprise-seo": {
    slug: "enterprise-seo",
    cleanUrl: "/services/seo/enterprise-seo/",
    title: "Enterprise SEO Services | Scalable Search Growth | IGR Digital",
    description: "Enterprise SEO for websites with thousands or millions of pages. Technical infrastructure, automated internal linking, and international SEO.",
    serviceType: "Enterprise SEO Services",
    serviceName: "Enterprise SEO Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "enterprise SEO services",
      "enterprise SEO agency",
      "large website SEO"
    ]
  },
  "on-page-seo": {
    slug: "on-page-seo",
    cleanUrl: "/services/seo/on-page-seo/",
    title: "On-Page SEO Services | Content & Semantic Optimization | IGR Digital",
    description: "On-page SEO services to optimize titles, headings, search intent, internal linking, and semantic entity coverage for target keywords.",
    serviceType: "On-Page SEO Services",
    serviceName: "On-Page SEO Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "on-page SEO services",
      "on-page optimization",
      "content optimization"
    ]
  },
  "technical-audit": {
    slug: "technical-audit",
    cleanUrl: "/services/seo/technical-seo/",
    title: "Technical SEO Audit Services | Architecture & Crawlability | IGR Digital",
    description: "In-depth technical SEO audits covering crawlability, indexation, Core Web Vitals, site architecture, and rendering performance.",
    serviceType: "Technical SEO Services",
    serviceName: "Technical SEO Audit Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "technical SEO audit",
      "technical SEO services",
      "site crawl audit"
    ]
  },
  "consultancy": {
    slug: "consultancy",
    cleanUrl: "/services/seo-consulting/",
    title: "SEO Consulting Services | Strategic Organic Direction | IGR Digital",
    description: "Strategic SEO consulting for in-house marketing teams, leadership, and product leaders looking for senior SEO direction.",
    serviceType: "SEO Consulting Services",
    serviceName: "SEO Consulting Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "SEO consulting services",
      "SEO consultant",
      "organic search consultant"
    ]
  },
  "free-audit": {
    slug: "free-audit",
    cleanUrl: "/free-website-audit-services/",
    title: "Free Website Audit for SEO | Uncover Traffic Opportunities | IGR Digital",
    description: "Get a comprehensive free SEO audit of your website. We identify technical bottlenecks, keyword opportunities, and quick wins.",
    serviceType: "Website Audit Services",
    serviceName: "Free Website Audit Services",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
    keywords: [
      "free website audit",
      "free SEO audit",
      "SEO audit report"
    ]
  }
};

export function getPageConfig(slug: string): PageMetadataConfig | undefined {
  return PAGES_CONFIG[slug];
}

