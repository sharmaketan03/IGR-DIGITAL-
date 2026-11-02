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
  Cpu,
  FileText,
  Compass,
  Users,
  LineChart,
} from "lucide-react";
import { siteContent } from "@/components/Data/homeData";
import { servicesComparison } from "@/components/Data/servicedata";
import type { ServicePageData } from "@/components/Data/servicePageData";

export const seoConsultingData: ServicePageData = {
  hero: {
    eyebrow: "SEO Consultant for Startups, SaaS and B2B Teams",
    headline: "SEO Consulting Services for Startups and SaaS Teams",
    paragraph:
      "Not every business needs a full-service agency. Sometimes you need a senior expert who can tell you what to fix first, what to ignore and how to turn search into steady growth. IGR Digital's SEO consulting services give founders and marketing teams a clear strategy, a practical 90-day roadmap and honest advice they can act on immediately.",
    inputPlaceholder: "Enter your website URL",
    ctaLabel: "Book a Consultation",
    circles: [
      {
        id: "stat-1",
        value: 92,
        suffix: "%",
        label: "Average Technical Health Score",
        sub: "Typical site health score after our recommended fixes.",
        backText: "Eliminating crawl anomalies and Core Web Vital bottlenecks.",
        className: "circle-blue",
      },
      {
        id: "stat-2",
        value: 60,
        suffix: "%",
        label: "Page Load Time Reduction",
        sub: "Faster pages through prioritised technical improvements.",
        backText: "Prioritised technical optimizations cutting TTFB and load times.",
        className: "circle-violet",
      },
      {
        id: "stat-3",
        value: 100,
        suffix: "%",
        label: "Indexation Parity",
        sub: "Priority pages indexed and eligible to rank.",
        backText: "Ensuring high-intent priority URLs are fully indexed.",
        className: "circle-navy",
      },
    ],
    testimonial: {
      quote:
        "IGR Digital gave our marketing team the exact 90-day roadmap we needed. We eliminated months of wasted trial and error and saw our qualified organic pipeline grow significantly.",
      reviewerInitial: "R",
      reviewerName: "VP of Marketing, B2B SaaS",
      ratings: [
        { label: "Rated 4.9/5 by growth-focused brands" },
        { label: "100% White-Hat Advice" },
      ],
    },
  },

  awards: siteContent.awardsContent,
  trustedBrands: siteContent?.tustedBrands,
  agencyDifference: siteContent.whyChooseUs,
  comparisonSection: servicesComparison,
  caseStudies: siteContent?.caseStudies,

  // High-Impact SEO Consulting Engagements (Pricing)
  pricing: {
    eyebrow: "HIGH-IMPACT SEO CONSULTING ENGAGEMENTS",
    title: "High-Impact SEO Consulting Engagements",
    description:
      "Choose the level of support that fits your stage. No long lock-in contracts.",
    plans: [
      {
        name: "Strategy Session",
        price: "$249",
        period: " one-time",
        description: "Best for: Founders needing direction",
        features: [
          "60-minute consultation call",
          "High-level technical & content review",
          "Top priorities identified",
          "Recorded call and notes",
          "7 days email support",
        ],
        ctaText: "Book Your Consultation",
        ctaHref: "/contact/",
      },
      {
        name: "Roadmap",
        price: "$499",
        period: " one-time",
        popular: true,
        description: "Best for: Teams needing a full plan",
        features: [
          "Discovery and review calls",
          "Technical and content audit",
          "Full 90-day roadmap",
          "Written execution playbook",
          "30 days email support",
        ],
        ctaText: "Book Your Consultation",
        ctaHref: "/contact/",
      },
      {
        name: "Advisory",
        price: "Custom",
        period: " monthly retainer",
        description: "Best for: Companies needing ongoing guidance",
        features: [
          "Weekly or monthly calls",
          "Ongoing audits and reviews",
          "Rolling quarterly roadmap",
          "Training and Q&A support",
          "Priority support",
        ],
        ctaText: "Book Your Consultation",
        ctaHref: "/contact/",
      },
    ],
  },

  // Why Choose Us
  whyChooseUs: {
    eyebrow: "WHY CONSULTANCY WORKS FOR STARTUPS",
    title: "Why Consultancy Works for Growing Teams",
    description:
      "Many startups and SaaS teams do not need a large retainer. They need expert direction so their in-house marketers, writers and developers focus on the right work. Consulting gives you senior judgement at a fraction of the cost of a full-time hire. It also avoids months of trial and error on tactics that do not move revenue. If you later need hands-on execution, our full SEO services can take over.",
    benefits: [
      {
        icon: Target,
        title: "Senior-Level SEO Strategy",
        description:
          "Senior-level SEO strategy without the cost of a full-time hire, tailored directly to your revenue model.",
      },
      {
        icon: BarChart3,
        title: "Clear Priorities & Timelines",
        description:
          "Clear priorities, owners and timelines with effort and impact scores so your team works with confidence.",
      },
      {
        icon: Compass,
        title: "Flexible Execution Models",
        description:
          "A plan your internal team can run, or our specialists can run it alongside you in dedicated sprints.",
      },
      {
        icon: ShieldCheck,
        title: "100% White-Hat & Strict Editorial Standards",
        description:
          "Every recommendation follows Google's guidelines with zero shortcuts, private blog networks, or risky tactics.",
      },
    ],
  },

  // Comparison Table (SEO Built for Sustainable Growth)
  comparisonTable: {
    eyebrow: "SEO BUILT FOR SUSTAINABLE GROWTH",
    title: "SEO Built for Sustainable Growth",
    description:
      "Here is how IGR Digital's SEO consulting compares with typical freelancers and traditional agency retainers.",
    usLabel: "IGR Digital",
    competitorsLabel: "Typical Agency",
    inHouseLabel: "Typical Freelancer",
    rows: [
      {
        feature: "Senior strategy",
        us: "Included",
        competitors: "Often junior-led",
        inHouse: "Varies",
      },
      {
        feature: "Technical and content audit",
        us: "Included",
        competitors: "Included",
        inHouse: "Partial",
      },
      {
        feature: "90-day roadmap",
        us: "Included",
        competitors: "Sometimes",
        inHouse: "Rare",
      },
      {
        feature: "Team training",
        us: "Included",
        competitors: "Rare",
        inHouse: "Rare",
      },
      {
        feature: "White-hat approach",
        us: "100%",
        competitors: "Varies",
        inHouse: "Varies",
      },
      {
        feature: "Revenue-focused reporting",
        us: "Included",
        competitors: "Traffic-focused",
        inHouse: "Rare",
      },
      {
        feature: "Flexible contracts",
        us: "Yes",
        competitors: "Often long lock-in",
        inHouse: "Yes",
      },
    ],
  },

  // Process (From Strategy to Measurable Growth)
  process: {
    eyebrow: "FROM STRATEGY TO MEASURABLE GROWTH",
    title: "From Strategy to",
    highlightText: "Measurable Growth",
    description:
      "Our consulting process turns scattered SEO ideas into a clear path to results.",
    steps: [
      {
        number: "01",
        title: "Discover",
        label: "Week 1",
        description:
          "We learn your business, customers, competitors and targets. We also review your current SEO work and resources, so recommendations fit your reality.",
        details: [
          "Business and customer interview",
          "Revenue model & KPI definition",
          "Current SEO & resource assessment",
        ],
      },
      {
        number: "02",
        title: "Diagnose",
        label: "Weeks 1 to 2",
        description:
          "We audit your site and find the biggest gaps and quick wins across technical architecture, content quality and authority.",
        details: [
          "Technical health & crawl review",
          "Content gap & quality analysis",
          "Competitor benchmarking & authority review",
        ],
      },
      {
        number: "03",
        title: "Design",
        label: "Weeks 2 to 3",
        description:
          "We build your SEO strategy and 90-day roadmap, then walk you through it in a live session with clear priorities, owners and success measures.",
        details: [
          "Keyword-to-page mapping",
          "Effort and impact scoring",
          "Prioritised 90-day action plan",
        ],
      },
      {
        number: "04",
        title: "Deliver",
        label: "Week 3 onward",
        description:
          "We guide your team through implementation, or help execute. We hand over documentation and recordings, answer questions and review progress.",
        details: [
          "Developer-ready fix tickets",
          "Content briefs and templates",
          "Hands-on execution guidance",
        ],
      },
      {
        number: "05",
        title: "Optimise",
        label: "Ongoing",
        description:
          "We review results and refine your priorities every month. You can choose ongoing advisory or have us help with execution.",
        details: [
          "Rankings and lead attribution review",
          "Monthly roadmap refinements",
          "Continuous training and Q&A support",
        ],
      },
    ],
    ctaText: "Ready to turn search visibility into measurable business growth?",
    ctaButtonText: "Book Your Consultation",
    ctaHref: "/contact/",
  },

  // Deep Service Content
  serviceContent: {
    eyebrow: "BUSINESS GROWTH GOALS",
    title: "SEO Consultancy Built Around Your Business Growth Goals",
    intro:
      "Good SEO consultancy begins with your business, not with a template. We look at your revenue model, customers, competitors and team to decide where search can create the most value.",
    content: [
      {
        id: "what-is",
        heading: "1. What Is SEO Consulting?",
        paragraphs: [
          "SEO consulting is expert advice that helps your business plan, prioritise and improve its search performance. Instead of doing every task for you, a consultant reviews your site and market, builds a strategy and guides your team on what to do first.",
          "A good SEO consultant combines technical knowledge, content understanding and business sense. They look at your audience, your competition and your resources, then give you a realistic plan. The result is clarity: what to fix, what to build, what to measure and what to ignore.",
          "SEO consulting is different from a full-service agency retainer. A retainer usually includes ongoing execution. Consulting focuses on strategy, direction and enablement, and can be combined with execution when you need it.",
        ],
      },
      {
        id: "what-we-deliver",
        heading: "2. SEO Consulting: What We Deliver",
        paragraphs: [
          "Our SEO consulting services give you everything needed to make confident decisions and move forward quickly.",
        ],
        subBlocks: [
          {
            heading: "2.1 SEO Strategy and 90-Day Roadmap",
            paragraph:
              "We turn research into a practical SEO strategy and a 90-day roadmap with priorities, owners and timelines. Each task is tied to expected impact, so your team spends time where results are most likely. It covers goal setting, KPI definition, keyword and page mapping, and a prioritised task list with effort and impact scores.",
          },
          {
            heading: "2.2 Technical and Content Audits",
            paragraph:
              "We audit your site's technical health and content quality to find what limits your rankings. You receive findings in plain language, with clear instructions your developers and writers can follow. For deeper fixes, see our technical SEO services. Covers crawl, indexation, speed, content gaps and competitor benchmarking.",
          },
          {
            heading: "2.3 International SEO Consulting",
            paragraph:
              "Expanding into new countries or languages adds complexity. As an international SEO consultant team, we advise on site structure, hreflang, localisation and market priorities so you grow globally without creating duplicate or conflicting pages.",
          },
          {
            heading: "2.4 Team Training and Ongoing Advisory",
            paragraph:
              "We train your marketers, writers and developers so SEO becomes part of your daily workflow. After the project, you can keep us on call for ongoing advice, reviews and quarterly planning through workshops, live training, playbooks and checklists.",
          },
        ],
      },
      {
        id: "our-process",
        heading: "3. Our SEO Consulting Process",
        paragraphs: [
          "Our process is simple, transparent and designed to give you value from the first call.",
        ],
        subBlocks: [
          {
            heading: "3.1 Discovery Call and Goals",
            paragraph:
              "Week 1. We discuss your business, customers, competitors and targets. We also review your current SEO work and resources, so recommendations fit your reality.",
          },
          {
            heading: "3.2 Audit and Analysis",
            paragraph:
              "Weeks 1 to 2. We review your site, analytics, content and competitors. We identify technical issues, content gaps and authority opportunities, and rank them by impact and effort.",
          },
          {
            heading: "3.3 Strategy and 90-Day Plan",
            paragraph:
              "Weeks 2 to 3. We build your SEO strategy and 90-day plan, then walk you through it in a live session. You leave with clear priorities, owners and success measures.",
          },
          {
            heading: "3.4 Handover and Ongoing Support",
            paragraph:
              "Week 3 onward. We hand over documentation and recordings, answer questions and review progress. You can choose ongoing advisory or have us help with execution.",
          },
          {
            heading: "Strict Editorial Standards and 100% White-Hat Advice",
            paragraph:
              "Every recommendation follows Google's guidelines. We never advise buying links, using private blog networks or other risky shortcuts that can harm your site.",
          },
        ],
      },
      {
        id: "who-needs",
        heading: "4. Who Needs SEO Consulting?",
        paragraphs: [
          "SEO consulting is ideal when you need expert direction more than you need extra hands.",
        ],
        subBlocks: [
          {
            heading: "4.1 Founders and Marketing Leads",
            paragraph:
              "If you are building a company or leading marketing without a dedicated SEO expert, a consultant helps you avoid costly mistakes. You will know which pages to build, which fixes matter and how to measure return. This is a smart option when you want to hire an SEO consultant before committing to a full team.",
          },
          {
            heading: "4.2 In-House Teams Needing Direction",
            paragraph:
              "Your team may have writers and developers but lack a clear plan. Consulting gives them priorities, briefs and training, so they can work faster and with confidence.",
          },
          {
            heading: "4.3 B2B and SaaS Companies",
            paragraph:
              "B2B buyers research for weeks before they contact sales. A B2B SEO consultant helps you target high-intent keywords, build solution and comparison pages and attract the right accounts. If you want to hire an SEO consultant for SaaS, our team understands trials, demos, product-led growth and long sales cycles.",
          },
        ],
      },
      {
        id: "pricing-packages",
        heading: "5. SEO Consulting Pricing and Packages",
        paragraphs: [
          "SEO consulting pricing depends on how much analysis, planning and support you need. We keep it simple, with clear deliverables and no long contracts.",
          "What affects SEO consulting cost: size and complexity of your website, number of markets and languages, depth of audit and research, amount of training and follow-up support, and whether you choose a one-time project or ongoing advisory.",
          "Our engagements start from $249 for a focused strategy session (see the plan table above). We share a clear scope and price after a short discovery call.",
        ],
        buttonText: "Request a Custom Consulting Quote",
        buttonHref: "/contact/",
      },
      {
        id: "results-case-studies",
        heading: "6. SEO Consulting Results and Case Studies",
        paragraphs: [
          "We measure success by clarity, speed and business impact: better priorities, faster execution and stronger organic growth.",
          "Case Study: Enterprise Cloud Infrastructure. Challenge: The brand had strong products but low visibility for high-intent searches. What we did: We built a roadmap, fixed technical barriers, created solution pages and guided the team through execution. Result: 5.4X pipeline expansion, 120% organic traffic growth, and time to first results within 3 months.",
          "Proof in Numbers: 500+ links and mentions earned | 4.9/5 client satisfaction | $45M+ revenue influenced | 98% client retention.",
        ],
        buttonText: "Read All Case Studies",
        buttonHref: "/case-studies/",
      },
      {
        id: "regional-consulting",
        heading: "SEO Consulting in India and Worldwide",
        paragraphs: [
          "Based in India or growing globally? As an SEO consultant in India, IGR Digital supports Indian startups scaling abroad and international brands entering Indian search.",
          "Not sure what you need? Request a free SEO audit and we will point you in the right direction.",
        ],
        buttonText: "Get a Free SEO Audit",
        buttonHref: "/free-website-audit-services/",
      },
    ],
    sidebarTitle: "On This Page",
    sidebarDescription: "Jump to key sections of our consulting guide:",
    sidebarGroups: [
      {
        title: "Consulting Guide",
        links: [
          { label: "1. What Is SEO Consulting?", href: "#what-is" },
          { label: "2. What We Deliver", href: "#what-we-deliver" },
          { label: "3. Our Consulting Process", href: "#our-process" },
          { label: "4. Who Needs SEO Consulting?", href: "#who-needs" },
          { label: "5. Pricing & Packages", href: "#pricing-packages" },
          { label: "6. Results & Case Studies", href: "#results-case-studies" },
          { label: "7. Frequently Asked Questions", href: "#faq" },
        ],
      },
      {
        title: "Relevant Services",
        links: [
          { label: "Full SEO Services", href: "/services/seo/" },
          { label: "Technical SEO Services", href: "/services/seo/technical-seo/" },
          { label: "AI Search Services", href: "/services/ai-search/" },
          { label: "Startup Marketing Support", href: "/industries/" },
          { label: "Free SEO Audit", href: "/free-website-audit-services/" },
          { label: "Case Studies", href: "/case-studies/" },
        ],
      },
    ],
  },

  // Team (SEO Consultancy Engineered by Dedicated Growth Experts)
  team: {
    eyebrow: "DEDICATED GROWTH EXPERTS",
    title: "SEO Consultancy Engineered by",
    highlightText: "Dedicated Growth Experts",
    description:
      "Behind every engagement is a team of strategists, technical specialists and content experts who share one goal: help you grow organic revenue.",
    cards: [
      {
        eyebrow: "SEO Strategy",
        title: "Strategists Build Your Roadmap",
        description:
          "Senior strategists who analyse your business, revenue model and competitors to define prioritised 90-day action plans.",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80&fm=webp",
        className: "lg:col-span-3 min-h-[340px]",
      },
      {
        eyebrow: "Technical Architecture",
        title: "Technical SEOs Review Crawling",
        description:
          "Engineers who audit crawl efficiency, indexing barriers, Core Web Vitals, speed, and JavaScript rendering at depth.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-3 min-h-[340px]",
      },
      {
        eyebrow: "Content & Intent",
        title: "Content Specialists Plan Pages",
        description:
          "Editorial experts who map search intent to high-converting comparison, product and solution pages that rank and convert.",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-3 min-h-[340px]",
      },
      {
        eyebrow: "Authority & PR",
        title: "Outreach Experts Guide Authority",
        description:
          "Digital PR and link building specialists who define high-tier white-hat authority building plans for your core assets.",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-3 min-h-[340px]",
      },
    ],
    footerTitle: "Ready to work with senior SEO consultants?",
    footerDescription:
      "Book an SEO consulting call with IGR Digital and leave with a clear plan you can act on.",
    ctaText: "Meet Your SEO Consultants",
    ctaHref: "/contact/",
  },

  // Section 7: FAQs
  faqs: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    title: "Frequently Asked Questions About SEO Consulting",
    description:
      "Common questions founders, CMOs, and marketing leads ask about our SEO consulting services.",
    faqs: [
      {
        question: "What does an SEO consultant do?",
        answer:
          "An SEO consultant reviews your website, market and competitors, then builds a strategy to improve your search visibility. They identify technical and content issues, set priorities, create a roadmap and guide your team through implementation. Many also train staff and provide ongoing advice.",
      },
      {
        question: "When should I hire an SEO consultant instead of an agency?",
        answer:
          "Hire an SEO consultant when you need expert direction but already have people to do the work, or when your budget is limited. Choose an agency when you need full execution across content, technical work and link building. Many companies start with consulting and add execution later.",
      },
      {
        question: "How much does SEO consulting cost?",
        answer:
          "SEO consulting pricing depends on your site's size, your markets and the depth of support you need. Our engagements start from $249 for a focused strategy session, with larger roadmap and advisory options available. We share a clear quote after a short discovery call.",
      },
      {
        question: "What will I get after the first call?",
        answer:
          "After the first call you get a summary of your goals, our initial observations and recommended next steps. If you continue, you receive a full audit, a prioritised strategy and a 90-day roadmap, along with recorded sessions and written documentation your team can use immediately.",
      },
      {
        question: "Do you offer SEO consulting services in India?",
        answer:
          "Yes. IGR Digital provides SEO consulting services in India and worldwide, supporting startups, SaaS companies and growing businesses with local and global search expertise.",
      },
      {
        question: "Can SEO consulting help with AI search visibility?",
        answer:
          "It can help. Our consultants review how clearly your content, structure and brand signals are presented, which supports visibility in both traditional and AI-generated search results. No consultant can guarantee a specific citation.",
      },
    ],
  },

  // Related Resources (Blog Cards)
  resources: {
    eyebrow: "RELATED RESOURCES",
    title: "Proven Guides for Startup & SaaS SEO",
    description:
      "Practical playbooks from our consulting team on roadmaps, hiring, and startup SEO strategy.",
    articles: [
      {
        title: "How to Build a 90-Day SEO Roadmap",
        category: "Strategy",
        readTime: "7 min read",
        excerpt:
          "A practical step-by-step guide to turning search analysis into an actionable, sprint-aligned quarterly execution plan.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Hire an SEO Consultant or an Agency?",
        category: "Hiring Guide",
        readTime: "6 min read",
        excerpt:
          "How to choose the right model based on your in-house engineering and content resources, budget, and growth velocity.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "SEO for Startups: Where to Start",
        category: "Startups",
        readTime: "8 min read",
        excerpt:
          "Priorities for the first six months: technical architecture, core commercial landing pages, and avoiding costly trial-and-error.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
    ],
  },

  // Final CTA Banner
  finalCta: {
    eyebrow: "STOP GUESSING, START SCALING",
    headline: "Stop Guessing, Start Scaling With Clear SEO Direction",
    subheadline:
      "Book an SEO consulting call with IGR Digital and leave with a plan you can act on.",
    primaryCtaText: "Book a Consultation",
    primaryCtaHref: "/contact/",
    secondaryCtaText: "Get a Free SEO Audit",
    secondaryCtaHref: "/free-website-audit-services/",
    stats: [
      { value: "500+", label: "Links and mentions earned" },
      { value: "4.9/5", label: "Client satisfaction" },
      { value: "$45M+", label: "Revenue influenced" },
      { value: "98%", label: "Client retention" },
    ],
  },
};
