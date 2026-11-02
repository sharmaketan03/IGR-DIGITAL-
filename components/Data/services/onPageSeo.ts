import {
  Search,
  Settings,
  Sliders,
  TrendingUp,
  Target,
  BarChart3,
  ShieldCheck,
  CheckCircle2,
  Zap,
  Globe2,
  Award,
  Layers,
  Sparkles,
  Link2,
} from "lucide-react";
import { siteContent } from "@/components/Data/homeData";
import { servicesComparison } from "@/components/Data/servicedata";
import type { ServicePageData } from "@/components/Data/servicePageData";

export const onPageSeoData: ServicePageData = {
  hero: {
    eyebrow: "On-Page SEO Services That Make Every Page Rank-Ready",
    headline: "On-Page SEO That Aligns Search Intent With Top Rankings",
    paragraph:
      "Your pages are your storefront in search. IGR Digital improves the keywords, titles, meta tags, headings, content and internal links on every important page, so search engines understand them and visitors take action. We match each page to what people are really searching for.",
    inputPlaceholder: "Enter your website domain",
    ctaLabel: "Get a Free On-Page SEO Audit",
    circles: [
      {
        id: "traffic-growth",
        value: 150,
        suffix: "%",
        label: "Organic traffic growth",
        sub: "Verified analytics",
        backText: "Organic traffic growth achieved across optimized pages.",
        className: "circle-blue",
      },
      {
        id: "rankings-gain",
        value: 85,
        suffix: "%",
        label: "Non-branded keyword ranking growth",
        sub: "Top 10 SERPs",
        backText: "Growth across non-branded commercial search queries.",
        className: "circle-violet",
      },
      {
        id: "conversion-growth",
        value: 65,
        suffix: "%",
        label: "Conversion rate growth from organic",
        sub: "Qualified leads",
        backText: "Lift in organic lead generation and commercial conversions.",
        className: "circle-navy",
      },
    ],
    testimonial: {
      quote:
        "IGR Digital made sure every page on our site is clear, useful and ready to rank. Our search visibility and organic orders grew steadily.",
      reviewerInitial: "P",
      reviewerName: "Growth Lead",
      ratings: [
        { label: "Rated 4.9/5 by growth-focused brands" },
        { label: "100% White-Hat Guarantee" },
      ],
    },
  },

  awards: siteContent.awardsContent,
  trustedBrands: {
    ...siteContent?.tustedBrands,
    eyebrow: "TRUSTED BY BRANDS",
    headline: "Trusted by Brands. Proven by",
    headlineHighlight: "Results.",
    description:
      "Businesses of all sizes choose IGR Digital for SEO that is measurable, honest and built around growth. Here are some of the brands we have worked with.",
    buttonLabel: "See Our Results",
    buttonHref: "/case-studies/",
  },
  agencyDifference: siteContent.whyChooseUs,

  // Section 6: One Growth Partner (comparison table)
  comparisonSection: {
    eyebrow: "ALL-IN-ONE SEO",
    title: "One Growth Partner.",
    highlightedTitle: "Every Marketing Capability.",
    description:
      "On-page SEO works best alongside technical SEO, content and links. Here is how IGR Digital compares with other options.",
    columns: {
      igr: "IGR Digital",
      inHouse: "Typical SEO Agency",
      agency: "Freelancer",
    },
    rows: [
      {
        feature: "Keyword research and mapping",
        description: "Mapping search intent to individual URLs",
        igr: "Yes",
        inHouse: "Yes",
        agency: "Partial",
      },
      {
        feature: "Title, meta and heading optimization",
        description: "Writing click-worthy titles and structured headings",
        igr: "Yes",
        inHouse: "Yes",
        agency: "Yes",
      },
      {
        feature: "Content optimization",
        description: "Improving depth, clarity and topical relevance",
        igr: "Yes",
        inHouse: "Partial",
        agency: "Partial",
      },
      {
        feature: "Internal linking",
        description: "Connecting related pages and distributing authority",
        igr: "Yes",
        inHouse: "Partial",
        agency: "Rarely",
      },
      {
        feature: "Schema markup",
        description: "Adding structured data for rich search snippets",
        igr: "Yes",
        inHouse: "Partial",
        agency: "Rarely",
      },
      {
        feature: "Technical SEO support",
        description: "Crawl, speed and indexation fixes",
        igr: "Yes",
        inHouse: "Yes",
        agency: "Partial",
      },
      {
        feature: "Link building",
        description: "Authority building and digital PR outreach",
        igr: "Yes",
        inHouse: "Add-on",
        agency: "Rarely",
      },
      {
        feature: "Local and AI search optimization",
        description: "Optimizing for local search and AI answer engines",
        igr: "Yes",
        inHouse: "Rarely",
        agency: "Rarely",
      },
      {
        feature: "Conversion-focused reporting",
        description: "Tracking leads, sales and pipeline impact",
        igr: "Yes",
        inHouse: "Partial",
        agency: "Rarely",
      },
      {
        feature: "Dedicated team",
        description: "A named strategist and execution specialists",
        igr: "Yes",
        inHouse: "Sometimes",
        agency: "No",
      },
    ],
    bottomTitle: "Everything You Need to Build a Stronger Digital Presence",
    bottomDescription:
      "Everything you need to build a stronger digital presence, from one team.",
    cta: {
      label: "Get a Free SEO Audit",
      href: "/free-website-audit-services/",
    },
  },

  caseStudies: siteContent?.caseStudies,

  // Section 14: Pricing
  pricing: {
    eyebrow: "ON-PAGE OPTIMIZATION PLANS FOR IMMEDIATE IMPACT",
    title: "On-Page Optimization Plans for Immediate Impact",
    description:
      "On page SEO pricing depends on the number of pages, your competition and your goals. These on page SEO packages are a starting point, and we tailor every proposal after your free audit.",
    plans: [
      {
        name: "Starter",
        price: "$249",
        period: " / month",
        description: "For small sites and key pages.",
        features: [
          "On-page SEO audit",
          "Keyword research and mapping",
          "Title and meta optimization for priority pages",
          "Monthly reporting",
        ],
        ctaText: "Get Starter Plan",
        ctaHref: "/contact/",
      },
      {
        name: "Growth",
        price: "$499",
        period: " / month",
        popular: true,
        description: "For growing sites that want faster results.",
        features: [
          "Everything in Starter",
          "Content optimization",
          "Internal linking and schema",
          "Image and URL optimization",
          "Bi-weekly calls",
        ],
        ctaText: "Get Growth Plan",
        ctaHref: "/contact/",
      },
      {
        name: "Custom",
        price: "Let's talk",
        period: "",
        description: "For large sites and many pages.",
        features: [
          "Dedicated SEO team",
          "Site-wide optimization at scale",
          "Content refresh program",
          "Custom reporting and strategy",
        ],
        ctaText: "Talk to Us",
        ctaHref: "/contact/",
      },
    ],
  },

  // Section 15: Why Industry Leaders Trust Our On-Page SEO
  whyChooseUs: {
    eyebrow: "WHY INDUSTRY LEADERS TRUST US",
    title: "Why Industry Leaders Trust Our On-Page SEO",
    description:
      "We combine search expertise with clear communication, so every change is explained and measured.",
    benefits: [
      {
        icon: Target,
        title: "Strategy Built Around You",
        description:
          "Every plan starts with your goals, audience and competitors, not a template.",
      },
      {
        icon: BarChart3,
        title: "Data-Led Decisions",
        description:
          "Search Console, analytics and ranking data decide every next step.",
      },
      {
        icon: CheckCircle2,
        title: "Every Detail Optimized",
        description:
          "Titles, headings, copy, links, images and schema, all covered.",
      },
      {
        icon: ShieldCheck,
        title: "Transparent Support",
        description:
          "Clear updates, a named contact and reports you can actually read.",
      },
    ],
  },

  // Section 17: Comparison Table
  comparisonTable: {
    eyebrow: "SUSTAINABLE GROWTH ARCHITECTURE",
    title: "SEO Built for Sustainable Growth",
    description: "What sets our precision approach apart from typical providers:",
    usLabel: "IGR Digital",
    competitorsLabel: "Typical Agency or Freelancer",
    rows: [
      {
        feature: "Keyword mapping to search intent",
        us: "Yes",
        competitors: "Partial",
      },
      {
        feature: "Title, meta and heading optimization",
        us: "Yes",
        competitors: "Yes",
      },
      {
        feature: "Content and internal linking",
        us: "Advanced",
        competitors: "Basic",
      },
      {
        feature: "Schema and image optimization",
        us: "Yes",
        competitors: "Rarely",
      },
      {
        feature: "Conversion-focused reporting",
        us: "Yes",
        competitors: "No",
      },
      {
        feature: "Dedicated specialists",
        us: "Yes",
        competitors: "Sometimes",
      },
    ],
  },

  // Section 18: Process (From Strategy to Measurable Growth)
  process: {
    eyebrow: "OUR 4-STEP GROWTH FRAMEWORK",
    title: "From Strategy to",
    highlightText: "Measurable Growth",
    description:
      "A simple four-step approach keeps every page change tied to your goals.",
    steps: [
      {
        number: "01",
        title: "Discover",
        label: "Step 01",
        description:
          "We review your pages, keywords and competitors to find the biggest opportunities.",
        icon: Search,
        details: [
          "Search Console and analytics data inspection",
          "Current organic ranking gap discovery",
          "Target priority commercial URL selection",
        ],
      },
      {
        number: "02",
        title: "Strategize",
        label: "Step 02",
        description:
          "We map keywords to pages and set priorities and targets.",
        icon: Sliders,
        details: [
          "Search intent keyword-to-page matrix",
          "Cannibalization and overlap prevention",
          "Sprint timeline and milestone setting",
        ],
      },
      {
        number: "03",
        title: "Execute",
        label: "Step 03",
        description:
          "We optimize titles, meta tags, headings, content, links and schema.",
        icon: Zap,
        details: [
          "High-CTR title and meta description writing",
          "Comprehensive body copy and heading enrichment",
          "Internal linking architecture & schema integration",
        ],
      },
      {
        number: "04",
        title: "Optimize",
        label: "Step 04",
        description:
          "We track rankings and conversions, then refine the plan.",
        icon: TrendingUp,
        details: [
          "Monthly keyword movement and traffic reviews",
          "Content refreshing for decay prevention",
          "Conversion rate optimization calibration",
        ],
      },
    ],
    ctaText: "Ready to turn search visibility into measurable business growth?",
    ctaButtonText: "Get a Free SEO Audit",
    ctaHref: "/free-website-audit-services/",
  },

  // Section 19: Long-Form Content With Side Table of Contents
  serviceContent: {
    eyebrow: "ON-PAGE SEO GUIDE",
    title: "On-Page SEO Built Around Your Business Growth Goals",
    intro:
      "Good rankings start on the page. Our on page SEO optimization makes sure each page answers the searcher's question clearly, loads well and gives visitors a reason to act. Combined with technical SEO and content marketing, it is the base of lasting organic growth.",
    content: [
      {
        id: "what-is",
        heading: "What Is On-Page SEO?",
        paragraphs: [
          "On-page SEO is the practice of optimizing the content and elements of your web pages so they rank higher and attract the right visitors. It covers keyword targeting, title tags, meta descriptions, headings, body content, internal links, images, URLs and structured data.",
          "Search engines read your pages to decide what they are about and who they help. Clear, well-organized pages that match what people search for are easier to understand and more likely to rank. On-page SEO is also the part you control most directly.",
          "Done well, it lifts rankings and improves the share of visitors who click, read and enquire.",
        ],
      },
      {
        id: "deliver",
        heading: "On-Page SEO: What We Deliver",
        paragraphs: [
          "Our on-page SEO services cover every element that shapes search rankings and user engagement on your website.",
        ],
        subsections: [
          {
            title: "Keyword Research and Mapping",
            paragraphs: [
              "Our keyword research services find the terms your customers use, group them by intent and map each one to the right page, so pages do not compete with each other.",
            ],
          },
          {
            title: "Title, Meta and Heading Optimization",
            paragraphs: [
              "Our title and meta optimization service writes clear, click-worthy titles and descriptions and builds heading structures that are easy for readers and search engines to follow.",
            ],
          },
          {
            title: "Content Optimization and Internal Linking",
            paragraphs: [
              "These SEO content optimization services improve depth, clarity and relevance, and connect related pages with helpful internal links that spread authority across your site.",
            ],
          },
          {
            title: "Image, Schema and URL Optimization",
            paragraphs: [
              "Descriptive image names and alt text, clean URLs and structured data that help search engines understand your pages and can earn richer search results.",
            ],
          },
        ],
      },
      {
        id: "our-process",
        heading: "Our On-Page SEO Process",
        paragraphs: [
          "We follow a systematic, data-led roadmap that moves from deep diagnostics to compounding performance.",
        ],
        subsections: [
          {
            title: "Audit and Research",
            paragraphs: [
              "We review your pages, keywords, rankings and competitors to find the biggest gaps. Our on page SEO audit service gives you a clear picture before any work begins.",
            ],
          },
          {
            title: "Strategy and Roadmap",
            paragraphs: [
              "You get a plan with keyword-to-page mapping, priorities, timelines and targets.",
            ],
          },
          {
            title: "Implementation",
            paragraphs: [
              "Our team updates titles, meta tags, headings, content, links, images and schema, and checks every change before it goes live.",
            ],
          },
          {
            title: "Reporting and Optimization",
            paragraphs: [
              "We track rankings, traffic and conversions, then refine pages every month based on what the data shows.",
            ],
          },
        ],
      },
      {
        id: "who-needs",
        heading: "Who Needs On-Page SEO?",
        paragraphs: [
          "On-page SEO is essential for any business relying on search engines to generate qualified customer inquiries.",
        ],
        subsections: [
          {
            title: "SaaS and B2B Websites",
            paragraphs: [
              "Software and service companies that need product, solution and comparison pages to rank for buyer keywords. Our on page SEO for SaaS aligns each page with the stage of the buying journey.",
            ],
          },
          {
            title: "Blogs and Content Sites",
            paragraphs: [
              "Sites with many posts that compete with each other or have fallen in rankings. We restructure, refresh and connect content so each article has a clear job.",
            ],
          },
          {
            title: "Sites With Thin or Outdated Pages",
            paragraphs: [
              "Websites with short, old or duplicated pages that hold back rankings. We improve or consolidate them so every page earns its place. For pages that also need to be quoted in AI answers, see our answer engine optimization work.",
              "Based in India or serving customers worldwide? Our on page SEO services in India support businesses of all sizes across domestic and international markets. Learn more about our full SEO services.",
            ],
          },
        ],
      },
      {
        id: "pricing",
        heading: "On-Page SEO Pricing and Packages",
        paragraphs: [
          "Every site has a different number of pages, competition level and growth goal, so we tailor each plan after reviewing your website. Request a free audit for a clear quote. See the plans above for what each package includes.",
        ],
        buttonText: "Get a Custom Quote",
        buttonHref: "/contact/",
      },
      {
        id: "case-studies",
        heading: "On-Page SEO Results and Case Studies",
        paragraphs: [
          "We measure success by rankings for revenue-driving keywords, organic click-through rates, and qualified lead volume.",
          "Case Study Highlight: How a Fashion Ecommerce Brand Grew Organic Revenue by Improving Its Existing SEO and Google Shopping. A fashion ecommerce brand had good products but weak product and category pages, so it was missing high-intent searches. We rewrote titles and meta tags, improved headings and copy, added schema and cleaned up internal links, then aligned product feeds with the page changes. Result: Better rankings for product and category keywords and steady growth in organic orders.",
        ],
        buttonText: "Read the Full Case Study",
        buttonHref: "/case-studies/",
      },
    ],
    sidebarTitle: "On This Page",
    sidebarDescription: "Jump to key topics in our On-Page SEO guide:",
    sidebarGroups: [
      {
        title: "Navigation",
        links: [
          { label: "1. What Is On-Page SEO?", href: "#what-is" },
          { label: "2. What We Deliver", href: "#deliver" },
          { label: "3. Our Process", href: "#our-process" },
          { label: "4. Who Needs On-Page SEO?", href: "#who-needs" },
          { label: "5. Pricing & Packages", href: "#pricing" },
          { label: "6. Results & Case Studies", href: "#case-studies" },
          { label: "7. Frequently Asked Questions", href: "#faq" },
        ],
      },
      {
        title: "Internal Resources",
        links: [
          { label: "SEO Services", href: "/services/seo/" },
          { label: "Technical SEO Services", href: "/services/seo/technical-seo/" },
          { label: "Content Marketing Services", href: "/services/content-marketing/" },
          { label: "Answer Engine Optimization", href: "/aeo-services/" },
          { label: "Free SEO Audit", href: "/free-website-audit-services/" },
          { label: "Case Studies", href: "/case-studies/" },
        ],
      },
    ],
  },

  // Section 20: Dedicated Growth Experts
  team: {
    eyebrow: "DEDICATED GROWTH EXPERTS",
    title: "On-Page SEO Engineered by",
    highlightText: "Dedicated Growth Experts",
    description:
      "Meet the specialists who work on your pages every week and see how they deliver results.",
    cards: [
      {
        eyebrow: "Proven Outcomes",
        title: "Results Driven by Real Sites",
        description:
          "Proof from live projects, not theory. We systematically optimize key URLs to win competitive search real estate.",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80&fm=webp",
        className: "lg:col-span-4 min-h-[360px]",
        ctaText: "See Results",
        ctaHref: "/case-studies/",
      },
      {
        eyebrow: "Execution Rigor",
        title: "High-Quality Page Fixes",
        description:
          "Titles, content and links improved safely and measured after launch to drive maximum organic engagement.",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-4 min-h-[360px]",
        ctaText: "See Our Work",
        ctaHref: "/case-studies/",
      },
      {
        eyebrow: "Immediate Impact",
        title: "Strategy That Starts From Day One",
        description:
          "A clear roadmap in the first month prioritizing highest-yield commercial URLs for rapid ranking gains.",
        image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-4 min-h-[360px]",
        ctaText: "Book a Call",
        ctaHref: "/contact/",
      },
    ],
    footerTitle: "Ready to Build Sustainable Authority Through Proven On-Page SEO?",
    footerDescription:
      "Tell us about your site and goals. We will review your pages, show you the gaps and share a clear plan, free of charge.",
    ctaText: "Meet the Team",
    ctaHref: "/contact/",
  },

  // Section 21: FAQs
  faqs: {
    eyebrow: "FAQS ABOUT ON-PAGE SEO",
    title: "Frequently Asked Questions About On-Page SEO",
    description:
      "Everything you need to know about our keyword mapping, content optimizations, schema, and pricing.",
    faqs: [
      {
        question: "What is on-page SEO?",
        answer:
          "On-page SEO is the work of optimizing the content and elements of your web pages, such as keywords, titles, meta descriptions, headings, copy, internal links, images and schema, so they rank higher and attract the right visitors.",
      },
      {
        question: "What is the difference between on-page and technical SEO?",
        answer:
          "On-page SEO focuses on what is on each page: content, keywords, titles, headings and links. Technical SEO focuses on how the site works behind the scenes: crawling, indexing, speed, mobile experience and site structure. Both are needed, and they support each other.",
      },
      {
        question: "How often should on-page SEO be updated?",
        answer:
          "Review key pages at least every 6-12 months, and sooner if rankings drop, search intent changes or your products and services change. Pages that bring the most traffic and leads deserve the closest attention.",
      },
      {
        question: "How much does on-page SEO cost?",
        answer:
          "Our on-page SEO plans start from $249 per month, with larger plans for bigger sites and custom pricing for large catalogues. The final cost depends on the number of pages, your competition and your goals. We recommend a plan after your free audit.",
      },
      {
        question: "How long does on-page SEO take to show results?",
        answer:
          "Most sites see early movement within 4-8 weeks after changes are indexed, with stronger gains over 3-6 months. Timelines depend on your competition and starting point, and no honest agency can promise a specific ranking.",
      },
      {
        question: "Do I need on-page SEO if my site has good content?",
        answer:
          "Often yes. Good content still needs to match search intent, use clear titles and headings, and link to related pages. On-page SEO makes sure search engines and visitors can see how useful it is.",
      },
      {
        question: "Do you offer on-page SEO services in India?",
        answer:
          "Yes. We work with Indian businesses as well as brands targeting customers in the US, UK and other global markets.",
      },
    ],
  },

  // Section 22: Proven Frameworks and Industry Insights
  resources: {
    eyebrow: "PROVEN FRAMEWORKS AND INDUSTRY INSIGHTS",
    title: "Proven Frameworks and Industry Insights",
    description:
      "Practical guides from our team on keywords, titles, content and internal linking.",
    articles: [
      {
        title: "On-Page SEO Checklist: A Practical Framework",
        category: "Framework",
        readTime: "7 min read",
        excerpt:
          "The page elements that matter most for search engines and visitors when ranking commercial pages.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "How to Write Title Tags and Meta Descriptions That Get Clicks",
        category: "Optimization",
        readTime: "6 min read",
        excerpt:
          "Clear rules and examples for crafting high-converting SERP metadata that lifts organic CTR.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Internal Linking Strategy for Better Rankings",
        category: "Internal Linking",
        readTime: "8 min read",
        excerpt:
          "How to connect related pages, build topic silos, and spread authority effectively across your domain.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
    ],
  },

  // Section 23: Final CTA
  finalCta: {
    eyebrow: "PREDICTABLE DIGITAL REVENUE",
    headline: "Stop Guessing. Start Scaling with Predictable Digital Revenue.",
    subheadline:
      "Get a free audit and a clear 90-day plan to make every important page rank-ready.",
    primaryCtaText: "Request Your Free Strategy Session",
    primaryCtaHref: "/free-website-audit-services/",
    secondaryCtaText: "Talk to an Expert",
    secondaryCtaHref: "/contact/",
    stats: [
      { value: "500+", label: "Projects" },
      { value: "4.9/5", label: "Client rating" },
      { value: "$45M+", label: "Revenue generated" },
      { value: "98%", label: "Client retention" },
    ],
  },
};
