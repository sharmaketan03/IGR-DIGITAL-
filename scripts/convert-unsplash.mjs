import fs from 'fs';
import path from 'path';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const full = path.join(dir, file);
    const stat = fs.statSync(full);
    if (stat && stat.isDirectory()) {
      if (!full.includes('node_modules') && !full.includes('.next') && !full.includes('out') && !full.includes('.git') && !full.includes('scripts')) {
        results = results.concat(walk(full));
      }
    } else {
      if (file.endsWith('.ts') || file.endsWith('.tsx') || file.endsWith('.js') || file.endsWith('.jsx')) {
        results.push(full);
      }
    }
  });
  return results;
}

const files = walk('.');
let totalReplacements = 0;

files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  if (content.includes('images.unsplash.com')) {
    // Regex matching unsplash URLs
    const newContent = content.replace(/https:\/\/images\.unsplash\.com\/[^"'\s`]+/g, (match) => {
      if (match.includes('fm=webp')) return match;
      if (match.includes('?')) {
        return match + '&fm=webp';
      } else {
        return match + '?auto=format&fit=crop&fm=webp';
      }
    });

    if (newContent !== content) {
      totalReplacements++;
      fs.writeFileSync(f, newContent, 'utf8');
      console.log('Updated:', f);
    }
  }
});

console.log(`Updated ${totalReplacements} files with fm=webp.`);

