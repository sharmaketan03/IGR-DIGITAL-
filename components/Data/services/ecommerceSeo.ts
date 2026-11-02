import {
  ShoppingCart,
  TrendingUp,
  Search,
  Target,
  BarChart3,
  Rocket,
  ShieldCheck,
  CheckCircle2,
  Headphones,
  Zap,
} from "lucide-react";
import { siteContent } from "@/components/Data/homeData";
import { servicesComparison } from "@/components/Data/servicedata";
import type { ServicePageData } from "@/components/Data/servicePageData";
import { ECOMMERCE_SEO_PAGE_CONTENT } from "@/content/ecommerce-seo";

export const ecommerceSeoData: ServicePageData = {
  hero: {
    eyebrow: "ECOMMERCE SEO SERVICES",
    headline: "Ecommerce SEO Services That Turn Search Traffic Into Sales",
    paragraph:
      "Ecommerce SEO services are strategic optimizations designed to increase organic search visibility, qualified traffic, and online sales for digital retail stores. IGR Digital is an ecommerce SEO agency that helps online stores rank category pages and product pages for commercial queries across the US, UK, Canada, Australia, and India. Request a free store audit today.",
    inputPlaceholder: "Enter your store URL",
    ctaLabel: "Get Your Free Store Audit",
    circles: [
      {
        id: "traffic-growth",
        value: 150,
        suffix: "%",
        label: "ORGANIC TRAFFIC",
        sub: "Non-branded growth",
        backText: "Revenue-focused strategy, not vanity rankings.",
        className: "circle-blue",
      },
      {
        id: "keyword-growth",
        value: 85,
        suffix: "%",
        label: "KEYWORD RANKINGS",
        sub: "Commercial terms",
        backText: "Category, product and technical SEO under one roof.",
        className: "circle-violet",
      },
      {
        id: "revenue-growth",
        value: 65,
        suffix: "%",
        label: "ORGANIC REVENUE",
        backText: "Transparent monthly reporting tied to sales.",
        className: "circle-navy",
      },
    ],
    testimonial: {
      quote:
        "IGR Digital helped our category pages and collections rank for buying keywords, converting organic traffic directly into orders.",
      reviewerInitial: "I",
      reviewerName: "IGR Digital Ecommerce Partner",
      ratings: [
        { label: "Rated 4.9/5 on Clutch" },
        { label: "5.0/5 Trustpilot" },
      ],
    },
  },

  awards: siteContent.awardsContent,
  trustedBrands: siteContent?.tustedBrands,
  agencyDifference: siteContent.whyChooseUs,
  comparisonSection: servicesComparison,
  caseStudies: siteContent?.caseStudies,

  // Section 11: Pricing
  pricing: {
    eyebrow: "Ecommerce SEO Plans",
    title: "Ecommerce SEO Plans Built for Store Revenue",
    description:
      "Ecommerce SEO pricing depends on catalogue size, competition and goals. These plans are a starting point, and we tailor every proposal after your free audit.",
    plans: [
      {
        name: "Starter",
        price: "Custom quote",
        period: "",
        description: "For small stores getting started.",
        features: [
          "Store audit and keyword research",
          "Optimization of key category and product pages",
          "Basic technical fixes",
          "Monthly reporting",
        ],
        ctaText: "Get Starter Quote",
        ctaHref: "/contact",
      },
      {
        name: "Growth",
        price: "Custom quote",
        period: "",
        popular: true,
        description: "For growing stores that want faster results.",
        features: [
          "Everything in Starter",
          "Ongoing category and product page optimization",
          "Content and link building",
          "Conversion-focused improvements",
          "Bi-weekly calls",
        ],
        ctaText: "Get Growth Quote",
        ctaHref: "/contact",
      },
      {
        name: "Custom",
        price: "Let's talk",
        period: "",
        description: "For large catalogues and enterprise stores.",
        features: [
          "Dedicated SEO team",
          "Advanced technical SEO and migrations",
          "International and multi-store SEO",
          "Custom reporting and strategy",
        ],
        ctaText: "Talk to Us",
        ctaHref: "/contact",
      },
    ],
  },

  // Section 4: Problem and Solution
  whyChooseUs: {
    eyebrow: "Problem and Solution",
    title: "Ecommerce SEO Tuned for Checkout Conversion, Not Just Impressions",
    description:
      "Ranking is only half the job. We connect your SEO strategy to what happens after the click: product discovery, trust and checkout.",
    benefits: [
      {
        icon: ShoppingCart,
        title: "Category architecture built for search",
        description:
          "A clean structure so Google and shoppers reach the right page fast.",
      },
      {
        icon: Target,
        title: "Product page optimization",
        description:
          "Titles, descriptions, schema and internal links that win clicks and sales.",
      },
      {
        icon: Zap,
        title: "Technical clean-up",
        description:
          "Crawl, index and speed issues fixed in order of revenue impact.",
      },
      {
        icon: BarChart3,
        title: "Clear reporting",
        description:
          "Organic sessions, assisted revenue and keyword growth in one dashboard.",
      },
    ],
  },

  // Section 16: Comparison Table
  comparisonTable: {
    eyebrow: "Comparison",
    title: "How Our Ecommerce SEO Delivers More Sales",
    description:
      "See how our dedicated ecommerce SEO specialists and revenue-focused reporting deliver superior sales performance.",
    usLabel: "IGR Digital",
    competitorsLabel: "Typical Freelancer or Generic Agency",
    inHouseLabel: "In-House Team",
    rows: [
      {
        feature: "Product and category page optimization",
        us: "Yes",
        competitors: "Partial",
        inHouse: "Partial",
      },
      {
        feature: "Technical and crawl budget fixes",
        us: "Advanced",
        competitors: "Basic",
        inHouse: "Basic",
      },
      {
        feature: "Revenue-focused reporting",
        us: "Yes",
        competitors: "No",
        inHouse: "Partial",
      },
      {
        feature: "Dedicated ecommerce specialists",
        us: "Yes",
        competitors: "Rarely",
        inHouse: "Rarely",
      },
      {
        feature: "Content and link building",
        us: "Included",
        competitors: "Add-on",
        inHouse: "Add-on",
      },
    ],
  },

  // Section 8: Process (id="process")
  process: {
    eyebrow: "90-Day Roadmap",
    title: "How We Drive Predictable Growth in",
    highlightText: "90 Days",
    description:
      "SEO takes time, but a 90-day plan gives you milestones, early wins and a roadmap for the quarters ahead.",
    steps: [
      {
        number: "01",
        title: "Days 1-30: Diagnose and Fix",
        label: "Phase 1",
        description:
          "Full store audit and competitor analysis, keyword and category mapping, and critical technical fixes.",
        icon: Search,
        details: [
          "Full store audit and competitor analysis",
          "Keyword and category mapping",
          "Critical technical fixes",
        ],
      },
      {
        number: "02",
        title: "Days 31-60: Optimize and Build",
        label: "Phase 2",
        description:
          "Optimize priority category and product pages, improve internal linking and site structure, launch content and schema improvements.",
        icon: Target,
        details: [
          "Optimize priority category and product pages",
          "Improve internal linking and site structure",
          "Launch content and schema improvements",
        ],
      },
      {
        number: "03",
        title: "Days 61-90: Scale and Compound",
        label: "Phase 3",
        description:
          "Expand to more categories and keywords, start authority and link building, review performance and refine the roadmap.",
        icon: TrendingUp,
        details: [
          "Expand to more categories and keywords",
          "Start authority and link building",
          "Review performance and refine the roadmap",
        ],
      },
    ],
    ctaText: "SEO takes time, but a 90-day plan gives you milestones, early wins and a roadmap for the quarters ahead.",
    ctaButtonText: "Get Your Free Store Audit",
    ctaHref: "/contact",
  },

  // Section 12: Long-Form Content With Side Table of Contents
  serviceContent: {
    eyebrow: ECOMMERCE_SEO_PAGE_CONTENT.eyebrow,
    title: ECOMMERCE_SEO_PAGE_CONTENT.title,
    intro: ECOMMERCE_SEO_PAGE_CONTENT.intro,
    content: [
      {
        id: ECOMMERCE_SEO_PAGE_CONTENT.definitionSection.id,
        heading: ECOMMERCE_SEO_PAGE_CONTENT.definitionSection.heading,
        paragraphs: [
          ECOMMERCE_SEO_PAGE_CONTENT.definitionSection.answerSnippet,
          ECOMMERCE_SEO_PAGE_CONTENT.definitionSection.explanation,
        ],
      },
      {
        id: ECOMMERCE_SEO_PAGE_CONTENT.servicesIncluded.id,
        heading: ECOMMERCE_SEO_PAGE_CONTENT.servicesIncluded.heading,
        paragraphs: [
          "Our ecommerce SEO services cover every tier of the modern retail conversion funnel:",
        ],
        subBlocks: ECOMMERCE_SEO_PAGE_CONTENT.servicesIncluded.items.map((item) => ({
          heading: item.heading,
          paragraph: item.paragraph,
        })),
      },
      {
        id: ECOMMERCE_SEO_PAGE_CONTENT.processSection.id,
        heading: ECOMMERCE_SEO_PAGE_CONTENT.processSection.heading,
        paragraphs: [ECOMMERCE_SEO_PAGE_CONTENT.processSection.intro],
        orderedSteps: ECOMMERCE_SEO_PAGE_CONTENT.processSection.steps,
      },
      {
        id: ECOMMERCE_SEO_PAGE_CONTENT.audienceSection.id,
        heading: ECOMMERCE_SEO_PAGE_CONTENT.audienceSection.heading,
        paragraphs: [ECOMMERCE_SEO_PAGE_CONTENT.audienceSection.intro],
        bullets: ECOMMERCE_SEO_PAGE_CONTENT.audienceSection.bullets,
      },
      {
        id: ECOMMERCE_SEO_PAGE_CONTENT.platformsSection.id,
        heading: ECOMMERCE_SEO_PAGE_CONTENT.platformsSection.heading,
        paragraphs: [ECOMMERCE_SEO_PAGE_CONTENT.platformsSection.intro],
        subBlocks: ECOMMERCE_SEO_PAGE_CONTENT.platformsSection.platforms.map((p) => ({
          heading: p.name,
          paragraph: p.description,
        })),
      },
      {
        id: ECOMMERCE_SEO_PAGE_CONTENT.deliverablesSection.id,
        heading: ECOMMERCE_SEO_PAGE_CONTENT.deliverablesSection.heading,
        paragraphs: [ECOMMERCE_SEO_PAGE_CONTENT.deliverablesSection.intro],
        bullets: ECOMMERCE_SEO_PAGE_CONTENT.deliverablesSection.items,
      },
      {
        id: ECOMMERCE_SEO_PAGE_CONTENT.comparison.id,
        heading: ECOMMERCE_SEO_PAGE_CONTENT.comparison.heading,
        paragraphs: [ECOMMERCE_SEO_PAGE_CONTENT.comparison.intro],
        table: {
          headers: ECOMMERCE_SEO_PAGE_CONTENT.comparison.headers,
          rows: ECOMMERCE_SEO_PAGE_CONTENT.comparison.rows.map((r) => ({
            "Factor": r.factor,
            "Ecommerce SEO Services": r.ecommerceSeo,
            "General Website SEO": r.generalSeo,
          })),
        },
      },
    ],
    sidebarTitle: "Table of Contents",
    sidebarDescription:
      "Quickly navigate through our ecommerce SEO service deliverables and guides.",
    sidebarGroups: [
      {
        title: "On This Page",
        links: [
          { label: "1. What Is Ecommerce SEO?", href: "#what-is-ecommerce-seo" },
          { label: "2. What Our Services Include", href: "#what-our-ecommerce-seo-services-include" },
          { label: "3. How Our Process Works", href: "#how-our-ecommerce-seo-process-works" },
          { label: "4. Who Ecommerce SEO Is For", href: "#who-ecommerce-seo-is-for" },
          { label: "5. Platforms We Work With", href: "#ecommerce-platforms-we-work-with" },
          { label: "6. Deliverables and Output", href: "#what-you-get" },
          { label: "7. Ecommerce vs General SEO", href: "#ecommerce-seo-vs-general-seo" },
          { label: "8. Store FAQ", href: "#faq" },
        ],
      },
    ],
  },

  // Section 17: Dedicated Growth Team & Case Studies
  team: {
    eyebrow: "CASE STUDIES",
    title: "Ecommerce Growth Built by",
    highlightText: "Retail SEO Experts",
    description: "Here is how our revenue-focused search optimization helps online stores scale.",
    cards: [
      {
        eyebrow: "Fashion & DTC Retail",
        title: "Higher rankings for commercial category keywords and steady growth in organic orders.",
        description:
          "Restructured catalog taxonomy, optimized product pages, and eliminated duplicate URLs caused by faceted filters.",
        image:
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-4 min-h-[270px]",
      },
      {
        eyebrow: "Lifestyle & Home Goods",
        title: "Faster category pages, improved Core Web Vitals, and higher conversion rates.",
        description:
          "Theme and app script clean-ups, structured data markup, and mobile Core Web Vitals optimization.",
        image:
          "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-5 min-h-[270px]",
      },
      {
        eyebrow: "Store Partnership",
        title: "Working as your in-house growth wing.",
        description:
          "Coordinating closely with your merchandising, inventory, and development teams.",
        image:
          "https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-3 min-h-[270px]",
      },
    ],
    footerTitle: "Ready to scale your ecommerce revenue?",
    footerDescription:
      "Get a custom audit of your store's architecture, indexing, and keyword gaps.",
    ctaText: "Read All Case Studies",
    ctaHref: "/case-studies",
  },

  // Section 18: FAQ (id="faq")
  faqs: {
    eyebrow: "Frequently Asked Questions",
    title: "Frequently Asked Questions About Ecommerce SEO",
    description: "Honest answers to common questions about ecommerce SEO services, ranking factors, timelines, and costs.",
    faqs: ECOMMERCE_SEO_PAGE_CONTENT.faqs,
  },

  // Section 19: Proven Frameworks and Industry Insights
  resources: {
    eyebrow: "Industry Insights",
    title: "Proven Frameworks and Industry Insights",
    description:
      "Practical guides from our team on category pages, faceted navigation, product schema and store migrations.",
    articles: [
      {
        title: "How to Optimize Ecommerce Category Pages for More Sales",
        category: "Category SEO",
        readTime: "7 min read",
        excerpt:
          "A practical framework for ranking category pages on commercial keywords.",
        href: "/blog",
        image:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Faceted Navigation and Crawl Budget Explained",
        category: "Technical SEO",
        readTime: "8 min read",
        excerpt:
          "How to stop filters from creating duplicate pages.",
        href: "/blog",
        image:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Ecommerce Migration SEO Checklist",
        category: "Store Migration",
        readTime: "6 min read",
        excerpt:
          "Protect your rankings when you change platforms or redesign.",
        href: "/blog",
        image:
          "https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
    ],
  },

  // Section 20: Final CTA
  finalCta: {
    eyebrow: "GET YOUR FREE 90-DAY ROADMAP",
    headline: "Stop Guessing. Start Scaling with Predictable Digital Revenue.",
    subheadline:
      "Get a free audit and a clear 90-day plan to grow your store's organic sales.",
    primaryCtaText: "Request Your Free Strategy Session",
    primaryCtaHref: "/contact",
    secondaryCtaText: "Talk to an SEO Expert",
    secondaryCtaHref: "/contact",
    stats: [
      { value: "500+", label: "Projects" },
      { value: "4.9/5", label: "Client rating" },
      { value: "$45M+", label: "Revenue generated" },
      { value: "98%", label: "Client retention" },
    ],
  },
};
