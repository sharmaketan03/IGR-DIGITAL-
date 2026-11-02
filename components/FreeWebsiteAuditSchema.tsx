import React from "react";
import { siteConfig } from "@/lib/site-config";

interface FreeWebsiteAuditSchemaProps {
  name?: string;
  description?: string;
  faqs?: Array<{ question: string; answer: string }>;
}

export default function FreeWebsiteAuditSchema({
  name = "Free Website Audit Services | IGR Digital",
  description = "Get a free website audit from IGR Digital covering SEO health, backlink profile, technical issues and growth opportunities, with clear and actionable findings.",
  faqs = [],
}: FreeWebsiteAuditSchemaProps) {
  const pageUrl = "https://igrdigital.com/free-website-audit-services/";

  const graph: any[] = [
    {
      "@type": "Organization",
      "@id": "https://igrdigital.com/#organization",
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      url: "https://igrdigital.com/",
      logo: {
        "@type": "ImageObject",
        "@id": "https://igrdigital.com/#logo",
        url: siteConfig.logoUrl || "https://igrdigital.com/Brand-clean.webp",
        caption: siteConfig.name,
      },
      image: { "@id": "https://igrdigital.com/#logo" },
      description: siteConfig.description,
      sameAs: [
        siteConfig.socialLinks.linkedin,
        siteConfig.socialLinks.twitter,
        siteConfig.socialLinks.facebook,
        siteConfig.socialLinks.instagram,
      ].filter(Boolean),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: siteConfig.telephone,
        url: "https://igrdigital.com/contact/",
        availableLanguage: ["English", "Hindi"],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://igrdigital.com/#website",
      url: "https://igrdigital.com/",
      name: siteConfig.name,
      inLanguage: "en",
      publisher: { "@id": "https://igrdigital.com/#organization" },
    },
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name,
      description,
      inLanguage: "en",
      isPartOf: { "@id": "https://igrdigital.com/#website" },
      about: { "@id": `${pageUrl}#service` },
      publisher: { "@id": "https://igrdigital.com/#organization" },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "h2"],
      },
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "Free Website Audit Services",
      url: pageUrl,
      description,
      serviceType: [
        "Website Audit",
        "SEO Audit",
        "Backlink Audit",
        "Technical SEO Audit",
      ],
      provider: { "@id": "https://igrdigital.com/#organization" },
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "United Kingdom" },
      ],
      audience: {
        "@type": "Audience",
        audienceType:
          "SaaS companies, B2B businesses, startups and small businesses",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        url: pageUrl,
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
          item: "https://igrdigital.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Free Website Audit",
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

  const schema = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}

