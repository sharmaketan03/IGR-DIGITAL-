import fs from 'fs';

const content = fs.readFileSync('./app/services/[slug]/page.tsx', 'utf8');
const lines = content.split('\n');

const ifSlugs = [];
for (let i = 1259; i < lines.length; i++) {
  const line = lines[i];
  if (line.includes('if (slug ===') || line.includes('if (slug ===')) {
    ifSlugs.push({ line: i + 1, text: line.trim() });
  }
}
console.log('Special slug blocks in ServiceDynamicPage:');
console.log(JSON.stringify(ifSlugs, null, 2));

