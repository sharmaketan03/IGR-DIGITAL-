import React from "react";
import Link from "next/link";
import {
  Sparkles,
  Bot,
  Brain,
  Network,
  Cpu,
  Layers,
  Database,
  Search,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
import { siteContent } from "@/components/Data/homeData";
import { servicesComparison } from "@/components/Data/servicedata";
import type { ServicePageData } from "@/components/Data/servicePageData";

export const aiSeoData: ServicePageData = {
  hero: {
    eyebrow: "AI SEO Optimization",
    headline: "AI SEO Services: Get Cited in ChatGPT, AI Overviews and Perplexity",
    paragraph:
      "People now ask ChatGPT, Gemini, Perplexity and Google's AI Overviews for recommendations before they ever click a link. IGR Digital helps your brand become the source those tools understand, trust and cite. We combine entity optimization, generative engine optimization (GEO), answer engine optimization (AEO) and strong core SEO, so you stay visible in classic search and AI search.",
    inputPlaceholder: "Enter your website domain",
    ctaLabel: "Get a Free AI Visibility Audit",
    ctaHref: "/free-website-audit-services/",
    secondaryCtaLabel: "Talk to an AI SEO Expert",
    secondaryCtaHref: "/contact/",
    circles: [
      {
        id: "stat-1",
        value: 4,
        suffix: "+",
        label: "AI Platforms Tracked",
        sub: "ChatGPT, Gemini, Perplexity, SGE",
        backText: "Comprehensive tracking across ChatGPT, Gemini, Perplexity and Google AI Overviews.",
        className: "circle-blue",
      },
      {
        id: "stat-2",
        value: 100,
        suffix: "%",
        label: "White-Hat Methods",
        sub: "Ethical entity optimization",
        backText: "100% white-hat, ethical methods that build long-term brand authority.",
        className: "circle-violet",
      },
      {
        id: "stat-3",
        value: 30,
        suffix: " Days",
        label: "AI Visibility Reports",
        sub: "Monthly progress reviews",
        backText: "Transparent monthly AI visibility and prompt citation reporting.",
        className: "circle-navy",
      },
    ],
    testimonial: {
      quote:
        "IGR Digital positioned our brand directly inside ChatGPT and Perplexity recommendations. Our citations across AI search engines grew steadily, driving high-intent qualified buyers.",
      reviewerInitial: "A",
      reviewerName: "Head of Digital Marketing",
      ratings: [
        { label: "Rated 4.9/5 across AI search clients" },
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
      "SaaS companies, startups and growing brands choose IGR Digital for AI SEO that is measurable, honest and built around visibility and leads. Here are some of the brands we have worked with.",
    buttonLabel: "See Our Results",
    buttonHref: "/case-studies/",
  },
  agencyDifference: siteContent.whyChooseUs,
  comparisonSection: servicesComparison,
  caseStudies: siteContent?.caseStudies,
  process: {
    eyebrow: "90-DAY AI SEO SPRINT ROADMAP",
    title: "How We Ground Your Brand in",
    highlightText: "AI Overviews",
    description:
      "A clear sprint-by-sprint protocol to achieve persistent citations in ChatGPT, Perplexity, and Google AI.",
    steps: [
      {
        number: "01",
        title: "Diagnose and Fix",
        label: "Days 1-30",
        description:
          "AI search visibility audit across major AI platforms, competitor citation and prompt analysis, and critical technical and crawl access fixes.",
      },
      {
        number: "02",
        title: "Optimize and Build",
        label: "Days 31-60",
        description:
          "Entity, schema and answer-ready content updates, improve internal linking and page structure, and start brand mention and authority building.",
      },
      {
        number: "03",
        title: "Scale and Compound",
        label: "Days 61-90",
        description:
          "Expand content to more questions and topics, strengthen third-party citations and digital PR, and review AI visibility and refine the roadmap.",
      },
    ],
  },

  // Section 10: Pricing
  pricing: {
    eyebrow: "AI SEO Optimization Pricing",
    title: "AI SEO Optimization Plans Built for the Future of Search",
    description:
      "AI SEO pricing depends on your industry, competition and goals. These plans are a starting point, and we tailor every proposal after your free audit.",
    plans: [
      {
        id: "starter",
        name: "Starter",
        price: "$299",
        period: "Starting from $299/mo",
        badge: undefined,
        description: "For startups and small brands starting AI SEO.",
        features: [
          "AI search visibility audit",
          "Entity and schema fixes",
          "Answer-ready updates to key pages",
          "Monthly AI visibility report",
        ],
        buttonText: "Get Starter Plan",
        buttonHref: "/contact/",
        highlighted: false,
      },
      {
        id: "growth",
        name: "Growth",
        price: "$499",
        period: "Starting from $499/mo",
        badge: "Most Popular",
        description: "For growing brands that want faster results.",
        features: [
          "Everything in Starter",
          "Ongoing GEO and AEO content",
          "Brand mention and citation building",
          "Competitor tracking",
          "Bi-weekly calls",
        ],
        buttonText: "Get Growth Plan",
        buttonHref: "/contact/",
        highlighted: true,
      },
      {
        id: "custom",
        name: "Custom",
        price: "Let's talk",
        period: "Let's talk",
        badge: undefined,
        description: "For larger brands and competitive markets.",
        features: [
          "Dedicated AI SEO team",
          "Digital PR at scale",
          "Multi-market strategy",
          "Custom reporting",
        ],
        buttonText: "Talk to Us",
        buttonHref: "/contact/",
        highlighted: false,
      },
    ],
  },

  whyChooseUs: {
    eyebrow: "Proven Approach",
    title: "Why AI SEO Matters for Modern Search Dominance",
    description:
      "Traditional rankings alone are no longer enough. We ground your brand entities so generative assistants cite you first.",
    benefits: [
      {
        icon: Brain,
        title: "AI Answer Ingestion",
        description:
          "We structure your data with nested JSON-LD and clear entity attributes so AI models understand and cite your brand.",
      },
      {
        icon: Search,
        title: "Conversational Prompt Mapping",
        description:
          "We map the exact questions your buyers ask AI assistants and create direct answer blocks that match conversational intent.",
      },
      {
        icon: Network,
        title: "Knowledge Graph Authority",
        description:
          "We align your entities across Wikidata, Crunchbase and trusted third-party publications for maximum semantic trust.",
      },
      {
        icon: Bot,
        title: "Multi-Platform AI Tracking",
        description:
          "We monitor brand citations and competitor references across ChatGPT, Gemini, Perplexity and Google AI Overviews every month.",
      },
    ],
  },

  // Section 12: Long-Form Content With Side Table of Contents
  serviceContent: {
    eyebrow: "Comprehensive Guide",
    title: "AI Search Engine Optimization (AI SEO) Built Around Your Business Growth Goals",
    intro:
      "AI SEO is the work of making your brand easy for AI assistants and AI search features to find, understand and cite. Our AI SEO services sit on top of strong SEO services, so you are not choosing between Google and AI.",
    content: [
      {
        id: "what-is",
        heading: "What Is AI SEO?",
        paragraphs: [
          "AI SEO, also called AI search optimization, is the practice of improving how your brand and content appear in AI-generated answers from tools such as ChatGPT, Gemini, Perplexity and Google AI Overviews. It covers entity clarity, structured data, helpful content, technical access and trusted mentions across the web.",
          "What makes AI SEO different? Traditional SEO focuses on ranking a page in a list of links. AI SEO focuses on being understood and included inside the answer itself. AI tools draw on a small set of sources, so clear, credible and well-referenced brands have a better chance of being mentioned.",
          "No agency controls what an AI assistant says, and nobody can guarantee a mention. What we can do is make your brand easier to understand, easier to verify and harder to ignore.",
        ],
      },
      {
        id: "deliver",
        heading: "AI SEO: What We Deliver",
        subBlocks: [
          {
            heading: "AI Search Visibility Audit",
            paragraph:
              "Our AI search visibility audit shows how major AI tools describe your brand, which sources they use and which competitors they cite for your key questions. It ends with a prioritized action plan.",
          },
          {
            heading: "Generative Engine Optimization (GEO)",
            paragraph: (
              <>
                Our generative engine optimization services shape your pages, entities and structured data so AI systems can understand and quote them. This includes clear definitions, direct answers, comparison content and consistent brand details. For direct-answer formatting, see our{" "}
                <Link
                  href="/aeo-services/"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  answer engine optimization
                </Link>{" "}
                work.
              </>
            ),
          },
          {
            heading: "Entity and Brand Mention Building",
            paragraph: (
              <>
                We strengthen how your brand is described across your site and the wider web, and earn relevant mentions and citations through outreach and{" "}
                <Link
                  href="/digital-pr-services/"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  digital PR
                </Link>
                , because AI tools trust what trusted sources say about you.
              </>
            ),
          },
          {
            heading: "AI Citation Tracking and Reporting",
            paragraph: (
              <>
                We track mentions and citations across AI platforms over time and report on the questions where you appear, where you do not and what changed. Content that supports this comes from our{" "}
                <Link
                  href="/services/content-marketing/"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  content marketing
                </Link>{" "}
                team.
              </>
            ),
          },
        ],
      },
      {
        id: "our-process",
        heading: "Our AI SEO Process",
        subBlocks: [
          {
            heading: "Audit and Research",
            paragraph:
              "We review your site, entities, competitors and AI answers to find the biggest gaps.",
          },
          {
            heading: "Strategy and Roadmap",
            paragraph:
              "You get a plan with priority questions, content and entity fixes, timelines and measures.",
          },
          {
            heading: "Implementation",
            paragraph:
              "Our team updates content, schema, internal links and technical settings, and builds relevant mentions and citations.",
          },
          {
            heading: "Reporting and Optimization",
            paragraph:
              "We track AI visibility and organic results, then refine the plan every month.",
          },
        ],
      },
      {
        id: "who-needs",
        heading: "Who Needs AI SEO?",
        subBlocks: [
          {
            heading: "SaaS and B2B Brands",
            paragraph:
              "Buyers research tools and vendors with AI assistants before they contact sales. AI search optimization for SaaS helps you appear when they ask which tool, provider or approach to choose. Our GEO services for SaaS focus on comparison and use-case questions.",
          },
          {
            heading: "Startups Competing With Larger Players",
            paragraph:
              "AI answers can include smaller brands when their information is clear and well referenced. AI SEO for startups builds that clarity early, so you can compete without a giant budget.",
          },
          {
            heading: "Marketing Teams Seeing Less Organic Traffic",
            paragraph: (
              <>
                If AI answers are reducing clicks to your site, you need to be inside those answers, not only below them. We help you keep visibility and measure what AI search is worth to you. Also explore our core{" "}
                <Link
                  href="/services/seo/"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  SEO services
                </Link>
                .
              </>
            ),
          },
          {
            paragraph:
              "Based in India or serving global buyers? Our AI SEO agency in India and GEO agency in India support businesses in domestic and international markets.",
          },
        ],
      },
      {
        id: "pricing",
        heading: "AI SEO Pricing and Packages",
        paragraphs: [
          (
            <span key="pricing-p">
              Every brand has a different market, competition level and goal, so we tailor each plan after your{" "}
              <Link
                href="/free-website-audit-services/"
                className="text-blue-600 font-semibold hover:underline"
              >
                free audit
              </Link>
              . See the plans above for what each package includes. Our AI SEO pricing starts from $299 per month.
            </span>
          ),
        ],
        buttonText: "Get a Custom Quote",
        buttonHref: "/contact/",
      },
      {
        id: "case-studies",
        heading: "AI SEO Results and Case Studies",
        paragraphs: [
          (
            <span key="cs-p">
              Discover how we position high-growth brands in AI assistants and generative overviews. See our verified results in our{" "}
              <Link
                href="/case-studies/"
                className="text-blue-600 font-semibold hover:underline"
              >
                case studies
              </Link>
              .
            </span>
          ),
        ],
      },
    ],
    sidebarTitle: "On This Page",
    sidebarDescription: "Jump to any section of our AI SEO guide.",
    sidebarGroups: [
      {
        title: "Navigation",
        links: [
          { label: "What Is AI SEO?", href: "#what-is" },
          { label: "AI SEO: What We Deliver", href: "#deliver" },
          { label: "Our AI SEO Process", href: "#our-process" },
          { label: "Who Needs AI SEO?", href: "#who-needs" },
          { label: "AI SEO Pricing and Packages", href: "#pricing" },
          { label: "AI SEO Results and Case Studies", href: "#case-studies" },
          { label: "Frequently Asked Questions About AI SEO", href: "#faq" },
        ],
      },
    ],
  },

  // Section 15: Comparison Table
  comparisonTable: {
    eyebrow: "Comparison",
    title: "SEO Built for Sustainable Growth",
    description:
      "Compare traditional SEO with our integrated generative engine and entity optimization approach.",
    usLabel: "IGR Digital AI SEO",
    competitorsLabel: "Traditional SEO Only",
    inHouseLabel: "Basic In-House",
    rows: [
      {
        feature: "Classic search rankings",
        us: "Yes",
        competitors: "Yes",
      },
      {
        feature: "AI answer visibility tracking",
        us: "Yes",
        competitors: "No",
      },
      {
        feature: "Entity and brand clarity",
        us: "Yes",
        competitors: "Rarely",
      },
      {
        feature: "Answer-ready content",
        us: "Yes",
        competitors: "Partial",
      },
      {
        feature: "Citation and mention building",
        us: "Included",
        competitors: "Add-on",
      },
      {
        feature: "Honest reporting on AI results",
        us: "Yes",
        competitors: "No",
      },
    ],
  },

  // Section 16: Dedicated Growth Experts
  team: {
    eyebrow: "Dedicated Growth Experts",
    title: "AI Search Engine Optimization (AI SEO)",
    highlightText: "Engineered by Dedicated Growth Experts",
    description:
      "Our AI SEO specialists work on your visibility every week and explain every decision in plain language.",
    cards: [
      {
        title: "AI visibility strategy",
        eyebrow: "AI Strategy",
        description:
          "Targeted entity mapping, conversational query modeling, and AI assistant prompt research.",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80&fm=webp",
        className: "lg:col-span-5 lg:row-span-2 min-h-[560px]",
      },
      {
        title: "Entity and schema work",
        eyebrow: "Entity Modeling",
        description:
          "Nested JSON-LD schema markup, Wikidata alignment, and structured data disambiguation.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80&fm=webp",
        className: "lg:col-span-3 min-h-[270px]",
      },
      {
        title: "Answer-ready content",
        eyebrow: "AEO Content",
        description:
          "Direct-answer formatting, buyer comparison guides, and information-gain content updates.",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1200&q=80&fm=webp",
        className: "lg:col-span-4 min-h-[270px]",
      },
      {
        title: "Citation building",
        eyebrow: "Digital PR",
        description:
          "Digital PR and authority mentions across trusted third-party publications and review hubs.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80&fm=webp",
        className: "lg:col-span-4 min-h-[270px]",
      },
      {
        title: "Reporting",
        eyebrow: "Reporting",
        description:
          "Monthly tracking of AI mentions and citations across ChatGPT, Gemini, Perplexity, and AI Overviews.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80&fm=webp",
        className: "lg:col-span-3 min-h-[270px]",
      },
    ],
    footerTitle: "Transparent Sprint Communication",
    footerDescription:
      "Work runs in clear sprints. You get regular updates on tests, changes and results, so you always know where things stand.",
    ctaText: "Book a Strategy Call",
    ctaHref: "/contact/",
  },

  // Section 17: FAQ (id="faq")
  faqs: {
    eyebrow: "Frequently Asked Questions",
    title: "Frequently Asked Questions About AI SEO",
    description:
      "Clear answers to common questions about generative engine optimization, ChatGPT recommendations, and AI visibility.",
    faqs: [
      {
        question: "What is AI SEO?",
        answer:
          "AI SEO is the work of making your brand and content easy for AI tools such as ChatGPT, Gemini, Perplexity and Google AI Overviews to find, understand and cite. It combines strong SEO foundations with clear entity signals, structured data, answer-ready content and trusted mentions across the web.",
      },
      {
        question: "What is the difference between SEO, AEO and GEO?",
        answer:
          "SEO helps your pages rank in search results. AEO, or answer engine optimization, structures content so it can be quoted as a direct answer. GEO, or generative engine optimization, builds the entity and citation signals that help AI systems understand who you are and include you in generated answers. We combine all three.",
      },
      {
        question: "How do I get recommended by ChatGPT?",
        answer:
          "Nobody can guarantee a recommendation, but you can improve your chances. Make your site clear and crawlable, state what you offer in plain language, use structured data, publish helpful answers to buyer questions and earn mentions on trusted sites. We build and track all of this as part of our AI SEO services.",
      },
      {
        question: "How do you track AI search visibility?",
        answer:
          "We test a set of buyer questions across ChatGPT, Gemini, Perplexity and Google AI Overviews, and record whether your brand is mentioned or cited and which sources and competitors appear. We repeat the tests each month and report on changes, alongside your organic traffic and leads.",
      },
      {
        question: "How much do AI SEO services cost?",
        answer:
          "Our AI SEO plans start from $299 per month, with larger plans for competitive markets and bigger scope. The final cost depends on your industry, competition and goals. We recommend a plan after your free audit.",
      },
      {
        question: "How long does AI SEO take to show results?",
        answer:
          "Most brands see early improvements in 2-3 months and stronger visibility between 4 and 6 months. AI answers change often, so results vary, and no honest agency can promise a specific mention or date.",
      },
      {
        question: "Do I still need regular SEO?",
        answer:
          "Yes. Strong rankings, fast pages and helpful content are the base that AI visibility builds on. We combine both, so you are not choosing between Google and AI.",
      },
      {
        question: "Do you offer AI SEO services in India?",
        answer:
          "Yes. We work with Indian businesses as well as brands targeting customers in the US, UK and other global markets.",
      },
    ],
  },

  // Section 18: Proven Frameworks and Industry Insights
  resources: {
    eyebrow: "Industry Insights",
    title: "Proven Frameworks and Industry Insights",
    description:
      "Practical guides from our team on AI search, GEO and entity optimization.",
    articles: [
      {
        title: "GEO vs SEO vs AEO: What Is the Difference?",
        category: "AI Search Guide",
        readTime: "6 min read",
        excerpt: "A simple guide to the three approaches.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "How to Get Your Brand Mentioned by ChatGPT",
        category: "ChatGPT SEO",
        readTime: "8 min read",
        excerpt: "A practical framework.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Entity SEO and Schema Markup for AI Search",
        category: "Entity Optimization",
        readTime: "7 min read",
        excerpt: "Help machines understand your brand.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
    ],
  },

  // Section 19: Final CTA
  finalCta: {
    eyebrow: "PREDICTABLE DIGITAL REVENUE",
    headline: "Stop Guessing. Start Scaling with Predictable Digital Revenue.",
    subheadline:
      "Get a free AI visibility audit and a clear 90-day plan to get your brand cited where your buyers are asking.",
    primaryCtaText: "Request Your Free Audit",
    primaryCtaHref: "/free-website-audit-services/",
    secondaryCtaText: "Book a Free Consultation",
    secondaryCtaHref: "/contact/",
    stats: [
      { value: "500+", label: "Projects" },
      { value: "4.9/5", label: "Client rating" },
      { value: "$45M+", label: "Revenue generated" },
      { value: "98%", label: "Client retention" },
    ],
  },
};
