import React from "react";
import type { Metadata } from "next";
import WhoWeAreCustomView from "@/components/about/WhoWeAreCustomView";
import { generateAboutPageSchema } from "@/lib/schema";
import { buildUrl } from "@/lib/site-config";

const canonicalUrl = buildUrl("/about/");
const pageTitle = "Who We Are | About IGR Digital - Modern Digital Marketing Agency";
const metaDescription = "Helping small & mid-size businesses scale with modern digital marketing. Over 15+ years of search excellence, top rankings, and 500+ projects.";

export const metadata: Metadata = {
  title: pageTitle,
  description: metaDescription,
  alternates: {
    canonical: canonicalUrl,
  },
  authors: [{ name: "IGR Digital", url: "https://igrdigital.com/" }],
  openGraph: {
    title: pageTitle,
    description: metaDescription,
    url: canonicalUrl,
    siteName: "IGR Digital",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: metaDescription,
  },
};

export default function AboutPage() {
  const schema = generateAboutPageSchema({
    canonicalUrl,
    name: pageTitle,
    description: metaDescription,
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
  });

  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <WhoWeAreCustomView />
    </main>
  );
}
