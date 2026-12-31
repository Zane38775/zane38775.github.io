import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const srcDir = path.join(root, 'src');

const errors = [];

if (!fs.existsSync(distDir)) {
  console.error('ERROR: dist/ directory does not exist. Run npm run build first.');
  process.exit(1);
}

function walk(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, results);
    } else {
      results.push(full);
    }
  }
  return results;
}

const distFiles = walk(distDir);
const srcFiles = walk(srcDir);

// 1. Forbidden legacy paths / archives in dist/
const forbiddenPathPatterns = [
  /(^|[\\/])_rev2([\\/]|$)/i,
  /(^|[\\/])_review([\\/]|$)/i,
  /(^|[\\/])_spec([\\/]|$)/i,
  /(^|[\\/])site\.zip$/i,
  /(^|[\\/])ziqdg3Oe$/i,
  /(^|[\\/])_covcheck\.png$/i,
  /\.zip$/i,
];

for (const file of distFiles) {
  const rel = path.relative(distDir, file);
  for (const rx of forbiddenPathPatterns) {
    if (rx.test(rel)) {
      errors.push(`Forbidden legacy/archive file in dist/: ${rel}`);
    }
  }
}

// 2. Required output files
const requiredFiles = [
  'index.html',
  'viboo/index.html',
  'about/index.html',
  'resume/index.html',
  'work/canine-collar/index.html',
  'work/desk-lamp/index.html',
  'work/point-cloud-volume/index.html',
  '404.html',
  'sitemap.xml',
  'robots.txt',
  'favicon.svg',
  'og/default.png',
];

for (const req of requiredFiles) {
  if (!fs.existsSync(path.join(distDir, req))) {
    errors.push(`Missing required output in dist/: ${req}`);
  }
}

// 3. Redline text scan across src/ and dist/
const textExts = new Set(['.html', '.css', '.js', '.mjs', '.ts', '.astro', '.md', '.json', '.xml', '.txt', '.svg']);
const forbiddenTextRules = [
  { label: 'Brand term (Teenage Engineering)', rx: /teenage\s+engineering/i },
  { label: 'Brand term (TE style)', rx: /TE\s*风格/i },
  { label: 'Private phone number', rx: /6228[\s-]?7270/i },
  { label: 'Windows local path', rx: /\b[CD]:\\|C:\/Users|D:\/DJ/i },
  { label: 'Simulated telemetry label', rx: /LIVE\s+IMU/i },
  { label: 'Unconfirmed financing/oral terms', rx: /xbotpark|50,000\s*\+\s*500,000|12\.5%/i },
  { label: 'Timed-out external link', rx: /dj\.viboo\.top/i },
];

for (const file of [...srcFiles, ...distFiles]) {
  const ext = path.extname(file).toLowerCase();
  if (!textExts.has(ext)) continue;
  const content = fs.readFileSync(file, 'utf8');
  const rel = path.relative(root, file);
  for (const rule of forbiddenTextRules) {
    if (rule.rx.test(content)) {
      errors.push(`Redline match [${rule.label}] in ${rel}`);
    }
  }
}

// 4. Internal link resolution check across dist/*.html
const htmlFiles = distFiles.filter((f) => f.endsWith('.html'));
const hrefRegex = /href="([^"]+)"/g;

for (const htmlFile of htmlFiles) {
  const content = fs.readFileSync(htmlFile, 'utf8');
  const relHtml = path.relative(distDir, htmlFile);
  let match;
  while ((match = hrefRegex.exec(content)) !== null) {
    const rawHref = match[1];
    if (
      rawHref.startsWith('http://') ||
      rawHref.startsWith('https://') ||
      rawHref.startsWith('mailto:') ||
      rawHref.startsWith('#')
    ) {
      continue;
    }
    const cleanPath = rawHref.split('#')[0].split('?')[0];
    if (!cleanPath.startsWith('/')) continue;

    const target = cleanPath.endsWith('/')
      ? path.join(distDir, cleanPath.slice(1), 'index.html')
      : path.join(distDir, cleanPath.slice(1));

    if (!fs.existsSync(target)) {
      errors.push(`Broken internal link "${rawHref}" in dist/${relHtml}`);
    }
  }
}

if (errors.length > 0) {
  console.error('DIST VERIFICATION FAILED:');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(`OK: Verified ${distFiles.length} dist files and ${srcFiles.length} src files with 0 redline hits and 0 broken internal links.`);
