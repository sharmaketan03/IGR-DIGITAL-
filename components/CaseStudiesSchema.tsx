import React from "react";
import { siteConfig } from "@/lib/site-config";

interface CaseStudiesSchemaProps {
  name?: string;
  description?: string;
  faqs?: Array<{ question: string; answer: string }>;
}

export default function CaseStudiesSchema({
  name = "SEO and Link Building Case Studies | IGR Digital",
  description = "Explore IGR Digital case studies showing how white hat link building, digital PR and SEO helped SaaS, B2B and startup brands grow authority, rankings and organic traffic.",
  faqs = [],
}: CaseStudiesSchemaProps) {
  const pageUrl = "https://igrdigital.com/case-studies/";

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
      "@type": "CollectionPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name,
      description,
      inLanguage: "en",
      isPartOf: { "@id": "https://igrdigital.com/#website" },
      about: { "@id": "https://igrdigital.com/#organization" },
      publisher: { "@id": "https://igrdigital.com/#organization" },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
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
          item: "https://igrdigital.com/",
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

