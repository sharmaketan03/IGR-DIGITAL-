import fs from 'fs';

let schemaFile = fs.readFileSync('lib/schema.ts', 'utf8');

const newCode = `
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
  const pageUrl = canonicalUrl.endsWith("/") ? canonicalUrl : \`\${canonicalUrl}/\`;

  const graph: any[] = [
    {
      "@type": "Organization",
      "@id": \`\${siteConfig.url}/#organization\`,
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      url: \`\${siteConfig.url}/\`,
      logo: {
        "@type": "ImageObject",
        "@id": \`\${siteConfig.url}/#logo\`,
        url: siteConfig.logoUrl,
        contentUrl: siteConfig.logoUrl,
        caption: \`\${siteConfig.name} Logo\`,
        width: "512",
        height: "512",
      },
      image: {
        "@id": \`\${siteConfig.url}/#logo\`,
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
        siteConfig.links.linkedin,
        siteConfig.links.instagram,
        siteConfig.links.facebook,
      ].filter(Boolean),
    },
    {
      "@type": "WebSite",
      "@id": \`\${siteConfig.url}/#website\`,
      url: \`\${siteConfig.url}/\`,
      name: siteConfig.name,
      publisher: {
        "@id": \`\${siteConfig.url}/#organization\`,
      },
      inLanguage: "en-US",
    },
    {
      "@type": "ContactPage",
      "@id": \`\${pageUrl}#webpage\`,
      url: pageUrl,
      name,
      description,
      inLanguage: "en-US",
      isPartOf: {
        "@id": \`\${siteConfig.url}/#website\`,
      },
      about: {
        "@id": \`\${siteConfig.url}/#organization\`,
      },
      breadcrumb: {
        "@id": \`\${pageUrl}#breadcrumb\`,
      },
      datePublished,
      dateModified,
      author: {
        "@id": \`\${siteConfig.url}/#organization\`,
      },
      publisher: {
        "@id": \`\${siteConfig.url}/#organization\`,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "h2"],
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": \`\${pageUrl}#breadcrumb\`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: \`\${siteConfig.url}/\`,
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
  const pageUrl = canonicalUrl.endsWith("/") ? canonicalUrl : \`\${canonicalUrl}/\`;

  const graph: any[] = [
    {
      "@type": "Organization",
      "@id": \`\${siteConfig.url}/#organization\`,
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      url: \`\${siteConfig.url}/\`,
      logo: {
        "@type": "ImageObject",
        "@id": \`\${siteConfig.url}/#logo\`,
        url: siteConfig.logoUrl,
        contentUrl: siteConfig.logoUrl,
        caption: \`\${siteConfig.name} Logo\`,
        width: "512",
        height: "512",
      },
      image: {
        "@id": \`\${siteConfig.url}/#logo\`,
      },
      description: siteConfig.description,
      email: siteConfig.email,
      telephone: siteConfig.telephone,
    },
    {
      "@type": "WebSite",
      "@id": \`\${siteConfig.url}/#website\`,
      url: \`\${siteConfig.url}/\`,
      name: siteConfig.name,
      publisher: {
        "@id": \`\${siteConfig.url}/#organization\`,
      },
      inLanguage: "en-US",
    },
    {
      "@type": "CollectionPage",
      "@id": \`\${pageUrl}#webpage\`,
      url: pageUrl,
      name,
      description,
      inLanguage: "en-US",
      isPartOf: {
        "@id": \`\${siteConfig.url}/#website\`,
      },
      about: {
        "@id": \`\${siteConfig.url}/#organization\`,
      },
      breadcrumb: {
        "@id": \`\${pageUrl}#breadcrumb\`,
      },
      datePublished,
      dateModified,
      author: {
        "@id": \`\${siteConfig.url}/#organization\`,
      },
      publisher: {
        "@id": \`\${siteConfig.url}/#organization\`,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "h2"],
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": \`\${pageUrl}#breadcrumb\`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: \`\${siteConfig.url}/\`,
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
      "@id": \`\${pageUrl}#faq\`,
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
`;

if (!schemaFile.includes('generateContactPageSchema')) {
  schemaFile += '\n' + newCode;
  fs.writeFileSync('lib/schema.ts', schemaFile, 'utf8');
  console.log('Added generateContactPageSchema and generateCollectionPageSchema to lib/schema.ts');
} else {
  console.log('Already exists');
}

