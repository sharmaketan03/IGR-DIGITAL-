const fs = require('fs');

let layout = fs.readFileSync('app/(site)/layout.tsx', 'utf8');

const target = `export const metadata: Metadata = {
  metadataBase: new URL("https://igrdigital.com"),
  title: {
    default: "SEO & Digital Marketing Agency | AI Search | IGR Digital",
    template: "%s | IGR Digital",
  },
  description:
    "IGR Digital is an SEO and digital marketing agency offering SEO, AI search, PPC and content. Get a free SEO audit and a clear growth plan.",
  archives: ["/sitemap.xml"],
};`;

const replacement = `export const metadata: Metadata = {
  metadataBase: new URL("https://igrdigital.com"),
  title: {
    default: "SEO & Digital Marketing Agency | AI Search | IGR Digital",
    template: "%s",
  },
  description:
    "IGR Digital is an SEO and digital marketing agency offering SEO, AI search, PPC and content. Get a free SEO audit and a clear growth plan.",
  archives: ["/sitemap.xml"],
};`;

if (layout.includes(target)) {
  layout = layout.replace(target, replacement);
  fs.writeFileSync('app/(site)/layout.tsx', layout, 'utf8');
  console.log('Successfully updated app/(site)/layout.tsx template to %s');
} else if (layout.includes(target.replace(/\n/g, '\r\n'))) {
  layout = layout.replace(target.replace(/\n/g, '\r\n'), replacement.replace(/\n/g, '\r\n'));
  fs.writeFileSync('app/(site)/layout.tsx', layout, 'utf8');
  console.log('Successfully updated app/(site)/layout.tsx template to %s (CRLF)');
} else {
  console.log('Target block not found directly');
}

