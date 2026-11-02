import { MetadataRoute } from "next";
import { getAllLocationRoutes } from "@/components/Data/locations";
import { getServiceUrl } from "@/components/Data/serviceRoutes";
import { buildUrl } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // 1. Static Core Pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: buildUrl("/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: buildUrl("/about/"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: buildUrl("/services/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: buildUrl("/digital-marketing/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    // {
    //   url: buildUrl("/locations/"),
    //   lastModified: now,
    //   changeFrequency: "weekly",
    //   priority: 0.9,
    // },
    {
      url: buildUrl("/case-studies/"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: buildUrl("/resources/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: buildUrl("/contact/"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  // 2. Individual Service Pages for Google Search Console
  const serviceSlugs = [
    "ecommerce-seo",
    "shopify-seo",
    "wordpress-seo",
    "webflow-seo",
    "link-building",
    "guest-posting",
    "digital-pr",
    "custom-seo",
    "enterprise-seo",
    "on-page-seo",
    "local-seo",
    "technical-audit",
    "consultancy",
    "free-audit",
    "ai-seo",
    "aeo",
    "ppc",
    "google-ads",
    "meta-ads",
    "linkedin-ads",
    "content-marketing",
    "social-media",
    "ecommerce-marketing",
    "b2b-marketing",
    "performance-marketing",
  ];

  const servicePages: MetadataRoute.Sitemap = serviceSlugs.map((slug) => ({
    url: buildUrl(getServiceUrl(slug)),
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));
  // const locationRoutes = getAllLocationRoutes();
  // const programmaticLocationPages: MetadataRoute.Sitemap = locationRoutes.map((route) => ({
  //   url: `${baseUrl}${route.path}`,
  //   lastModified: now,
  //   changeFrequency: "weekly",
  //   priority: route.priority,
  // }));

  return [...staticPages, ...servicePages];
}
