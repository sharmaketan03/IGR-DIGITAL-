import ServiceSlugPage, { generateMetadata as generateSlugMetadata } from "@/app/services/[slug]/page";
import type { Metadata } from "next";

const SLUG = "google-ads";

export async function generateMetadata(): Promise<Metadata> {
  return generateSlugMetadata({ params: Promise.resolve({ slug: SLUG }) });
}

export default async function GoogleAdsServicePage() {
  return <ServiceSlugPage params={Promise.resolve({ slug: SLUG })} />;
}
