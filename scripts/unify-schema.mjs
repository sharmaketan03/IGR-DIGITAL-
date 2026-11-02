import fs from 'fs';

const content = fs.readFileSync('./app/services/[slug]/page.tsx', 'utf8');
const lines = content.split('\n');

const pageFuncLineIndex = lines.findIndex(l => l.includes('export default async function ServiceDynamicPage'));
console.log('pageFuncLineIndex:', pageFuncLineIndex);

const beforePageFunc = lines.slice(0, pageFuncLineIndex).join('\n');

const newServiceDynamicPage = `export default async function ServiceDynamicPage({ params }: ServicePageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const data = getServiceDataBySlug(slug);

  const pageCfg = getPageConfig(slug);
  const canonicalUrl = buildUrl(getServiceUrl(slug));

  const serviceName = pageCfg?.serviceName || (data.hero.eyebrow ? \`\${data.hero.eyebrow} Services\` : slug);
  const serviceType = pageCfg?.serviceType || data.hero.eyebrow || slug;
  const description = pageCfg?.description || data.hero.paragraph;
  const datePublished = pageCfg?.datePublished || "2026-10-15T00:00:00+00:00";
  const dateModified = pageCfg?.dateModified || "2026-10-31T00:00:00+00:00";

  // Use page FAQs if available, else fallback to data.faqs.faqs
  const faqs = data.faqs?.faqs || [];

  const offers = data.pricing?.plans?.map((plan: any) => ({
    name: plan.name,
    price: plan.price ? plan.price.replace(/[^0-9]/g, "") : undefined,
    currency: "USD",
  }));

  const singleGraphSchema = generateServicePageSchema({
    slug,
    serviceName,
    serviceType,
    canonicalUrl,
    description,
    datePublished,
    dateModified,
    faqs,
    offers,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(singleGraphSchema) }}
      />
      <ServiceDynamicPageClient slug={slug} />
    </>
  );
}
`;

// Also check imports in beforePageFunc for getPageConfig
let updatedBefore = beforePageFunc;
if (!updatedBefore.includes('getPageConfig')) {
  updatedBefore = updatedBefore.replace(
    'import { generateServicePageSchema } from "@/lib/schema";',
    'import { generateServicePageSchema } from "@/lib/schema";\nimport { getPageConfig } from "@/content/pages";'
  );
}

fs.writeFileSync('./app/services/[slug]/page.tsx', updatedBefore + '\n' + newServiceDynamicPage, 'utf8');
console.log('Successfully updated ServiceDynamicPage to single unified schema call!');

