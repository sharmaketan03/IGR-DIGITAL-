import {
  Link2,
  TrendingUp,
  Search,
  Target,
  BarChart3,
  ShieldCheck,
  Award,
  Zap,
} from "lucide-react";
import { siteContent } from "@/components/Data/homeData";
import { servicesComparison } from "@/components/Data/servicedata";
import type { ServicePageData } from "@/components/Data/servicePageData";

export const digitalPrData: ServicePageData = {
  hero: {
    eyebrow: "Digital PR Agency for SaaS, B2B and Startups",
    headline: "Digital PR Services That Earn Links, Mentions and AI Citations",
    paragraph:
      "IGR Digital is a digital PR agency that gets your brand featured in trusted news sites, industry publications and high-authority blogs. We build data-led stories journalists want to cover, so you earn editorial backlinks, brand mentions and the citations AI search tools rely on.",
    inputPlaceholder: "Enter your website domain",
    ctaLabel: "Get a Free Digital PR Audit",
    circles: [
      {
        id: "traffic-growth",
        value: 310,
        suffix: "%",
        label: "Avg. Organic Traffic Growth",
        sub: "After 12 months",
        backText: "Average traffic lift across client campaigns after 12 months.",
        className: "circle-blue",
      },
      {
        id: "dr-lift",
        value: 18,
        suffix: " DR",
        label: "Average Domain Rating Gain",
        sub: "Editorial authority",
        backText: "Authority growth from earned editorial links.",
        className: "circle-violet",
      },
      {
        id: "links-built",
        value: 100,
        suffix: "%",
        label: "White-Hat Outreach",
        sub: "Real placements",
        backText: "Every link earned through real editorial placement.",
        className: "circle-navy",
      },
    ],
    testimonial: {
      quote:
        "IGR Digital helped us earn coverage in publications we had been trying to reach for years. Our rankings and demo requests both moved within a quarter.",
      reviewerInitial: "M",
      reviewerName: "Marketing Head",
      ratings: [
        { label: "Rated 4.9/5 by growth-focused brands" },
        { label: "100% White-Hat Outreach" },
      ],
    },
  },

  awards: siteContent.awardsContent,
  trustedBrands: siteContent?.tustedBrands,
  agencyDifference: siteContent.whyChooseUs,
  comparisonSection: servicesComparison,
  caseStudies: siteContent?.caseStudies,

  // Section 5: Pricing
  pricing: {
    eyebrow: "Digital PR Pricing and Packages",
    title: "Simple, Transparent Digital PR Packages",
    description:
      "Digital PR cost depends on campaign scope, the competitiveness of your niche and how much original research is involved. We keep pricing simple and transparent, with no long lock-in contracts.",
    plans: [
      {
        name: "Starter",
        price: "$249",
        period: " / month",
        description: "Best for early-stage startups building initial press presence.",
        features: [
          "1 reactive or expert campaign",
          "Selected niche publications",
          "Basic mention tracking",
          "Monthly summary reporting",
        ],
        ctaText: "Request a Custom Quote",
        ctaHref: "/contact",
      },
      {
        name: "Growth",
        price: "$499",
        period: " / month",
        popular: true,
        description: "Best for SaaS and B2B scale-ups seeking sustained media growth.",
        features: [
          "1 data-led campaign per quarter plus reactive PR",
          "Industry and tier-2 media placements",
          "Linked and unlinked mention tracking",
          "Monthly dashboard and strategy call",
        ],
        ctaText: "Request a Custom Quote",
        ctaHref: "/contact",
      },
      {
        name: "Enterprise",
        price: "Custom",
        period: "",
        description: "Best for large brands and multi-market international campaigns.",
        features: [
          "Multiple data-led campaigns",
          "Tier-1 and national media placements",
          "Full plus AI citation tracking",
          "Custom dashboard and strategy sessions",
        ],
        ctaText: "Request a Custom Quote",
        ctaHref: "/contact",
      },
    ],
  },

  // Editorial Standards
  whyChooseUs: {
    eyebrow: "Strict Editorial Standards",
    title: "Strict Editorial Standards and 100% White-Hat Outreach",
    description:
      "We never buy links, use private blog networks or run link schemes. Every placement is earned on editorial merit, follows Google's spam policies and is reviewed for topical relevance, real traffic and brand safety.",
    benefits: [
      {
        icon: ShieldCheck,
        title: "100% White-Hat Outreach",
        description:
          "Every link earned through real editorial placement without paid link farms.",
      },
      {
        icon: Target,
        title: "SaaS, B2B and Startup Focus",
        description:
          "Data-led campaigns tailored specifically to accelerate product growth and sales pipeline.",
      },
      {
        icon: Award,
        title: "Transparent Performance Reporting",
        description:
          "Detailed tracking on links, unlinked mentions, AI citations, and keyword ranking impact.",
      },
    ],
  },

  // Section 1: Comparison Table (Digital PR vs Traditional Link Building)
  comparisonTable: {
    eyebrow: "Digital PR vs Traditional Link Building",
    title: "Digital PR vs Traditional Link Building",
    description:
      "If you are comparing options, digital PR for SEO is not the same as traditional PR or generic link outreach. Here is how our earned editorial approach compares.",
    usLabel: "IGR Digital PR",
    competitorsLabel: "Typical Link Building",
    inHouseLabel: "DIY In-House",
    rows: [
      {
        feature: "Link source",
        us: "Editorial coverage on news and industry sites",
        competitors: "Directories, guest posts, paid placements",
        inHouse: "Industry sites",
      },
      {
        feature: "Approach",
        us: "Newsworthy story and data",
        competitors: "Template outreach",
        inHouse: "Outreach",
      },
      {
        feature: "Brand mentions",
        us: "Included and tracked",
        competitors: "Rarely considered",
        inHouse: "Unmonitored",
      },
      {
        feature: "AI search impact",
        us: "Builds citations and entity trust",
        competitors: "Limited",
        inHouse: "Minimal",
      },
      {
        feature: "Risk level",
        us: "Low, white-hat only",
        competitors: "Medium to high",
        inHouse: "Low",
      },
      {
        feature: "Reporting",
        us: "Links, mentions, rankings and leads",
        competitors: "Link count only",
        inHouse: "Link count",
      },
    ],
  },

  // Section 3: Process
  process: {
    eyebrow: "Our Digital PR Process",
    title: "Our Digital PR",
    highlightText: "Process",
    description:
      "Our process is built to show progress in the first 90 days and compound results afterwards. Each phase has clear deliverables, so you always know what is happening and why.",
    steps: [
      {
        number: "01",
        title: "Backlink Audit and Competitor Gap",
        label: "Days 1 to 14",
        description:
          "We audit your current backlink profile, brand mentions and top competitors. You get a clear picture of which publications link to rivals but not to you, and where your biggest authority gaps are.",
        icon: Search,
        details: [
          "Backlink audit and profile review",
          "Competitor publication gap analysis",
          "Authority gap identification",
        ],
      },
      {
        number: "02",
        title: "Link Strategy and Target List",
        label: "Days 15 to 30",
        description:
          "We set campaign goals, choose story angles and build a prioritised target list of publications. Every angle is matched to your commercial pages, so the links we earn support the keywords that drive revenue.",
        icon: Target,
        details: [
          "Story angles and data hooks",
          "Prioritised target media list",
          "Commercial page alignment",
        ],
      },
      {
        number: "03",
        title: "Outreach and Placement",
        label: "Days 31 to 75",
        description:
          "We create assets, launch outreach and manage journalist relationships. You see live coverage as it lands, with each placement verified for relevance and authority.",
        icon: Zap,
        details: [
          "Asset creation and data studies",
          "Personalized journalist pitching",
          "Live placement verification",
        ],
      },
      {
        number: "04",
        title: "Reporting and Link Quality Review",
        label: "Days 76 to 90, then monthly",
        description:
          "We report on links earned, referring domain quality, brand mentions, ranking movement and lead impact. A link quality review ensures every placement meets our standards and the campaign is adjusted for the next cycle.",
        icon: ShieldCheck,
        details: [
          "Referring domain quality audit",
          "Brand mentions and AI citation tracking",
          "Ranking and lead impact review",
        ],
      },
    ],
    ctaText: "Find out which publications link to your competitors. Get your free digital PR audit.",
    ctaButtonText: "Get a Free Digital PR Audit",
    ctaHref: "/contact",
  },

  // Long-Form Guide & Content
  serviceContent: {
    eyebrow: "Digital PR Guide",
    title: "Digital PR Services That Earn Links, Mentions and AI Citations",
    intro:
      "Where digital PR fits in your SEO: Strong content and technical SEO give you the foundation. Digital PR adds the authority layer that lifts competitive pages from page two to page one.",
    content: [
      {
        id: "what-is",
        heading: "1. What Is Digital PR?",
        paragraphs: [
          "Digital PR is the practice of earning online press coverage, backlinks and brand mentions by giving journalists and publishers a story worth reporting. Instead of asking for a link, you create something newsworthy, such as original research, expert commentary or a timely data insight, and pitch it to the right media.",
          "For search, this matters in two ways. First, links from respected publications are a strong trust signal that helps pages rank. Second, brand mentions across credible sites help AI tools like ChatGPT, Gemini and Perplexity recognise and cite your brand when people ask questions in your category.",
          "If you are comparing options, digital PR for SEO is not the same as traditional PR. Traditional PR chases awareness. Digital PR chases coverage that also moves rankings, referral traffic and qualified leads.",
          "Where digital PR fits in your SEO: Strong content and technical SEO give you the foundation. Digital PR adds the authority layer that lifts competitive pages from page two to page one.",
        ],
      },
      {
        id: "what-we-deliver",
        heading: "2. Digital PR: What We Deliver",
        paragraphs: [
          "Our digital PR services combine research, media relationships and tracking in one campaign. Every engagement is built around your goals, whether that is rankings, pipeline or AI visibility.",
        ],
        subBlocks: [
          {
            heading: "2.1 Data-Led Campaigns and Original Research",
            paragraph:
              "Journalists cover data. We turn your first-party numbers, public datasets or fresh surveys into studies, reports and interactive pieces that earn natural links. Each idea is validated against live media demand before we build it, so we do not create content nobody wants. Deliverables include original surveys and industry benchmark reports, data visualisations and linkable assets, and trend and index pages that keep earning links over time.",
          },
          {
            heading: "2.2 Journalist and Media Outreach",
            paragraph:
              "Our team pitches your story to journalists, editors and niche bloggers who already cover your topic. We personalise every pitch, follow the editorial calendar of each outlet and never use mass-blast emails. This is the core of our digital PR link building service, delivering targeted media lists by industry and region, personalised pitching and follow-ups, and coverage across national, tech and trade publications.",
          },
          {
            heading: "2.3 Expert Commentary and Newsjacking",
            paragraph:
              "When a story breaks in your space, speed wins. We position your founders and specialists as expert sources, responding to journalist requests and reactive news opportunities. This builds both backlinks and the personal authority that search engines and AI tools reward, featuring reactive commentary on trending topics, founder and expert positioning, and quote and byline placements.",
          },
          {
            heading: "2.4 Brand Mention and Citation Tracking",
            paragraph:
              "Not every win comes with a link. We track linked and unlinked brand mentions, then convert eligible mentions into links where possible. We also monitor where your brand appears in AI-generated answers, so you can see how digital PR supports AI search visibility. Deliverables include linked and unlinked mention monitoring, AI citation and share-of-voice tracking, and competitor mention benchmarking.",
          },
        ],
      },
      {
        id: "process",
        heading: "3. Our Digital PR Process",
        paragraphs: [
          "Our process is built to show progress in the first 90 days and compound results afterwards. Each phase has clear deliverables, so you always know what is happening and why.",
        ],
        subBlocks: [
          {
            heading: "3.1 Backlink Audit and Competitor Gap (Days 1 to 14)",
            paragraph:
              "We audit your current backlink profile, brand mentions and top competitors. You get a clear picture of which publications link to rivals but not to you, and where your biggest authority gaps are.",
          },
          {
            heading: "3.2 Link Strategy and Target List (Days 15 to 30)",
            paragraph:
              "We set campaign goals, choose story angles and build a prioritised target list of publications. Every angle is matched to your commercial pages, so the links we earn support the keywords that drive revenue.",
          },
          {
            heading: "3.3 Outreach and Placement (Days 31 to 75)",
            paragraph:
              "We create assets, launch outreach and manage journalist relationships. You see live coverage as it lands, with each placement verified for relevance and authority.",
          },
          {
            heading: "3.4 Reporting and Link Quality Review (Days 76 to 90, then monthly)",
            paragraph:
              "We report on links earned, referring domain quality, brand mentions, ranking movement and lead impact. A link quality review ensures every placement meets our standards and the campaign is adjusted for the next cycle.",
          },
        ],
      },
      {
        id: "who-needs",
        heading: "4. Who Needs Digital PR?",
        paragraphs: [
          "Digital PR works best for brands that compete on trust and authority. If your category is crowded and your content is already solid, earned links and mentions are often the missing piece.",
        ],
        subBlocks: [
          {
            heading: "4.1 SaaS and B2B Brands",
            paragraph:
              "Buyers research heavily before they talk to sales. Digital PR for SaaS and digital PR for B2B puts your brand in the publications those buyers read, builds credibility for high-intent keywords and shortens the path from search to demo. As a digital PR agency for SaaS, we focus on product-led stories, integrations data and industry benchmarks.",
          },
          {
            heading: "4.2 Startups With a Story to Tell",
            paragraph:
              "A new brand has no authority yet. Digital PR for startups helps you earn it fast through funding news, founder stories, original data and bold opinions. Even a small, well-targeted campaign can place you next to established competitors in search and in the press.",
          },
          {
            heading: "4.3 Brands Building AI Search Visibility",
            paragraph:
              "AI search tools pull answers from sources they trust. Digital PR for AI search visibility earns the third-party mentions and citations that make your brand more likely to appear in those answers. If you want to be recommended, not just ranked, off-site authority is essential.",
          },
        ],
      },
      {
        id: "pricing",
        heading: "5. Digital PR Pricing and Packages",
        paragraphs: [
          "Digital PR cost depends on campaign scope, the competitiveness of your niche and how much original research is involved. We keep pricing simple and transparent, with no long lock-in contracts.",
          "What affects digital PR cost: Campaign type (reactive commentary is lighter than original research), industry competitiveness and media demand, target publication authority and region, and volume of links and mentions required.",
        ],
        buttonText: "Request a Custom Digital PR Quote",
        buttonHref: "/contact",
      },
    ],
    sidebarTitle: "Table of Contents",
    sidebarDescription:
      "Quickly jump to any section of our Digital PR Services guide.",
    sidebarGroups: [
      {
        title: "On This Page",
        links: [
          { label: "1. What Is Digital PR?", href: "#what-is" },
          { label: "2. Digital PR: What We Deliver", href: "#what-we-deliver" },
          { label: "3. Our Digital PR Process", href: "#process" },
          { label: "4. Who Needs Digital PR?", href: "#who-needs" },
          { label: "5. Digital PR Pricing and Packages", href: "#pricing" },
          { label: "6. Digital PR Results and Case Studies", href: "#case-studies" },
          { label: "7. Frequently Asked Questions About Digital PR", href: "#faq" },
        ],
      },
      {
        title: "Explore Core SEO Services",
        links: [
          { label: "Link Building Services", href: "/link-building-services/" },
          { label: "Guest Posting Services", href: "/guest-posting-services/" },
          { label: "Enterprise SEO Services", href: "/services/seo/enterprise-seo/" },
          { label: "Case Studies", href: "/case-studies" },
          { label: "Free Website Audit", href: "/free-website-audit-services/" },
        ],
      },
    ],
  },

  // Growth Experts / Team
  team: {
    eyebrow: "Senior Digital PR Strategists",
    title: "Digital PR Engineered by",
    highlightText: "Dedicated Media & Outreach Experts",
    description:
      "Good links and press features come from good relationships. Our senior strategists spend time building trust with journalists, editors and publishers so your brand earns authoritative coverage.",
    cards: [
      {
        eyebrow: "Senior PR Strategists",
        title: "Compounding Authority & AI Citations",
        description:
          "Each editorial placement and verified media mention cements your brand entity across search algorithms and LLM engines.",
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80&fm=webp",
        className: "lg:col-span-5 lg:row-span-2 min-h-[560px]",
      },
      {
        eyebrow: "Original Research",
        title: "Data-Led Studies & Reports",
        description:
          "We turn public datasets, original surveys and fresh industry numbers into newsworthy linkable assets.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-3 min-h-[270px]",
      },
      {
        eyebrow: "Media Outreach",
        title: "Journalist & Newsroom Pitching",
        description:
          "Direct, personalized pitching to reporters, tech columnists and editors in national and niche publications.",
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-4 min-h-[270px]",
      },
      {
        eyebrow: "Reactive PR",
        title: "Expert Commentary & Newsjacking",
        description:
          "Fast-response quotes and insights positioning your founders as authoritative industry voices.",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-4 min-h-[270px]",
      },
      {
        eyebrow: "Brand Safety",
        title: "Quality Review & Citation Tracking",
        description:
          "Every coverage placement monitored for topical relevance, real human traffic, and AI citation impact.",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-3 min-h-[270px]",
      },
    ],
    footerTitle: "Ready to Build Authority Through Digital PR?",
    footerDescription:
      "Stop guessing and start earning the coverage that moves rankings, drives leads and gets your brand cited by AI search. Tell us about your goals and we will show you the opportunities your competitors are already using.",
    ctaText: "Get My Free Digital PR Audit",
    ctaHref: "/contact",
  },

  // Section 7: FAQs
  faqs: {
    eyebrow: "FAQS ABOUT DIGITAL PR",
    title: "Frequently Asked Questions About Digital PR",
    description:
      "Everything you need to know about our digital PR campaigns, editorial outreach, pricing, and AI search visibility.",
    faqs: [
      {
        question: "What is digital PR in SEO?",
        answer:
          "Digital PR in SEO is the process of earning backlinks and brand mentions from news sites and industry publications by pitching newsworthy stories, research and expert comments. These editorial links improve your site's authority, which helps your pages rank higher and builds trust with both search engines and AI tools.",
      },
      {
        question: "How is digital PR different from link building?",
        answer:
          "Link building is a broad term that includes tactics like guest posts, directories and outreach for single links. Digital PR is a story-first approach that earns links as a result of real media coverage. The links are usually more authoritative and come with brand exposure, mentions and referral traffic.",
      },
      {
        question: "How long does a digital PR campaign take?",
        answer:
          "Most campaigns take four to eight weeks from strategy to first coverage, and our 90-day plan shows measurable progress. Ranking impact usually builds over three to six months as search engines process new links. Evergreen data assets can keep earning links for years.",
      },
      {
        question: "Does digital PR help AI search visibility?",
        answer:
          "Yes. AI search tools reference trusted third-party sources when generating answers. Coverage and mentions on credible sites increase the chance your brand is recognised and cited. Digital PR does not guarantee a citation, but it strengthens the signals AI systems use.",
      },
      {
        question: "How much does digital PR cost?",
        answer:
          "Digital PR cost depends on campaign type, niche and target publications. Our plans start from $249 per month, with custom pricing for larger, research-heavy or multi-market campaigns. We share a clear scope and quote after a free audit.",
      },
      {
        question: "Do you offer digital PR services in India?",
        answer:
          "Yes. IGR Digital provides digital PR services in India for local brands, SaaS companies and startups, and runs campaigns for global audiences. We understand both regional and international media landscapes.",
      },
    ],
  },

  // Related Resources (Blog Cards)
  resources: {
    eyebrow: "RELATED RESOURCES",
    title: "Proven Frameworks and Industry Insights",
    description:
      "Practical playbooks from our team on digital PR, link building, and AI search visibility.",
    articles: [
      {
        title: "Digital PR vs Link Building: What Drives More Rankings?",
        category: "Digital PR",
        readTime: "6 min read",
        excerpt:
          "Learn when to use each approach to earn high-tier authority and build lasting search rankings.",
        href: "/blog",
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "How to Get Cited by AI Search Engines",
        category: "AI SEO",
        readTime: "7 min read",
        excerpt:
          "Practical steps to earn brand mentions, citations, and authority in ChatGPT, Perplexity, and Gemini answers.",
        href: "/blog",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Digital PR for SaaS: A Practical Playbook",
        category: "SaaS Growth",
        readTime: "8 min read",
        excerpt:
          "Story angles, product-led studies, and integration data reports that journalists actually cover.",
        href: "/blog",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
    ],
  },

  // Final CTA Banner
  finalCta: {
    eyebrow: "DIGITAL PR AGENCY FOR SAAS, B2B AND STARTUPS",
    headline: "Stop Guessing, Start Scaling With Digital PR",
    subheadline:
      "Work with a digital PR agency that earns authority, not just links.",
    primaryCtaText: "Book a Free Strategy Call",
    primaryCtaHref: "/contact",
    secondaryCtaText: "Get a Free Digital PR Audit",
    secondaryCtaHref: "/contact",
    stats: [
      { value: "500+", label: "Links and mentions earned" },
      { value: "4.9/5", label: "Client satisfaction" },
      { value: "$45M+", label: "Revenue influenced" },
      { value: "98%", label: "Client retention" },
    ],
  },
};
