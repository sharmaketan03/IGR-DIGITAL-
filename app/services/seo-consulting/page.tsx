import ServiceSlugPage, { generateMetadata as generateSlugMetadata } from "@/app/services/[slug]/page";
import type { Metadata } from "next";

const SLUG = "seo-consulting";

export async function generateMetadata(): Promise<Metadata> {
  return generateSlugMetadata({ params: Promise.resolve({ slug: SLUG }) });
}

export default async function SeoConsultingCanonicalPage() {
  return <ServiceSlugPage params={Promise.resolve({ slug: SLUG })} />;
}
