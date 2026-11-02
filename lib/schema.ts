import { siteConfig, HOMEPAGE_FAQS } from "./site-config";

export function generateHomepageSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. Organization
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: `${siteConfig.url}/`,
        slogan: "Integrated Growth Results: SEO, AI Search, Paid Media and Content",
        knowsAbout: [
          "Search Engine Optimization (SEO)",
          "Artificial Intelligence Search (AI SEO)",
          "Generative Engine Optimization (GEO)",
          "Answer Engine Optimization (AEO)",
          "Pay-Per-Click Advertising (PPC)",
          "Google Ads Management",
          "Content Marketing",
          "Link Building & Digital PR",
          "Performance Marketing",
          "Conversion Rate Optimization"
        ],
        areaServed: [
          { "@type": "Country", "name": "India" },
          { "@type": "Country", "name": "United States" },
          { "@type": "Country", "name": "United Kingdom" },
          { "@type": "Country", "name": "Canada" },
          { "@type": "Country", "name": "Australia" }
        ],
        logo: {
          "@type": "ImageObject",
          "@id": `${siteConfig.url}/#logo`,
          url: siteConfig.logoUrl,
          contentUrl: siteConfig.logoUrl,
          caption: `${siteConfig.name} Logo`,
          width: "512",
          height: "512"
        },
        image: {
          "@id": `${siteConfig.url}/#logo`
        },
        description: siteConfig.description,
        email: siteConfig.email,
        telephone: siteConfig.telephone,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: siteConfig.telephone,
          email: siteConfig.email,
          areaServed: ["IN", "US", "GB", "CA", "AU"],
          availableLanguage: ["English", "Hindi"],
        },
        sameAs: Object.values(siteConfig.socialLinks),
      },

      // 2. WebSite
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: `${siteConfig.url}/`,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: "en",
        publisher: {
          "@id": `${siteConfig.url}/#organization`,
        },
      },

      // 3. WebPage
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/#webpage`,
        url: `${siteConfig.url}/`,
        name: "SEO & Digital Marketing Agency | AI Search | IGR Digital",
        description:
          "IGR Digital is an SEO and digital marketing agency offering SEO, AI search, PPC and content. Get a free SEO audit and a clear growth plan.",
        isPartOf: {
          "@id": `${siteConfig.url}/#website`,
        },
        about: {
          "@id": `${siteConfig.url}/#organization`,
        },
        primaryImageOfPage: {
          "@id": `${siteConfig.url}/#logo`,
        },
        breadcrumb: {
          "@id": `${siteConfig.url}/#breadcrumb`,
        },
        inLanguage: "en",
        datePublished: siteConfig.datePublished,
        dateModified: siteConfig.dateModified,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["#hero-heading", "#hero-description"],
        },
      },

      // 4. OfferCatalog / Service entries
      {
        "@type": "OfferCatalog",
        "@id": `${siteConfig.url}/#services`,
        name: "IGR Digital Growth Services",
        itemListElement: [
          {
            "@type": "Offer",
            "@id": `${siteConfig.url}/#offer-seo`,
            url: `${siteConfig.url}/#pricing`,
            priceCurrency: "USD",
            price: "249",
            availability: "https://schema.org/InStock",
            itemOffered: {
              "@type": "Service",
              "@id": `${siteConfig.url}/#service-seo`,
              name: "Search Engine Optimization (SEO) Services",
              serviceType: "SEO Agency Services",
              provider: {
                "@id": `${siteConfig.url}/#organization`,
              },
              areaServed: ["IN", "US", "GB", "CA", "AU"],
              description:
                "Comprehensive SEO services including technical audits, on-page optimization, and high-impact organic search strategies starting from $249 per month.",
            },
            priceSpecification: {
              "@type": "PriceSpecification",
              price: "249",
              priceCurrency: "USD",
              description: "Starting from $249 per month",
            },
          },
          {
            "@type": "Offer",
            "@id": `${siteConfig.url}/#offer-ppc`,
            url: `${siteConfig.url}/#pricing`,
            priceCurrency: "USD",
            price: "199",
            availability: "https://schema.org/InStock",
            itemOffered: {
              "@type": "Service",
              "@id": `${siteConfig.url}/#service-ppc`,
              name: "PPC & Paid Search Management",
              serviceType: "Pay-Per-Click Advertising",
              provider: {
                "@id": `${siteConfig.url}/#organization`,
              },
              areaServed: ["IN", "US", "GB", "CA", "AU"],
              description:
                "Google Ads, Meta ads and performance campaigns focused on lowering cost per lead starting from $199 per month.",
            },
            priceSpecification: {
              "@type": "PriceSpecification",
              price: "199",
              priceCurrency: "USD",
              description: "Starting from $199 per month",
            },
          },
          {
            "@type": "Offer",
            "@id": `${siteConfig.url}/#offer-ai-seo`,
            url: `${siteConfig.url}/#pricing`,
            priceCurrency: "USD",
            price: "299",
            availability: "https://schema.org/InStock",
            itemOffered: {
              "@type": "Service",
              "@id": `${siteConfig.url}/#service-ai-seo`,
              name: "AI SEO & Search Optimization",
              serviceType: "Generative Engine Optimization",
              provider: {
                "@id": `${siteConfig.url}/#organization`,
              },
              areaServed: ["IN", "US", "GB", "CA", "AU"],
              description:
                "Generative engine optimization (GEO) and AEO to get cited in ChatGPT, Perplexity and Google AI Overviews starting from $299 per month.",
            },
            priceSpecification: {
              "@type": "PriceSpecification",
              price: "299",
              priceCurrency: "USD",
              description: "Starting from $299 per month",
            },
          },
          {
            "@type": "Offer",
            "@id": `${siteConfig.url}/#offer-digital-marketing`,
            url: `${siteConfig.url}/#pricing`,
            priceCurrency: "USD",
            price: "349",
            availability: "https://schema.org/InStock",
            itemOffered: {
              "@type": "Service",
              "@id": `${siteConfig.url}/#service-digital-marketing`,
              name: "Digital Marketing Services",
              serviceType: "Digital Marketing Strategy",
              provider: {
                "@id": `${siteConfig.url}/#organization`,
              },
              areaServed: ["IN", "US", "GB", "CA", "AU"],
              description:
                "Integrated multi-channel performance marketing, social media, and conversion-focused content starting from $349 per month.",
            },
            priceSpecification: {
              "@type": "PriceSpecification",
              price: "349",
              priceCurrency: "USD",
              description: "Starting from $349 per month",
            },
          },
          {
            "@type": "Offer",
            "@id": `${siteConfig.url}/#offer-link-building`,
            url: `${siteConfig.url}/#pricing`,
            priceCurrency: "USD",
            price: "199",
            availability: "https://schema.org/InStock",
            itemOffered: {
              "@type": "Service",
              "@id": `${siteConfig.url}/#service-link-building`,
              name: "Authority & Link Building Services",
              serviceType: "Link Building and Digital PR",
              provider: {
                "@id": `${siteConfig.url}/#organization`,
              },
              areaServed: ["IN", "US", "GB", "CA", "AU"],
              description:
                "High-tier editorial backlinks, contextual outreach, and digital PR starting from $199 per month.",
            },
            priceSpecification: {
              "@type": "PriceSpecification",
              price: "199",
              priceCurrency: "USD",
              description: "Starting from $199 per month",
            },
          },
        ],
      },

      // 5. BreadcrumbList
      {
        "@type": "BreadcrumbList",
        "@id": `${siteConfig.url}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteConfig.url}/`,
          },
        ],
      },

      // 6. FAQPage (derived from the exact same HOMEPAGE_FAQS array)
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.url}/#faq`,
        mainEntity: HOMEPAGE_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return schema;
}

export interface ServicePageSchemaOptions {
  slug: string;
  serviceName: string;
  serviceType: string;
  description: string;
  canonicalUrl: string;
  faqs?: Array<{ question: string; answer: string }>;
  datePublished?: string;
  dateModified?: string;
  offers?: Array<{
    name: string;
    description: string;
    price: string;
    priceCurrency?: string;
  }>;
}

export function generateServicePageSchema({
  slug,
  serviceName,
  serviceType,
  description,
  canonicalUrl,
  faqs = [],
  datePublished = siteConfig.datePublished,
  dateModified = siteConfig.dateModified,
  offers,
}: ServicePageSchemaOptions) {
  // Ensure canonical URL has trailing slash
  const pageUrl = canonicalUrl.endsWith("/") ? canonicalUrl : `${canonicalUrl}/`;

  const graph: any[] = [
    // 1. Organization
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      url: `${siteConfig.url}/`,
      slogan: "Integrated Growth Results: SEO, AI Search, Paid Media and Content",
      knowsAbout: [
        "Search Engine Optimization (SEO)",
        "Ecommerce SEO",
        "Category Page Optimization",
        "Product Page SEO",
        "Faceted Navigation Architecture",
        "Generative Engine Optimization (GEO)",
        "AI Search Optimization",
        "Conversion Rate Optimization"
      ],
      logo: {
        "@type": "ImageObject",
        "@id": `${siteConfig.url}/#logo`,
        url: siteConfig.logoUrl,
        contentUrl: siteConfig.logoUrl,
        caption: `${siteConfig.name} Logo`,
        width: "512",
        height: "512",
      },
      image: {
        "@id": `${siteConfig.url}/#logo`,
      },
      description: siteConfig.description,
      email: siteConfig.email,
      telephone: siteConfig.telephone,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: siteConfig.telephone,
        email: siteConfig.email,
        areaServed: ["IN", "US", "GB", "CA", "AU"],
        availableLanguage: ["English", "Hindi"],
      },
      sameAs: Object.values(siteConfig.socialLinks),
    },

    // 2. WebSite
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: `${siteConfig.url}/`,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: "en",
      publisher: {
        "@id": `${siteConfig.url}/#organization`,
      },
    },

    // 3. WebPage
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: `${serviceName} | IGR Digital`,
      description: description,
      isPartOf: {
        "@id": `${siteConfig.url}/#website`,
      },
      about: {
        "@id": `${pageUrl}#service`,
      },
      breadcrumb: {
        "@id": `${pageUrl}#breadcrumb`,
      },
      primaryImageOfPage: {
        "@id": `${siteConfig.url}/#logo`,
      },
      author: {
        "@id": `${siteConfig.url}/#organization`,
      },
      publisher: {
        "@id": `${siteConfig.url}/#organization`,
      },
      inLanguage: "en",
      datePublished: datePublished,
      dateModified: dateModified,
      lastReviewed: dateModified,
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#hero-heading", "#hero-description", "#faq"],
      },
    },

    // 4. Service
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: serviceName,
      serviceType: serviceType,
      url: pageUrl,
      description: description,
      provider: {
        "@id": `${siteConfig.url}/#organization`,
      },
      author: {
        "@id": `${siteConfig.url}/#organization`,
      },
      areaServed: [
        { "@type": "Country", "name": "India" },
        { "@type": "Country", "name": "United States" },
        { "@type": "Country", "name": "United Kingdom" },
        { "@type": "Country", "name": "Canada" },
        { "@type": "Country", "name": "Australia" },
      ],
      ...(offers && offers.length > 0
        ? {
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `${serviceName} Plans`,
              itemListElement: offers.map((offer, idx) => ({
                "@type": "Offer",
                "@id": `${pageUrl}#offer-${idx + 1}`,
                priceCurrency: offer.priceCurrency || "USD",
                price: offer.price,
                description: `Starting from $${offer.price} per month`,
                itemOffered: {
                  "@type": "Service",
                  name: offer.name,
                  description: offer.description,
                },
              })),
            },
          }
        : {}),
    },

    // 5. BreadcrumbList
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${siteConfig.url}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: serviceName,
          item: pageUrl,
        },
      ],
    },
  ];

  // 6. FAQPage if FAQs exist
  if (faqs && faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export interface AboutPageSchemaOptions {
  canonicalUrl: string;
  name?: string;
  description?: string;
  datePublished?: string;
  dateModified?: string;
}

export function generateAboutPageSchema({
  canonicalUrl,
  name = "Who We Are | About IGR Digital",
  description = "IGR Digital is a digital marketing agency providing modern search intelligence, SEO, and paid media to help businesses scale organic visibility.",
  datePublished = "2026-10-15T00:00:00+00:00",
  dateModified = "2026-10-31T00:00:00+00:00",
}: AboutPageSchemaOptions) {
  const pageUrl = canonicalUrl.endsWith("/") ? canonicalUrl : `${canonicalUrl}/`;

  const graph: any[] = [
    // 1. Organization
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      url: `${siteConfig.url}/`,
      logo: {
        "@type": "ImageObject",
        "@id": `${siteConfig.url}/#logo`,
        url: siteConfig.logoUrl,
        contentUrl: siteConfig.logoUrl,
        caption: `${siteConfig.name} Logo`,
        width: "512",
        height: "512",
      },
      image: {
        "@id": `${siteConfig.url}/#logo`,
      },
      description: siteConfig.description,
      email: siteConfig.email,
      telephone: siteConfig.telephone,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: siteConfig.telephone,
        contactType: "Customer Support",
        availableLanguage: ["English", "Hindi"],
      },
      sameAs: [
        siteConfig.socialLinks?.linkedin,
        siteConfig.socialLinks?.instagram,
        siteConfig.socialLinks?.facebook,
      ].filter(Boolean),
      // foundingDate: // TODO: Owner to confirm exact founding year before adding
    },

    // 2. WebSite
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: `${siteConfig.url}/`,
      name: siteConfig.name,
      publisher: {
        "@id": `${siteConfig.url}/#organization`,
      },
      inLanguage: "en-US",
    },

    // 3. AboutPage
    {
      "@type": "AboutPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name,
      description,
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${siteConfig.url}/#website`,
      },
      about: {
        "@id": `${siteConfig.url}/#organization`,
      },
      breadcrumb: {
        "@id": `${pageUrl}#breadcrumb`,
      },
      datePublished,
      dateModified,
      author: {
        "@id": `${siteConfig.url}/#organization`,
      },
      publisher: {
        "@id": `${siteConfig.url}/#organization`,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "#about-us p:first-of-type"],
      },
    },

    // 4. BreadcrumbList
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${siteConfig.url}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "About Us",
          item: pageUrl,
        },
      ],
    },

    // 5. Person Nodes (Strictly leadership named on the about page with roles as shown)
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person-garvet-sharma`,
      name: "Garvet Sharma",
      jobTitle: "Founder & CEO",
      worksFor: {
        "@id": `${siteConfig.url}/#organization`,
      },
    },
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person-pooja-verma`,
      name: "Pooja Verma",
      jobTitle: "Sr. Marketing Expert",
      worksFor: {
        "@id": `${siteConfig.url}/#organization`,
      },
    },
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person-muskan-sharma`,
      name: "Muskan Sharma",
      jobTitle: "Social Media Manager",
      worksFor: {
        "@id": `${siteConfig.url}/#organization`,
      },
    },
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person-lakshay-dua`,
      name: "Lakshay Dua",
      jobTitle: "Video Editor",
      worksFor: {
        "@id": `${siteConfig.url}/#organization`,
      },
    },
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person-ketan-sharma`,
      name: "Ketan Sharma",
      jobTitle: "React Native Developer",
      worksFor: {
        "@id": `${siteConfig.url}/#organization`,
      },
    },
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person-harjot-kaur`,
      name: "Harjot Kaur",
      jobTitle: "Operations Manager",
      worksFor: {
        "@id": `${siteConfig.url}/#organization`,
      },
    },
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person-tripta-sharma`,
      name: "Tripta Sharma",
      jobTitle: "Link Outreach Lead",
      worksFor: {
        "@id": `${siteConfig.url}/#organization`,
      },
    },
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person-gurpreet-singh`,
      name: "Gurpreet Singh",
      jobTitle: "Content Marketing Strategist",
      worksFor: {
        "@id": `${siteConfig.url}/#organization`,
      },
    },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}


export interface ContactPageSchemaOptions {
  canonicalUrl: string;
  name?: string;
  description?: string;
  datePublished?: string;
  dateModified?: string;
}

export function generateContactPageSchema({
  canonicalUrl,
  name = "Contact Us | Get in Touch with IGR Digital Growth Specialists",
  description = "Get in touch with IGR Digital for a free consultation, custom SEO & Google Ads quote, and strategic digital marketing guidance.",
  datePublished = "2026-10-15T00:00:00+00:00",
  dateModified = "2026-10-31T00:00:00+00:00",
}: ContactPageSchemaOptions) {
  const pageUrl = canonicalUrl.endsWith("/") ? canonicalUrl : `${canonicalUrl}/`;

  const graph: any[] = [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      url: `${siteConfig.url}/`,
      logo: {
        "@type": "ImageObject",
        "@id": `${siteConfig.url}/#logo`,
        url: siteConfig.logoUrl,
        contentUrl: siteConfig.logoUrl,
        caption: `${siteConfig.name} Logo`,
        width: "512",
        height: "512",
      },
      image: {
        "@id": `${siteConfig.url}/#logo`,
      },
      description: siteConfig.description,
      email: siteConfig.email,
      telephone: siteConfig.telephone,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: siteConfig.telephone,
        contactType: "Customer Support",
        availableLanguage: ["English", "Hindi"],
      },
      sameAs: [
        siteConfig.socialLinks?.linkedin,
        siteConfig.socialLinks?.instagram,
        siteConfig.socialLinks?.facebook,
      ].filter(Boolean),
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: `${siteConfig.url}/`,
      name: siteConfig.name,
      publisher: {
        "@id": `${siteConfig.url}/#organization`,
      },
      inLanguage: "en-US",
    },
    {
      "@type": "ContactPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name,
      description,
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${siteConfig.url}/#website`,
      },
      about: {
        "@id": `${siteConfig.url}/#organization`,
      },
      breadcrumb: {
        "@id": `${pageUrl}#breadcrumb`,
      },
      datePublished,
      dateModified,
      author: {
        "@id": `${siteConfig.url}/#organization`,
      },
      publisher: {
        "@id": `${siteConfig.url}/#organization`,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "h2"],
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${siteConfig.url}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Contact Us",
          item: pageUrl,
        },
      ],
    },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export interface CollectionPageSchemaOptions {
  canonicalUrl: string;
  name?: string;
  description?: string;
  faqs?: Array<{ question: string; answer: string }>;
  datePublished?: string;
  dateModified?: string;
}

export function generateCollectionPageSchema({
  canonicalUrl,
  name = "Case Studies & Client ROI | Verifiable SEO Results | IGR Digital",
  description = "Explore real-world case studies of PJ Dhaba, St. Joseph School Dholpur, Regain Roots Clinic, and Jawaharat.",
  faqs = [],
  datePublished = "2026-10-15T00:00:00+00:00",
  dateModified = "2026-10-31T00:00:00+00:00",
}: CollectionPageSchemaOptions) {
  const pageUrl = canonicalUrl.endsWith("/") ? canonicalUrl : `${canonicalUrl}/`;

  const graph: any[] = [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      url: `${siteConfig.url}/`,
      logo: {
        "@type": "ImageObject",
        "@id": `${siteConfig.url}/#logo`,
        url: siteConfig.logoUrl,
        contentUrl: siteConfig.logoUrl,
        caption: `${siteConfig.name} Logo`,
        width: "512",
        height: "512",
      },
      image: {
        "@id": `${siteConfig.url}/#logo`,
      },
      description: siteConfig.description,
      email: siteConfig.email,
      telephone: siteConfig.telephone,
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: `${siteConfig.url}/`,
      name: siteConfig.name,
      publisher: {
        "@id": `${siteConfig.url}/#organization`,
      },
      inLanguage: "en-US",
    },
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name,
      description,
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${siteConfig.url}/#website`,
      },
      about: {
        "@id": `${siteConfig.url}/#organization`,
      },
      breadcrumb: {
        "@id": `${pageUrl}#breadcrumb`,
      },
      datePublished,
      dateModified,
      author: {
        "@id": `${siteConfig.url}/#organization`,
      },
      publisher: {
        "@id": `${siteConfig.url}/#organization`,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "h2"],
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${siteConfig.url}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Case Studies",
          item: pageUrl,
        },
      ],
    },
  ];

  if (faqs && faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
