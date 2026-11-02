import type { Metadata } from "next";
import HomeSection from "@/components/Home/page";
import { generateHomepageSchema } from "@/lib/schema";
import "./globals.css";

export const metadata: Metadata = {
  title: "SEO & Digital Marketing Agency | AI Search | IGR Digital",
  description:
    "IGR Digital is an SEO and digital marketing agency offering SEO, AI search, PPC and content. Get a free SEO audit and a clear growth plan.",
  keywords: [
    "seo and digital marketing agency",
    "seo digital marketing agency",
    "digital marketing agency",
    "digital marketing company",
    "ai search and seo agency",
    "igr digital",
    "igr digital marketing agency",
    "igr digital seo agency",
    "igr digital jaipur",
    "full service digital marketing agency",
    "seo and ai search agency",
    "seo and digital marketing company",
    "digital marketing agency india",
    "digital marketing company in india",
    "best digital marketing agency in india",
    "digital marketing services india",
    "internet marketing agency",
    "online marketing agency",
    "b2b digital marketing agency",
  ],
  alternates: {
    canonical: "https://igrdigital.com",
  },
  openGraph: {
    title: "IGR Digital | SEO & Digital Marketing Agency",
    description:
      "IGR Digital is an SEO and digital marketing agency offering SEO, AI search, PPC and content. Get a free SEO audit and a clear growth plan.",
    url: "https://igrdigital.com",
    siteName: "IGR Digital",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://igrdigital.com/Brand-clean.png",
        width: 1200,
        height: 630,
        alt: "IGR Digital | SEO & Digital Marketing Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IGR Digital | SEO & Digital Marketing Agency",
    description:
      "IGR Digital is an SEO and digital marketing agency offering SEO, AI search, PPC and content. Get a free SEO audit and a clear growth plan.",
    images: ["https://igrdigital.com/Brand-clean.png"],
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

export default function Home() {
  const schema = generateHomepageSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div>
        <HomeSection />
      </div>
    </>
  );
}
