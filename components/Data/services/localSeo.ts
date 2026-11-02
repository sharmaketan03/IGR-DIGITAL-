import {
  MapPin,
  TrendingUp,
  Search,
  Target,
  BarChart3,
  ShieldCheck,
  PhoneCall,
  CheckCircle2,
  Zap,
  Globe2,
  Link2,
} from "lucide-react";
import { siteContent } from "@/components/Data/homeData";
import type { ServicePageData } from "@/components/Data/servicePageData";

export const localSeoData: ServicePageData = {
  hero: {
    eyebrow: "Local SEO solution",
    headline: "Local SEO Services for Service and Multi-Location Businesses",
    paragraph:
      "When someone nearby searches for what you offer, you want to be the business they see first. IGR Digital helps you show up in Google Maps and local search by improving your Google Business Profile, local listings, reviews and location pages, so more nearby customers call, visit and book.",
    inputPlaceholder: "Enter your business name or website",
    ctaLabel: "Get a Free Local SEO Audit",
    circles: [
      {
        id: "call-lift",
        value: 185,
        suffix: "%",
        label: "LOCAL PHONE CALLS LIFT",
        sub: "Via Google Business Profile",
        backText: "Driving direct inquiries from high-intent local customers.",
        className: "circle-blue",
      },
      {
        id: "map-pack",
        value: 94,
        suffix: "%",
        label: "MAPS 3-PACK RANKINGS",
        sub: "Primary service areas",
        backText: "Securing top-3 map positions across your local service radius.",
        className: "circle-violet",
      },
      {
        id: "locations",
        value: 350,
        suffix: "+",
        label: "LOCATIONS OPTIMIZED",
        backText: "From single-location practices to multi-city franchise brands.",
        className: "circle-navy",
      },
    ],
    testimonial: {
      quote:
        "When someone nearby searches for what you offer, you want to be the business they see first. IGR Digital made that happen for our locations.",
      reviewerInitial: "L",
      reviewerName: "Verified Local Client",
      ratings: [
        { label: "Rated 4.9/5 by local businesses" },
        { label: "Google Maps 3-Pack Growth" },
      ],
    },
  },

  awards: siteContent.awardsContent,
  trustedBrands: siteContent?.tustedBrands,
  agencyDifference: siteContent.whyChooseUs,

  comparisonSection: {
    eyebrow: "LOCAL SEO COMPARISON",
    title: "Our Hyper-Local Approach",
    highlightedTitle: "vs Generic Marketing Agencies",
    description: "Local search rewards local detail. Here is how our approach differs.",
    columns: {
      igr: "IGR Digital",
      inHouse: "Generic Agency",
      agency: "DIY",
    },
    rows: [
      {
        feature: "Google Business Profile optimization",
        description: "Full, ongoing profile tuning",
        igr: "Full, ongoing optimization",
        inHouse: "Basic setup",
        agency: "Basic",
      },
      {
        feature: "Geo-grid ranking tracking",
        description: "Block-by-block local rank tracking",
        igr: "Yes",
        inHouse: "No",
        agency: "No",
      },
      {
        feature: "Citation and NAP cleanup",
        description: "Harmonizing across web directories",
        igr: "Cleanup and sync",
        inHouse: "One-time or none",
        agency: "Manual",
      },
      {
        feature: "Review generation process",
        description: "Systematic reviews from happy customers",
        igr: "Yes",
        inHouse: "Rarely",
        agency: "Ad hoc",
      },
      {
        feature: "Local landing pages and content",
        description: "Pages crafted for each service territory",
        igr: "Built for each area",
        inHouse: "Generic",
        agency: "Template",
      },
      {
        feature: "Call and direction tracking",
        description: "Measuring real calls and visits",
        igr: "Yes",
        inHouse: "No",
        agency: "No",
      },
    ],
  },

  caseStudies: siteContent?.caseStudies,

  // Section 6: Pricing
  pricing: {
    eyebrow: "Local SEO packages",
    title: "Transparent Local Plans Built for Inquiries and Footfall",
    description:
      "Local SEO packages depend on the number of locations, your competition and your goals. These plans are a starting point, and we tailor every proposal after your free audit.",
    plans: [
      {
        name: "Single Location",
        price: "$349",
        period: "/mo",
        description: "For one business location.",
        features: [
          "Local SEO audit",
          "Google Business Profile optimization",
          "Citation cleanup and sync",
          "Review process setup",
          "Monthly reporting",
        ],
        ctaText: "Get a Local Plan",
        ctaHref: "/free-website-audit-services/",
      },
      {
        name: "Multi-City Growth",
        price: "$699",
        period: "/mo",
        popular: true,
        description: "For businesses growing across cities.",
        features: [
          "Everything in Single Location",
          "Multiple Google Business Profiles",
          "Local landing pages",
          "Local content and posts",
          "Local link building",
          "Bi-weekly calls",
        ],
        ctaText: "Get a Growth Plan",
        ctaHref: "/free-website-audit-services/",
      },
      {
        name: "Custom",
        price: "Let's talk",
        period: "",
        description: "For multi-location brands and franchises.",
        features: [
          "Dedicated local SEO team",
          "Location-level reporting",
          "Enterprise listing management",
          "Custom strategy",
        ],
        ctaText: "Talk to Us",
        ctaHref: "/contact/",
      },
    ],
  },

  // Section 2: Local SEO Solution (Struggles vs Solutions)
  whyChooseUs: {
    eyebrow: "Local SEO solution",
    title: "We Focus on Real Phone Calls, Store Directions and Booked Appointments",
    description:
      "Ranking in Google's local results is only useful when it brings customers through the door. We track the actions that matter to your business, not just map positions.",
    benefits: [
      {
        icon: Target,
        title: "Struggling with Not Ranking in Your Area",
        description:
          "Your competitors appear in the map results while you are hard to find. We deploy Google Business Profile optimization: a complete, accurate profile built to win local clicks.",
      },
      {
        icon: ShieldCheck,
        title: "Wasted Budget on Fragmented Tactics",
        description:
          "Listings, reviews and ads run separately with no clear plan. We deliver NAP consistency and citation cleanup so details match everywhere you are listed.",
      },
      {
        icon: MapPin,
        title: "Technical Roadblocks and Broken Listings",
        description:
          "Wrong details and duplicate profiles confuse customers and search engines. We engineer geo-targeted local pages that match how nearby customers search.",
      },
      {
        icon: PhoneCall,
        title: "Lack of Clear Communication and Accountability",
        description:
          "Reports show activity but not calls or visits. We provide direct call and booking tracking tied to calls, direction requests and enquiries.",
      },
    ],
  },

  // Section 10: Comparison Table
  comparisonTable: {
    eyebrow: "OUR HYPER-LOCAL APPROACH",
    title: "Our Hyper-Local Approach vs Generic Marketing Agencies",
    description: "Local search rewards local detail. Here is how our approach differs.",
    usLabel: "IGR Digital",
    competitorsLabel: "Generic Marketing Agency",
    inHouseLabel: "DIY In-House",
    rows: [
      {
        feature: "Google Business Profile optimization",
        us: "Full, ongoing optimization",
        competitors: "Basic setup",
        inHouse: "Manual",
      },
      {
        feature: "Geo-grid ranking tracking",
        us: "Yes",
        competitors: "No",
        inHouse: "No",
      },
      {
        feature: "Citation and NAP cleanup",
        us: "Cleanup and sync",
        competitors: "One-time or none",
        inHouse: "Variable",
      },
      {
        feature: "Review generation process",
        us: "Yes",
        competitors: "Rarely",
        inHouse: "None",
      },
      {
        feature: "Local landing pages and content",
        us: "Built for each area",
        competitors: "Generic",
        inHouse: "Standard",
      },
      {
        feature: "Call and direction tracking",
        us: "Yes",
        competitors: "No",
        inHouse: "Basic",
      },
    ],
  },

  // Section 3: Process (8 Steps from user doc)
  process: {
    eyebrow: "STEP-BY-STEP PROCESS",
    title: "Our Step-by-Step Process as the",
    highlightText: "Best SEO Agency for Small Businesses",
    description:
      "Small and growing businesses need a clear plan they can follow. We work through the same eight steps for every location, so nothing is missed.",
    steps: [
      {
        number: "01",
        title: "Optimizing Your Website",
        label: "Step 01",
        description:
          "Fix titles, headings, location pages, speed and mobile experience so your site supports your local rankings.",
        icon: Search,
        details: ["Titles & headings", "Location pages", "Speed & mobile experience"],
      },
      {
        number: "02",
        title: "Citation Management",
        label: "Step 02",
        description:
          "Build and clean up listings so your business name, address and phone number match across the web.",
        icon: ShieldCheck,
        details: ["NAP consistency", "Directory cleanup", "Duplicate suppression"],
      },
      {
        number: "03",
        title: "FAQ and Blog Optimization",
        label: "Step 03",
        description:
          "Add local questions and helpful content that answers what nearby customers ask.",
        icon: Target,
        details: ["Local FAQ schema", "Near-me intent answers", "Hyper-local articles"],
      },
      {
        number: "04",
        title: "Reviews and Reputation Management",
        label: "Step 04",
        description:
          "Make it easy for happy customers to leave honest reviews, and reply to every review professionally.",
        icon: CheckCircle2,
        details: ["Review request workflows", "Professional responses", "Policy-friendly guidance"],
      },
      {
        number: "05",
        title: "Local Search Ads",
        label: "Step 05",
        description:
          "Support organic results with local search ads where they make sense for your budget and goals.",
        icon: Zap,
        details: ["Google Local Services Ads", "Radius geo-targeting", "High-intent call ads"],
      },
      {
        number: "06",
        title: "Tracking Tools Setup and Optimization",
        label: "Step 06",
        description:
          "Set up call tracking, direction tracking and conversion goals so results are measurable.",
        icon: BarChart3,
        details: ["Call tracking setup", "Direction request logging", "Conversion goal measurement"],
      },
      {
        number: "07",
        title: "Press Release and Event Posting",
        label: "Step 07",
        description:
          "Share news, offers and events through trusted local channels and your Google Business Profile.",
        icon: Globe2,
        details: ["Local media distribution", "GBP event posts", "Regional community buzz"],
      },
      {
        number: "08",
        title: "High-Quality Backlinks",
        label: "Step 08",
        description:
          "Earn relevant local and industry links that strengthen your authority.",
        icon: Link2,
        details: ["Local chamber & community links", "Industry editorial outreach", "White-hat acquisition"],
      },
    ],
    ctaText: "Ready to dominate your city's local search?",
    ctaButtonText: "Claim Your Free Local Audit",
    ctaHref: "/free-website-audit-services/",
  },

  // Section 7: Long-Form Content With Side Table of Contents
  serviceContent: {
    eyebrow: "LOCAL SEO GUIDE",
    title: "Local SEO Engineered to Capture Customers Ready to Buy Right Now",
    intro:
      "People who search 'near me' are usually ready to act. Our local SEO services put your business in front of them with an accurate profile, strong reviews and pages built for their area, so they choose you.",
    content: [
      {
        id: "what-is",
        heading: "What Is Local SEO?",
        paragraphs: [
          "Local SEO is the process of helping your business appear in Google Search and Google Maps when people look for products or services in your area. It covers your Google Business Profile, local listings, reviews, location pages and the signals that tell Google where you operate.",
          "Unlike regular SEO, local SEO focuses on nearby customers and on actions such as calls, direction requests and bookings. A local SEO agency works on both your website and your presence across maps and directories.",
          "Done well, local SEO brings steady, high-intent customers without paying for every click.",
        ],
      },
      {
        id: "deliver",
        heading: "Local SEO: What We Deliver",
        paragraphs: [
          "Google Business Profile Optimization: Our Google Business Profile optimization service covers categories, services, descriptions, photos, posts, products and Q&A, so your profile is complete and ready to convert.",
          "Local Citations and NAP Consistency: We build and clean listings across key directories, so your name, address and phone number match everywhere.",
          "Review Generation and Management: We help you earn more genuine reviews and reply to every one, which builds trust and supports local rankings. We follow Google's review policies at all times.",
          "Local Landing Pages and Content: Location and service pages that match how nearby customers search, with clear details, helpful content and strong calls to action. These Google Maps SEO services work best alongside a fast, mobile-friendly website.",
        ],
      },
      {
        id: "our-process",
        heading: "Our Local SEO Process",
        paragraphs: [
          "Audit and Research: We review your profile, listings, reviews, website and local competitors to find the biggest gaps.",
          "Strategy and Roadmap: You get a clear plan with priorities for each location, timelines and the actions we will track.",
          "Implementation: Our team updates your profile, fixes listings, improves pages and sets up review and tracking systems.",
          "Reporting and Optimization: We report on rankings, calls, direction requests and enquiries, then refine the plan every month.",
        ],
      },
      {
        id: "who-needs",
        heading: "Who Needs Local SEO?",
        paragraphs: [
          "Clinics and Healthcare Practices: Patients search close to home and compare reviews before they book. Our local SEO for clinics focuses on accurate listings, trust-building content and careful wording of medical claims. See our healthcare marketing services.",
          "Real Estate and Home Service Businesses: Agents, brokers and home service providers win work by being visible in the areas they serve. Our local SEO for real estate agents and local SEO for service businesses builds area pages, reviews and map visibility. See our real estate marketing services.",
          "Multi-Location Brands: Brands with several branches need consistent profiles, location pages and reporting for every site. Our multi-location SEO services keep every location accurate and visible.",
          "Based in India or serving customers worldwide? Our local SEO services in India support businesses in cities across the country and in international markets.",
        ],
      },
      {
        id: "pricing",
        heading: "Local SEO Pricing and Packages",
        paragraphs: [
          "Every business has a different number of locations, competition level and growth goal, so we tailor each plan after reviewing your profile and website. Request a free audit for a clear quote. See the plans above for what each package includes.",
        ],
        buttonText: "Get a Custom Quote",
        buttonHref: "/contact/",
      },
    ],
    sidebarTitle: "Table of Contents",
    sidebarDescription:
      "Quickly jump to any section of our Local SEO guide.",
    sidebarGroups: [
      {
        title: "On This Page",
        links: [
          { label: "1. What Is Local SEO?", href: "#what-is" },
          { label: "2. Local SEO: What We Deliver", href: "#deliver" },
          { label: "3. Our Local SEO Process", href: "#our-process" },
          { label: "4. Who Needs Local SEO?", href: "#who-needs" },
          { label: "5. Local SEO Pricing and Packages", href: "#pricing" },
          { label: "6. Local SEO Results and Case Studies", href: "#case-studies" },
          { label: "7. Frequently Asked Questions About Local SEO", href: "#faq" },
        ],
      },
      {
        title: "Explore Core SEO Services",
        links: [
          { label: "SEO Services", href: "/services/seo/" },
          { label: "Healthcare Marketing", href: "/industries/healthcare/" },
          { label: "Real Estate Marketing", href: "/industries/" },
          { label: "Google Ads Management", href: "/services/ppc/google-ads/" },
          { label: "Free Local SEO Audit", href: "/free-website-audit-services/" },
        ],
      },
    ],
  },

  // Section 11: Local Dominance Built by City Ranking Specialists
  team: {
    eyebrow: "CITY RANKING SPECIALISTS",
    title: "Local Dominance Built by",
    highlightText: "City Ranking Specialists",
    description:
      "Our local SEO team knows how local results are decided and how to build visibility street by street.",
    cards: [
      {
        eyebrow: "Google Business Profile",
        title: "Google Business Profile Mastery",
        description:
          "Every field, category and post optimized to win local clicks.",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80&fm=webp",
        className: "lg:col-span-5 lg:row-span-2 min-h-[560px]",
      },
      {
        eyebrow: "Lead Telemetry",
        title: "Tracking Every Phone Call and Visit",
        description:
          "Calls, direction requests and bookings tracked, so you see real results.",
        image: "https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-3 min-h-[270px]",
      },
      {
        eyebrow: "Geo-Grid Intelligence",
        title: "Geo-Radius Ranking Insight",
        description:
          "See how you rank across the area you serve and where to improve next.",
        image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-4 min-h-[270px]",
      },
      {
        eyebrow: "Google Ads Synergy",
        title: "Paid and Organic Working Together",
        description:
          "Pair high-intent local map SEO with Google Ads management for total local dominance.",
        image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-4 min-h-[270px]",
      },
      {
        eyebrow: "Reputation Strategy",
        title: "Automated Review Generation",
        description:
          "Simple, policy-friendly processes to earn reviews from happy customers.",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80&fm=webp",
        className: "lg:col-span-3 min-h-[270px]",
      },
    ],
    footerTitle: "Want paid and organic working together? Learn about our Google Ads management.",
    footerDescription:
      "Our team supports brands across time zones, so your SEO keeps moving every day of the week.",
    ctaText: "Get a Free Local Audit",
    ctaHref: "/free-website-audit-services/",
  },

  // Section 12: Frequently Asked Questions About Local SEO
  faqs: {
    eyebrow: "FAQS ABOUT LOCAL SEO SERVICES",
    title: "Frequently Asked Questions About Local SEO",
    description:
      "Everything you need to know about Google Business Profile optimization, local rankings, timelines and pricing.",
    faqs: [
      {
        question: "How does local SEO work?",
        answer:
          "Local SEO works by sending Google clear signals about who you are, where you operate and how trusted you are. We optimize your Google Business Profile, keep your listings consistent, earn reviews and build location pages. Google then has the information it needs to show your business to nearby searchers.",
      },
      {
        question: "How long does local SEO take?",
        answer:
          "Most businesses see early improvements in 6-12 weeks, with stronger results over 3-6 months. Timelines depend on your competition, your starting point and the number of locations. No honest agency can promise a specific ranking or date.",
      },
      {
        question: "What is a Google Business Profile?",
        answer:
          "A Google Business Profile is a free listing that controls how your business appears in Google Search and Google Maps. It shows your name, address, hours, photos, reviews and services, and it is one of the most important parts of local SEO.",
      },
      {
        question: "How much does local SEO cost?",
        answer:
          "Our local SEO packages start from $349 per month for one location, with plans for multiple cities and custom pricing for large brands. The final cost depends on your locations, competition and goals. We recommend a plan after your free audit.",
      },
      {
        question: "What does a local SEO audit include?",
        answer:
          "A review of your Google Business Profile, listings and NAP consistency, reviews, local pages, website health and local competitors, ending with a prioritized action plan.",
      },
      {
        question: "Do you work with multi-location businesses?",
        answer:
          "Yes. We manage profiles, listings, location pages and reporting for multiple locations, so every branch stays accurate and visible.",
      },
      {
        question: "Do you offer local SEO services in India?",
        answer:
          "Yes. We work with businesses across Indian cities and with brands targeting local customers in other countries.",
      },
    ],
  },

  // Section 13: Proven Frameworks and Industry Insights
  resources: {
    eyebrow: "LOCAL SEO GUIDES",
    title: "Proven Frameworks and Industry Insights",
    description:
      "Practical guides from our team on Google Business Profile, citations, reviews and local rankings.",
    articles: [
      {
        title: "Google Business Profile Optimization: A Practical Checklist",
        category: "GBP Optimization",
        readTime: "6 min read",
        excerpt:
          "The fields, categories, and settings that matter most for ranking in Google's Local 3-Pack.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "NAP Consistency and Local Citations Explained",
        category: "Citations",
        readTime: "7 min read",
        excerpt:
          "Why matching details across directories builds search engine trust and prevents map penalties.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
      {
        title: "Multi-Location SEO: How to Scale Local Visibility",
        category: "Multi-Location",
        readTime: "8 min read",
        excerpt:
          "How to structure location pages, manage multi-store listings, and report across hundreds of branches.",
        href: "/blog/",
        image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1200&q=80&fm=webp",
      },
    ],
  },

  // Section 14 & 15: Final CTA & Footer Tagline
  finalCta: {
    eyebrow: "THE SUN NEVER SETS ON IGR DIGITAL",
    headline: "Stop Guessing. Start Scaling with Predictable Digital Revenue.",
    subheadline:
      "Get a free local audit and a clear plan to bring more nearby customers to your business.",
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
