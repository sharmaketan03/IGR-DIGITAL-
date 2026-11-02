import fs from 'fs';
import path from 'path';
import * as cheerio from 'cheerio';

const OUT_DIR = path.resolve('out');

// List of target routes to audit
const targetRoutes = [
  '/',
  '/about/',
  '/contact/',
  '/case-studies/',
  '/services/',
  '/digital-marketing/',
  '/ecommerce-seo-services/',
  '/shopify-seo-agency/',
  '/shopify-seo-services/',
  '/wordpress-seo-services/',
  '/webflow-seo-agency/',
  '/webflow-seo-services/',
  '/link-building-services/',
  '/guest-posting-services/',
  '/digital-pr-services/',
  '/custom-seo-services/',
  '/free-website-audit-services/',
  '/aeo-services/',
  '/content-marketing-services/',
  '/social-media-services/',
  '/ecommerce-marketing-services/',
  '/b2b-marketing-services/',
  '/performance-marketing-services/',
  '/services/ai-search/',
  '/services/ppc-advertising/',
  '/services/ppc/google-ads/',
  '/services/ppc/meta-ads/',
  '/services/ppc/linkedin-ads/',
  '/services/seo/local-seo/',
  '/services/seo/enterprise-seo/',
  '/services/seo/on-page-seo/',
  '/services/seo/technical-seo/',
  '/services/seo-consulting/'
];

function getHtmlForRoute(route) {
  let file = route === '/' ? path.join(OUT_DIR, 'index.html') : path.join(OUT_DIR, route.replace(/^\/|\/$/g, ''), 'index.html');
  if (fs.existsSync(file)) {
    return fs.readFileSync(file, 'utf8');
  }
  return null;
}

function countWords(str) {
  if (!str) return 0;
  return str.trim().split(/\s+/).filter(Boolean).length;
}

async function audit() {
  const auditResults = [];

  for (const route of targetRoutes) {
    const html = getHtmlForRoute(route);
    if (!html) {
      auditResults.push({
        path: route,
        status: 'HTML NOT FOUND (Need next build)'
      });
      continue;
    }

    const $ = cheerio.load(html);

    // 1. Canonical
    const canonicalHref = $('link[rel="canonical"]').attr('href') || '';
    const expectedCanonical = `https://igrdigital.com${route}`;
    const canonicalMatch = canonicalHref === expectedCanonical;

    // 2. Title & Meta Description
    const title = $('title').text() || '';
    const titleLength = title.length;
    const metaDesc = $('meta[name="description"]').attr('content') || '';
    const metaDescLength = metaDesc.length;

    // 3. Headings
    const h1Count = $('h1').length;
    const headings = $('h1, h2, h3, h4, h5, h6');
    const totalHeadings = headings.length;
    let headingsWithId = 0;
    headings.each((_, el) => {
      if ($(el).attr('id')) headingsWithId++;
    });
    const headingIdPct = totalHeadings ? Math.round((headingsWithId / totalHeadings) * 100) : 0;

    // 4. Word Counts
    const mainText = $('main').text() || '';
    const wordsInMain = countWords(mainText);
    const bodyText = $('body').text() || '';
    const wordsInBody = countWords(bodyText);

    // 5. JSON-LD Schemas
    const jsonLdScripts = $('script[type="application/ld+json"]');
    const jsonLdTypes = new Set();
    let speakablePresent = false;
    let datePublishedPresent = false;
    let schemaFaqs = [];

    jsonLdScripts.each((_, el) => {
      try {
        const data = JSON.parse($(el).html() || '{}');
        const nodes = data['@graph'] || [data];
        for (const node of nodes) {
          if (node['@type']) {
            if (Array.isArray(node['@type'])) {
              node['@type'].forEach(t => jsonLdTypes.add(t));
            } else {
              jsonLdTypes.add(node['@type']);
            }
          }
          if (node.speakable) speakablePresent = true;
          if (node.datePublished) datePublishedPresent = true;
          if (node['@type'] === 'FAQPage' && Array.isArray(node.mainEntity)) {
            schemaFaqs = node.mainEntity.map(q => ({
              question: (q.name || '').trim(),
              answer: (q.acceptedAnswer?.text || '').trim()
            }));
          }
        }
      } catch (e) {}
    });

    // 6. Visible FAQ comparison
    let faqMatch = true;
    if (schemaFaqs.length > 0) {
      // Find visible FAQs
      const visibleFaqAnswers = [];
      $('[id^="faq-answer-"]').each((_, el) => {
        visibleFaqAnswers.push($(el).text().trim());
      });
      if (visibleFaqAnswers.length !== schemaFaqs.length) {
        faqMatch = false;
      }
    }

    // 7. Images
    const imgs = $('img');
    const totalImgs = imgs.length;
    let modernImgs = 0;
    let missingDimensions = 0;
    let missingLazy = 0;

    imgs.each((idx, el) => {
      const src = $(el).attr('src') || '';
      const isModern = /\.webp|\.avif|\.svg/i.test(src) || src.includes('fm=webp') || src.includes('fm=avif');
      if (isModern) modernImgs++;

      const width = $(el).attr('width');
      const height = $(el).attr('height');
      const dataNimg = $(el).attr('data-nimg');
      if ((!width || !height) && dataNimg !== 'fill') missingDimensions++;

      const loading = $(el).attr('loading');
      if (idx > 3 && loading !== 'lazy') {
        missingLazy++;
      }
    });

    const modernPct = totalImgs ? Math.round((modernImgs / totalImgs) * 100) : 100;

    // 8. Inputs without label
    let inputsWithoutLabel = 0;
    $('input:not([type="hidden"]), select, textarea').each((_, el) => {
      const id = $(el).attr('id');
      const ariaLabel = $(el).attr('aria-label');
      const ariaLabelledBy = $(el).attr('aria-labelledby');
      const hasLabelTag = id ? $(`label[for="${id}"]`).length > 0 : false;
      if (!ariaLabel && !ariaLabelledBy && !hasLabelTag) {
        inputsWithoutLabel++;
      }
    });

    // 9. Scripts in head without async/defer
    let headBlockingScripts = 0;
    $('head script[src]').each((_, el) => {
      const isAsync = $(el).attr('async') !== undefined;
      const isDefer = $(el).attr('defer') !== undefined;
      if (!isAsync && !isDefer) {
        headBlockingScripts++;
      }
    });

    // 10. DOM Element Count
    const domCount = $('*').length;

    // 11. <time> tag present
    const timePresent = $('time').length > 0;

    // 12. Question headings followed by 40-60 word paragraph
    let calibratedQuestions = 0;
    $('h2, h3').each((_, el) => {
      const text = $(el).text().trim();
      if (text.endsWith('?')) {
        const nextP = $(el).nextAll('p').first();
        if (nextP.length) {
          const words = countWords(nextP.text());
          if (words >= 40 && words <= 60) {
            calibratedQuestions++;
          }
        }
      }
    });

    auditResults.push({
      path: route,
      canonical: canonicalHref,
      canonicalMatch,
      titleLength,
      metaDescLength,
      h1Count,
      wordsInMain,
      wordsInBody,
      headings: `${headingsWithId}/${totalHeadings} (${headingIdPct}%)`,
      jsonLdTypes: Array.from(jsonLdTypes).join(', '),
      speakablePresent,
      datePublishedPresent,
      faqMatch,
      images: `${totalImgs} (${modernPct}% mod / ${missingDimensions} no-dim / ${missingLazy} no-lazy)`,
      inputsWithoutLabel,
      headBlockingScripts,
      domCount,
      timePresent,
      calibratedQuestions
    });
  }

  // Print summary table
  console.log('\n================================================================================================');
  console.log('SEO AUDIT REPORT (scripts/seo-audit.mjs)');
  console.log('================================================================================================\n');

  console.log('| Path | CanMatch | H1 | MainWords | HeadingsId% | JSON-LD Types | Speakable | Time | ImgModern% | Dom |');
  console.log('| :--- | :---: | :---: | :---: | :---: | :--- | :---: | :---: | :---: | :---: |');
  for (const r of auditResults) {
    if (r.status) {
      console.log(`| ${r.path} | ${r.status} |`);
    } else {
      console.log(`| ${r.path} | ${r.canonicalMatch ? 'YES' : 'NO'} | ${r.h1Count} | ${r.wordsInMain} | ${r.headings} | ${r.jsonLdTypes.substring(0, 30)} | ${r.speakablePresent ? 'YES' : 'NO'} | ${r.timePresent ? 'YES' : 'NO'} | ${r.images.split(' ')[1]} | ${r.domCount} |`);
    }
  }

  fs.writeFileSync('seo-audit.json', JSON.stringify(auditResults, null, 2));
  console.log('\nFull detailed audit saved to seo-audit.json');
}

audit();

