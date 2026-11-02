import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Marketing Services & Growth Solutions | IGR Digital",
  description:
    "Integrated digital marketing services combining SEO, PPC, paid social, and content strategy for measurable revenue growth.",
  alternates: {
    canonical: "https://igrdigital.com/digital-marketing/",
  },
  openGraph: {
    title: "Digital Marketing Services & Growth Solutions | IGR Digital",
    description:
      "Integrated digital marketing services combining SEO, PPC, paid social, and content strategy for measurable revenue growth.",
    url: "https://igrdigital.com/digital-marketing/",
    siteName: "IGR Digital",
    type: "website",
  },
};

export default function DigitalMarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

