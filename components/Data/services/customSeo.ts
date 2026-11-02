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

export const customSeoData: ServicePageData = {
  hero: {
    eyebrow: "Custom SEO Agency for Growth-Focused Brands",
    headline: "Custom SEO Services Built Around Your Growth Objectives",
    paragraph:
      "Every business has a different market, audience and revenue model, so a copy-paste SEO plan rarely works. IGR Digital builds custom SEO roadmaps around your goals, your competitors and your sales cycle, so organic search becomes a reliable source of qualified leads.",
    inputPlaceholder: "Enter your website domain",
    ctaLabel: "Get a Free SEO Audit",
    circles: [
      {
        id: "traffic-growth",
        value: 150,
        suffix: "%",
        label: "Average Organic Traffic Growth",
        sub: "First 12 months",
        backText: "Typical traffic lift for clients within the first 12 months.",
        className: "circle-blue",
      },
      {
        id: "rankings-gain",
        value: 85,
        suffix: "%",
        label: "Keyword Ranking Improvements",
        sub: "SERP movement",
        backText: "Share of tracked keywords that moved up the search results.",
        className: "circle-violet",
      },
      {
        id: "lead-growth",
        value: 65,
        suffix: "%",
        label: "Increase in Non-Paid Leads",
        sub: "Enquiries & demos",
        backText: "Growth in enquiries and demo requests from organic search.",
        className: "circle-navy",
      },
    ],
    testimonial: {
      quote:
        "IGR Digital gave us a plan that matched how our customers actually search. Within a few months our organic leads were up and our cost per lead was down.",
      reviewerInitial: "M",
      reviewerName: "Marketing Director",
      ratings: [
        { label: "Rated 4.9/5 by growth-focused brands" },
        { label: "100% White-Hat Guarantee" },
      ],
    },
  },

  awards: siteContent.awardsContent,
  trustedBrands: siteContent?.tustedBrands,
  agencyDifference: siteContent.whyChooseUs,

  // Section: One Growth Partner. Every Marketing Capability (ComparisonSection)
  comparisonSection: {
    eyebrow: "ONE GROWTH PARTNER. EVERY MARKETING CAPABILITY.",
    title: "One Growth Partner.",
    highlightedTitle: "Every Marketing Capability.",
    description:
      "Compare how a custom SEO partnership works against hiring in-house or using a general agency.",
    columns: {
      igr: "IGR Digital",
      inHouse: "In-House Team",
      agency: "General Agency",
    },
    rows: [
      {
        feature: "Custom SEO strategy",
        description: "Bespoke roadmap aligned with your business model",
        igr: "Built around your goals",
        inHouse: "Depends on one hire",
        agency: "Often templated",
      },
      {
        feature: "Technical SEO",
        description: "Full site architecture, speed, and schema fixes",
        igr: "Included",
        inHouse: "Needs a specialist",
        agency: "Basic checks",
      },
      {
        feature: "Content and on-page SEO",
        description: "Intent-led content creation and keyword mapping",
        igr: "Included",
        inHouse: "Limited capacity",
        agency: "Varies",
      },
      {
        feature: "Link building and digital PR",
        description: "Editorial, white-hat link acquisition",
        igr: "Editorial, white-hat",
        inHouse: "Hard to scale",
        agency: "Often outsourced",
      },
      {
        feature: "AI search visibility",
        description: "Optimization for AI answer engines and citations",
        igr: "Included",
        inHouse: "Rare",
        agency: "Rare",
      },
      {
        feature: "Reporting",
        description: "Attribution tied directly to qualified revenue",
        igr: "Leads and revenue focus",
        inHouse: "Manual",
        agency: "Traffic focus",
      },
      {
        feature: "Speed to start",
        description: "Time to onboard and launch live sprints",
        igr: "Within 2 weeks",
        inHouse: "2 to 3 months to hire",
        agency: "2 to 4 weeks",
      },
      {
        feature: "Cost efficiency",
        description: "Overall investment relative to marketing ROI",
        igr: "Full team, one fee",
        inHouse: "High salary overhead",
        agency: "Moderate",
      },
    ],
    bottomTitle: "Everything You Need to Build a Stronger Digital Presence",
    bottomDescription:
      "From your first audit to your tenth month of growth, our team covers the full SEO stack so nothing falls through the cracks.",
    cta: {
      label: "Talk to an SEO Expert",
      href: "/contact",
    },
  },

  caseStudies: siteContent?.caseStudies,

  // Section 13: Pricing
  pricing: {
    eyebrow: "TAILORED SEO PLANS ENGINEERED FOR ROI",
    title: "Tailored SEO Plans Engineered for ROI",
    description:
      "Choose a starting point, then scale as results grow. No long lock-in contracts.",
    plans: [
      {
        name: "Starter",
        price: "$249",
        period: " / month",
        description: "Best for small businesses and early startups building initial search presence.",
        features: [
          "Up to 15 keywords targeted",
          "Basic audit and technical fixes",
          "2 pages or posts per month",
          "Entry-level link building",
          "Monthly performance report",
        ],
        ctaText: "Get a Custom Quote",
        ctaHref: "/contact",
      },
      {
        name: "Growth",
        price: "$499",
        period: " / month",
        popular: true,
        description: "Best for SaaS and B2B scale-ups seeking sustained organic pipeline.",
        features: [
          "Up to 40 keywords targeted",
          "Full audit and ongoing technical fixes",
          "6 pages or posts per month",
          "Editorial links monthly",
          "Dashboard and monthly strategy call",
        ],
        ctaText: "Get a Custom Quote",
        ctaHref: "/contact",
      },
      {
        name: "Enterprise",
        price: "Custom",
        period: "",
        description: "Best for large brands, competitive niches, and multi-market sites.",
        features: [
          "Custom keyword scope",
          "Advanced technical and developer support",
          "Custom content programme",
          "Digital PR campaigns",
          "Custom dashboard and strategy sessions",
        ],
        ctaText: "Get a Custom Quote",
        ctaHref: "/contact",
      },
    ],
  },

  // Section 14: Why Industry Leaders Trust Our Custom SEO (Struggle vs Solution)
  whyChooseUs: {
    eyebrow: "ENTERPRISE-GRADE SEARCH SOLUTION",
    title: "Why Industry Leaders Trust Our Custom SEO",
    description:
      "We replace fragmented search tactics with an accountable growth partnership engineered around your pipeline.",
    benefits: [
      {
        icon: Target,
        title: "Intent-Led Keyword Targeting",
        description: "Tied directly to qualified buyer intent and leads instead of traffic that does not convert.",
      },
      {
        icon: ShieldCheck,
        title: "One Accountable Team",
        description: "Single dedicated squad for strategy and execution instead of fragmented work from several vendors.",
      },
      {
        icon: TrendingUp,
        title: "Authority Building & Precision",
        description: "High-authority editorial links and on-page optimization to lift competitive pages stuck on page two.",
      },
      {
        icon: Sparkles,
        title: "AI Search Visibility & Brand Citations",
        description: "Proactive brand citation and entity grounding so you are recommended in AI answers.",
      },
    ],
  },

  // Section 15: Comparison Table (SEO Built for Sustainable Growth)
  comparisonTable: {
    eyebrow: "SUSTAINABLE GROWTH ARCHITECTURE",
    title: "SEO Built for Sustainable Growth",
    description: "What sets our approach apart from short-term ranking tactics:",
    usLabel: "IGR Digital",
    competitorsLabel: "Typical SEO Provider",
    inHouseLabel: "DIY In-House",
    rows: [
      {
        feature: "Strategy",
        us: "Custom roadmap",
        competitors: "Standard template",
        inHouse: "Variable",
      },
      {
        feature: "Link approach",
        us: "100% white-hat, editorial",
        competitors: "Mixed or paid links",
        inHouse: "Internal",
      },
      {
        feature: "Content",
        us: "Intent-led and expert-reviewed",
        competitors: "Volume-led",
        inHouse: "Generic",
      },
      {
        feature: "Reporting",
        us: "Leads and revenue",
        competitors: "Rankings and traffic only",
        inHouse: "Basic metrics",
      },
      {
        feature: "Contracts",
        us: "Flexible, transparent",
        competitors: "Long lock-ins",
        inHouse: "Salary commit",
      },
      {
        feature: "Adaptability",
        us: "Quarterly strategy reviews",
        competitors: "Fixed deliverables",
        inHouse: "Ad hoc",
      },
    ],
  },

  // Section 16: Process (From Strategy to Measurable Growth)
  process: {
    eyebrow: "OUR 5-STEP GROWTH FRAMEWORK",
    title: "From Strategy to",
    highlightText: "Measurable Growth",
    description:
      "Our five-step process turns your goals into a clear path to results.",
    steps: [
      {
        number: "01",
        title: "Discover",
        label: "Step 01",
        description:
          "We learn your business, customers, competitors and revenue targets to understand how your buyers search.",
        icon: Search,
        details: [
          "Business and audience research",
          "Sales funnel and revenue model review",
          "Target commercial page identification",
        ],
      },
      {
        number: "02",
        title: "Diagnose",
        label: "Step 02",
        description:
          "We audit your site and identify critical technical issues, keyword gaps, and early quick wins.",
        icon: Settings,
        details: [
          "Technical health and indexation audit",
          "Competitor keyword revenue gap analysis",
          "Prioritized action fix list",
        ],
      },
      {
        number: "03",
        title: "Design",
        label: "Step 03",
        description:
          "We create your custom SEO roadmap with clear milestones for the next 90 days and 12 months.",
        icon: Sliders,
        details: [
          "Bespoke 90-day execution roadmap",
          "Topical cluster and architecture design",
          "Resource and priority timeline",
        ],
      },
      {
        number: "04",
        title: "Deliver",
        label: "Step 04",
        description:
          "We execute technical fixes, high-intent content creation, and authoritative editorial outreach.",
        icon: Zap,
        details: [
          "On-page optimization and new page creation",
          "Technical speed and schema implementation",
          "White-hat link building and digital PR",
        ],
      },
      {
        number: "05",
        title: "Optimise",
        label: "Step 05",
        description:
          "We measure results against qualified leads and revenue, refining the plan every month and quarter.",
        icon: TrendingUp,
        details: [
          "Lead and pipeline conversion tracking",
          "Monthly live reporting reviews",
          "Quarterly strategy refreshes",
        ],
      },
    ],
    ctaText: "Ready to turn search visibility into measurable business growth?",
    ctaButtonText: "Get Your Free Strategy Call",
    ctaHref: "/contact",
  },

  // Section 17: Long-Form Content With Side Table of Contents
  serviceContent: {
    eyebrow: "CUSTOM SEO GUIDE",
    title: "Custom SEO Built Around Your Business Growth Goals",
    intro:
      "What are custom SEO services? Custom SEO services are search engine optimisation plans designed for one specific business, rather than a fixed package sold to everyone. A custom SEO strategy starts with your revenue goals, audience and competitors, then selects only the tactics that will move those numbers.",
    content: [
      {
        id: "overview",
        heading: "What Makes Custom SEO Different",
        paragraphs: [
          "A generic plan might spend months on tasks that do not matter for your market. A tailored approach focuses effort where it pays back fastest, whether that is fixing technical barriers, building service pages, earning authority links or improving conversion paths.",
          "Good SEO starts with a clear blueprint. We map your keywords, pages and competitors to your sales funnel, so every task supports search visibility and revenue, not just traffic.",
        ],
      },
      {
        id: "differs-packages",
        heading: "How Custom SEO Differs From Standard Packages",
        paragraphs: [
          "Standard packages promise a fixed list of tasks every month. Custom SEO plans change based on what your site needs now. If your technical foundation is weak, we fix it first. If you already rank for informational terms but miss buyers, we shift to commercial pages.",
        ],
      },
      {
        id: "who-benefits",
        heading: "Who Benefits Most From Custom SEO",
        paragraphs: [
          "Custom SEO is a strong fit for SaaS and B2B companies with long sales cycles, e-commerce brands in competitive categories, startups that need to build authority quickly, and enterprise sites with many pages and markets. If you are looking for an SEO agency in India with a global outlook, our team supports both local and international growth.",
        ],
      },
      {
        id: "what-includes",
        heading: "What a Custom SEO Plan Includes",
        paragraphs: [
          "Every plan is different, but most include a technical audit, keyword research and mapping, on-page optimisation, content strategy, link building, conversion tracking and ongoing reporting. Enterprise SEO services add multi-site governance, developer collaboration and advanced analytics.",
        ],
      },
      {
        id: "measure-roi",
        heading: "How We Measure SEO ROI",
        paragraphs: [
          "We connect organic activity to business outcomes: qualified leads, demo requests, sales and revenue influenced. You get a clear view of cost per lead from organic search and how it compares with paid channels.",
        ],
        buttonText: "Build My SEO Roadmap",
        buttonHref: "/contact",
      },
    ],
    sidebarTitle: "Table of Contents",
    sidebarDescription:
      "Quickly jump to any section of our Custom SEO Services guide.",
    sidebarGroups: [
      {
        title: "On This Page",
        links: [
          { label: "1. Overview & Approach", href: "#overview" },
          { label: "2. Custom SEO vs Standard Packages", href: "#differs-packages" },
          { label: "3. Who Benefits Most From Custom SEO", href: "#who-benefits" },
          { label: "4. What a Custom SEO Plan Includes", href: "#what-includes" },
          { label: "5. How We Measure SEO ROI", href: "#measure-roi" },
          { label: "6. Frequently Asked Questions", href: "#faq" },
        ],
      },
      {
        title: "Explore Core SEO Services",
        links: [
          { label: "Enterprise SEO Services", href: "/services/seo/enterprise-seo/" },
          { label: "Technical SEO Audit", href: "/services/seo/technical-seo/" },
          { label: "Link Building Services", href: "/link-building-services/" },
          { label: "Digital PR Services", href: "/digital-pr-services/" },
          { label: "Free Website Audit", href: "/free-website-audit-services/" },
        ],
      },
    ],
  },

  // Section 18: Team About (Custom SEO Engineered by Dedicated Growth Experts)
  team: {
    eyebrow: "DEDICATED SEARCH SQUAD",
    title: "Custom SEO Engineered by",
    highlightText: "Dedicated Growth Experts",
    description:
      "Behind every plan is a team of strategists, technical SEOs, writers and outreach specialists. They share one goal: grow your organic revenue.",
    cards: [
      {
        eyebrow: "Account Strategists",
        title: "Strategists build your roadmap",
        description:
          "They analyze your business model, track performance against pipeline, and lead quarterly refreshes.",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80&fm=webp",
        className: "lg:col-span-5 lg:row-span-2 min-h-[560px]",
      },
      {
        eyebrow: "Technical SEOs",
        title: "Fix site speed, crawling and indexing",
        description:
          "Engineers who resolve deep Core Web Vitals, canonical issues, and clean up schema architecture.",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-3 min-h-[270px]",
      },
      {
        eyebrow: "Content Specialists",
        title: "Create pages that rank and convert",
        description:
          "Writers who turn search intent into high-value product guides, solution hubs, and commercial copy.",
        image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-4 min-h-[270px]",
      },
      {
        eyebrow: "Outreach Experts",
        title: "Earn authority from trusted publications",
        description:
          "Media relations specialists securing white-hat editorial placements and digital PR mentions.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-4 min-h-[270px]",
      },
      {
        eyebrow: "Analytics & CRO",
        title: "Connect every click to pipeline revenue",
        description:
          "Tracking multi-touch attribution, lead forms, and closed revenue in real-time dashboards.",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-3 min-h-[270px]",
      },
    ],
    footerTitle: "Ready to Build Sustainable Authority Through Proven Custom SEO?",
    footerDescription:
      "Stop relying on generic SEO packages. Get a plan built for your market, measured against your revenue, and delivered by specialists who treat your growth as their own.",
    ctaText: "Book My Free SEO Strategy Call",
    ctaHref: "/contact",
  },

  // Section 20: Frequently Asked Questions About Custom SEO Services
  faqs: {
    eyebrow: "FAQS ABOUT CUSTOM SEO SERVICES",
    title: "Frequently Asked Questions About Custom SEO Services",
    description:
      "Everything you need to know about our tailored SEO roadmaps, pricing, SaaS & B2B expertise, and AI visibility.",
    faqs: [
      {
        question: "What are custom SEO services?",
        answer:
          "Custom SEO services are optimisation plans built for your specific business goals, market and competitors. Instead of a fixed package, you get a strategy that prioritises the technical, content and authority work most likely to increase qualified leads and revenue.",
      },
      {
        question: "How is custom SEO different from standard SEO packages?",
        answer:
          "Standard packages follow the same checklist for every client. Custom SEO starts with an audit and your goals, then changes the plan based on what is holding your site back. This avoids wasted effort and usually produces faster, more relevant results.",
      },
      {
        question: "How long does custom SEO take to show results?",
        answer:
          "Most businesses see early improvements in rankings and technical health within 60 to 90 days. Meaningful traffic and lead growth usually builds over 4 to 6 months, and competitive keywords can take longer. Results depend on your starting point, industry and competition.",
      },
      {
        question: "How much do custom SEO services cost?",
        answer:
          "Costs depend on the size of your site, your market and how much content and link building you need. Our plans start from $249 per month, with custom pricing for larger or multi-market projects. We share a clear scope and quote after a free audit.",
      },
      {
        question: "Do you offer SEO services for SaaS and B2B companies?",
        answer:
          "Yes. We work with SaaS, B2B and technology brands that have longer sales cycles. Our strategies focus on high-intent keywords, product and solution pages, comparison content and authority building that supports demos and trials.",
      },
      {
        question: "Can custom SEO improve visibility in AI search tools?",
        answer:
          "It can help. AI search tools draw on trusted, well-structured content and credible brand mentions. Our custom SEO strategy includes clear content structure, topical authority and digital PR, which strengthen the signals AI systems use. No agency can guarantee a specific citation.",
      },
    ],
  },

  // Section 21: Blog & Resources Preview
  resources: {
    eyebrow: "PROVEN FRAMEWORKS & INDUSTRY INSIGHTS",
    title: "Proven Frameworks and Industry Insights",
    description:
      "Practical playbooks from our search strategists on custom roadmaps, B2B demand generation, and technical precision.",
    articles: [
      {
        title: "How to Build an SEO Roadmap That Drives Real Revenue",
        category: "Strategy",
        readTime: "7 min read",
        excerpt:
          "Learn how to map keywords to sales stages and avoid vanity traffic that never converts into pipeline.",
        href: "/blog",
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "SaaS SEO Playbook: From Feature Pages to Demo Bookings",
        category: "B2B SaaS",
        readTime: "8 min read",
        excerpt:
          "High-intent keyword modeling and comparative matrix architecture that shortens lengthy B2B sales cycles.",
        href: "/blog",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Technical SEO Audit: What Actually Moves the Needle",
        category: "Technical",
        readTime: "6 min read",
        excerpt:
          "Prioritizing Core Web Vitals, indexation health, and schema graphs without getting lost in trivial checklists.",
        href: "/blog",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
    ],
  },

  // Section 22: Final CTA Banner
  finalCta: {
    eyebrow: "TAILORED STRATEGY FOR GROWTH-FOCUSED BRANDS",
    headline: "Ready for SEO That Is Built Around Your Business?",
    subheadline:
      "Get a free audit and a custom SEO roadmap from IGR Digital.",
    primaryCtaText: "Book a Free Strategy Call",
    primaryCtaHref: "/contact",
    secondaryCtaText: "Get a Free SEO Audit",
    secondaryCtaHref: "/contact",
    stats: [
      { value: "+150%", label: "Average Traffic Lift" },
      { value: "+85%", label: "Rankings Improved" },
      { value: "+65%", label: "Lead Growth" },
      { value: "90%+", label: "Client Retention" },
    ],
  },
};
