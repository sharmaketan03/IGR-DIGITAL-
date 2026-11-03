/**
 * Site Configuration for IGR Digital
 * Central location for verified company metadata, contact information, social links, and dates.
 * All unconfirmed or external items are marked with TODO comments.
 */

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-5MW217YYEX";
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-TSW9WWBX";
export const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID ?? "z7qd7b4rs0";

// NOTE: the same value in the format "google-site-verification=<token>" is the DNS TXT record format. If Search Console rejects the meta tag, the owner should either add the TXT record in DNS, or copy the exact HTML tag from Search Console.
export const GOOGLE_SITE_VERIFICATION = "XBoaToCeuBMCnFQvm4tNv-73JUqua0hoI8fTSNMdTTo";

export const siteConfig = {
  name: "IGR Digital",
  legalName: "IGR Digital Marketing Agency",
  url: "https://igrdigital.com",
  description:
    "IGR Digital is a full-service SEO and digital marketing agency offering SEO, AI search optimization, paid media and content marketing.",
  
  // Publication / Update timestamps
  // Task 4: Standardized constant for <time> tag, visible footer text, and JSON-LD WebPage dateModified/datePublished
  datePublished: "2024-01-15T08:00:00+05:30", // TODO: fill real value if different from launch date
  dateModified: "2026-10-31T01:00:00+05:30",
  lastUpdatedText: "October 2026",
  lastUpdatedDateOnly: "2026-10-31",

  // Contact Information
  telephone: "+919772925270", // Primary Phone & WhatsApp
  telephoneFormatted: "+91 97729 25270",
  secondaryTelephone: "+917357670556", // Secondary Phone
  secondaryTelephoneFormatted: "+91 73576 70556",
  email: "igrdigital15@gmail.com",
  whatsappHref: "https://wa.me/919772925270",
  
  // Address Information - Only office: Pratap Nagar, Jaipur, Rajasthan, India
  // TODO: fill real street address and PIN code
  address: {
    streetAddress: "Pratap Nagar", // TODO: fill full street address
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    postalCode: "302033", // TODO: fill exact PIN code
    addressCountry: "IN",
    formatted: "Pratap Nagar, Jaipur, Rajasthan, India",
  },

  // Social Profile URLs (Round 1 & 2 TODO: fill real official company profiles)
  socialLinks: {
    facebook: "https://www.facebook.com/igrdigital/", // TODO: fill real value
    instagram: "https://www.instagram.com/igrdigital/", // TODO: fill real value
    linkedin: "https://www.linkedin.com/company/igrdigital/", // TODO: fill real value
    twitter: "https://x.com/igrdigital", // TODO: fill real value
    youtube: "https://www.youtube.com/@igrdigital", // TODO: fill real value
  },

  // Logos and media
  logoUrl: "https://igrdigital.com/Brand-clean.webp",
};

/**
 * Builds a canonical absolute URL adhering strictly to siteConfig.url and trailingSlash: true.
 * @param path Relative path, e.g. "/ecommerce-seo-services" or "about"
 */
export function buildUrl(path: string = "/"): string {
  const base = siteConfig.url.replace(/\/+$/, "");
  let cleanPath = path.trim();
  if (!cleanPath.startsWith("/")) {
    cleanPath = `/${cleanPath}`;
  }
  // Remove trailing slashes then append single trailing slash
  cleanPath = cleanPath.replace(/\/+$/, "") + "/";
  // For root path, cleanPath becomes "/"
  return `${base}${cleanPath}`;
}

/**
 * Homepage FAQs: Task 5 Updated 40-60 word answer paragraphs
 * Kept identical across rendered DOM (FAQSection) and Schema.org FAQPage JSON-LD.
 */
export const HOMEPAGE_FAQS = [
  {
    question: "What does an SEO and digital marketing agency do?",
    answer:
      "An SEO and digital marketing agency helps a business get found and chosen online. That usually means improving organic search visibility, running paid campaigns such as Google Ads, creating useful content, improving how the website converts visitors, and reporting clearly on which activity produces enquiries and customers.",
  },
  {
    question: "Which services does IGR Digital offer?",
    answer:
      "IGR Digital offers SEO (technical, on-page, local, ecommerce, enterprise and link building), AI search optimization (AI SEO, AEO and GEO), paid media (Google Ads, Meta ads and LinkedIn ads), performance marketing, content marketing, social media management and web development, all planned together around your business goals.",
  },
  {
    question: "How much do your services cost?",
    answer:
      "Our plans start from $199 to $349 per month depending on the service, as shown in the pricing section. The final cost depends on your website, competition, markets and goals. Ad spend is separate and paid directly to the advertising platform. Contact us for a customized quote based on your needs.",
  },
  {
    question: "How long does SEO take to show results?",
    answer:
      "SEO usually builds over months, not weeks. Timelines depend on your website, your competitors and where you are starting from, and no honest agency can promise a specific ranking or date. At the start of the work we agree milestones and the measures we will use to track progress together.",
  },
  {
    question: "What are AI SEO, AEO and GEO, and do I need them?",
    answer:
      "AI SEO makes your brand and content easy for tools such as ChatGPT, Perplexity and Google AI Overviews to understand and cite. AEO structures content to answer questions directly, and GEO builds the entity and citation signals AI systems rely on. Most businesses benefit from combining all three with core SEO.",
  },
  {
    question: "How do you report results?",
    answer:
      "We report on the measures agreed at the start, such as organic traffic, keyword visibility, leads, cost per lead and conversions. We focus on business results, not just rankings, and we review the numbers with you regularly so you can see what is working and decide where to invest next.",
  },
  {
    question: "What happens after I contact you?",
    answer:
      "You share your website and goals, and we review them and get back to you. If it looks like a good fit, we hold a discovery call to understand your business. We then send a proposal that covers the scope, deliverables and pricing, so you know exactly what to expect before any work begins.",
  },
  {
    question: "Do you work with clients outside India?",
    answer:
      "Yes. We work with businesses in the US, UK, Canada, Australia, India and other markets, and we schedule calls to suit your time zone. Our team plans SEO, paid media and content around your local market, search language and customers, wherever your business is based.",
  },
  {
    question: "Do you guarantee rankings or leads?",
    answer:
      "No. Nobody controls Google or AI assistants, so no honest agency can guarantee rankings or leads. We commit to a clear plan, the agreed work and honest reporting, and we measure progress against your goals so you always know where your campaigns stand and what we will do next.",
  },
  {
    question: "Do I need a long-term contract?",
    answer:
      "No. We offer flexible plans with no long-term contracts, built around your goals. You can start with the service that matters most, such as SEO, PPC or AI SEO, and adjust the scope as your business needs change, with clear terms agreed before we begin any work.",
  },
];
