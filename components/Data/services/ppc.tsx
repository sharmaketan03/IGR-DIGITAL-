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

export const ppcData: ServicePageData = {
  hero: {
    eyebrow: "PPC Advertising",
    headline: "PPC Management Services That Lower Your Cost Per Lead",
    paragraph:
      "Every click costs money, so every click should work. IGR Digital runs Google, Meta and LinkedIn campaigns built around qualified leads and return on ad spend, not empty traffic. You get a clear plan, tight budget control and honest reporting on what each campaign delivers.",
    inputPlaceholder: "Enter your website domain",
    ctaLabel: "Get a Free Ad Audit",
    ctaHref: "/free-website-audit-services/",
    secondaryCtaLabel: "Talk to a PPC Expert",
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
        "IGR Digital transformed our paid media. Our cost per lead dropped by 42% while demo volume more than doubled in the first quarter.",
      reviewerInitial: "P",
      reviewerName: "VP of Marketing",
      ratings: [
        { label: "Rated 4.9/5 by growth-focused brands" },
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
      "Startups, ecommerce brands and B2B companies choose IGR Digital for PPC that is measurable, honest and built around growth. Here are some of the brands we have worked with.",
    buttonLabel: "See Our Results",
    buttonHref: "/case-studies/",
  },
  agencyDifference: siteContent.whyChooseUs,
  comparisonSection: {
    eyebrow: "PPC Built for Sustainable Growth",
    title: "PPC Built for",
    highlightedTitle: "Sustainable Growth",
    description:
      "See how our dedicated paid media squad compares with typical agencies and solo freelancers.",
    columns: {
      igr: "IGR Digital",
      inHouse: "In-House Team",
      agency: "Typical Agency or Freelancer",
    },
    rows: [],
  },
  caseStudies: siteContent?.caseStudies,
  process: {
    eyebrow: "OUR 90-DAY PPC SPRINT ROADMAP",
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
      "PPC management pricing depends on your ad spend, channels and goals. These plans are a starting point, and we tailor every proposal after your free audit.",
    plans: [
      {
        name: "Starter",
        price: "Starting from $199/mo",
        description: "For startups and small businesses starting paid ads.",
        features: [
          "PPC audit and goal setting",
          "One ad platform",
          "Campaign setup and optimization",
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
          "Up to three ad platforms",
          "Landing page recommendations",
          "Creative testing",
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
          "Dedicated PPC team",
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
    title: "Why Industry Leaders Trust Our Pay-Per-Click (PPC) Advertising",
    description:
      "Most PPC problems come from the same few causes. Here is how we fix them.",
    benefits: [
      {
        icon: Target,
        title: "Intent-based targeting",
        description: "We focus spend on people ready to enquire or buy.",
        struggleTitle: "Struggling to get quality leads from ads",
        struggleDescription:
          "Clicks come in, but few turn into real enquiries.",
      },
      {
        icon: ShieldCheck,
        title: "Tighter budget control",
        description:
          "We cut waste with search term, placement and audience clean-up.",
        struggleTitle: "Wasted budget on poor targeting",
        struggleDescription:
          "Money goes to searches and audiences that never convert.",
      },
      {
        icon: BarChart3,
        title: "Clean tracking and attribution",
        description: "Every lead and sale is traced back to its source.",
        struggleTitle: "Technical roadblocks and broken tracking",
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
    eyebrow: "PPC Management Guide",
    title: "Pay-Per-Click (PPC) Advertising Built Around Your Business Growth Goals",
    intro:
      "PPC puts your offer in front of people who are searching, scrolling or researching right now. Our PPC management services keep that spend focused on qualified leads and sales, so every rupee or dollar has a job to do.",
    content: [
      {
        id: "what-is",
        heading: "What Is PPC Management?",
        paragraphs: [
          "PPC, or pay-per-click, is a form of online advertising where you pay only when someone clicks your ad. PPC management is the ongoing work of planning, building, testing and improving those campaigns on platforms such as Google Ads, Meta and LinkedIn.",
          "Good management goes far beyond setting a budget. It includes goal setting, tracking, keyword and audience research, ad copy, landing page improvements, bid control and regular reporting. A PPC agency does this every week so your results improve over time.",
          "Done well, PPC brings qualified traffic quickly and gives you clear data on what your customers respond to. It also works well alongside SEO.",
        ],
      },
      {
        id: "deliver",
        heading: "PPC Management: What We Deliver",
        paragraphs: [
          "Our PPC management services cover every stage of campaign design, platform execution, creative testing and conversion rate optimization.",
        ],
        subBlocks: [
          {
            heading: "Google Ads Management",
            paragraph: (
              <>
                Search, Shopping, Performance Max and display campaigns built around buyer intent. See our{" "}
                <Link
                  href="/services/ppc/google-ads/"
                  className="font-medium text-blue-600 hover:underline"
                >
                  Google Ads management
                </Link>{" "}
                service for details.
              </>
            ),
          },
          {
            heading: "Meta Ads Management",
            paragraph: (
              <>
                Facebook and Instagram campaigns with creative testing, audience targeting and remarketing. See our{" "}
                <Link
                  href="/services/ppc/meta-ads/"
                  className="font-medium text-blue-600 hover:underline"
                >
                  Meta ads management
                </Link>{" "}
                service.
              </>
            ),
          },
          {
            heading: "LinkedIn Ads Management",
            paragraph: (
              <>
                B2B campaigns that reach decision makers by role, industry and company size. This is where a PPC agency for SaaS and B2B brands delivers most value. See our{" "}
                <Link
                  href="/services/ppc/linkedin-ads/"
                  className="font-medium text-blue-600 hover:underline"
                >
                  LinkedIn ads management
                </Link>{" "}
                service.
              </>
            ),
          },
          {
            heading: "PPC Audit and Landing Page Optimization",
            paragraph: (
              <>
                Our{" "}
                <Link
                  href="/free-website-audit-services/"
                  className="font-medium text-blue-600 hover:underline"
                >
                  PPC audit service
                </Link>{" "}
                finds wasted spend and tracking gaps. We then improve the landing pages your ads send people to, so more clicks become leads. Together with paid media, this is part of our wider{" "}
                <Link
                  href="/services/performance-marketing/"
                  className="font-medium text-blue-600 hover:underline"
                >
                  performance marketing
                </Link>{" "}
                work.
              </>
            ),
          },
        ],
      },
      {
        id: "our-process",
        heading: "Our PPC Management Process",
        paragraphs: [
          "A structured testing and scaling cadence ensures every campaign learns and delivers faster each month.",
        ],
        subBlocks: [
          {
            heading: "Account Audit and Goal Setting",
            paragraph:
              "We review your accounts, tracking, past results and goals, then agree on the numbers that define success.",
          },
          {
            heading: "Campaign Strategy and Structure",
            paragraph:
              "You get a clear plan covering channels, budget split, targeting, ad messages and testing priorities.",
          },
          {
            heading: "Launch and Optimization",
            paragraph:
              "We launch campaigns, then test and refine them weekly: keywords, audiences, bids, ads and landing pages.",
          },
          {
            heading: "Reporting Tied to Leads and Revenue",
            paragraph:
              "PPC management with monthly reporting shows spend, leads, cost per lead and return on ad spend, and we review the results with you.",
          },
        ],
      },
      {
        id: "who-needs",
        heading: "Who Needs PPC Management?",
        paragraphs: [
          "Paid search and paid social campaigns offer predictable scale across high-growth verticals.",
        ],
        subBlocks: [
          {
            heading: "SaaS and B2B Companies",
            paragraph:
              "Software and service brands with longer sales cycles that need qualified demo requests and enquiries, not just clicks.",
          },
          {
            heading: "Ecommerce Brands",
            paragraph:
              "Online stores that want profitable growth from Shopping, search and social campaigns, measured against revenue and ROAS.",
          },
          {
            heading: "Small Businesses",
            paragraph:
              "Local and growing businesses that need every ad dollar to count. PPC for small business works best with focused campaigns, clear budgets and simple reporting. PPC management for startups follows the same approach, starting small and scaling what works.",
          },
        ],
        bullets: [
          "Based in India or advertising worldwide? Our PPC services in India support businesses running campaigns in India and in international markets.",
        ],
      },
      {
        id: "pricing",
        heading: "PPC Management Pricing and Packages",
        paragraphs: [
          "Every business has a different ad budget, channel mix and growth goal, so we tailor each plan after reviewing your accounts. Request a free audit for a clear quote. See the plans above for what each package includes. Ad spend is separate and paid directly to the advertising platform.",
        ],
        buttonText: "Get a Custom Quote",
        buttonHref: "/contact/",
      },
      {
        id: "case-studies",
        heading: "PPC Management Results and Case Studies",
        paragraphs: [
          "Explore real-world client turnarounds where rebuilt campaign structures, tightened targeting, and ongoing creative testing delivered lower cost per lead and higher ROAS.",
        ],
        buttonText: "View All Case Studies",
        buttonHref: "/case-studies/",
      },
      {
        id: "faq",
        heading: "Frequently Asked Questions About PPC Management",
        paragraphs: [
          "Browse answers to the most common questions about PPC campaign costs, timelines, reporting, and channel selection.",
        ],
      },
    ],
    sidebarTitle: "On This Page",
    sidebarDescription: "Jump to key sections of our PPC management overview:",
    sidebarGroups: [
      {
        title: "On This Page",
        links: [
          { label: "What Is PPC Management?", href: "#what-is" },
          { label: "PPC Management: What We Deliver", href: "#deliver" },
          { label: "Our PPC Management Process", href: "#our-process" },
          { label: "Who Needs PPC Management?", href: "#who-needs" },
          { label: "PPC Management Pricing and Packages", href: "#pricing" },
          { label: "PPC Management Results and Case Studies", href: "#case-studies" },
          { label: "Frequently Asked Questions About PPC Management", href: "#faq" },
        ],
      },
    ],
  },

  // Section 17: Comparison Table
  comparisonTable: {
    eyebrow: "PPC Agency Comparison",
    title: "PPC Built for Sustainable Growth",
    description:
      "See how our dedicated paid media squad compares with typical agencies and solo freelancers.",
    usLabel: "IGR Digital",
    competitorsLabel: "Typical Agency or Freelancer",
    rows: [
      {
        feature: "Conversion and call tracking",
        competitors: "Basic",
        us: "Full setup",
      },
      {
        feature: "Budget and wasted spend control",
        competitors: "Occasional",
        us: "Weekly",
      },
      {
        feature: "Creative testing",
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
    title: "Pay-Per-Click (PPC) Advertising Engineered by Dedicated Growth Experts",
    highlightText: "",
    description:
      "Our paid media specialists manage your campaigns every week and explain every decision in plain language.",
    cards: [
      {
        title: "Paid media strategy",
        eyebrow: "Paid media strategy",
        description:
          "High-intent audience modeling, competitor analysis, and full-funnel budget planning tailored to your target acquisition costs.",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Campaign management",
        eyebrow: "Campaign management",
        description:
          "Daily search term mining, negative keyword sculpting, automated bid adjustments, and multi-channel account structure.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Creative testing",
        eyebrow: "Creative testing",
        description:
          "Iterative hook, headline, visual, and UGC angle testing to combat ad fatigue and maintain low cost per lead.",
        image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Tracking and attribution",
        eyebrow: "Tracking and attribution",
        description:
          "Server-side conversion APIs, CRM sync, offline conversion uploads, and full-funnel lead attribution.",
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
    title: "Frequently Asked Questions About PPC Management",
    description:
      "Clear answers to common questions about PPC management, ad budgets, lead timelines, and pricing.",
    faqs: [
      {
        question: "What is PPC management?",
        answer:
          "PPC management is the ongoing work of planning, running and improving paid ad campaigns on platforms such as Google Ads, Meta and LinkedIn. It covers goal setting, tracking, targeting, ad creation, bid control, landing pages and reporting, so you pay only for clicks that help your business.",
      },
      {
        question: "How much should I spend on PPC?",
        answer:
          "There is no fixed number. It depends on your goals, competition, average sale value and cost per lead. Many businesses start with a modest test budget, learn what converts and then scale. We help you set a budget that matches your target cost per lead and return on ad spend.",
      },
      {
        question: "How fast can PPC bring leads?",
        answer:
          "PPC can bring traffic and first enquiries within days of launch. Strong, stable results usually take 2-3 months of testing and optimization, as campaigns gather data. No honest agency can promise a specific result or date.",
      },
      {
        question: "How do you report PPC results?",
        answer:
          "We report on the measures agreed at the start, such as spend, clicks, leads, cost per lead, conversions and return on ad spend. You get a clear monthly report in plain language, and we review it with you on a call.",
      },
      {
        question: "How much do PPC management services cost?",
        answer:
          "Our PPC plans start from $199 per month, with larger plans for more channels and bigger budgets. The final cost depends on your ad spend, channels and goals. Ad spend is separate and paid directly to the advertising platform.",
      },
      {
        question: "Which ad platforms do you manage?",
        answer:
          "We manage Google Ads, Meta ads (Facebook and Instagram) and LinkedIn ads, along with remarketing and ecommerce campaigns.",
      },
      {
        question: "Do you offer PPC services in India?",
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
      "Practical guides from our team on Google Ads, Meta ads, tracking and campaign structure.",
    articles: [
      {
        title: "PPC Audit Checklist: Find Wasted Ad Spend Fast",
        category: "PPC Audit",
        readTime: "7 min read",
        excerpt: "The checks that reveal where budget is leaking.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "How to Lower Cost Per Lead in Google Ads",
        category: "Google Ads",
        readTime: "6 min read",
        excerpt: "Practical steps for search campaigns.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Conversion Tracking Setup for Paid Campaigns",
        category: "Tracking & CRO",
        readTime: "8 min read",
        excerpt: "Track forms, calls and sales accurately.",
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
      "Get a free ad audit and a clear 90-day plan to lower your cost per lead and grow your revenue.",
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
