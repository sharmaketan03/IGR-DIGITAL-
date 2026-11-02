import { ECOMMERCE_SEO_PAGE_CONTENT } from "@/content/ecommerce-seo";
import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceDataBySlug, servicesRegistry } from "@/components/Data/services";
import { getServiceUrl } from "@/components/Data/serviceRoutes";
import { generateServicePageSchema } from "@/lib/schema";
import { getPageConfig } from "@/content/pages";
import { buildUrl } from "@/lib/site-config";
import ServiceDynamicPageClient from "./ServiceDynamicPageClient";

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Pre-render all service slugs for static rendering and instant CDN serving
export async function generateStaticParams() {
  const serviceSlugs = [
    "digital-marketing",
    "ecommerce-seo",
    "shopify-seo",
    "wordpress-seo",
    "webflow-seo",
    "link-building",
    "guest-posting",
    "digital-pr",
    "custom-seo",
    "enterprise-seo",
    "on-page-seo",
    "local-seo",
    "technical-audit",
    "consultancy",
    "free-audit",
    "ai-seo",
    "aeo",
    "ppc",
    "google-ads",
    "meta-ads",
    "linkedin-ads",
    "content-marketing",
    "social-media",
    "ecommerce-marketing",
    "b2b-marketing",
    "performance-marketing",
    ...Object.keys(servicesRegistry),
  ];

  const uniqueSlugs = Array.from(new Set(serviceSlugs));
  return uniqueSlugs.map((slug) => ({ slug }));
}

// Generate Google Search Console & SEO-compliant dynamic metadata
export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const data = getServiceDataBySlug(slug);

  if (slug === "ai-seo" || slug === "ai-search") {
    const title = "AI SEO Services | GEO & ChatGPT Visibility | IGR Digital";
    const description =
      "AI SEO services to get your brand cited in ChatGPT, Google AI Overviews and Perplexity. GEO, AEO and entity optimization. Free AI visibility audit.";
    const canonicalUrl = buildUrl(getServiceUrl(slug));

    return {
      title,
      description,
      keywords: [
        "AI SEO services",
        "generative engine optimization services",
        "GEO services",
        "LLM SEO agency",
        "AI search optimization services",
        "ChatGPT optimization services",
        "GEO agency",
        "GEO agency India",
        "generative engine optimization company in India",
        "AI SEO agency India",
        "AI search visibility audit",
        "AI search optimization for SaaS",
        "AI SEO for startups",
        "LLM SEO consultant",
        "GEO services for SaaS",
        "generative engine optimization consultant",
        "ChatGPT SEO services",
        "how to get recommended by ChatGPT",
        "get cited in AI Overviews",
        "AI SEO pricing India",
        "GEO pricing India",
        "AI SEO agency",
        "generative engine optimization",
        "AI search optimization agency",
        "AI SEO company",
        "GEO optimization agency",
      ],
      alternates: {
        canonical: canonicalUrl,
      },
      authors: [{ name: "IGR Digital", url: "https://igrdigital.com/" }],
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "IGR Digital",
        type: "website",
        locale: "en_US",
        images: [
          {
            url: "https://igrdigital.com/banner.png",
            width: 1200,
            height: 630,
            alt: title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://igrdigital.com/banner.png"],
      },
    };
  }

  if (slug === "linkedin-ads") {
    const title = "LinkedIn Ads Agency for B2B Lead Gen | IGR Digital";
    const description =
      "LinkedIn ads agency for B2B SaaS and startups: targeting, lead gen forms and ABM campaigns. Get qualified leads. Free LinkedIn ads audit.";
    const canonicalUrl = buildUrl(getServiceUrl(slug));

    return {
      title,
      description,
      keywords: [
        "LinkedIn ads agency",
        "LinkedIn ads management services",
        "B2B LinkedIn advertising",
        "LinkedIn ads agency for B2B SaaS",
        "LinkedIn ads management for startups",
        "B2B LinkedIn lead gen ads",
        "LinkedIn ads audit",
        "LinkedIn ads agency India",
        "LinkedIn ads cost India",
        "LinkedIn lead generation agency",
        "LinkedIn advertising agency",
        "LinkedIn ads management",
        "LinkedIn ads agency for SaaS",
      ],
      alternates: {
        canonical: canonicalUrl,
      },
      authors: [{ name: "IGR Digital", url: "https://igrdigital.com/" }],
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "IGR Digital",
        type: "website",
        locale: "en_US",
        images: [
          {
            url: "https://igrdigital.com/banner.png",
            width: 1200,
            height: 630,
            alt: title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://igrdigital.com/banner.png"],
      },
    };
  }

  if (slug === "meta-ads") {
    const title = "Meta Ads Agency | Facebook & Instagram | IGR Digital";
    const description =
      "Meta ads agency for ecommerce and small business: Facebook and Instagram campaigns, creative testing and tracking. Scale profitably. Free ad audit.";
    const canonicalUrl = buildUrl(getServiceUrl(slug));

    return {
      title,
      description,
      keywords: [
        "Meta ads agency",
        "Facebook ads management services",
        "Instagram ads agency",
        "Meta ads agency for ecommerce",
        "Facebook ads for Shopify",
        "Meta ads audit",
        "hire Meta ads expert",
        "Facebook ads agency for small business",
        "Meta ads agency India",
        "Instagram ads agency India",
        "Facebook ads for lead generation",
        "Meta ads management pricing",
        "Facebook ads agency",
        "social media advertising agency",
        "Facebook ads agency India",
      ],
      alternates: {
        canonical: canonicalUrl,
      },
      authors: [{ name: "IGR Digital", url: "https://igrdigital.com/" }],
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "IGR Digital",
        type: "website",
        locale: "en_US",
        images: [
          {
            url: "https://igrdigital.com/banner.png",
            width: 1200,
            height: 630,
            alt: title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://igrdigital.com/banner.png"],
      },
    };
  }

  if (slug === "google-ads") {
    const title = "Google Ads Agency | PPC Management | IGR Digital";
    const description =
      "Google Ads agency for SaaS, B2B and ecommerce: search, shopping and performance campaigns. Lower CPA, track real leads. Free account audit.";
    const canonicalUrl = buildUrl(getServiceUrl(slug));

    return {
      title,
      description,
      keywords: [
        "Google Ads agency",
        "Google Ads management services",
        "Google Ads management company",
        "Google Ads agency for SaaS",
        "Google Ads for B2B",
        "Google Ads for Shopify stores",
        "hire Google Ads expert",
        "Google Ads audit service",
        "Google Ads management for small business",
        "Google Ads agency India",
        "Google Ads management pricing India",
        "Google Ads agency for lead generation",
        "Google Ads management",
        "Google AdWords agency",
        "Google Ads management company India",
        "best Google Ads agency",
      ],
      alternates: {
        canonical: canonicalUrl,
      },
      authors: [{ name: "IGR Digital", url: "https://igrdigital.com/" }],
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "IGR Digital",
        type: "website",
        locale: "en_US",
        images: [
          {
            url: "https://igrdigital.com/banner.png",
            width: 1200,
            height: 630,
            alt: title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://igrdigital.com/banner.png"],
      },
    };
  }

  if (slug === "ppc" || slug === "ppc-advertising") {
    const title = "PPC Management Services & Agency | IGR Digital";
    const description =
      "PPC management services for startups and growing brands across Google, Meta and LinkedIn. Lower cost per lead with clear reporting. Free ad audit.";
    const canonicalUrl = buildUrl(getServiceUrl(slug));

    return {
      title,
      description,
      keywords: [
        "PPC management services",
        "PPC advertising services",
        "PPC management company",
        "PPC management for startups",
        "PPC audit service",
        "PPC agency for SaaS",
        "PPC for small business",
        "PPC management with monthly reporting",
        "PPC services India",
        "PPC management pricing India",
        "PPC agency",
        "pay per click management services",
        "PPC company India",
        "best PPC agency",
      ],
      alternates: {
        canonical: canonicalUrl,
      },
      authors: [{ name: "IGR Digital", url: "https://igrdigital.com/" }],
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "IGR Digital",
        type: "website",
        locale: "en_US",
        images: [
          {
            url: "https://igrdigital.com/banner.png",
            width: 1200,
            height: 630,
            alt: "PPC campaign dashboard showing leads, cost per lead and return on ad spend",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://igrdigital.com/banner.png"],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
    };
  }

  if (slug === "ecommerce-seo") {
    const title = "Ecommerce SEO Services for Online Stores | IGR Digital";
    const description =
      "Grow organic sales with ecommerce SEO services: category and product page optimization, technical fixes and content. Request a free store audit.";
    const canonicalUrl = buildUrl(getServiceUrl(slug));

    return {
      title,
      description,
      keywords: [
        "ecommerce SEO services",
        "ecommerce SEO company",
        "ecommerce SEO packages",
        "ecommerce SEO audit",
        "ecommerce SEO consultant",
        "ecommerce category page SEO",
        "ecommerce SEO for small business",
        "product page SEO service",
        "ecommerce SEO services India",
        "ecommerce SEO pricing",
        "ecommerce SEO for D2C brands",
        "ecommerce SEO agency",
        "ecommerce SEO agency India",
        "best ecommerce SEO company",
      ],
      alternates: {
        canonical: canonicalUrl,
      },
      authors: [{ name: "IGR Digital", url: "https://igrdigital.com/" }],
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "IGR Digital",
        type: "website",
        locale: "en_US",
        images: [
          {
            url: "https://igrdigital.com/banner.png",
            width: 1200,
            height: 630,
            alt: "Ecommerce SEO dashboard showing organic traffic and revenue growth",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://igrdigital.com/banner.png"],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
    };
  }

  if (slug === "shopify-seo") {
    const title = "Shopify SEO Agency | Rank & Sell More | IGR Digital";
    const description =
      "Shopify SEO services for collection pages, product pages, speed and structured data. Get more organic traffic and orders. Free Shopify SEO audit.";
    const canonicalUrl = buildUrl(getServiceUrl(slug));

    return {
      title,
      description,
      keywords: [
        "Shopify SEO agency",
        "Shopify SEO services",
        "Shopify SEO expert",
        "Shopify SEO audit",
        "Shopify SEO consultant",
        "hire Shopify SEO expert",
        "Shopify technical SEO audit",
        "Shopify SEO for small stores",
        "Shopify collection page SEO",
        "Shopify SEO agency India",
        "Shopify SEO pricing",
        "Shopify SEO",
        "Shopify SEO company",
        "best Shopify SEO agency",
        "Shopify SEO experts India",
      ],
      alternates: {
        canonical: canonicalUrl,
      },
      authors: [{ name: "IGR Digital", url: "https://igrdigital.com/" }],
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "IGR Digital",
        type: "website",
        locale: "en_US",
        images: [
          {
            url: "https://igrdigital.com/banner.png",
            width: 1200,
            height: 630,
            alt: "Shopify SEO dashboard showing organic traffic and sales growth",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://igrdigital.com/banner.png"],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
    };
  }

  if (slug === "wordpress-seo") {
    const title = "WordPress SEO Services & Agency | IGR Digital";
    const description =
      "WordPress SEO services covering technical fixes, speed optimization, on-page and content. Fix indexing and grow organic traffic. Get a free audit.";
    const canonicalUrl = buildUrl(getServiceUrl(slug));

    return {
      title,
      description,
      keywords: [
        "WordPress SEO services",
        "WordPress SEO agency",
        "WordPress SEO company",
        "WordPress SEO audit",
        "WordPress SEO consultant",
        "WordPress speed optimization services",
        "WordPress technical SEO services",
        "hire WordPress SEO expert",
        "WordPress migration SEO",
        "WordPress SEO services India",
        "WordPress SEO pricing",
        "WordPress SEO",
        "WordPress SEO expert",
        "best WordPress SEO services",
        "WordPress SEO company India",
      ],
      alternates: {
        canonical: canonicalUrl,
      },
      authors: [{ name: "IGR Digital", url: "https://igrdigital.com/" }],
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "IGR Digital",
        type: "website",
        locale: "en_US",
        images: [
          {
            url: "https://igrdigital.com/banner.png",
            width: 1200,
            height: 630,
            alt: "WordPress SEO dashboard showing organic traffic and speed improvements",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://igrdigital.com/banner.png"],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
    };
  }

  if (slug === "link-building") {
    const title = "Link Building Services | White Hat Links | IGR Digital";
    const description =
      "White hat link building services for SaaS, B2B and startups. Earn relevant, high-quality backlinks that grow authority. Get a custom link plan.";
    const canonicalUrl = buildUrl(getServiceUrl(slug));

    return {
      title,
      description,
      keywords: [
        "link building services",
        "link building agency",
        "link building company",
        "SaaS link building services",
        "B2B link building services",
        "white hat link building for small business",
        "link building for startups",
        "manual link building services",
        "link building services India",
        "link building packages",
        "link building pricing",
        "affordable link building services",
        "backlink building service",
        "best link building services",
        "link building company India",
        "best link building agency",
      ],
      alternates: {
        canonical: canonicalUrl,
      },
      authors: [{ name: "IGR Digital", url: "https://igrdigital.com/" }],
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "IGR Digital",
        type: "website",
        locale: "en_US",
        images: [
          {
            url: "https://igrdigital.com/banner.png",
            width: 1200,
            height: 630,
            alt: "Link building dashboard showing editorial backlinks and domain authority growth",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://igrdigital.com/banner.png"],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
    };
  }

  if (slug === "guest-posting") {
    const title = "Guest Posting Services | Real Traffic Sites | IGR Digital";
    const description =
      "Guest posting services on real, relevant sites with genuine traffic. Content, outreach and placement handled for you. Request a link plan.";
    const canonicalUrl = buildUrl(getServiceUrl(slug));

    return {
      title,
      description,
      keywords: [
        "guest posting services",
        "guest post service",
        "guest blogging services",
        "guest posting services for SaaS",
        "guest post outreach service",
        "guest posting services with real traffic",
        "B2B guest post service",
        "guest post service for startups",
        "guest posting services India",
        "guest post packages",
        "guest posting pricing",
        "high authority guest posting services",
        "guest posting agency",
        "high quality guest posting services",
        "best guest posting services",
        "guest posting company India",
      ],
      alternates: {
        canonical: canonicalUrl,
      },
      authors: [{ name: "IGR Digital", url: "https://igrdigital.com/" }],
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "IGR Digital",
        type: "website",
        locale: "en_US",
        images: [
          {
            url: "https://igrdigital.com/banner.png",
            width: 1200,
            height: 630,
            alt: "Guest posting dashboard showing placements on relevant industry sites",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://igrdigital.com/banner.png"],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
    };
  }

  if (slug === "webflow-seo") {
    const title = "Webflow SEO Agency | Rank Your Webflow Site | IGR Digital";
    const description =
      "Webflow SEO agency for SaaS and service brands: CMS structure, technical SEO, schema and content. Get found in Google and AI search. Free audit.";
    const canonicalUrl = buildUrl(getServiceUrl(slug));

    return {
      title,
      description,
      keywords: [
        "Webflow SEO agency",
        "Webflow SEO services",
        "Webflow agency SEO",
        "Webflow SEO optimization",
        "Webflow SEO audit",
        "hire Webflow SEO expert",
        "Webflow SEO consultant",
        "Webflow CMS SEO",
        "Webflow SEO for SaaS",
        "Webflow SEO audit service",
        "Webflow SEO experts",
        "Webflow SEO",
        "Webflow SEO company",
        "Webflow SEO services India",
      ],
      alternates: {
        canonical: canonicalUrl,
      },
      authors: [{ name: "IGR Digital", url: "https://igrdigital.com/" }],
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "IGR Digital",
        type: "website",
        locale: "en_US",
        images: [
          {
            url: "https://igrdigital.com/banner.png",
            width: 1200,
            height: 630,
            alt: "Webflow SEO dashboard showing organic traffic and lead growth",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://igrdigital.com/banner.png"],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
    };
  }

  if (slug === "digital-pr") {
    const title = "Digital PR Services for SEO & AI Visibility | IGR Digital";
    const description =
      "Digital PR services that earn press links and brand mentions to boost rankings and AI search citations. Data-led campaigns for SaaS and startups.";
    const canonicalUrl = buildUrl(getServiceUrl(slug));

    return {
      title,
      description,
      keywords: [
        "digital pr services",
        "digital pr for seo",
        "digital pr link building",
        "digital pr for saas",
        "digital pr for startups",
        "digital pr link building service",
        "seo digital pr campaigns",
        "digital pr for ai search visibility",
        "digital pr services india",
        "digital pr cost",
        "digital pr for b2b",
        "digital pr agency",
        "digital pr agency for saas",
        "digital pr agency india",
      ],
      alternates: {
        canonical: canonicalUrl,
      },
      authors: [{ name: "IGR Digital", url: "https://igrdigital.com/" }],
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "IGR Digital",
        type: "website",
        locale: "en_US",
        images: [
          {
            url: "https://igrdigital.com/banner.png",
            width: 1200,
            height: 630,
            alt: "digital pr campaign results dashboard",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://igrdigital.com/banner.png"],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
    };
  }

  if (slug === "custom-seo") {
    const title = "Custom SEO Services & Tailored Strategy | IGR Digital";
    const description =
      "Custom SEO services built around your revenue goals. Get a tailored SEO roadmap, technical fixes and authority building that drive qualified leads.";
    const canonicalUrl = buildUrl(getServiceUrl(slug));

    return {
      title,
      description,
      keywords: [
        "custom seo services",
        "custom seo strategy",
        "custom seo plans",
        "tailored seo services",
        "seo roadmap",
        "seo agency india",
        "seo for saas",
        "seo for b2b",
        "enterprise seo services",
        "technical seo services",
        "seo pricing",
        "organic growth",
        "search visibility",
        "qualified leads",
        "keyword research",
        "link building",
        "on-page SEO",
        "AI search visibility",
        "SEO audit",
        "SEO ROI",
      ],
      alternates: {
        canonical: canonicalUrl,
      },
      authors: [{ name: "IGR Digital", url: "https://igrdigital.com/" }],
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "IGR Digital",
        type: "website",
        locale: "en_US",
        images: [
          {
            url: "https://igrdigital.com/banner.png",
            width: 1200,
            height: 630,
            alt: "custom SEO roadmap dashboard",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://igrdigital.com/banner.png"],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
    };
  }

  if (slug === "local-seo") {
    const title = "Local SEO Services & Agency | IGR Digital";
    const description =
      "Local SEO services for multi-location and service businesses: Google Business Profile, citations, reviews and local content. Get a free local audit.";
    const canonicalUrl = buildUrl(getServiceUrl(slug));

    return {
      title,
      description,
      keywords: [
        "local SEO services",
        "local SEO agency",
        "multi-location SEO services",
        "Google Business Profile optimization service",
        "local SEO for service businesses",
        "local SEO audit",
        "local SEO for clinics",
        "local SEO for real estate agents",
        "local SEO services India",
        "local SEO packages",
        "Google Maps SEO services",
        "local SEO company",
        "local SEO agency India",
      ],
      alternates: {
        canonical: canonicalUrl,
      },
      authors: [{ name: "IGR Digital", url: "https://igrdigital.com/" }],
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "IGR Digital",
        type: "website",
        locale: "en_US",
        images: [
          {
            url: "https://igrdigital.com/banner.png",
            width: 1200,
            height: 630,
            alt: "Local SEO dashboard showing Google Maps rankings and local leads",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://igrdigital.com/banner.png"],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
    };
  }

  if (slug === "enterprise-seo") {
    const title = "Enterprise SEO Services & Consulting | IGR Digital";
    const description =
      "Enterprise SEO services for large websites: technical audits, migrations, governance and scalable content. Rank at scale. Request a consultation.";
    const canonicalUrl = buildUrl(getServiceUrl(slug));

    return {
      title,
      description,
      keywords: [
        "enterprise seo services",
        "enterprise seo consulting",
        "enterprise seo company",
        "enterprise seo audit",
        "large website seo",
        "enterprise ecommerce seo",
        "enterprise seo migration",
        "enterprise seo services india",
        "enterprise seo pricing",
        "enterprise seo agency",
        "enterprise seo strategy",
        "enterprise seo agency india",
      ],
      alternates: {
        canonical: canonicalUrl,
      },
      authors: [{ name: "IGR Digital", url: "https://igrdigital.com/" }],
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "IGR Digital",
        type: "website",
        locale: "en_US",
        images: [
          {
            url: "https://igrdigital.com/banner.png",
            width: 1200,
            height: 630,
            alt: "Enterprise SEO dashboard showing organic traffic and pipeline growth",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://igrdigital.com/banner.png"],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
    };
  }

  if (slug === "on-page-seo") {
    const title = "On-Page SEO Services | Content & Meta Tags | IGR Digital";
    const description =
      "On-page SEO services covering keyword research, titles, meta tags, headings, content and internal links. Rank higher with better pages. Free audit.";
    const canonicalUrl = buildUrl(getServiceUrl(slug));

    return {
      title,
      description,
      keywords: [
        "on page SEO services",
        "on page SEO agency",
        "on page SEO company",
        "on page SEO audit service",
        "on page SEO for SaaS",
        "SEO content optimization services",
        "keyword research services",
        "on page SEO packages",
        "title and meta optimization service",
        "on page SEO services India",
        "on page SEO pricing",
        "on page SEO optimization",
        "on page SEO expert",
        "on page SEO company India",
      ],
      alternates: {
        canonical: canonicalUrl,
      },
      authors: [{ name: "IGR Digital", url: "https://igrdigital.com/" }],
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "IGR Digital",
        type: "website",
        locale: "en_US",
        images: [
          {
            url: "https://igrdigital.com/banner.png",
            width: 1200,
            height: 630,
            alt: "On-page SEO dashboard showing keyword rankings and organic traffic growth",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://igrdigital.com/banner.png"],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
    };
  }

  if (slug === "technical-audit") {
    const title = "Technical SEO Services & Audit | IGR Digital";
    const description =
      "Technical SEO services and audits: crawlability, indexing, Core Web Vitals, migrations and JavaScript SEO. Fix what blocks rankings. Free audit.";
    const canonicalUrl = buildUrl(getServiceUrl(slug));

    return {
      title,
      description,
      keywords: [
        "technical seo services",
        "technical seo agency",
        "seo audit company",
        "technical seo audit service",
        "website crawlability audit",
        "core web vitals optimization service",
        "site migration seo service",
        "technical seo for saas",
        "indexing issues fix service",
        "nextjs seo audit",
        "javascript seo audit",
        "technical seo audit cost",
        "technical seo consultant",
        "technical seo",
        "technical seo audit",
        "technical seo services india",
      ],
      alternates: {
        canonical: canonicalUrl,
      },
      authors: [{ name: "IGR Digital", url: "https://igrdigital.com/" }],
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "IGR Digital",
        type: "website",
        locale: "en_US",
        images: [
          {
            url: "https://igrdigital.com/banner.png",
            width: 1200,
            height: 630,
            alt: "technical SEO audit crawl report and Core Web Vitals performance dashboard",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://igrdigital.com/banner.png"],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
    };
  }

  if (slug === "consultancy" || slug === "seo-consulting") {
    const title = "SEO Consulting Services for Startups | IGR Digital";
    const description =
      "SEO consultant for startups and SaaS: strategy, roadmap, audits and training. Get clear priorities and a 90-day plan. Book a consultation.";
    const canonicalUrl = buildUrl(getServiceUrl(slug));

    return {
      title,
      description,
      keywords: [
        "seo consulting services",
        "seo consultancy",
        "seo consulting company",
        "seo consultant for startups",
        "hire seo consultant for saas",
        "seo strategy consulting",
        "b2b seo consultant",
        "international seo consultant",
        "seo roadmap consulting",
        "seo consulting services india",
        "seo consulting pricing",
        "seo consultant",
        "hire seo consultant",
        "seo consultant in india",
      ],
      alternates: {
        canonical: canonicalUrl,
      },
      authors: [{ name: "IGR Digital", url: "https://igrdigital.com/" }],
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "IGR Digital",
        type: "website",
        locale: "en_US",
        images: [
          {
            url: "https://igrdigital.com/banner.png",
            width: 1200,
            height: 630,
            alt: "SEO consultant presenting 90-day roadmap",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://igrdigital.com/banner.png"],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
    };
  }

  const title = `${data.hero.eyebrow ? data.hero.eyebrow.toUpperCase() : "SEO & Growth"} Services | IGR Digital`;
  const description =
    data.hero.paragraph ||
    `Scale your organic traffic, search visibility, and revenue with custom ${slug} services from IGR Digital.`;
  const canonicalUrl = buildUrl(getServiceUrl(slug));

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "IGR Digital",
      type: "website",
      locale: "en_US",
      images: [
        {
          url: "https://igrdigital.com/banner.png",
          width: 1200,
          height: 630,
          alt: `${data.hero.eyebrow || slug} - IGR Digital`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://igrdigital.com/banner.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function ServiceDynamicPage({ params }: ServicePageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const data = getServiceDataBySlug(slug);

  const pageCfg = getPageConfig(slug);
  const canonicalUrl = buildUrl(getServiceUrl(slug));

  const serviceName = pageCfg?.serviceName || (data.hero.eyebrow ? `${data.hero.eyebrow} Services` : slug);
  const serviceType = pageCfg?.serviceType || data.hero.eyebrow || slug;
  const description = pageCfg?.description || data.hero.paragraph;
  const datePublished = pageCfg?.datePublished || "2026-10-15T00:00:00+00:00";
  const dateModified = pageCfg?.dateModified || "2026-10-31T00:00:00+00:00";

  // Use page FAQs if available, else fallback to data.faqs.faqs
  const faqs = data.faqs?.faqs || [];

  const offers = data.pricing?.plans?.map((plan: any) => ({
    name: plan.name,
    description: plan.description || `${plan.name} for ${serviceName}`,
    price: plan.price ? plan.price.replace(/[^0-9]/g, "") : "0",
    priceCurrency: "USD",
  }));

  const singleGraphSchema = generateServicePageSchema({
    slug,
    serviceName,
    serviceType,
    canonicalUrl,
    description,
    datePublished,
    dateModified,
    faqs,
    offers,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(singleGraphSchema) }}
      />
      <ServiceDynamicPageClient slug={slug} />
    </>
  );
}
