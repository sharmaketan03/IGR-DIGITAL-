import fs from 'fs';

const html = fs.readFileSync('out/case-studies/index.html', 'utf8');
const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);

if (match) {
  const parsed = JSON.parse(match[1]);
  console.log('Case studies schema nodes:', parsed['@graph']?.map(g => g['@type']));
  console.log('\nOrganization node:');
  console.log(parsed['@graph']?.find(g => g['@type'] === 'Organization'));
  console.log('\nCollectionPage node:');
  console.log(parsed['@graph']?.find(g => g['@type'] === 'CollectionPage'));
} else {
  console.log('No schema found in case studies');
}

