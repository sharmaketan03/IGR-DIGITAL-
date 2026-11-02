import {
  FileSearch,
  Code2,
  TrendingUp,
  Search,
  Target,
  BarChart3,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { siteContent } from "@/components/Data/homeData";
import { servicesComparison } from "@/components/Data/servicedata";
import type { ServicePageData } from "@/components/Data/servicePageData";

export const technicalAuditData: ServicePageData = {
  hero: {
    eyebrow: "Technical SEO Agency for SaaS, Ecommerce and Large Websites",
    headline: "Technical SEO Services and Audits That Fix What Blocks Rankings",
    paragraph:
      "You can publish great content and still stay invisible if search engines cannot crawl, render or index your pages properly. IGR Digital's technical SEO services find the hidden errors that suppress your rankings and organic revenue, then give your developers clear, code-level fixes to resolve them.",
    inputPlaceholder: "Enter your website URL",
    ctaLabel: "Get a Free Technical Audit",
    circles: [
      {
        id: "stat-1",
        value: 92,
        suffix: "%",
        label: "Average Technical Health Score",
        sub: "Typical site health score after recommended fixes.",
        backText: "Typical site health score after recommended fixes.",
        className: "circle-blue",
      },
      {
        id: "stat-2",
        value: 60,
        suffix: "%",
        label: "Page Load Time Reduction",
        sub: "Faster pages through prioritised code and asset improvements.",
        backText: "Faster pages through prioritised code and asset improvements.",
        className: "circle-violet",
      },
      {
        id: "stat-3",
        value: 100,
        suffix: "%",
        label: "Indexation Parity",
        sub: "Priority pages indexed and eligible to rank.",
        backText: "Priority pages indexed and eligible to rank.",
        className: "circle-navy",
      },
    ],
    testimonial: {
      quote:
        "IGR Digital's technical SEO services find the hidden errors that suppress your rankings and organic revenue, then give your developers clear, code-level fixes to resolve them.",
      reviewerInitial: "R",
      reviewerName: "Rated 4.9/5 by growth-focused brands",
      ratings: [
        { label: "Rated 4.9/5 by growth-focused brands" },
        { label: "100% White-Hat Practices" },
      ],
    },
  },

  awards: siteContent.awardsContent,
  trustedBrands: siteContent?.tustedBrands,
  agencyDifference: siteContent.whyChooseUs,
  comparisonSection: servicesComparison,
  caseStudies: siteContent?.caseStudies,

  pricing: {
    eyebrow: "5. Technical SEO Pricing and Packages",
    title: "5. Technical SEO Pricing and Packages",
    description:
      "Technical SEO audit cost depends on your site's size, platform and complexity. We keep pricing clear, with scoped deliverables and no hidden extras.",
    plans: [
      {
        name: "Standard Audit",
        price: "$749",
        period: " one-time",
        description: "Best for: Small to mid-size sites",
        features: [
          "Crawl and indexing: Full crawl and coverage review",
          "Core Web Vitals: Key templates",
          "JavaScript / Next.js: Basic checks",
          "Deliverables: Report and prioritised fixes",
          "Support: Email",
        ],
        ctaText: "Get a Custom Technical SEO Quote",
        ctaHref: "/contact/",
      },
      {
        name: "Enterprise / Deep Audit",
        price: "$1,849",
        period: " one-time",
        popular: true,
        description: "Best for: Large sites, stores and web apps",
        features: [
          "Crawl and indexing: Crawl, log files and rendering",
          "Core Web Vitals: All template types",
          "JavaScript / Next.js: Full rendering audit",
          "Deliverables: Report, tickets and walkthrough",
          "Support: Strategy call",
        ],
        ctaText: "Get a Custom Technical SEO Quote",
        ctaHref: "/contact/",
      },
      {
        name: "Audit + Implementation",
        price: "Custom",
        description: "Best for: Teams needing fixes delivered",
        features: [
          "Crawl and indexing: Ongoing monitoring",
          "Core Web Vitals: Fix support and testing",
          "JavaScript / Next.js: Developer collaboration",
          "Deliverables: Tickets, QA and validation",
          "Support: Dedicated technical SEO consultant",
        ],
        ctaText: "Get a Custom Technical SEO Quote",
        ctaHref: "/contact/",
      },
    ],
  },

  whyChooseUs: {
    eyebrow: "Why Choose Our Technical Audits",
    title: "Diagnostics Led by Senior SEO Engineers",
    description:
      "Behind every audit is a team of senior technical SEOs and developers who speak your engineering team's language. Technical SEO leads analyse crawling, indexing and rendering; performance engineers diagnose speed and Core Web Vitals issues; framework specialists review Next.js, React and other JavaScript setups; and analysts connect fixes to traffic and revenue.",
    benefits: [
      {
        icon: Search,
        title: "Technical SEO Leads",
        description:
          "Technical SEO leads analyse crawling, indexing and rendering to eliminate wasted crawl budget and indexation barriers.",
      },
      {
        icon: Zap,
        title: "Performance Engineers",
        description:
          "Performance engineers diagnose speed and Core Web Vitals issues to pass LCP, INP, and CLS standards.",
      },
      {
        icon: Code2,
        title: "Framework Specialists",
        description:
          "Framework specialists review Next.js, React and other JavaScript setups to ensure complete bot render parity.",
      },
      {
        icon: TrendingUp,
        title: "Traffic & Revenue Analysts",
        description:
          "Analysts connect technical fixes directly to qualified organic search traffic and revenue expansion.",
      },
    ],
  },

  comparisonTable: {
    eyebrow: "IGR Technical Audits vs Automated Software Exports",
    title: "IGR Technical Audits vs Automated Software Exports",
    description:
      "See the difference between superficial checklists and deep engineering diagnostics.",
    usLabel: "IGR Technical Audit",
    competitorsLabel: "Automated Software Export",
    rows: [
      {
        feature: "Expert human review",
        us: "Yes",
        competitors: "No",
      },
      {
        feature: "Issues ranked by business impact",
        us: "Yes",
        competitors: "Long, unsorted list",
      },
      {
        feature: "JavaScript and rendering analysis",
        us: "Included",
        competitors: "Often limited",
      },
      {
        feature: "Developer-ready tickets",
        us: "Included",
        competitors: "No",
      },
      {
        feature: "Fix validation after release",
        us: "Included",
        competitors: "No",
      },
      {
        feature: "Walkthrough with your team",
        us: "Included",
        competitors: "No",
      },
      {
        feature: "Context for your platform",
        us: "Yes",
        competitors: "Generic",
      },
    ],
  },

  process: {
    eyebrow: "How We Diagnose and Fix Your Technical SEO",
    title: "How We Diagnose and",
    highlightText: "Fix Your Technical SEO",
    description:
      "Our five-step method takes you from hidden problems to confirmed fixes.",
    steps: [
      {
        number: "01",
        title: "Full-Site Deep Crawl",
        label: "Crawl Every URL",
        description:
          "We crawl every reachable URL and compare it with your sitemap, analytics and Search Console data.",
        icon: Search,
        details: [
          "Crawl reachable URLs",
          "Compare with sitemap & analytics",
          "Search Console data audit",
        ],
      },
      {
        number: "02",
        title: "Architecture and Indexation",
        label: "Structure & Rules",
        description:
          "We review site structure, canonicals, robots rules and which pages are actually indexed.",
        icon: Target,
        details: [
          "Site structure review",
          "Canonicals & robots rules",
          "Active indexation checks",
        ],
      },
      {
        number: "03",
        title: "Core Web Vitals and Speed",
        label: "Performance Analysis",
        description:
          "We measure real-user and lab data, then find what slows your pages down.",
        icon: Zap,
        details: [
          "Real-user & lab data metrics",
          "Identify page bottlenecks",
          "Prioritised speed improvements",
        ],
      },
      {
        number: "04",
        title: "Schema and Structured Data",
        label: "Rich Markup Validation",
        description:
          "We check markup so search engines and AI tools understand your content.",
        icon: Code2,
        details: [
          "Structured data check",
          "Search engine & AI clarity",
          "Rich snippet eligibility",
        ],
      },
      {
        number: "05",
        title: "Dev Handoff and Walkthrough",
        label: "Engineering Blueprints",
        description:
          "We deliver prioritised tickets and walk your team through every fix.",
        icon: BarChart3,
        details: [
          "Prioritised dev tickets",
          "Team walkthrough call",
          "Post-fix verification",
        ],
      },
    ],
    ctaText: "Ready to fix what blocks rankings?",
    ctaButtonText: "Get a Free Technical Audit",
    ctaHref: "/free-website-audit-services/",
  },

  serviceContent: {
    eyebrow: "Technical SEO Audits",
    title: "Technical SEO Audits Designed to Unlock Your Site's Full Potential",
    intro:
      "A technical SEO audit is only useful if it leads to action. Many reports hand you a long list of warnings with no way to tell what matters. Ours rank every issue by impact and effort, explain the cause and tell your developers exactly what to change.",
    content: [
      {
        id: "what-is-technical-seo",
        heading: "1. What Is Technical SEO?",
        paragraphs: [
          "Technical SEO is the work of making sure search engines can find, crawl, render and index your website efficiently. It covers the foundation beneath your content: site structure, server responses, page speed, mobile usability, structured data and how your pages are served to browsers and bots.",
          "If content is what you say, technical SEO is whether anyone can hear you. A site with crawl errors, duplicate URLs, slow pages or JavaScript rendering problems can lose rankings no matter how strong its articles are. Fixing these issues often produces some of the fastest, most measurable SEO gains.",
          "Technical SEO also supports AI search. Clean structure, fast pages and clear schema help search engines and AI tools understand and trust your content.",
          "Part of a wider strategy: Technical work sits inside your full SEO programme, alongside content and authority building.",
        ],
      },
      {
        id: "what-we-deliver",
        heading: "2. Technical SEO: What We Deliver",
        paragraphs: [
          "Our technical SEO services combine deep analysis with hands-on guidance, so problems get found, prioritised and fixed.",
        ],
        subBlocks: [
          {
            heading: "2.1 Crawlability and Indexing Audit",
            paragraph:
              "Our website crawlability audit shows how search engines move through your site and which pages they can and cannot index. We find wasted crawl budget, blocked resources, orphan pages and conflicting signals, then give you a clear plan for indexing issues fix work. Includes: Full crawl and log file review; Robots.txt, sitemap and canonical checks; Index coverage and duplicate page analysis; Orphan page and internal link review.",
          },
          {
            heading: "2.2 Core Web Vitals and Site Speed Optimization",
            paragraph:
              "Our Core Web Vitals optimization service targets the metrics Google uses to judge page experience: loading speed (LCP), responsiveness (INP) and visual stability (CLS). We identify what slows pages down, whether that is heavy images, render-blocking scripts or slow servers, and give your team exact fixes. Includes: Real-user and lab performance analysis; Image, font and script optimisation; Server response and caching recommendations; Mobile page experience review.",
          },
          {
            heading: "2.3 Site Migration SEO",
            paragraph:
              "Migrations are one of the biggest ranking risks. Our site migration SEO service covers URL mapping, redirects, staging checks, launch support and post-launch monitoring, so a redesign, replatform or domain change does not erase your traffic. For very large sites, see our enterprise SEO service. Includes: Pre-migration benchmark and URL inventory; Redirect mapping and staging QA; Launch-day monitoring; Post-launch recovery tracking.",
          },
          {
            heading: "2.4 JavaScript and Next.js SEO",
            paragraph:
              "Modern frameworks can hide content from search engines if they are set up incorrectly. Our JavaScript SEO audit and Next.js SEO audit check rendering, metadata, routing, internal links and structured data, so your pages are fully visible. We also support teams on other platforms, including Webflow SEO. Includes: Server-side rendering, static generation and hydration review; Metadata and canonical implementation; Dynamic routes, pagination and sitemap generation; Structured data validation.",
          },
        ],
      },
      {
        id: "our-process",
        heading: "3. Our Technical SEO Process",
        paragraphs: [
          "Our process is built for fast diagnosis and smooth collaboration with your development team.",
        ],
        subBlocks: [
          {
            heading: "3.1 Audit and Research",
            paragraph:
              "Weeks 1 to 2. We crawl your site, review Search Console, analytics and server data and map your platform and templates. We identify what blocks crawling, indexing and ranking.",
          },
          {
            heading: "3.2 Strategy and Roadmap",
            paragraph:
              "Weeks 2 to 3. We rank every finding by impact and effort and build a roadmap your team can plan into sprints. You get a clear walkthrough so everyone understands the priorities. For expert guidance on strategy, see our SEO services.",
          },
          {
            heading: "3.3 Implementation",
            paragraph:
              "Weeks 3 to 8. Your developers apply the fixes using our tickets, or we work with them directly. We review staging builds and test changes before they go live.",
          },
          {
            heading: "3.4 Reporting and Optimization",
            paragraph:
              "Monthly after launch. We re-crawl, verify fixes and track indexing, speed and ranking changes. Reports show progress in plain language, and we update the roadmap as your site grows.",
          },
          {
            heading: "Strict Standards and 100% White-Hat Practices",
            paragraph:
              "We follow Google's guidelines at every step. We never recommend cloaking, hidden content, link schemes or other shortcuts that risk penalties.",
          },
        ],
      },
      {
        id: "who-needs",
        heading: "4. Who Needs Technical SEO?",
        paragraphs: [
          "Technical SEO matters most when your site is complex, fast-changing or already showing warning signs.",
        ],
        subBlocks: [
          {
            heading: "4.1 SaaS Companies and Web Apps",
            paragraph:
              "SaaS sites often rely on JavaScript frameworks, dynamic pages and fast release cycles. Technical SEO for SaaS makes sure product, pricing and solution pages are rendered, indexed and fast, so buyers can find you. Poor rendering can hide your best pages from search entirely.",
          },
          {
            heading: "4.2 Ecommerce and Large Sites",
            paragraph:
              "Stores and large sites generate huge numbers of URLs through filters, sorting and variants. Technical SEO controls crawl waste, fixes duplicate content and helps your most valuable categories and products rank. See our ecommerce SEO and enterprise SEO services for ongoing support.",
          },
          {
            heading: "4.3 Sites With Indexing Problems or Traffic Drops",
            paragraph:
              "If pages are not indexed, traffic suddenly fell or a migration went badly, a technical audit is the fastest way to find the cause. We trace the problem, fix it and help you recover.",
          },
        ],
        bullets: [
          "Based in India or serving global customers? IGR Digital provides technical SEO services in India and worldwide, supporting local brands and international teams.",
          "Not sure if your site has technical issues? Request a free SEO audit.",
        ],
        buttonText: "Request a Free SEO Audit",
        buttonHref: "/free-website-audit-services/",
      },
      {
        id: "pricing-factors",
        heading: "What Affects Technical SEO Audit Cost",
        paragraphs: [
          "What affects technical SEO audit cost:",
        ],
        bullets: [
          "Number of pages and templates",
          "Platform and framework complexity",
          "Number of markets and languages",
          "Migration or replatforming needs",
          "Level of developer support required",
        ],
        buttonText: "Get a Custom Technical SEO Quote",
        buttonHref: "/contact/",
      },
      {
        id: "results-case-studies",
        heading: "6. Technical SEO Results and Case Studies",
        paragraphs: [
          "We measure technical SEO by what changes: more pages indexed, faster load times, fewer errors and growth in traffic and leads.",
          "Case Study: Engineering a 5.4X Pipeline Expansion for Enterprise Cloud Infrastructure. Challenge: A cloud infrastructure brand's key product pages were slow to render and only partly indexed. What we did: We fixed rendering and crawl issues, improved Core Web Vitals and rebuilt internal linking around solution pages. Results: 5.4X pipeline expansion, 120% organic traffic growth, 3 months time to first results.",
        ],
        bullets: [
          "Cleaner crawling and faster indexing of priority pages",
          "Better Core Web Vitals scores and page experience",
          "Safer migrations and fewer ranking surprises",
          "Clear, developer-friendly documentation",
          "Higher organic traffic and lead volume over time",
        ],
        buttonText: "Read Our Case Studies",
        buttonHref: "/case-studies/",
      },
    ],
    sidebarTitle: "On This Page",
    sidebarDescription: "Jump to key sections of our technical SEO guide:",
    sidebarGroups: [
      {
        title: "On This Page",
        links: [
          { label: "What technical SEO is", href: "#what-is-technical-seo" },
          { label: "What we deliver", href: "#what-we-deliver" },
          { label: "Our process", href: "#our-process" },
          { label: "Who needs it", href: "#who-needs" },
          { label: "Pricing and results", href: "#pricing-packages" },
          { label: "Frequently asked questions", href: "#faq" },
        ],
      },
      {
        title: "Relevant Services",
        links: [
          { label: "SEO Services", href: "/services/seo/" },
          { label: "Ecommerce SEO", href: "/ecommerce-seo-services/" },
          { label: "Enterprise SEO", href: "/services/seo/enterprise-seo/" },
          { label: "Webflow SEO", href: "/webflow-seo-services/" },
          { label: "Free SEO Audit", href: "/free-website-audit-services/" },
          { label: "Case Studies", href: "/case-studies/" },
        ],
      },
    ],
  },

  team: {
    eyebrow: "Diagnostics Led by Senior SEO Engineers",
    title: "Diagnostics Led by",
    highlightText: "Senior SEO Engineers",
    description:
      "Behind every audit is a team of senior technical SEOs and developers who speak your engineering team's language.",
    cards: [
      {
        eyebrow: "Technical SEO Leads",
        title: "Crawlability, Indexing & Rendering",
        description:
          "Technical SEO leads analyse crawling, indexing and rendering to eliminate wasted crawl budget and ensure complete index coverage.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80&fm=webp",
        className: "lg:col-span-3 min-h-[320px]",
      },
      {
        eyebrow: "Performance Engineers",
        title: "Speed and Core Web Vitals",
        description:
          "Performance engineers diagnose speed and Core Web Vitals issues, shaving seconds off LCP and stabilizing layout shifts.",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-3 min-h-[320px]",
      },
      {
        eyebrow: "Framework Specialists",
        title: "Next.js & React Rendering",
        description:
          "Framework specialists review Next.js, React and other JavaScript setups to ensure hydration and SSR parity for bots.",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-3 min-h-[320px]",
      },
      {
        eyebrow: "SEO Analysts",
        title: "Traffic & Commercial Revenue",
        description:
          "Analysts connect technical fixes directly to organic search traffic gains and commercial conversion pipeline growth.",
        image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-3 min-h-[320px]",
      },
    ],
    footerTitle: "Ready to fix what blocks your rankings?",
    footerDescription:
      "Talk to a senior technical SEO consultant from IGR Digital.",
    ctaText: "Talk to a Technical SEO Consultant",
    ctaHref: "/contact/",
  },

  faqs: {
    eyebrow: "7. Frequently Asked Questions",
    title: "7. Frequently Asked Questions About Technical SEO",
    description:
      "Everything you need to know about technical SEO audits, fixes, timelines, costs and frameworks.",
    faqs: [
      {
        question: "What is a technical SEO audit?",
        answer:
          "A technical SEO audit is a detailed review of how search engines crawl, render and index your website. It checks site structure, status codes, canonicals, speed, mobile usability, structured data and JavaScript rendering, then lists the issues blocking your rankings with clear steps to fix them.",
      },
      {
        question: "How do you fix indexing issues?",
        answer:
          "We first find why pages are not indexed, such as blocked resources, noindex tags, duplicate content, weak internal links or rendering problems. Then we fix the cause, improve internal links and sitemaps, request reindexing for key pages and monitor Search Console until the pages are indexed.",
      },
      {
        question: "Is Next.js good for SEO?",
        answer:
          "Yes, when it is set up correctly. Next.js supports server-side rendering and static generation, which help search engines see your content. Problems appear with client-only rendering, missing metadata, poor routing or slow scripts. A Next.js SEO audit checks these areas and fixes them.",
      },
      {
        question: "How long does a technical SEO audit take?",
        answer:
          "Most audits take one to three weeks, depending on site size, number of templates and platform complexity. Very large sites or sites with heavy JavaScript can take longer. We confirm the timeline after a short discovery call.",
      },
      {
        question: "How much does a technical SEO audit cost?",
        answer:
          "Technical SEO audit cost depends on your site's size, platform and complexity. Our audits start from $749, with larger and enterprise projects quoted after a free initial review. You receive a clear scope before any work begins.",
      },
      {
        question: "Do you offer technical SEO services in India?",
        answer:
          "Yes. IGR Digital provides technical SEO services in India and globally for SaaS companies, ecommerce brands and large websites, with local and international search expertise.",
      },
    ],
  },

  resources: {
    eyebrow: "Related Resources",
    title: "Related Resources",
    description:
      "Deep-dive technical guides on rendering, speed optimization, and crawl efficiency.",
    articles: [
      {
        title: "JavaScript SEO and Server-Side Rendering Explained",
        category: "Rendering",
        readTime: "8 min read",
        excerpt: "How rendering affects crawling and indexing in modern JavaScript web apps.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Core Web Vitals Optimization Guide",
        category: "Performance",
        readTime: "6 min read",
        excerpt: "Practical speed fixes for better rankings, sub-second LCP and zero layout shifts.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Crawl Budget Optimization for Large Websites",
        category: "Architecture",
        readTime: "7 min read",
        excerpt: "Control what search engines crawl, prune thin pages, and guide bots to high-value URLs.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
    ],
  },

  finalCta: {
    eyebrow: "Stop Guessing, Start Fixing Your Technical SEO",
    headline: "Stop Guessing, Start Fixing Your Technical SEO",
    subheadline:
      "Get a free technical audit from IGR Digital and see what is blocking your rankings.",
    primaryCtaText: "Get My Free Technical Audit",
    primaryCtaHref: "/free-website-audit-services/",
    secondaryCtaText: "Talk to a Technical SEO Expert",
    secondaryCtaHref: "/contact/",
    stats: [
      { value: "500+", label: "Issues fixed and verified" },
      { value: "4.9/5", label: "Client satisfaction" },
      { value: "$45M+", label: "Revenue influenced" },
      { value: "98%", label: "Client retention" },
    ],
  },
};

