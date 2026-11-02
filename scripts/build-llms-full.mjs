import fs from "fs";
import path from "path";

const KEY_PAGES = [
  { url: "https://igrdigital.com/", path: "out/index.html" },
  { url: "https://igrdigital.com/about/", path: "out/about/index.html" },
  { url: "https://igrdigital.com/team/", path: "out/team/index.html" },
  { url: "https://igrdigital.com/services/seo/", path: "out/services/seo/index.html" },
  { url: "https://igrdigital.com/services/ai-search/", path: "out/services/ai-search/index.html" },
  { url: "https://igrdigital.com/aeo-services/", path: "out/aeo-services/index.html" },
  { url: "https://igrdigital.com/services/ppc-advertising/", path: "out/services/ppc-advertising/index.html" },
  { url: "https://igrdigital.com/content-marketing-services/", path: "out/content-marketing-services/index.html" },
  { url: "https://igrdigital.com/social-media-services/", path: "out/social-media-services/index.html" },
  { url: "https://igrdigital.com/ecommerce-seo-services/", path: "out/ecommerce-seo-services/index.html" },
  { url: "https://igrdigital.com/shopify-seo-services/", path: "out/shopify-seo-services/index.html" },
  { url: "https://igrdigital.com/wordpress-seo-services/", path: "out/wordpress-seo-services/index.html" },
  { url: "https://igrdigital.com/link-building-services/", path: "out/link-building-services/index.html" },
  { url: "https://igrdigital.com/case-studies/", path: "out/case-studies/index.html" },
  { url: "https://igrdigital.com/pricing/", path: "out/pricing/index.html" },
  { url: "https://igrdigital.com/free-website-audit-services/", path: "out/free-website-audit-services/index.html" },
  { url: "https://igrdigital.com/contact/", path: "out/contact/index.html" },
  { url: "https://igrdigital.com/blog/", path: "out/blog/index.html" },
  { url: "https://igrdigital.com/privacy-policy/", path: "out/privacy-policy/index.html" },
  { url: "https://igrdigital.com/terms/", path: "out/terms/index.html" },
];

function cleanText(str) {
  return str
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

let fullText = `# IGR Digital - Comprehensive Documentation (llms-full.txt)

> Full documentation index concatenating official titles, meta descriptions, primary headings, and section topics from verified pages of https://igrdigital.com.

`;

KEY_PAGES.forEach((page) => {
  if (!fs.existsSync(page.path)) return;
  const html = fs.readFileSync(page.path, "utf8");

  // Title
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? cleanText(titleMatch[1]) : "";

  // Description
  const descMatch =
    html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i) ||
    html.match(/<meta\s+content=["']([^"']+)["']\s+name=["']description["']/i);
  const description = descMatch ? cleanText(descMatch[1]) : "";

  // H1
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const h1 = h1Match ? cleanText(h1Match[1]) : "";

  // H2 headings
  const h2Regex = /<h2[^>]*>([\s\S]*?)<\/h2>/gi;
  const h2List = [];
  let match;
  while ((match = h2Regex.exec(html)) !== null) {
    const text = cleanText(match[1]);
    if (text && !h2List.includes(text)) {
      h2List.push(text);
    }
  }

  fullText += `## ${title || page.url}\n`;
  fullText += `- URL: ${page.url}\n`;
  if (description) fullText += `- Summary: ${description}\n`;
  if (h1) fullText += `- Primary Heading: ${h1}\n`;
  if (h2List.length > 0) {
    fullText += `- Key Sections:\n`;
    h2List.slice(0, 10).forEach((heading) => {
      fullText += `  - ${heading}\n`;
    });
  }
  fullText += `\n---\n\n`;
});

fs.writeFileSync(path.join("public", "llms-full.txt"), fullText, "utf8");
console.log("Successfully generated public/llms-full.txt");

