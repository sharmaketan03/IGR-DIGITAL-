import fs from 'fs';

const files = [
  'components/Data/services/aiSeo.tsx',
  'components/Data/services/technicalAudit.ts',
  'components/pages/industriesweserve.tsx',
  'components/services/CustomServiceLayouts.tsx',
  'components/services/DeliverablesMatrix.tsx',
  'components/pages/GlobalPersentation.tsx',
  'components/services/InternalLinksHub.tsx',
  'components/services/LocationPageLayout.tsx',
  'app/(site)/_locations/page.tsx',
  'components/Data/locations.ts'
];

for (const file of files) {
  if (fs.existsSync(file)) {
    let c = fs.readFileSync(file, 'utf8');
    let updated = c
      .replaceAll('/services/seo/digital-pr/', '/digital-pr-services/')
      .replaceAll('/services/seo/digital-pr', '/digital-pr-services/')
      .replaceAll('/services/seo/ecommerce-seo/', '/ecommerce-seo-services/')
      .replaceAll('/services/seo/ecommerce-seo', '/ecommerce-seo-services/')
      .replaceAll('/services/seo/webflow-seo/', '/webflow-seo-services/')
      .replaceAll('/services/seo/webflow-seo', '/webflow-seo-services/')
      .replaceAll('/services/ai-search/answer-engine-optimization/', '/aeo-services/')
      .replaceAll('/services/ai-search/answer-engine-optimization', '/aeo-services/')
      .replaceAll('/services/performance-marketing/b2b-marketing-abm/', '/b2b-marketing-services/')
      .replaceAll('/services/performance-marketing/b2b-marketing-abm', '/b2b-marketing-services/')
      .replaceAll('/services/performance-marketing/ecommerce-marketing/', '/ecommerce-marketing-services/')
      .replaceAll('/services/performance-marketing/ecommerce-marketing', '/ecommerce-marketing-services/')
      .replaceAll('/services/growth-marketing/', '/performance-marketing-services/')
      .replaceAll('/services/growth-marketing', '/performance-marketing-services/')
      .replaceAll('/services/international-seo/', '/custom-seo-services/')
      .replaceAll('/services/international-seo', '/custom-seo-services/')
      .replaceAll('/industries/healthcare-marketing/', '/industries/healthcare/')
      .replaceAll('/industries/healthcare-marketing', '/industries/healthcare/')
      .replaceAll('/industries/startup-marketing/', '/b2b-marketing-services/')
      .replaceAll('/industries/startup-marketing', '/b2b-marketing-services/')
      .replaceAll('/industries/real-estate-marketing/', '/custom-seo-services/')
      .replaceAll('/industries/real-estate-marketing', '/custom-seo-services/')
      .replace(/\/digital-marketing-agency-([a-z-]+)\/?/g, '/$1/');
    
    if (c !== updated) {
      fs.writeFileSync(file, updated, 'utf8');
      console.log('Remapped links in:', file);
    }
  }
}

