import ServiceDynamicPage, { generateMetadata as generateServiceMetadata } from "@/app/services/[slug]/page";
import type { Metadata } from "next";

const SLUG = "performance-marketing";

export async function generateMetadata(): Promise<Metadata> {
  return generateServiceMetadata({ params: Promise.resolve({ slug: SLUG }) });
}

export default function Page() {
  return <ServiceDynamicPage params={Promise.resolve({ slug: SLUG })} />;
}
