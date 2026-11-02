import React from "react";
import Link from "next/link";
import {
  Zap,
  Target,
  BarChart3,
  TrendingUp,
  ShieldCheck,
  Search,
  Sparkles,
  PieChart,
  Layers,
  Award,
} from "lucide-react";
import { siteContent } from "@/components/Data/homeData";
import type { ServicePageData } from "@/components/Data/servicePageData";

export const googleAdsData: ServicePageData = {
  hero: {
    eyebrow: "Google Ads",
    headline: "Google Ads Agency for SaaS, B2B and Ecommerce",
    paragraph:
      "When people search for what you sell, your ad should be the one they click. IGR Digital is a Google Ads agency that builds search, Shopping and performance campaigns around qualified leads and return on ad spend, not empty clicks. You get a clear plan, tight budget control and honest reporting on what each campaign delivers.",
    inputPlaceholder: "Enter your website domain",
    ctaLabel: "Get a Free Google Ads Audit",
    ctaHref: "/free-website-audit-services/",
    secondaryCtaLabel: "Talk to a Google Ads Expert",
    secondaryCtaHref: "/contact/",
    circles: [
      {
        id: "stat-1",
        value: 5.2,
        suffix: "x",
        label: "Average blended ROAS",
        sub: "Verified campaign returns",
        backText: "Average return on ad spend across client campaigns.",
        className: "circle-blue",
      },
      {
        id: "stat-2",
        value: 42,
        suffix: "%",
        label: "Cost Per Lead Reduction",
        sub: "Lower acquisition costs",
        backText: "Average reduction in cost per lead within 90 days.",
        className: "circle-violet",
      },
      {
        id: "stat-3",
        value: 96,
        suffix: "%",
        label: "Lead Quality Improvement",
        sub: "Qualified conversions",
        backText: "Measurable increase in sales-qualified enquiries.",
        className: "circle-navy",
      },
    ],
    testimonial: {
      quote:
        "IGR Digital transformed our Google Ads performance. Our cost per lead dropped by 42% while demo request volume surged in the first 90 days.",
      reviewerInitial: "G",
      reviewerName: "Head of Growth",
      ratings: [
        { label: "Rated 4.9/5 across Google Ads accounts" },
        { label: "100% Transparent Attribution" },
      ],
    },
  },

  awards: siteContent.awardsContent,
  trustedBrands: {
    ...siteContent?.tustedBrands,
    headline: "Trusted by Brands.",
    headlineHighlight: "Proven by Results.",
    description:
      "SaaS companies, ecommerce brands and B2B teams choose IGR Digital for Google Ads that is measurable, honest and built around growth. Here are some of the brands we have worked with.",
    buttonLabel: "See Our Results",
    buttonHref: "/case-studies/",
  },
  agencyDifference: siteContent.whyChooseUs,
  comparisonSection: {
    eyebrow: "Google Ads Built for Sustainable Growth",
    title: "Google Ads Built for",
    highlightedTitle: "Sustainable Growth",
    description:
      "See how our dedicated Google Ads squad compares with typical agencies and solo freelancers.",
    columns: {
      igr: "IGR Digital",
      inHouse: "In-House Team",
      agency: "Typical Agency or Freelancer",
    },
    rows: [],
  },
  caseStudies: siteContent?.caseStudies,
  process: {
    eyebrow: "OUR 90-DAY GOOGLE ADS SPRINT ROADMAP",
    title: "From Pilot to High-ROAS",
    highlightText: "Scale Sprints",
    description:
      "A clear 90-day plan helps you test, learn and scale with confidence.",
    steps: [],
  },

  // Section 4: Pricing
  pricing: {
    eyebrow: "Simple and transparent pricing",
    title: "Predictable Pricing Designed Around Measurable ROAS",
    description:
      "Google Ads management pricing depends on your ad spend, campaign types and goals. These plans are a starting point, and we tailor every proposal after your free audit.",
    plans: [
      {
        name: "Starter",
        price: "Starting from $199/mo",
        description: "For startups and small businesses starting Google Ads.",
        features: [
          "Google Ads audit and goal setting",
          "One campaign type",
          "Conversion tracking setup",
          "Monthly reporting",
        ],
        ctaText: "Get Starter Plan",
        ctaHref: "/contact/",
      },
      {
        name: "Growth",
        price: "Starting from $499/mo",
        popular: true,
        description: "For growing brands that want faster scale.",
        features: [
          "Everything in Starter",
          "Search, Shopping and remarketing campaigns",
          "Landing page recommendations",
          "Ad copy testing",
          "Bi-weekly calls",
        ],
        ctaText: "Get Growth Plan",
        ctaHref: "/contact/",
      },
      {
        name: "Custom",
        price: "Let's talk",
        description: "For larger budgets and multi-channel campaigns.",
        features: [
          "Dedicated Google Ads team",
          "Advanced tracking and attribution",
          "Enterprise reporting",
          "Custom strategy",
        ],
        ctaText: "Talk to Us",
        ctaHref: "/contact/",
      },
    ],
  },

  // Section 15: Why Industry Leaders Trust Us (Struggle vs Solution)
  whyChooseUs: {
    eyebrow: "Why Industry Leaders Trust Us",
    title: "Why Industry Leaders Trust Our Google Ads (PPC) Advertising",
    description:
      "Most Google Ads problems come from the same few causes. Here is how we fix them.",
    benefits: [
      {
        icon: Target,
        title: "Intent-based keyword targeting",
        description: "We focus spend on people ready to enquire or buy.",
        struggleTitle: "Struggling to get quality leads from ads",
        struggleDescription:
          "Clicks come in, but few turn into real enquiries.",
      },
      {
        icon: ShieldCheck,
        title: "Tighter budget control",
        description:
          "We cut waste with search term and negative keyword clean-up.",
        struggleTitle: "Wasted budget on poor targeting",
        struggleDescription:
          "Money goes to searches that never convert.",
      },
      {
        icon: BarChart3,
        title: "Clean tracking and attribution",
        description: "Every lead and sale is traced back to its source.",
        struggleTitle: "Broken or missing tracking",
        struggleDescription:
          "You cannot tell which ads actually produce leads.",
      },
      {
        icon: TrendingUp,
        title: "Clear, regular reporting",
        description:
          "Plain-language updates tied to cost per lead and ROAS.",
        struggleTitle: "Lack of clear communication",
        struggleDescription:
          "Reports are full of numbers but short on answers.",
      },
    ],
  },

  // Section 16: Long-Form Content With Side Table of Contents
  serviceContent: {
    eyebrow: "Google Ads Management Guide",
    title: "Google Ads (PPC) Built Around Your Business Growth Goals",
    intro:
      "Google Ads puts your offer in front of people who are searching for what you sell right now. Our Google Ads management services keep that spend focused on qualified leads and sales, so every rupee or dollar has a job to do. It is the paid search part of our wider PPC advertising work.",
    content: [
      {
        id: "what-is",
        heading: "What Is Google Ads Management?",
        paragraphs: [
          "Google Ads management is the ongoing work of planning, building, testing and improving your campaigns on Google Search, Shopping, YouTube, Display and Performance Max. You pay when someone clicks your ad, so the goal is to make sure those clicks come from the right people.",
          "Good management goes far beyond setting a budget. It includes goal setting, conversion tracking, keyword and negative keyword research, ad copy, bid strategy, landing page improvements and regular reporting. A Google Ads agency does this every week so your results improve over time.",
          "Done well, Google Ads brings qualified traffic quickly and gives you clear data on what your customers search for and respond to.",
        ],
      },
      {
        id: "deliver",
        heading: "Google Ads Management: What We Deliver",
        paragraphs: [
          "Our Google Ads management services cover every stage of campaign design, search architecture, keyword governance and conversion rate optimization.",
        ],
        subBlocks: [
          {
            heading: "Search and Shopping Campaigns",
            paragraph:
              "Search campaigns that capture buyer intent, and Shopping campaigns that show your products with images and prices. We also set up Performance Max where it fits your goals.",
          },
          {
            heading: "Keyword and Negative Keyword Strategy",
            paragraph:
              "We research the terms your customers use, group them by intent and block irrelevant searches, so your budget goes to clicks that can convert.",
          },
          {
            heading: "Conversion Tracking and Landing Pages",
            paragraph:
              "We set up tracking for forms, calls and sales, and improve the pages your ads send people to, so more clicks become leads.",
          },
          {
            heading: "Google Ads Account Audit",
            paragraph: (
              <>
                Our{" "}
                <Link
                  href="/free-website-audit-services/"
                  className="font-medium text-blue-600 hover:underline"
                >
                  Google Ads audit service
                </Link>{" "}
                reviews structure, keywords, search terms, ads, budgets and tracking, then gives you a prioritized list of fixes.
              </>
            ),
          },
        ],
      },
      {
        id: "our-process",
        heading: "Our Google Ads Management Process",
        paragraphs: [
          "A structured testing and scaling cadence ensures your Google Ads account compounds in performance each month.",
        ],
        subBlocks: [
          {
            heading: "Account Audit and Goal Setting",
            paragraph:
              "We review your account, tracking, past results and goals, then agree on the numbers that define success.",
          },
          {
            heading: "Campaign Strategy and Structure",
            paragraph:
              "You get a clear plan covering campaign types, budget split, keywords, ad messages and testing priorities.",
          },
          {
            heading: "Launch and Optimization",
            paragraph:
              "We launch campaigns, then test and refine them weekly: keywords, negative keywords, bids, ads and landing pages.",
          },
          {
            heading: "Reporting Tied to Leads and Revenue",
            paragraph:
              "You get clear reporting on spend, leads, cost per lead and return on ad spend, and we review the results with you.",
          },
        ],
      },
      {
        id: "who-needs",
        heading: "Who Needs Google Ads Management?",
        paragraphs: [
          "From intent-driven B2B pipelines to high-volume ecommerce catalogs, Google Ads provides measurable returns across industries.",
        ],
        subBlocks: [
          {
            heading: "B2B and SaaS Companies",
            paragraph: (
              <>
                Software and service brands with longer sales cycles that need qualified demo requests and enquiries, not just clicks. Our Google Ads for B2B and Google Ads agency for SaaS work focuses on lead quality. See our{" "}
                <Link
                  href="/b2b-marketing-services/"
                  className="font-medium text-blue-600 hover:underline"
                >
                  B2B marketing and ABM
                </Link>{" "}
                services.
              </>
            ),
          },
          {
            heading: "Shopify and Ecommerce Stores",
            paragraph: (
              <>
                Online stores that want profitable growth from Shopping and search campaigns, measured against revenue and ROAS. Our Google Ads for Shopify stores connects product feeds, campaigns and tracking. See our{" "}
                <Link
                  href="/ecommerce-marketing-services/"
                  className="font-medium text-blue-600 hover:underline"
                >
                  ecommerce marketing
                </Link>{" "}
                services.
              </>
            ),
          },
          {
            heading: "Small Businesses",
            paragraph: (
              <>
                Local and growing businesses that need every ad dollar to count. Google Ads management for small business works best with focused campaigns, clear budgets and simple reporting. If you also advertise on social platforms, see our{" "}
                <Link
                  href="/services/ppc/meta-ads/"
                  className="font-medium text-blue-600 hover:underline"
                >
                  Meta ads
                </Link>{" "}
                and{" "}
                <Link
                  href="/services/ppc/linkedin-ads/"
                  className="font-medium text-blue-600 hover:underline"
                >
                  LinkedIn ads
                </Link>{" "}
                services.
              </>
            ),
          },
        ],
        bullets: [
          "Based in India or advertising worldwide? Our Google Ads agency in India supports businesses running campaigns in India and in international markets.",
        ],
      },
      {
        id: "pricing",
        heading: "Google Ads Management Pricing and Packages",
        paragraphs: [
          "Every business has a different ad budget, campaign mix and growth goal, so we tailor each plan after reviewing your account. Request a free audit for a clear quote. See the plans above for what each package includes. Ad spend is separate and paid directly to Google.",
        ],
        buttonText: "Get a Custom Quote",
        buttonHref: "/contact/",
      },
      {
        id: "case-studies",
        heading: "Google Ads Management Results and Case Studies",
        paragraphs: [
          "Explore real-world client turnarounds where rebuilt campaign structures, tightened keyword and negative keyword targeting, and improved landing pages delivered lower cost per lead and higher ROAS.",
        ],
        buttonText: "View All Case Studies",
        buttonHref: "/case-studies/",
      },
      {
        id: "faq",
        heading: "Frequently Asked Questions About Google Ads Management",
        paragraphs: [
          "Browse answers to the most common questions about Google Ads management fees, lead generation timelines, audit findings, and CRM integration.",
        ],
      },
    ],
    sidebarTitle: "On This Page",
    sidebarDescription: "Jump to key sections of our Google Ads management guide:",
    sidebarGroups: [
      {
        title: "On This Page",
        links: [
          { label: "What Is Google Ads Management?", href: "#what-is" },
          { label: "Google Ads Management: What We Deliver", href: "#deliver" },
          { label: "Our Google Ads Management Process", href: "#our-process" },
          { label: "Who Needs Google Ads Management?", href: "#who-needs" },
          { label: "Google Ads Management Pricing and Packages", href: "#pricing" },
          { label: "Google Ads Management Results and Case Studies", href: "#case-studies" },
          { label: "Frequently Asked Questions About Google Ads Management", href: "#faq" },
        ],
      },
    ],
  },

  // Section 17: Comparison Table
  comparisonTable: {
    eyebrow: "Agency Comparison",
    title: "Google Ads Built for Sustainable Growth",
    description:
      "See how our dedicated Google Ads squad compares with typical agencies and solo freelancers.",
    usLabel: "IGR Digital",
    competitorsLabel: "Typical Agency or Freelancer",
    rows: [
      {
        feature: "Conversion and call tracking",
        competitors: "Basic",
        us: "Full setup",
      },
      {
        feature: "Search term and negative keyword control",
        competitors: "Occasional",
        us: "Weekly",
      },
      {
        feature: "Ad copy testing",
        competitors: "Rarely",
        us: "Ongoing",
      },
      {
        feature: "Landing page guidance",
        competitors: "Add-on",
        us: "Included",
      },
      {
        feature: "Plain-language reporting",
        competitors: "Basic",
        us: "Detailed",
      },
      {
        feature: "Multi-channel strategy",
        competitors: "Rarely",
        us: "Yes",
      },
    ],
  },

  // Section 18: Dedicated Growth Experts
  team: {
    eyebrow: "Dedicated Growth Experts",
    title: "Google Ads (PPC) Engineered by Dedicated Growth Experts",
    highlightText: "",
    description:
      "Our Google Ads specialists manage your campaigns every week and explain every decision in plain language.",
    cards: [
      {
        title: "Google Ads strategy",
        eyebrow: "Google Ads strategy",
        description:
          "High-intent keyword planning, competitive search landscape analysis, and full-funnel budget modeling.",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Campaign management",
        eyebrow: "Campaign management",
        description:
          "Weekly search term mining, negative keyword sculpting, Smart Bidding calibration, and asset group optimization.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Ad copy testing",
        eyebrow: "Ad copy testing",
        description:
          "Rigorous multi-variant testing of responsive search ad headlines, descriptions, callouts, and landing page offers.",
        image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Tracking and attribution",
        eyebrow: "Tracking and attribution",
        description:
          "Server-side conversion tracking, Google Tag Manager setup, offline CRM lead synchronization, and value-based bidding.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Reporting",
        eyebrow: "Reporting",
        description:
          "Transparent monthly dashboards showing spend, leads, cost per lead and ROAS, reviewed with you on regular strategy calls.",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
    ],
    footerTitle: "Transparent Sprint Communication",
    footerDescription:
      "Work runs in clear sprints. You get regular updates on spend, tests and results, so you always know where things stand.",
    ctaText: "Book a Strategy Call",
    ctaHref: "/contact/",
  },

  // Section 19: FAQ (id="faq")
  faqs: {
    eyebrow: "Frequently Asked Questions",
    title: "Frequently Asked Questions About Google Ads Management",
    description:
      "Clear answers to common questions about Google Ads management fees, lead generation timelines, audit findings, and CRM integration.",
    faqs: [
      {
        question: "How much does a Google Ads agency cost?",
        answer:
          "Our Google Ads management plans start from $199 per month, with larger plans for more campaigns and bigger budgets. The final cost depends on your ad spend, goals and account complexity. Ad spend is separate and paid directly to Google.",
      },
      {
        question: "Do you offer a Google Ads audit?",
        answer:
          "Yes. Our Google Ads audit service reviews your account structure, keywords, search terms, ads, budgets, conversion tracking and landing pages, then gives you a prioritized list of fixes. It is free, and you get clear findings whether or not you work with us.",
      },
      {
        question: "How long before Google Ads gives results?",
        answer:
          "Google Ads can bring clicks and first enquiries within days of launch. Stable, efficient results usually take 2-3 months, as the account gathers data and we refine targeting, ads and bids. No honest agency can promise a specific result or date.",
      },
      {
        question: "How do you track lead quality?",
        answer:
          "We set up conversion tracking for forms, calls and sales, and connect it to your CRM where possible. That lets us measure cost per qualified lead, not just clicks, and optimize toward the leads that actually become customers.",
      },
      {
        question: "Can you manage Google Ads for B2B and SaaS?",
        answer:
          "Yes. We build search campaigns around buyer intent, track demo requests and qualified leads, and work with you to improve lead quality over time.",
      },
      {
        question: "Do you manage Shopping campaigns for Shopify stores?",
        answer:
          "Yes. We optimize your product feed, build Shopping and Performance Max campaigns and report on revenue and return on ad spend.",
      },
      {
        question: "Do you offer Google Ads services in India?",
        answer:
          "Yes. We manage campaigns for Indian businesses as well as brands advertising in the US, UK and other global markets.",
      },
    ],
  },

  // Section 20: Proven Frameworks and Industry Insights
  resources: {
    eyebrow: "Industry Insights",
    title: "Proven Frameworks and Industry Insights",
    description:
      "Practical guides from our team on Google Ads structure, tracking and cost per lead.",
    articles: [
      {
        title: "Google Ads Audit Checklist: Find Wasted Spend Fast",
        category: "Google Ads Audit",
        readTime: "7 min read",
        excerpt: "The checks that reveal where budget is leaking.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "How to Lower Cost Per Lead in Google Ads",
        category: "Search Strategy",
        readTime: "6 min read",
        excerpt: "Practical steps for search campaigns.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Google Shopping for Shopify: A Practical Setup Guide",
        category: "Shopping & Feeds",
        readTime: "8 min read",
        excerpt: "Feeds, campaigns and tracking.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
    ],
  },

  // Section 21: Final CTA
  finalCta: {
    eyebrow: "SCALE WITH PREDICTABLE DIGITAL REVENUE",
    headline: "Stop Guessing. Start Scaling with Predictable Digital Revenue.",
    subheadline:
      "Get a free Google Ads audit and a clear 90-day plan to lower your cost per lead and grow your revenue.",
    primaryCtaText: "Request Your Free Ad Audit",
    primaryCtaHref: "/free-website-audit-services/",
    secondaryCtaText: "Book a 15-Minute Consultation",
    secondaryCtaHref: "/contact/",
    stats: [
      { value: "500+", label: "Projects" },
      { value: "4.9/5", label: "Client rating" },
      { value: "$45M+", label: "Revenue generated" },
      { value: "98%", label: "Client retention" },
    ],
  },
};
