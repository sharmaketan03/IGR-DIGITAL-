import ServiceSlugPage, { generateMetadata as generateSlugMetadata } from "@/app/services/[slug]/page";
import type { Metadata } from "next";

const SLUG = "meta-ads";

export async function generateMetadata(): Promise<Metadata> {
  return generateSlugMetadata({ params: Promise.resolve({ slug: SLUG }) });
}

export default async function MetaAdsServicePage() {
  return <ServiceSlugPage params={Promise.resolve({ slug: SLUG })} />;
}
