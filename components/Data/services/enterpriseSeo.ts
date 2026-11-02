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

export const enterpriseSeoData: ServicePageData = {
  hero: {
    eyebrow: "Enterprise SEO Agency for Large-Scale Websites and Global Brands",
    headline: "Enterprise SEO Services for Large and Complex Websites",
    paragraph:
      "When your site has thousands of pages, several teams and many markets, small SEO fixes are not enough. IGR Digital delivers enterprise SEO services that bring technical order, content scale and clear governance to large websites, so organic search keeps growing as your business does.",
    inputPlaceholder: "Enter your enterprise website domain",
    ctaLabel: "Request a Consultation",
    circles: [
      {
        id: "traffic-growth",
        value: 150,
        suffix: "%",
        label: "Average Organic Traffic Growth",
        sub: "12 to 18 months",
        backText: "Typical lift across enterprise programmes within 12 to 18 months.",
        className: "circle-blue",
      },
      {
        id: "rankings-gain",
        value: 85,
        suffix: "%",
        label: "Keyword Ranking Improvements",
        sub: "Tracked queries",
        backText: "Share of tracked keywords that moved up the search results.",
        className: "circle-violet",
      },
      {
        id: "lead-growth",
        value: 65,
        suffix: "%",
        label: "Increase in Qualified Leads",
        sub: "Enquiries & demos",
        backText: "Growth in organic enquiries, demos and sales conversations.",
        className: "circle-navy",
      },
    ],
    testimonial: {
      quote:
        "IGR Digital understood our platform and our internal teams. They turned a messy technical backlog into a clear roadmap, and our organic leads grew steadily.",
      reviewerInitial: "N",
      reviewerName: "Head of Digital",
      ratings: [
        { label: "Rated 4.9/5 by growth-focused brands" },
        { label: "100% White-Hat Guarantee" },
      ],
    },
  },

  awards: siteContent.awardsContent,
  trustedBrands: {
    ...siteContent?.tustedBrands,
    eyebrow: "TRUSTED BY BRANDS. PROVEN BY RESULTS.",
    headline: "Trusted by Brands. Proven by",
    headlineHighlight: "Results.",
    description:
      "Global brands, marketplaces and high-growth platforms rely on IGR Digital for search growth they can measure and report.",
    buttonLabel: "See Client Case Studies",
    buttonHref: "/case-studies/",
  },
  agencyDifference: siteContent.whyChooseUs,

  // One Growth Partner. Every Marketing Capability
  comparisonSection: {
    eyebrow: "ONE GROWTH PARTNER. EVERY MARKETING CAPABILITY.",
    title: "One Growth Partner.",
    highlightedTitle: "Every Marketing Capability.",
    description:
      "See how an enterprise SEO partnership compares with hiring in-house or using a general agency.",
    columns: {
      igr: "IGR Digital",
      inHouse: "In-House Team",
      agency: "General Agency",
    },
    rows: [
      {
        feature: "Enterprise SEO strategy",
        description: "Custom architecture and roadmap aligned to business scale",
        igr: "Built for large, complex sites",
        inHouse: "Depends on one or two hires",
        agency: "Often templated",
      },
      {
        feature: "Technical SEO at scale",
        description: "Crawl budget, log analysis, speed and schema optimization",
        igr: "Included",
        inHouse: "Needs specialist skills",
        agency: "Basic checks",
      },
      {
        feature: "Migration and replatforming",
        description: "Pre-migration mapping, QA testing and post-launch monitoring",
        igr: "Dedicated process",
        inHouse: "Rare experience",
        agency: "Limited",
      },
      {
        feature: "Content and template optimisation",
        description: "Systematic optimization across catalog and CMS templates",
        igr: "Included",
        inHouse: "Limited capacity",
        agency: "Page by page",
      },
      {
        feature: "International and multi-site SEO",
        description: "Hreflang, multi-region architecture and localization",
        igr: "Included",
        inHouse: "Complex to manage",
        agency: "Varies",
      },
      {
        feature: "Governance and training",
        description: "Standards, checklists, approval workflows and team workshops",
        igr: "Included",
        inHouse: "Internal only",
        agency: "Rare",
      },
      {
        feature: "AI search visibility",
        description: "Entity citations and presence in AI answer engines",
        igr: "Included",
        inHouse: "Rare",
        agency: "Rare",
      },
      {
        feature: "Reporting",
        description: "Executive dashboards linking organic search to pipeline",
        igr: "Revenue and leads focus",
        inHouse: "Manual",
        agency: "Traffic focus",
      },
    ],
    bottomTitle: "Everything You Need to Build a Stronger Digital Presence",
    bottomDescription:
      "From your first audit to long-term growth, one team covers the full enterprise SEO stack so nothing falls through the gaps between departments.",
    cta: {
      label: "Request a Consultation",
      href: "/contact",
    },
  },

  caseStudies: siteContent?.caseStudies,

  // Section 13: Pricing
  pricing: {
    eyebrow: "ENTERPRISE SEO SOLUTIONS FOR COMPLEX WEB ECOSYSTEMS",
    title: "Enterprise SEO Solutions for Complex Web Ecosystems",
    description:
      "Choose a starting point and scale as your programme grows. We use flexible agreements with no long lock-ins.",
    plans: [
      {
        name: "Foundation",
        price: "$999",
        period: " / month",
        description: "Best for mid-size sites up to 10,000 pages.",
        features: [
          "Audit and priority fixes",
          "Core templates optimization",
          "Basic migration planning",
          "Entry-level link building",
          "Publishing guidelines & governance",
          "Monthly performance report",
        ],
        ctaText: "Get a Custom Quote",
        ctaHref: "/contact",
      },
      {
        name: "Scale",
        price: "$2,499",
        period: " / month",
        popular: true,
        description: "Best for large sites and ecommerce catalogues.",
        features: [
          "Ongoing technical programme",
          "Templates and content at scale",
          "Planning and post-launch monitoring",
          "Editorial links monthly",
          "Playbooks and team training",
          "Dashboard and monthly strategy call",
        ],
        ctaText: "Get a Custom Quote",
        ctaHref: "/contact",
      },
      {
        name: "Enterprise",
        price: "Custom",
        period: "",
        description: "Best for global brands and multi-site portfolios.",
        features: [
          "Advanced, developer-embedded support",
          "Full content and template system",
          "Full migration management",
          "Digital PR campaigns",
          "Governance framework & workshops",
          "Executive dashboards & strategy sessions",
        ],
        ctaText: "Get a Custom Quote",
        ctaHref: "/contact",
      },
    ],
  },

  // Section 14: Struggle vs Solution
  whyChooseUs: {
    eyebrow: "ENTERPRISE-GRADE SEARCH SOLUTION",
    title: "Why Industry Leaders Trust Our Enterprise SEO",
    description:
      "We replace fragmented search tactics with an accountable growth partnership engineered around your pipeline.",
    benefits: [
      {
        icon: Target,
        title: "Template and content optimisation at scale",
        description: "Eliminate duplicate or thin content across thousands of dynamic URLs and catalog pages.",
      },
      {
        icon: ShieldCheck,
        title: "Log analysis and crawl control",
        description: "Stop crawl budget from being wasted on low-value facet combinations and non-indexable URLs.",
      },
      {
        icon: TrendingUp,
        title: "Developer-ready tickets and clear priorities",
        description: "Prevent SEO work from being delayed by long release cycles with sprint-ready engineering tickets.",
      },
      {
        icon: Sparkles,
        title: "Governance, playbooks and training",
        description: "Maintain strict search standards across multiple departments, global teams, and external writers.",
      },
      {
        icon: BarChart3,
        title: "Dashboards linking SEO to leads and revenue",
        description: "Replace reports that do not show business impact with C-suite dashboards measuring pipeline ROI.",
      },
    ],
  },

  // Section 15: Comparison Table
  comparisonTable: {
    eyebrow: "SUSTAINABLE GROWTH ARCHITECTURE",
    title: "SEO Built for Sustainable Growth",
    description: "What sets our enterprise approach apart from standard SEO providers:",
    usLabel: "IGR Digital",
    competitorsLabel: "Typical SEO Provider",
    inHouseLabel: "DIY In-House",
    rows: [
      {
        feature: "Strategy",
        us: "Custom enterprise roadmap",
        competitors: "Standard template",
        inHouse: "Variable",
      },
      {
        feature: "Scale",
        us: "Built for large, complex sites",
        competitors: "Built for small sites",
        inHouse: "Resource constrained",
      },
      {
        feature: "Link approach",
        us: "100% white-hat, editorial",
        competitors: "Mixed or paid links",
        inHouse: "Limited outreach",
      },
      {
        feature: "Governance",
        us: "Playbooks and training",
        competitors: "None",
        inHouse: "Ad-hoc guidelines",
      },
      {
        feature: "Reporting",
        us: "Leads and revenue",
        competitors: "Rankings and traffic only",
        inHouse: "Basic metrics",
      },
      {
        feature: "Contracts",
        us: "Flexible and transparent",
        competitors: "Long lock-ins",
        inHouse: "Salary overhead",
      },
    ],
  },

  // Section 16: Process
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
          "We learn your business, platforms, markets and targets to understand how your buyers search.",
        icon: Search,
        details: [
          "Platform & multi-market stakeholder research",
          "Revenue model and customer journey mapping",
          "Target commercial section identification",
        ],
      },
      {
        number: "02",
        title: "Diagnose",
        label: "Step 02",
        description:
          "We audit your site and find the biggest gaps and quick wins across technical, content, and authority layers.",
        icon: Settings,
        details: [
          "Log file and crawl budget analysis",
          "Crawl blocker and indexation audits",
          "High-impact template quick wins",
        ],
      },
      {
        number: "03",
        title: "Design",
        label: "Step 03",
        description:
          "We create your enterprise SEO strategy and roadmap aligned directly to your release cycles.",
        icon: Sliders,
        details: [
          "Developer-ready prioritized backlog",
          "Topical authority and architecture plan",
          "Governance and team workflow standards",
        ],
      },
      {
        number: "04",
        title: "Deliver",
        label: "Step 04",
        description:
          "We work with your teams to implement technical, content and authority work at scale.",
        icon: Zap,
        details: [
          "Sprint collaboration with engineers & CMS owners",
          "Template-level semantic optimization",
          "White-hat editorial link building & digital PR",
        ],
      },
      {
        number: "05",
        title: "Optimise",
        label: "Step 05",
        description:
          "We measure results and refine the plan every month against qualified leads and revenue.",
        icon: TrendingUp,
        details: [
          "Executive and task-level telemetry reporting",
          "Monthly live performance syncs",
          "Quarterly strategy refreshes",
        ],
      },
    ],
    ctaText: "Ready to turn search visibility into measurable business growth?",
    ctaButtonText: "Talk to an Enterprise SEO Expert",
    ctaHref: "/contact",
  },

  // Section 17: Service Content
  serviceContent: {
    eyebrow: "ENTERPRISE SEO GUIDE",
    title: "Enterprise SEO for Large and Complex Websites",
    intro:
      "Enterprise SEO is the practice of optimising very large websites for search, using scalable systems, strong governance and close collaboration between many teams. It covers sites with tens of thousands or millions of pages, multiple markets and several stakeholders. Unlike standard SEO, where you may optimise a handful of pages by hand, enterprise SEO works through templates, rules and automation. A single fix to a category template can improve thousands of pages at once. A single mistake can harm just as many. It also changes how success is measured. Instead of focusing only on rankings, enterprise programmes track revenue, lead quality, risk reduction and efficiency across the whole organisation.",
    content: [
      {
        id: "what-we-deliver",
        heading: "Enterprise SEO: What We Deliver",
        paragraphs: [
          "Our enterprise SEO services combine technical depth, process and measurement. Each engagement is built around your platform, team structure and revenue goals.",
        ],
        subsections: [
          {
            title: "2.1 Enterprise Technical SEO Audit",
            paragraphs: [
              "Our enterprise SEO audit goes beyond a standard crawl. We analyse crawl budget, log files, indexation, rendering, site speed, duplicate content and internal linking across millions of URLs, then rank every issue by business impact. The result is a clear, developer-ready roadmap. For deeper detail, see our technical SEO services.",
              "• Crawl and log file analysis\n• Indexation and canonical review\n• Core Web Vitals and rendering checks\n• Prioritised fix list with effort and impact scores",
            ],
          },
          {
            title: "2.2 Site Migration and Replatforming SEO",
            paragraphs: [
              "Migrations are the biggest SEO risk for large sites. Our enterprise SEO migration process covers URL mapping, redirect strategy, staging tests, launch support and post-launch monitoring, so you keep your rankings while you change platforms, domains or structures.",
              "• Pre-migration benchmarking and URL inventory\n• Redirect mapping and staging QA\n• Launch-day monitoring and rapid fixes\n• 90-day recovery tracking",
            ],
          },
          {
            title: "2.3 Large-Scale Content and Template Optimization",
            paragraphs: [
              "We optimise page templates, category structures and content systems so improvements apply at scale. This is especially important for large website SEO, including product listings, location pages and programmatic content. For online stores, see our ecommerce SEO service.",
              "• Title, heading and metadata rules at scale\n• Category and hub page optimisation\n• Structured data and internal linking systems\n• Content quality and consolidation reviews",
            ],
          },
          {
            title: "2.4 SEO Governance and Reporting",
            paragraphs: [
              "Governance keeps SEO quality high when many people publish. We create standards, checklists, approval flows and training, then report progress through dashboards your executives and teams can both use.",
              "• SEO playbooks and publishing guidelines\n• Team training and workshops\n• Executive and team dashboards\n• Risk monitoring and alerts",
            ],
          },
        ],
      },
      {
        id: "process",
        heading: "Our Enterprise SEO Process",
        paragraphs: [
          "Our process is structured, collaborative and built to fit around your release cycles.",
        ],
        subsections: [
          {
            title: "3.1 Audit and Research",
            paragraphs: [
              "Weeks 1 to 4. We audit your technology, content and authority, review analytics and competitors, and interview key stakeholders. You receive a clear picture of where you stand and where the biggest opportunities are.",
            ],
          },
          {
            title: "3.2 Strategy and Roadmap",
            paragraphs: [
              "Weeks 4 to 6. We turn research into an enterprise SEO strategy with priorities, owners, timelines and expected impact. Your roadmap is aligned to your sprints and business targets. If you want expert guidance before committing, explore our SEO consulting service.",
            ],
          },
          {
            title: "3.3 Implementation",
            paragraphs: [
              "Months 2 to 6. We work with your developers, content teams and product owners to ship technical fixes, optimise templates, create content and earn authority links. We provide clear tickets, QA support and regular check-ins.",
            ],
          },
          {
            title: "3.4 Reporting and Optimization",
            paragraphs: [
              "Monthly and quarterly. We track rankings, traffic, leads and revenue, review what is working and update the roadmap. Quarterly reviews connect results to business goals and plan the next stage of growth.",
              "Strict Editorial Standards and 100% White-Hat Outreach: Every link we earn comes from real editorial merit. We never buy links, use private blog networks or run link schemes, and we follow Google's spam policies at every stage.",
            ],
          },
        ],
      },
      {
        id: "who-needs",
        heading: "Who Needs Enterprise SEO?",
        paragraphs: [
          "Enterprise SEO is for organisations where scale, complexity and risk make standard SEO impractical.",
        ],
        subsections: [
          {
            title: "4.1 Sites With 10,000+ Pages",
            paragraphs: [
              "Once your site passes ten thousand pages, crawl budget, duplicate content, indexation and internal linking become major factors. Manual fixes cannot keep up, and you need systems that work across whole sections at once.",
            ],
          },
          {
            title: "4.2 Enterprise Ecommerce and Marketplaces",
            paragraphs: [
              "Large catalogues create endless URL variations through filters, sorting and out-of-stock products. Enterprise ecommerce SEO focuses on category structure, faceted navigation, product page templates and fresh inventory handling, so search engines find your best pages first.",
            ],
          },
          {
            title: "4.3 Teams With Multiple Stakeholders",
            paragraphs: [
              "When marketing, product, engineering, legal and regional teams all influence your site, SEO needs shared rules and clear ownership. We bring governance, training and reporting that keep everyone aligned.",
              "Located in India or expanding globally? As an enterprise SEO agency in India, IGR Digital supports Indian enterprises scaling worldwide and international brands entering the Indian market. Not sure if you need enterprise-level support? Request a free SEO audit and we will tell you honestly.",
            ],
          },
        ],
      },
      {
        id: "pricing-plans",
        heading: "Enterprise SEO Pricing and Packages",
        paragraphs: [
          "Enterprise SEO pricing depends on the size of your site, the number of markets, the level of technical work and how much support your internal teams need. We provide a clear scope and quote after an initial audit.",
          "What affects enterprise SEO cost:\n• Number of pages, templates and platforms\n• Number of countries and languages\n• Migration or replatforming projects\n• Level of developer and content support\n• Link building and digital PR volume",
          "Our plans start from $999 per month for mid-size sites, with custom pricing for large and global programmes (see the plan table above).",
        ],
        buttonText: "Request a Custom Enterprise SEO Quote",
        buttonHref: "/contact",
      },
      {
        id: "results-case-studies",
        heading: "Enterprise SEO Results and Case Studies",
        paragraphs: [
          "We measure success by outcomes you can present to leadership: organic revenue, qualified leads, risk reduction and efficiency gains.",
          "What You Can Expect:\n• Cleaner crawling and faster indexation of priority pages\n• Higher rankings for revenue-driving keywords\n• Safer migrations and fewer SEO surprises\n• Consistent SEO quality across teams\n• Transparent reporting tied to business goals",
          "Proof in Numbers: 500+ Links and mentions earned | 4.9/5 Client satisfaction | $45M+ Revenue influenced | 98% Client retention.",
        ],
        buttonText: "Read Our Case Studies",
        buttonHref: "/case-studies",
      },
    ],
    sidebarTitle: "On This Page",
    sidebarDescription: "Jump to key topics in our Enterprise SEO guide:",
    sidebarGroups: [
      {
        title: "Navigation",
        links: [
          { label: "1. What We Deliver", href: "#what-we-deliver" },
          { label: "2. Our Process", href: "#process" },
          { label: "3. Who Needs Enterprise SEO", href: "#who-needs" },
          { label: "4. Pricing & Packages", href: "#pricing-plans" },
          { label: "5. Results & Case Studies", href: "#results-case-studies" },
          { label: "6. Frequently Asked Questions", href: "#faqs" },
        ],
      },
      {
        title: "Internal Resources",
        links: [
          { label: "SEO Services Overview", href: "/services/seo/" },
          { label: "Technical SEO Services", href: "/services/seo/technical-seo/" },
          { label: "Ecommerce SEO Services", href: "/ecommerce-seo-services/" },
          { label: "SEO Consulting", href: "/services/seo-consulting/" },
          { label: "Free SEO Audit", href: "/free-website-audit-services/" },
          { label: "Case Studies", href: "/case-studies/" },
        ],
      },
    ],
  },

  // Section 18: Team
  team: {
    eyebrow: "DEDICATED SEARCH SQUAD",
    title: "Enterprise SEO Engineered by",
    highlightText: "Dedicated Growth Experts",
    description:
      "Behind every programme is a team of strategists, technical SEOs, content specialists and analysts who treat your growth as their own.",
    cards: [
      {
        eyebrow: "Account Strategists",
        title: "Strategists build your roadmap and manage stakeholders",
        description:
          "They translate business objectives into prioritised engineering and content workflows.",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80&fm=webp",
        className: "lg:col-span-5 lg:row-span-2 min-h-[560px]",
      },
      {
        eyebrow: "Technical SEOs",
        title: "Fix crawling, indexing and performance at scale",
        description:
          "Specialists who optimize crawl budget, Core Web Vitals, and log file telemetry.",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-3 min-h-[270px]",
      },
      {
        eyebrow: "Content Specialists",
        title: "Optimise templates and publish authoritative pages",
        description:
          "Writers and editors who create scalable taxonomy rules and authoritative entity hubs.",
        image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-4 min-h-[270px]",
      },
      {
        eyebrow: "Outreach & Digital PR",
        title: "Earn authority from top industry publications",
        description:
          "Securing white-hat editorial mentions that elevate domain trust and brand prominence.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-4 min-h-[270px]",
      },
      {
        eyebrow: "Data Analysts",
        title: "Build dashboards and prove ROI",
        description:
          "Connecting organic search data directly to leads, closed transactions, and enterprise pipeline.",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-3 min-h-[270px]",
      },
    ],
    footerTitle: "Ready to Build Sustainable Authority Through Proven Enterprise SEO?",
    footerDescription:
      "Stop managing SEO as a list of disconnected tasks. Work with a team that brings strategy, technology and governance together to grow your organic revenue.",
    ctaText: "Meet Your Enterprise SEO Team",
    ctaHref: "/contact",
  },

  // Section 20: FAQs
  faqs: {
    eyebrow: "FAQS ABOUT ENTERPRISE SEO",
    title: "Frequently Asked Questions About Enterprise SEO",
    description:
      "Everything you need to know about our scalable enterprise frameworks, migrations, pricing, and analytics.",
    faqs: [
      {
        question: "What is enterprise SEO?",
        answer:
          "Enterprise SEO is the optimisation of very large websites using scalable processes, strong governance and cross-team collaboration. It focuses on technical health, templates and content systems across thousands or millions of pages, and measures success by revenue and business impact, not only rankings.",
      },
      {
        question: "How is enterprise SEO different from regular SEO?",
        answer:
          "Regular SEO often works page by page for smaller sites. Enterprise SEO works through templates, rules and automation, and has to manage crawl budget, multiple stakeholders, long release cycles and higher risk. It also requires governance, training and executive-level reporting.",
      },
      {
        question: "How do you manage SEO during a migration?",
        answer:
          "We start with a benchmark and full URL inventory, then map redirects, test on staging and review technical settings before launch. After launch we monitor crawling, indexation and traffic daily, fixing issues fast. This approach protects rankings and shortens recovery time.",
      },
      {
        question: "How do you report SEO ROI for large sites?",
        answer:
          "We connect organic search data to leads, transactions and revenue using analytics and BI dashboards. Reports show traffic, rankings and conversions by section and market, along with cost savings and risk reduction. Executives get a summary, and teams get detailed task-level views.",
      },
      {
        question: "How much do enterprise SEO services cost?",
        answer:
          "Enterprise SEO pricing depends on site size, markets, technical complexity and support needs. Our plans start from $999 per month, with custom pricing for larger programmes. We provide a clear quote after a free audit and discovery call.",
      },
      {
        question: "Do you offer enterprise SEO services in India?",
        answer:
          "Yes. IGR Digital provides enterprise SEO services in India and globally, supporting Indian enterprises, international brands and multi-market websites with local and global search expertise.",
      },
    ],
  },

  // Section 21: Blog & Resources Preview
  resources: {
    eyebrow: "PROVEN FRAMEWORKS & INDUSTRY INSIGHTS",
    title: "Proven Frameworks and Industry Insights",
    description:
      "Practical playbooks from our search strategists on enterprise architecture, replatforming migrations, and C-suite reporting.",
    articles: [
      {
        title: "Enterprise SEO Migration Playbook: Protecting Rankings and Revenue",
        category: "Migrations",
        readTime: "8 min read",
        excerpt:
          "How to plan redirects, test staging environments, and monitor post-launch indexation across complex web ecosystems.",
        href: "/blog",
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Crawl Budget Optimization for 100,000+ URL Catalogs",
        category: "Technical SEO",
        readTime: "9 min read",
        excerpt:
          "Log file analysis and faceted navigation rules that ensure Googlebot crawls your revenue-generating pages first.",
        href: "/blog",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "SEO Governance in Multi-Stakeholder Organizations",
        category: "Governance",
        readTime: "6 min read",
        excerpt:
          "Implementing standards, approval workflows, and developer-ready tickets that prevent SEO regressions.",
        href: "/blog",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
    ],
  },

  // Section 22: Final CTA Banner
  finalCta: {
    eyebrow: "SCALE ORGANIC GROWTH",
    headline: "Ready to Scale Organic Growth Across Your Entire Website?",
    subheadline:
      "Request a consultation and get an enterprise SEO roadmap built around your platform and goals.",
    primaryCtaText: "Request a Consultation",
    primaryCtaHref: "/contact",
    secondaryCtaText: "Get a Free SEO Audit",
    secondaryCtaHref: "/contact",
    stats: [
      { value: "500+", label: "Links & Mentions Earned" },
      { value: "4.9/5", label: "Client Satisfaction" },
      { value: "$45M+", label: "Revenue Influenced" },
      { value: "98%", label: "Client Retention" },
    ],
  },
};
