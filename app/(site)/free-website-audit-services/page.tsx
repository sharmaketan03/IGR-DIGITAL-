import React from "react";
import type { Metadata } from "next";
import FreeAuditLandingClient from "@/components/pages/FreeAuditLandingClient";
import FreeWebsiteAuditSchema from "@/components/FreeWebsiteAuditSchema";

export const metadata: Metadata = {
  title: "Free Website Audit Services | IGR Digital",
  description:
    "Claim your free website and competitor SEO audit. Uncover hidden crawl bottlenecks, Core Web Vitals speed penalties, and high-value keyword gaps.",
  alternates: {
    canonical: "https://igrdigital.com/free-website-audit-services/",
  },
  openGraph: {
    title: "Free Website Audit Services | IGR Digital",
    description:
      "Claim your free website and competitor SEO audit. Uncover hidden crawl bottlenecks, Core Web Vitals speed penalties, and high-value keyword gaps.",
    url: "https://igrdigital.com/free-website-audit-services/",
    siteName: "IGR Digital",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Website Audit Services | IGR Digital",
    description:
      "Claim your free website and competitor SEO audit. Uncover hidden crawl bottlenecks, Core Web Vitals speed penalties, and high-value keyword gaps.",
  },
};

export default function FreeWebsiteAuditPage() {
  return (
    <>
      <FreeWebsiteAuditSchema />
      <FreeAuditLandingClient />
    </>
  );
}
