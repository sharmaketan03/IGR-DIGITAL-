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

export const linkedinAdsData: ServicePageData = {
  hero: {
    eyebrow: "LinkedIn Ads",
    headline: "LinkedIn Ads Agency for B2B SaaS and Startups",
    paragraph:
      "LinkedIn is where your buyers work, and it is where your ads can reach them by job title, industry and company. IGR Digital is a LinkedIn ads agency that builds B2B campaigns around qualified leads and pipeline, not vanity clicks. You get precise targeting, clean tracking and honest reporting on what each campaign delivers.",
    inputPlaceholder: "Enter your company domain",
    ctaLabel: "Get a Free LinkedIn Ads Audit",
    ctaHref: "/free-website-audit-services/",
    secondaryCtaLabel: "Talk to a LinkedIn Ads Expert",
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
        "IGR Digital transformed our B2B paid pipeline. We slashed cost per qualified lead by 42% while generating consistent enterprise demo requests from our ideal customer profile.",
      reviewerInitial: "L",
      reviewerName: "VP of Growth",
      ratings: [
        { label: "Rated 4.9/5 across B2B campaigns" },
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
      "SaaS companies, B2B service firms and startups choose IGR Digital for LinkedIn ads that are measurable, honest and built around pipeline. Here are some of the brands we have worked with.",
    buttonLabel: "See Our Results",
    buttonHref: "/case-studies/",
  },
  agencyDifference: siteContent.whyChooseUs,
  comparisonSection: {
    eyebrow: "LinkedIn Ads Built for Sustainable Growth",
    title: "LinkedIn Ads Built for",
    highlightedTitle: "Sustainable Growth",
    description:
      "See how our dedicated B2B LinkedIn ads squad compares with typical agencies and solo freelancers.",
    columns: {
      igr: "IGR Digital",
      inHouse: "In-House Team",
      agency: "Typical Agency or Freelancer",
    },
    rows: [],
  },
  caseStudies: siteContent?.caseStudies,
  process: {
    eyebrow: "OUR 90-DAY LINKEDIN ADS SPRINT ROADMAP",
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
      "LinkedIn ads management pricing depends on your ad spend, campaign types and goals. These plans are a starting point, and we tailor every proposal after your free audit.",
    plans: [
      {
        name: "Starter",
        price: "Starting from $199/mo",
        description: "For startups and small teams testing LinkedIn.",
        features: [
          "LinkedIn ads audit and goal setting",
          "One campaign objective",
          "Insight Tag and tracking setup",
          "Monthly reporting",
        ],
        ctaText: "Get Starter Plan",
        ctaHref: "/contact/",
      },
      {
        name: "Growth",
        price: "Starting from $499/mo",
        popular: true,
        description: "For growing B2B teams that want faster pipeline.",
        features: [
          "Everything in Starter",
          "Lead Gen Form and content campaigns",
          "Audience and account targeting",
          "Creative testing",
          "Bi-weekly calls",
        ],
        ctaText: "Get Growth Plan",
        ctaHref: "/contact/",
      },
      {
        name: "Custom",
        price: "Let's talk",
        description: "For larger budgets and ABM programs.",
        features: [
          "Dedicated B2B ads team",
          "Account-based campaigns",
          "Advanced tracking and CRM reporting",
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
    title: "Why Industry Leaders Trust Our LinkedIn B2B Ads",
    description:
      "Most LinkedIn problems come from the same few causes. Here is how we fix them.",
    benefits: [
      {
        icon: Target,
        title: "Precise B2B targeting",
        description:
          "We focus spend on the roles and companies you actually sell to.",
        struggleTitle: "Struggling to get quality leads from ads",
        struggleDescription:
          "Leads come in, but few are ever sales-ready.",
      },
      {
        icon: ShieldCheck,
        title: "Tighter budget control",
        description:
          "We cut waste with audience exclusions and offer testing.",
        struggleTitle: "Wasted budget on broad targeting",
        struggleDescription:
          "Spend goes to people who will never buy.",
      },
      {
        icon: BarChart3,
        title: "Clean tracking and CRM reporting",
        description: "Every lead is traced toward pipeline.",
        struggleTitle: "Broken or missing tracking",
        struggleDescription:
          "You cannot tell which ads create pipeline.",
      },
      {
        icon: TrendingUp,
        title: "Clear, regular reporting",
        description:
          "Plain-language updates tied to cost per qualified lead.",
        struggleTitle: "Lack of clear communication",
        struggleDescription:
          "Reports are full of numbers but short on answers.",
      },
    ],
  },

  // Section 16: Long-Form Content With Side Table of Contents
  serviceContent: {
    eyebrow: "LinkedIn Ads Management Guide",
    title: "LinkedIn B2B Ads Built Around Your Business Growth Goals",
    intro:
      "LinkedIn puts your offer in front of decision makers in the middle of their workday. Our LinkedIn ads management services keep that spend focused on qualified leads and pipeline, so every rupee or dollar has a job to do. It is the B2B part of our wider PPC advertising work.",
    content: [
      {
        id: "what-is",
        heading: "What Is LinkedIn Ads Management?",
        paragraphs: [
          "LinkedIn ads management is the ongoing work of planning, building, testing and improving paid campaigns on LinkedIn. You can target people by job title, seniority, industry, company, skills and more, which makes it a strong channel for B2B LinkedIn advertising.",
          "Good management goes beyond boosting a post. It includes goal setting, audience research, offer and message testing, Lead Gen Forms, tracking, budget control and regular reporting. A LinkedIn advertising agency does this every week so your results improve over time.",
          "Done well, LinkedIn ads reach the right decision makers early, support long sales cycles and bring a steady flow of qualified conversations.",
        ],
      },
      {
        id: "deliver",
        heading: "LinkedIn Ads Management: What We Deliver",
        paragraphs: [
          "Our LinkedIn ads management services deliver the strategy, targeting, lead capture mechanisms, and pipeline attribution needed for B2B growth.",
        ],
        subBlocks: [
          {
            heading: "Audience and Account Targeting",
            paragraph:
              "We build audiences by role, seniority, industry and company size, and match your target account lists, so your budget reaches the buyers who matter.",
          },
          {
            heading: "Lead Gen Form and Landing Page Campaigns",
            paragraph:
              "Our B2B LinkedIn lead gen ads use pre-filled Lead Gen Forms or focused landing pages with qualifying questions, so you get leads your sales team can use.",
          },
          {
            heading: "Thought Leader and Content Ads",
            paragraph: (
              <>
                We turn posts from your founders and experts, along with guides, documents and video, into ads that build trust early in the buying journey. For content that feeds these ads, see our{" "}
                <Link
                  href="/services/content-marketing/"
                  className="font-medium text-blue-600 hover:underline"
                >
                  content marketing
                </Link>{" "}
                services.
              </>
            ),
          },
          {
            heading: "Reporting Tied to Pipeline",
            paragraph:
              "We report on cost per qualified lead, pipeline created and revenue influenced, not just clicks and impressions.",
          },
        ],
      },
      {
        id: "our-process",
        heading: "Our LinkedIn Ads Management Process",
        paragraphs: [
          "A structured testing and optimization cadence ensures your campaigns consistently reach, engage, and convert target account decision makers.",
        ],
        subBlocks: [
          {
            heading: "Account Audit and Goal Setting",
            paragraph:
              "Our LinkedIn ads audit reviews your account, targeting, tracking and past results, then we agree on the numbers that define success.",
          },
          {
            heading: "Campaign Strategy and Structure",
            paragraph:
              "You get a clear plan covering audiences, offers, formats, budget split and testing priorities.",
          },
          {
            heading: "Launch and Optimization",
            paragraph:
              "We launch campaigns, then test and refine them weekly: audiences, messages, formats and budgets.",
          },
          {
            heading: "Reporting Tied to Leads and Revenue",
            paragraph:
              "You get clear reporting on spend, leads, cost per qualified lead and pipeline, and we review the results with you.",
          },
        ],
      },
      {
        id: "who-needs",
        heading: "Who Needs LinkedIn Ads Management?",
        paragraphs: [
          "From early-stage B2B SaaS startups to established consulting practices and enterprise sales teams.",
        ],
        subBlocks: [
          {
            heading: "B2B SaaS Companies",
            paragraph: (
              <>
                Software brands with defined buyer roles and longer sales cycles. Our LinkedIn ads agency for B2B SaaS focuses on demo requests and qualified pipeline. If you also capture search demand, see our{" "}
                <Link
                  href="/services/ppc/google-ads/"
                  className="font-medium text-blue-600 hover:underline"
                >
                  Google Ads management
                </Link>
                .
              </>
            ),
          },
          {
            heading: "Services and Consulting Firms",
            paragraph:
              "Agencies, consultancies and professional services firms that win work through trust and referrals. LinkedIn ads help them reach decision makers and start conversations.",
          },
          {
            heading: "Teams Running ABM",
            paragraph: (
              <>
                B2B teams that target a defined list of accounts. We build account-based campaigns with matched company lists and retargeting. See our{" "}
                <Link
                  href="/b2b-marketing-services/"
                  className="font-medium text-blue-600 hover:underline"
                >
                  B2B marketing and ABM
                </Link>{" "}
                services. LinkedIn ads management for startups follows the same approach, starting small and scaling what works.
              </>
            ),
          },
        ],
        bullets: [
          "Based in India or advertising worldwide? Our LinkedIn ads agency in India supports businesses running campaigns in India and in international markets, and our LinkedIn lead generation agency work covers global B2B audiences.",
        ],
      },
      {
        id: "pricing",
        heading: "LinkedIn Ads Management Pricing and Packages",
        paragraphs: [
          "Every business has a different ad budget, audience size and growth goal, so we tailor each plan after reviewing your account. Request a free audit for a clear quote. See the plans above for what each package includes. Ad spend is separate and paid directly to LinkedIn, and LinkedIn costs per click are usually higher than on other platforms because of its precise B2B targeting.",
        ],
        buttonText: "Get a Custom Quote",
        buttonHref: "/contact/",
      },
      {
        id: "case-studies",
        heading: "LinkedIn Ads Management Results and Case Studies",
        paragraphs: [
          "Explore real-world client turnarounds where tightened job title targeting, qualifying Lead Gen Forms, and matched company lists drove sales-ready pipeline.",
        ],
        buttonText: "View All Case Studies",
        buttonHref: "/case-studies/",
      },
      {
        id: "faq",
        heading: "Frequently Asked Questions About LinkedIn Ads Management",
        paragraphs: [
          "Browse answers to the most common questions about LinkedIn ads costs, B2B formats, pipeline measurement, and startup campaigns.",
        ],
      },
    ],
    sidebarTitle: "On This Page",
    sidebarDescription: "Jump to key sections of our LinkedIn ads management guide:",
    sidebarGroups: [
      {
        title: "On This Page",
        links: [
          { label: "What Is LinkedIn Ads Management?", href: "#what-is" },
          { label: "LinkedIn Ads Management: What We Deliver", href: "#deliver" },
          { label: "Our LinkedIn Ads Management Process", href: "#our-process" },
          { label: "Who Needs LinkedIn Ads Management?", href: "#who-needs" },
          { label: "LinkedIn Ads Management Pricing and Packages", href: "#pricing" },
          { label: "LinkedIn Ads Management Results and Case Studies", href: "#case-studies" },
          { label: "Frequently Asked Questions About LinkedIn Ads Management", href: "#faq" },
        ],
      },
    ],
  },

  // Section 17: Comparison Table
  comparisonTable: {
    eyebrow: "Agency Comparison",
    title: "LinkedIn Ads Built for Sustainable Growth",
    description:
      "See how our dedicated LinkedIn ads squad compares with typical agencies and solo freelancers.",
    usLabel: "IGR Digital",
    competitorsLabel: "Typical Agency or Freelancer",
    rows: [
      {
        feature: "Job title and company targeting",
        competitors: "Broad",
        us: "Precise",
      },
      {
        feature: "Lead Gen Form qualifying questions",
        competitors: "Rarely",
        us: "Included",
      },
      {
        feature: "Thought leader and content ads",
        competitors: "Add-on",
        us: "Included",
      },
      {
        feature: "CRM lead quality review",
        competitors: "No",
        us: "Yes",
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
    title: "LinkedIn B2B Ads Engineered by Dedicated Growth Experts",
    highlightText: "",
    description:
      "Our LinkedIn ads specialists manage your campaigns every week and explain every decision in plain language.",
    cards: [
      {
        title: "LinkedIn ads strategy",
        eyebrow: "LinkedIn ads strategy",
        description:
          "Ideal customer profile (ICP) definition, full-funnel budget allocation, and target account list architecture.",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Audience building",
        eyebrow: "Audience building",
        description:
          "Granular targeting by job title, seniority, company size, and matched CRM account lists.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Offer and message testing",
        eyebrow: "Offer and message testing",
        description:
          "Testing high-value lead magnets, demo offers, thought leader posts, and document carousel creatives.",
        image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Tracking and attribution",
        eyebrow: "Tracking and attribution",
        description:
          "LinkedIn Insight Tag, Conversions API (CAPI), CRM lead synchronization, and pipeline revenue attribution.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Reporting",
        eyebrow: "Reporting",
        description:
          "Transparent reports on cost per qualified lead, pipeline created, and sales-ready conversions.",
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
    title: "Frequently Asked Questions About LinkedIn Ads Management",
    description:
      "Clear answers to common questions about LinkedIn ads costs, B2B formats, pipeline measurement, and startup campaigns.",
    faqs: [
      {
        question: "How much do LinkedIn ads cost?",
        answer:
          "Our LinkedIn ads management plans start from $199 per month, with larger plans for more campaigns and bigger budgets. LinkedIn costs per click and per lead are usually higher than on other platforms because of its precise B2B targeting, so your ad budget matters as much as the management fee. Ad spend is separate and paid directly to LinkedIn.",
      },
      {
        question: "Is LinkedIn advertising worth it for B2B?",
        answer:
          "It can be, especially when your deals are high value and your buyers are defined by job title, industry or company. LinkedIn costs more per click than most platforms, so it works best with a clear offer, tight targeting and good lead qualification. We help you decide whether it fits your goals and budget before you scale.",
      },
      {
        question: "What is the best LinkedIn ad format for leads?",
        answer:
          "It depends on your offer. Lead Gen Forms usually work well for gated content and demo requests because they pre-fill member details and reduce friction. Thought Leader and document ads help build trust earlier in the buying journey. We test formats against cost per qualified lead.",
      },
      {
        question: "How do you measure LinkedIn ROI?",
        answer:
          "We track leads and conversions with the LinkedIn Insight Tag and Conversions API, connect them to your CRM where possible, and report on cost per qualified lead, pipeline created and revenue influenced, not just clicks or impressions.",
      },
      {
        question: "How long before LinkedIn ads give results?",
        answer:
          "LinkedIn ads can bring first leads within days of launch, but B2B sales cycles are longer, so pipeline and revenue take more time to show. Stable results usually take 2-3 months of testing and optimization. No honest agency can promise a specific result or date.",
      },
      {
        question: "Do you manage LinkedIn ads for startups?",
        answer:
          "Yes. We start with a focused test budget, learn which audiences and offers work, and scale only what proves itself.",
      },
      {
        question: "Do you offer LinkedIn ads services in India?",
        answer:
          "Yes. We manage campaigns for Indian businesses as well as brands targeting buyers in the US, UK and other global markets.",
      },
    ],
  },

  // Section 20: Proven Frameworks and Industry Insights
  resources: {
    eyebrow: "Industry Insights",
    title: "Proven Frameworks and Industry Insights",
    description:
      "Practical guides from our team on LinkedIn targeting, lead gen and B2B measurement.",
    articles: [
      {
        title: "LinkedIn Ads Audit Checklist: Find Wasted Spend Fast",
        category: "LinkedIn Audit",
        readTime: "7 min read",
        excerpt: "The checks that reveal where budget is leaking.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "LinkedIn Lead Gen Forms vs Landing Pages",
        category: "Lead Generation",
        readTime: "6 min read",
        excerpt: "Which format fits your offer.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "How to Measure LinkedIn Ads ROI for B2B",
        category: "B2B Attribution",
        readTime: "8 min read",
        excerpt: "From leads to pipeline.",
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
      "Get a free LinkedIn ads audit and a clear 90-day plan to lower your cost per qualified lead and grow your pipeline.",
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
