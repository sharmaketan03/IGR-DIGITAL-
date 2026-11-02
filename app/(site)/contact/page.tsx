import React from "react";
import type { Metadata } from "next";
import ContactHero from "@/components/pages/ContactHero";
import ContactAuthoritySection from "@/components/pages/ContactAuthoritySection";
import ContactStatsSection from "@/components/pages/ContactStatsSection";
import ContactOfficesBanner from "@/components/pages/ContactOfficesBanner";
import OverlappingSupportCard from "@/components/pages/OverlappingSupportCard";
import { generateContactPageSchema } from "@/lib/schema";
import { buildUrl } from "@/lib/site-config";

const canonicalUrl = buildUrl("/contact/");
const pageTitle = "Contact Us | Get in Touch with IGR Digital Growth Specialists";
const metaDescription = "Contact IGR Digital for a free consultation, custom SEO & Google Ads quote, and strategic digital marketing guidance. Let's scale your organic growth.";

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

export default function ContactPage() {
  const schema = generateContactPageSchema({
    canonicalUrl,
    name: pageTitle,
    description: metaDescription,
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-10-31T00:00:00+00:00",
  });

  return (
    <div className="bg-[#f4f5fa] text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {/* 1. TOP HERO: 60vh Blue Banner + Overlapping 'STAY IN TOUCH WITH US' Form */}
      <ContactHero />

      {/* 2. AUTHORITY SECTION: 'We Create Authority And Reputation Like Never Before' with Milestones carousel */}
      <div className="bg-[#f4f5fa]">
        <ContactAuthoritySection />
      </div>

      {/* 3. STATS SECTION: 'With 10K+ Trust Invested, You Can Count On Us' */}
      <div className="bg-white">
        <ContactStatsSection />
      </div>

      {/* 5. DUAL OFFICE BANNER: (India HQ Jaipur + US Office Dallas) */}
      <ContactOfficesBanner />

      {/* 6. OVERLAPPING BOTTOM CARD */}
      <section className="relative z-30 -mb-28 sm:-mb-36 lg:-mb-44 pt-6">
        <OverlappingSupportCard />
      </section>
    </div>
  );
}
