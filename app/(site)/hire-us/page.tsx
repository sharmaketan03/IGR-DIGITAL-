import ContactPage from "@/app/(site)/contact/page";
import type { Metadata } from "next";
import { buildUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Hire Us | Partner With IGR Digital Growth Specialists",
  description:
    "Hire IGR Digital for expert SEO, AI search optimization, PPC management, and full-funnel digital marketing.",
  alternates: {
    canonical: buildUrl("/hire-us/"),
  },
};

export default function HireUsPage() {
  return <ContactPage />;
}

