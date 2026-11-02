import fs from 'fs';

let content = fs.readFileSync('./app/services/[slug]/page.tsx', 'utf8');

// Replace all occurrences of const canonicalUrl = "https://igrdigital.com..."; with const canonicalUrl = buildUrl(getServiceUrl(slug));
const regex1 = /const canonicalUrl = "https:\/\/igrdigital\.com[^"]*";/g;
const regex2 = /const canonicalUrl = `https:\/\/igrdigital\.com\${getServiceUrl\(slug\)}`;/g;

let count = 0;
content = content.replace(regex1, () => {
  count++;
  return 'const canonicalUrl = buildUrl(getServiceUrl(slug));';
});

content = content.replace(regex2, () => {
  count++;
  return 'const canonicalUrl = buildUrl(getServiceUrl(slug));';
});

console.log(`Replaced ${count} hardcoded canonicalUrl assignments.`);
fs.writeFileSync('./app/services/[slug]/page.tsx', content, 'utf8');

