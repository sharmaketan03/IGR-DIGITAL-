import fs from 'fs';
import path from 'path';

const outDir = path.resolve('out');

function getAllHtmlFiles(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getAllHtmlFiles(filePath, fileList);
    } else if (file.endsWith('.html')) {
      fileList.push(filePath);
    }
  }
  return fileList;
}

const htmlFiles = getAllHtmlFiles(outDir);
console.log('Total HTML files generated in out/:', htmlFiles.length);

const existingRoutes = new Set();
for (const file of htmlFiles) {
  let rel = path.relative(outDir, file).replace(/\\/g, '/');
  if (rel === 'index.html') {
    existingRoutes.add('/');
  } else if (rel.endsWith('/index.html')) {
    existingRoutes.add('/' + rel.replace(/\/index\.html$/, '') + '/');
  } else if (rel.endsWith('.html')) {
    existingRoutes.add('/' + rel.replace(/\.html$/, '') + '/');
  }
}

console.log('Total valid routes on site:', existingRoutes.size);

// Extract all internal href links from HTML files
const internalLinks = new Map(); // url -> array of source pages
const routeRegex = /href=["'](\/[^"'#?]*)/g;

for (const file of htmlFiles) {
  let rel = path.relative(outDir, file).replace(/\\/g, '/');
  let sourceRoute = rel === 'index.html' ? '/' : '/' + rel.replace(/\/index\.html$/, '').replace(/\.html$/, '') + '/';
  
  const content = fs.readFileSync(file, 'utf8');
  let match;
  while ((match = routeRegex.exec(content)) !== null) {
    let url = match[1];
    if (!url.match(/\.(webp|png|jpg|jpeg|svg|ico|css|js|json|xml|txt|pdf|mp4)$/i)) {
      if (!url.endsWith('/')) url = url + '/';
      if (!internalLinks.has(url)) {
        internalLinks.set(url, new Set());
      }
      internalLinks.get(url).add(sourceRoute);
    }
  }
}

console.log('Total unique internal page links found across the site:', internalLinks.size);

const missing404Links = [];
for (const [link, sources] of internalLinks.entries()) {
  if (!existingRoutes.has(link) && link !== '/_not-found/') {
    missing404Links.push({
      link,
      sourcesCount: sources.size,
      sampleSources: Array.from(sources).slice(0, 3)
    });
  }
}

missing404Links.sort((a, b) => b.sourcesCount - a.sourcesCount || a.link.localeCompare(b.link));

console.log('Total missing / 404 links linked in the website:', missing404Links.length);

fs.writeFileSync('missing-404-report.json', JSON.stringify({
  totalHtmlGenerated: htmlFiles.length,
  totalValidRoutes: existingRoutes.size,
  totalUniqueInternalLinksFound: internalLinks.size,
  missingCount: missing404Links.length,
  missingLinks: missing404Links,
  existingRoutesList: Array.from(existingRoutes).sort()
}, null, 2));

console.log('Report written to missing-404-report.json');

