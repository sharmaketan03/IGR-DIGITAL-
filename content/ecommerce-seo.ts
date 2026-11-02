export interface ContentSection {
  id: string;
  heading: string;
  tag: "h2" | "h3";
  paragraphs?: string[];
  bullets?: string[];
  orderedSteps?: { title: string; text: string }[];
}

export interface ComparisonRow {
  factor: string;
  ecommerceSeo: string;
  generalSeo: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const ECOMMERCE_SEO_PAGE_CONTENT = {
  eyebrow: "Comprehensive Store Growth",
  title: "Ecommerce SEO Built to Turn Browsers into Loyal Buyers",
  intro:
    "Ecommerce SEO services are simple steps that help online shops gain more search visibility and store sales. IGR Digital helps merchants fix product pages and sort category layouts. We make sure your shop brings in real buyers ready to purchase goods across the US, UK, Canada, Australia, and India.",
  
  // Section 1: Definition
  definitionSection: {
    id: "what-is-ecommerce-seo",
    heading: "What Is Ecommerce SEO?",
    answerSnippet:
      "Ecommerce SEO is the process of improving an online store to rank higher in search results. It helps online shops show up when shoppers look for products they sell. It brings in steady web visitors and turns them into paying store customers.",
    explanation:
      "Regular websites only focus on simple lead forms. In contrast, online stores have to handle product filters, many URL links, sold-out items, and big catalogs without wasting crawl budgets.",
  },

  // Section 2: Services Included (6 H3 items)
  servicesIncluded: {
    id: "what-our-ecommerce-seo-services-include",
    heading: "What Our Ecommerce SEO Services Include",
    items: [
      {
        id: "ecommerce-technical-seo",
        heading: "Ecommerce Technical SEO Audits and Architecture",
        paragraph:
          "Ecommerce technical SEO is the base of store visibility. We fix slow mobile load times and broken links. We clean up product filters so search engines can read your catalog fast and without waste.",
      },
      {
        id: "category-page-seo",
        heading: "Category Page SEO and Commercial Hierarchy",
        paragraph:
          "Category page SEO helps you rank for broad shopping terms that bring in high sales. We organize items into clear groups, write helpful text, and add direct links so buyers find your top products fast.",
      },
      {
        id: "product-page-seo",
        heading: "Product Page SEO and Conversion Optimization",
        paragraph:
          "Product page SEO tunes item pages to catch buyers ready to order. We write clear product details, add schema code with live prices and stock status, and compress images to help you win more sales.",
      },
      {
        id: "site-structure-internal-linking",
        heading: "Site Structure and Strategic Internal Linking",
        paragraph:
          "Strategic internal linking passes authority from main pages to top products. We build clear paths and related item blocks that help shoppers and search bots move through your store with ease.",
      },
      {
        id: "ecommerce-content-marketing",
        heading: "Ecommerce Content Marketing and Buyer Guides",
        paragraph:
          "Ecommerce content marketing reaches buyers who want advice before they buy. We create simple buying guides and product comparisons that answer questions and guide readers to your product collections.",
      },
      {
        id: "ecommerce-link-building",
        heading: "Ecommerce Link Building and Digital Brand Authority",
        paragraph:
          "Ecommerce link building earns trusted mentions from genuine industry sites. We secure good editorial links that build your store power over time, avoiding low-quality links and spam networks.",
      },
    ],
  },

  // Section 3: Process Steps
  processSection: {
    id: "how-our-ecommerce-seo-process-works",
    heading: "How Our Ecommerce SEO Process Works",
    intro:
      "Our simple 5-step ecommerce SEO plan removes guesswork and builds steady organic store sales over time.",
    steps: [
      {
        title: "Full Store and Technical Audit",
        text: "We review your site to find indexing errors, duplicate pages, and slow loading times that hurt sales.",
      },
      {
        title: "Keyword and Competitor Mapping",
        text: "We pick top shopping terms and map them directly to your best product collections and key items.",
      },
      {
        title: "On-Page and Site Layout Fixes",
        text: "We update page titles, category descriptions, tags, and internal links to help your store rank higher.",
      },
      {
        title: "Helpful Guides and Link Growth",
        text: "We write simple shopping guides and gain high-value editorial mentions to build trust for your store.",
      },
      {
        title: "Ongoing Tracking and Reviews",
        text: "We track organic sales and visitor trends every month, making smart tweaks to keep revenue growing.",
      },
    ],
  },

  // Section 4: Who It Is For
  audienceSection: {
    id: "who-ecommerce-seo-is-for",
    heading: "Who Ecommerce SEO Is For",
    intro:
      "Our ecommerce SEO agency delivers comprehensive SEO for online stores, partnering with retail brands wanting steady sales from organic search.",
    bullets: [
      "Growing DTC Brands: Online stores wanting steady sales without paying more for every ad click.",
      "Stores with Large Catalogs: Shops with thousands of items that need clean layouts to rank properly.",
      "Established Retailers: Known brands wanting to win top ranks over large marketplaces on commercial searches.",
      "Stores Planning Migrations: Merchants changing platform hosts who must protect rankings and sales during redesigns.",
    ],
  },

  // Section 5: Platforms We Work With
  platformsSection: {
    id: "ecommerce-platforms-we-work-with",
    heading: "Ecommerce Platforms We Work With",
    intro:
      "Each shopping platform has unique URL rules and setups. We tailor our technical work to match your store software.",
    platforms: [
      {
        name: "Shopify & Shopify Plus",
        description:
          "We resolve collection URL duplication, clean up tag clutter, and speed up mobile themes for quick browsing.",
      },
      {
        name: "WooCommerce (WordPress)",
        description:
          "We speed up database calls, set custom category filters, and remove plugin bloat to keep your shop fast.",
      },
      {
        name: "Magento (Adobe Commerce)",
        description:
          "We handle complex catalog index setups, layered navigation parameters, and multi-store shops with care.",
      },
      {
        name: "BigCommerce",
        description:
          "We tune faceted filter links, format automated product feeds, and apply clean schema across your site.",
      },
    ],
  },

  // Section 6: Deliverables
  deliverablesSection: {
    id: "what-you-get",
    heading: "What You Get with Our Ecommerce SEO Company",
    intro:
      "When working with IGR Digital, you gain a dedicated growth partner focused on real business sales.",
    items: [
      "Full Store Audit Report: A clear review pointing out every crawl issue, indexing bug, and speed bottleneck.",
      "Clear 90-Day Action Plan: A simple roadmap that tackles high-impact revenue tasks first to drive early wins.",
      "Direct On-Page Optimization: Expert updates to your main collections, product copy, and schema tags.",
      "Clear Monthly Performance Reports: Honest dashboards tracking organic visits, keyword ranks, and sales.",
    ],
  },

  // Section 7: Comparison Table
  comparison: {
    id: "ecommerce-seo-vs-general-seo",
    heading: "Ecommerce SEO vs General SEO",
    intro:
      "Ecommerce optimization requires different methods than basic service websites or small business blogs.",
    headers: ["Factor", "Ecommerce SEO Services", "General Website SEO"],
    rows: [
      {
        factor: "Primary Focus",
        ecommerceSeo: "Product collections, item discovery, and checkout orders",
        generalSeo: "Informational posts, brand trust, and contact lead forms",
      },
      {
        factor: "Main Technical Hurdle",
        ecommerceSeo: "Product filters, crawl budget waste, and duplicate URLs",
        generalSeo: "Basic site architecture and standard canonical tags",
      },
      {
        factor: "Structured Data Setup",
        ecommerceSeo: "Rich Product schema with live pricing, stock, and reviews",
        generalSeo: "Standard Article, Organization, or Local Business schema",
      },
      {
        factor: "Primary Metric",
        ecommerceSeo: "Organic store sales, order values, and completed checkouts",
        generalSeo: "Form inquiries, email signups, and booked phone calls",
      },
    ],
  },

  // Section 8: FAQ items (10 items, strictly 40-60 words each)
  faqs: [
    {
      question: "What is ecommerce SEO?",
      answer:
        "Ecommerce SEO is the process of improving an online store to rank higher in search engines for shopping searches. It combines technical website fixes, category page updates, product page work, and internal links. This work brings high-intent shoppers right to your products, helping you grow sales without paying for every ad click.",
    },
    {
      question: "How does ecommerce SEO differ from regular SEO?",
      answer:
        "Ecommerce SEO focuses directly on driving product sales across large inventories with hundreds of dynamic URLs. While regular SEO targets lead forms and informational articles, ecommerce optimization manages faceted navigation, product variant duplicates, crawl budget constraints, out-of-stock items, and complex Product schema markup across high-converting category and product pages.",
    },
    {
      question: "What is included in your ecommerce SEO services?",
      answer:
        "Our ecommerce SEO services include in-depth technical store audits, category page optimization, product page enhancements, site architecture restructuring, faceted navigation fixes, and custom Product schema markup. We also produce transactional buyer guides, earn high-quality editorial backlinks, and deliver transparent monthly reporting focused on organic revenue, orders, and keyword visibility.",
    },
    {
      question: "How long does ecommerce SEO take to show results?",
      answer:
        "Ecommerce SEO typically shows initial ranking and traffic improvements within two to three months, with stronger organic revenue growth developing between four and six months. Actual timelines depend on your catalog size, website authority, and competition level. We establish clear milestones and review progress with you every month.",
    },
    {
      question: "How much do ecommerce SEO services cost?",
      answer:
        "Our monthly SEO plans start from $199 to $349 per month as shown in our pricing packages. The exact investment depends on your store catalog size, market competition, and target goals. We review your website during your free audit and provide a transparent, customized proposal tailored to your needs.",
    },
    {
      question: "Which ecommerce platforms do you work with?",
      answer:
        "We optimize stores built on Shopify, WooCommerce, Magento, BigCommerce, and custom web builds. Every platform features unique URL logic, canonical rules, and app ecosystems. Our specialists tailor technical clean-up strategies, structured data markup, and page speed enhancements directly to the specific technical requirements of your platform.",
    },
    {
      question: "Do you guarantee first-page Google rankings?",
      answer:
        "No honest agency can guarantee specific Google rankings because search algorithms update frequently and competitor activity changes constantly. We do not make false promises. Instead, we commit to proven search best practices, rigorous technical execution, clear deliverables, and transparent monthly reporting that tracks organic traffic, leads, and store revenue.",
    },
    {
      question: "How do you report ecommerce SEO performance?",
      answer:
        "We provide transparent monthly reports focused on tangible business metrics rather than vanity numbers alone. Our reporting tracks organic store visits, non-branded keyword rankings, assisted conversions, and organic revenue generated. We review these insights with you regularly to highlight campaign progress and outline optimization priorities for the coming month.",
    },
    {
      question: "What are the best SEO practices for ecommerce websites?",
      answer:
        "Best practices for ecommerce SEO include creating distinct category descriptions, managing faceted navigation with canonical tags, optimizing product titles and image alt attributes, and deploying Product schema. Maintaining fast mobile load speeds, ensuring clean internal linking between collections, and publishing buyer comparison guides also drive substantial organic sales improvements.",
    },
    {
      question: "How do I improve product page SEO?",
      answer:
        "To improve product page SEO, write unique product descriptions highlighting benefits rather than copying manufacturer copy. Include descriptive page titles with model names, add comprehensive Product structured data with availability and pricing, compress product photography, and link contextually from related category collections to boost search visibility and conversion rates.",
    },
  ],
};
