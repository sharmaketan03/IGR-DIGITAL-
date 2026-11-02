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

export const metaAdsData: ServicePageData = {
  hero: {
    eyebrow: "Meta Ads",
    headline: "Meta Ads Agency for Facebook and Instagram Growth",
    paragraph:
      "The right ad in front of the right person at the right moment can change your month. IGR Digital is a Meta ads agency that builds Facebook and Instagram campaigns around qualified leads and return on ad spend, not empty reach. You get creative testing, clean tracking and honest reporting on what each campaign delivers.",
    inputPlaceholder: "Enter your website domain",
    ctaLabel: "Get a Free Meta Ads Audit",
    ctaHref: "/free-website-audit-services/",
    secondaryCtaLabel: "Talk to a Meta Ads Expert",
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
        "IGR Digital transformed our Meta ads performance. Our cost per lead dropped by 42% while sales volume grew steadily across Facebook and Instagram.",
      reviewerInitial: "M",
      reviewerName: "Head of Marketing",
      ratings: [
        { label: "Rated 4.9/5 across Meta ad accounts" },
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
      "Ecommerce brands, local businesses and startups choose IGR Digital for Meta ads that are measurable, honest and built around growth. Here are some of the brands we have worked with.",
    buttonLabel: "See Our Results",
    buttonHref: "/case-studies/",
  },
  agencyDifference: siteContent.whyChooseUs,
  comparisonSection: {
    eyebrow: "Meta Ads Built for Sustainable Growth",
    title: "Meta Ads Built for",
    highlightedTitle: "Sustainable Growth",
    description:
      "See how our dedicated Meta ads squad compares with typical agencies and solo freelancers.",
    columns: {
      igr: "IGR Digital",
      inHouse: "In-House Team",
      agency: "Typical Agency or Freelancer",
    },
    rows: [],
  },
  caseStudies: siteContent?.caseStudies,
  process: {
    eyebrow: "OUR 90-DAY META ADS SPRINT ROADMAP",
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
      "Meta ads management pricing depends on your ad spend, campaign types and goals. These plans are a starting point, and we tailor every proposal after your free audit.",
    plans: [
      {
        name: "Starter",
        price: "Starting from $199/mo",
        description: "For startups and small businesses starting paid social.",
        features: [
          "Meta ads audit and goal setting",
          "One campaign objective",
          "Pixel and tracking setup",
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
          "Prospecting and retargeting campaigns",
          "Ongoing creative testing",
          "Conversions API guidance",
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
          "Dedicated paid social team",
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
    title: "Why Industry Leaders Trust Our Meta Ads (Facebook and Instagram) Advertising",
    description:
      "Most Meta ads problems come from the same few causes. Here is how we fix them.",
    benefits: [
      {
        icon: Target,
        title: "Creative built to convert",
        description: "We test hooks, visuals and offers until winners appear.",
        struggleTitle: "Struggling to get quality leads from ads",
        struggleDescription:
          "Reach and clicks come in, but few turn into real enquiries.",
      },
      {
        icon: ShieldCheck,
        title: "Tighter budget control",
        description: "We move spend to the ad sets and placements that perform.",
        struggleTitle: "Wasted budget on weak creative",
        struggleDescription:
          "Ads get skipped and cost per result keeps rising.",
      },
      {
        icon: BarChart3,
        title: "Clean tracking and attribution",
        description: "Pixel and Conversions API trace every lead and sale.",
        struggleTitle: "Broken or missing tracking",
        struggleDescription:
          "You cannot tell which ads actually produce leads or sales.",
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
    eyebrow: "Meta Ads Management Guide",
    title: "Meta Ads (Facebook and Instagram) Built Around Your Business Growth Goals",
    intro:
      "Meta ads put your offer in front of people while they scroll, watch and shop. Our Facebook ads management services keep that spend focused on qualified leads and sales, so every rupee or dollar has a job to do. It is the paid social part of our wider PPC advertising work.",
    content: [
      {
        id: "what-is",
        heading: "What Is Meta Ads Management?",
        paragraphs: [
          "Meta ads management is the ongoing work of planning, building, testing and improving your paid campaigns across Facebook, Instagram and other Meta placements. You choose a goal, such as sales or leads, and Meta shows your ads to people most likely to take that action.",
          "Good management goes far beyond boosting a post. It includes goal setting, tracking, audience strategy, creative testing, budget control, retargeting and regular reporting. A social media advertising agency does this every week so your results improve over time.",
          "Done well, Meta ads reach people who were not searching yet, build demand for your brand and bring a steady flow of customers.",
        ],
      },
      {
        id: "deliver",
        heading: "Meta Ads Management: What We Deliver",
        paragraphs: [
          "Our Meta ads management services cover every stage of campaign design, creative development, Conversions API tracking, and scaling.",
        ],
        subBlocks: [
          {
            heading: "Facebook and Instagram Campaigns",
            paragraph:
              "Prospecting, lead generation and sales campaigns across feeds, Stories and Reels, built around one clear goal at a time.",
          },
          {
            heading: "Creative Testing and Iteration",
            paragraph:
              "We test hooks, visuals, formats and offers side by side, keep the winners and refresh creative before fatigue sets in.",
          },
          {
            heading: "Pixel and Conversions API Setup",
            paragraph:
              "We set up the Meta Pixel and the Conversions API, so Meta gets accurate purchase and lead data even when browsers block signals.",
          },
          {
            heading: "Retargeting and Scaling",
            paragraph:
              "We bring back visitors who did not convert, then raise budgets step by step on the campaigns that prove they work.",
          },
        ],
      },
      {
        id: "our-process",
        heading: "Our Meta Ads Management Process",
        paragraphs: [
          "A structured testing and scaling cadence ensures your Meta ads account compounds in performance each month.",
        ],
        subBlocks: [
          {
            heading: "Account Audit and Goal Setting",
            paragraph:
              "Our Meta ads audit reviews your account, tracking, creative and past results, then we agree on the numbers that define success.",
          },
          {
            heading: "Campaign Strategy and Structure",
            paragraph:
              "You get a clear plan covering campaign objectives, budget split, audiences, creative angles and testing priorities.",
          },
          {
            heading: "Launch and Optimization",
            paragraph:
              "We launch campaigns, then test and refine them weekly: audiences, creative, placements and budgets.",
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
        heading: "Who Needs Meta Ads Management?",
        paragraphs: [
          "From visual D2C storefronts to local lead funnels, Meta ads deliver scalable customer acquisition.",
        ],
        subBlocks: [
          {
            heading: "Ecommerce and D2C Brands",
            paragraph: (
              <>
                Online stores that want profitable growth from visual, product-led campaigns, measured against revenue and ROAS. Our Meta ads agency for ecommerce and Facebook ads for Shopify connect your catalog, creative and tracking. See our{" "}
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
            heading: "Local Businesses",
            paragraph:
              "Clinics, salons, gyms, restaurants and service providers that want steady local leads. A Facebook ads agency for small business works best with focused campaigns, clear budgets and fast follow-up on every lead.",
          },
          {
            heading: "Startups Testing Paid Social",
            paragraph: (
              <>
                Young brands that need to learn quickly what messages and audiences work, without wasting budget. Facebook ads for lead generation can be a fast way to test demand. If you also want search traffic, see our{" "}
                <Link
                  href="/services/ppc/google-ads/"
                  className="font-medium text-blue-600 hover:underline"
                >
                  Google Ads management
                </Link>
                , and for B2B decision makers see our{" "}
                <Link
                  href="/services/ppc/linkedin-ads/"
                  className="font-medium text-blue-600 hover:underline"
                >
                  LinkedIn ads
                </Link>{" "}
                service.
              </>
            ),
          },
        ],
        bullets: [
          "Based in India or advertising worldwide? Our Meta ads agency in India and Instagram ads agency in India support businesses running campaigns in India and in international markets.",
        ],
      },
      {
        id: "pricing",
        heading: "Meta Ads Management Pricing and Packages",
        paragraphs: [
          "Every business has a different ad budget, campaign mix and growth goal, so we tailor each plan after reviewing your account. Request a free audit for a clear quote. See the plans above for what each package includes. Ad spend is separate and paid directly to Meta.",
        ],
        buttonText: "Get a Custom Quote",
        buttonHref: "/contact/",
      },
      {
        id: "case-studies",
        heading: "Meta Ads Management Results and Case Studies",
        paragraphs: [
          "Explore real-world client turnarounds where rebuilt campaign structures, continuous creative testing, and clean Conversions API tracking delivered lower cost per lead and higher ROAS.",
        ],
        buttonText: "View All Case Studies",
        buttonHref: "/case-studies/",
      },
      {
        id: "faq",
        heading: "Frequently Asked Questions About Meta Ads Management",
        paragraphs: [
          "Browse answers to the most common questions about Meta ads pricing, creative testing cycles, Conversions API setup, and channel comparison.",
        ],
      },
    ],
    sidebarTitle: "On This Page",
    sidebarDescription: "Jump to key sections of our Meta ads management guide:",
    sidebarGroups: [
      {
        title: "On This Page",
        links: [
          { label: "What Is Meta Ads Management?", href: "#what-is" },
          { label: "Meta Ads Management: What We Deliver", href: "#deliver" },
          { label: "Our Meta Ads Management Process", href: "#our-process" },
          { label: "Who Needs Meta Ads Management?", href: "#who-needs" },
          { label: "Meta Ads Management Pricing and Packages", href: "#pricing" },
          { label: "Meta Ads Management Results and Case Studies", href: "#case-studies" },
          { label: "Frequently Asked Questions About Meta Ads Management", href: "#faq" },
        ],
      },
    ],
  },

  // Section 17: Comparison Table
  comparisonTable: {
    eyebrow: "Agency Comparison",
    title: "Meta Ads Built for Sustainable Growth",
    description:
      "See how our dedicated Meta ads squad compares with typical agencies and solo freelancers.",
    usLabel: "IGR Digital",
    competitorsLabel: "Typical Agency or Freelancer",
    rows: [
      {
        feature: "Pixel and Conversions API setup",
        competitors: "Basic",
        us: "Full setup",
      },
      {
        feature: "Creative testing",
        competitors: "Occasional",
        us: "Ongoing",
      },
      {
        feature: "Retargeting strategy",
        competitors: "Rarely",
        us: "Included",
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
    title: "Meta Ads (Facebook and Instagram) Engineered by Dedicated Growth Experts",
    highlightText: "",
    description:
      "Our paid social specialists manage your campaigns every week and explain every decision in plain language.",
    cards: [
      {
        title: "Meta ads strategy",
        eyebrow: "Meta ads strategy",
        description:
          "Broad audience testing, creative angle mapping, and full-funnel budget allocation across Prospecting and Retargeting.",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Campaign management",
        eyebrow: "Campaign management",
        description:
          "Advantage+ campaign optimization, ad set budget management, and weekly placement refinement.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Creative testing",
        eyebrow: "Creative testing",
        description:
          "Iterative hook, static format, carousel, and UGC video variation testing to beat ad fatigue.",
        image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Tracking and attribution",
        eyebrow: "Tracking and attribution",
        description:
          "Meta Pixel and Conversions API (CAPI) implementation, offline event synchronization, and GA4 tracking.",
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
    title: "Frequently Asked Questions About Meta Ads Management",
    description:
      "Clear answers to common questions about Meta ads pricing, creative testing cycles, Conversions API setup, and channel comparison.",
    faqs: [
      {
        question: "How much does Meta ads management cost?",
        answer:
          "Our Meta ads management plans start from $199 per month, with larger plans for more campaigns and bigger budgets. The final cost depends on your ad spend, goals and account complexity. Ad spend is separate and paid directly to Meta.",
      },
      {
        question: "Are Facebook ads or Google ads better?",
        answer:
          "Neither is better for every business. Google Ads reaches people who are already searching, so it often suits high-intent demand. Meta ads reach people while they browse, so they suit discovery, visual products and retargeting. Many businesses use both, and we help you choose the right mix for your goals and budget.",
      },
      {
        question: "What is the Conversions API?",
        answer:
          "The Conversions API is a Meta tool that sends your website and CRM events, such as purchases and leads, directly from your server to Meta. Used together with the Meta Pixel, it helps recover signals lost to browser limits and privacy settings, so Meta can optimize your ads more accurately.",
      },
      {
        question: "How do you test ad creatives?",
        answer:
          "We test one main variable at a time, such as the hook, visual, format or offer, and run variations side by side with equal budget. We keep the winners, retire the losers and refresh creative regularly to prevent ad fatigue.",
      },
      {
        question: "How long before Meta ads give results?",
        answer:
          "Meta ads can bring first results within days, but campaigns need a short learning period to settle. Stable, efficient results usually take 2-3 months of testing and optimization. No honest agency can promise a specific result or date.",
      },
      {
        question: "Do you run Instagram ads as well as Facebook ads?",
        answer:
          "Yes. We run campaigns across Facebook and Instagram placements, including feeds, Stories and Reels, and choose placements based on where your results are strongest.",
      },
      {
        question: "Do you offer Meta ads services in India?",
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
      "Practical guides from our team on Meta ads creative, tracking and scaling.",
    articles: [
      {
        title: "Meta Ads Audit Checklist: Find Wasted Spend Fast",
        category: "Meta Ads Audit",
        readTime: "7 min read",
        excerpt: "The checks that reveal where budget is leaking.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "How to Test Ad Creatives on Facebook and Instagram",
        category: "Creative Strategy",
        readTime: "6 min read",
        excerpt: "A simple testing framework.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Pixel and Conversions API Setup Explained",
        category: "Tracking & CAPI",
        readTime: "8 min read",
        excerpt: "Track leads and sales accurately.",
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
      "Get a free Meta ads audit and a clear 90-day plan to lower your cost per lead and grow your revenue.",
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
