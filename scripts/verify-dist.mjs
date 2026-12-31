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

// 2. Required EN/ZH paired routes + static assets + resume PDFs
const pairedRoutes = [
  { en: '/', zh: '/zh/', enFile: 'index.html', zhFile: 'zh/index.html' },
  { en: '/viboo/', zh: '/zh/viboo/', enFile: 'viboo/index.html', zhFile: 'zh/viboo/index.html' },
  { en: '/about/', zh: '/zh/about/', enFile: 'about/index.html', zhFile: 'zh/about/index.html' },
  { en: '/resume/', zh: '/zh/resume/', enFile: 'resume/index.html', zhFile: 'zh/resume/index.html' },
  {
    en: '/work/canine-collar/',
    zh: '/zh/work/canine-collar/',
    enFile: 'work/canine-collar/index.html',
    zhFile: 'zh/work/canine-collar/index.html',
  },
  {
    en: '/work/desk-lamp/',
    zh: '/zh/work/desk-lamp/',
    enFile: 'work/desk-lamp/index.html',
    zhFile: 'zh/work/desk-lamp/index.html',
  },
  {
    en: '/work/point-cloud-volume/',
    zh: '/zh/work/point-cloud-volume/',
    enFile: 'work/point-cloud-volume/index.html',
    zhFile: 'zh/work/point-cloud-volume/index.html',
  },
  {
    en: '/work/folding-bike-electronics/',
    zh: '/zh/work/folding-bike-electronics/',
    enFile: 'work/folding-bike-electronics/index.html',
    zhFile: 'zh/work/folding-bike-electronics/index.html',
  },
];

const requiredFiles = [
  ...pairedRoutes.flatMap((p) => [p.enFile, p.zhFile]),
  '404.html',
  'sitemap.xml',
  'robots.txt',
  'favicon.svg',
  'og/default.png',
  'resume/zane-cheng-resume-en.pdf',
  'resume/zane-cheng-resume-zh.pdf',
];

for (const req of requiredFiles) {
  const fullPath = path.join(distDir, req);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing required output in dist/: ${req}`);
  } else if (req.endsWith('.pdf')) {
    const stat = fs.statSync(fullPath);
    if (stat.size < 1024) {
      errors.push(`Resume PDF looks empty or corrupt (${stat.size} bytes): dist/${req}`);
    }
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

// 4. Approved external VIBOO Landing Page strict single-link check
const approvedVibooUrl = 'https://dj.viboo.top/';
const vibooSingleLinkPages = new Set(['index.html', 'zh/index.html']);
const allDistHtmlFiles = distFiles.filter((f) => f.endsWith('.html'));

for (const htmlFile of allDistHtmlFiles) {
  const relPage = path.relative(distDir, htmlFile).replace(/\\/g, '/');
  const html = fs.readFileSync(htmlFile, 'utf8');
  const fullUrlCount = (html.match(/https:\/\/dj\.viboo\.top\//gi) || []).length;
  const hostCount = (html.match(/dj\.viboo\.top/gi) || []).length;
  const hrefCount = (html.match(/href="https:\/\/dj\.viboo\.top\/"/g) || []).length;

  if (vibooSingleLinkPages.has(relPage)) {
    if (fullUrlCount !== 1 || hostCount !== 1 || hrefCount !== 1) {
      errors.push(
        `Expected exact count 1 for ${approvedVibooUrl} / dj.viboo.top in dist/${relPage} (got url=${fullUrlCount}, host=${hostCount}, href=${hrefCount})`
      );
    }
  } else {
    if (fullUrlCount !== 0 || hostCount !== 0) {
      errors.push(
        `Expected 0 occurrences of dj.viboo.top in dist/${relPage} (got url=${fullUrlCount}, host=${hostCount})`
      );
    }
  }
}

// 4b. Verify generated resume PDFs do not contain dj.viboo.top in uncompressed stream text
for (const pdfRel of ['resume/zane-cheng-resume-en.pdf', 'resume/zane-cheng-resume-zh.pdf']) {
  const pdfPath = path.join(distDir, pdfRel);
  if (fs.existsSync(pdfPath)) {
    const raw = fs.readFileSync(pdfPath).toString('latin1');
    if (/dj\.viboo\.top/i.test(raw)) {
      errors.push(`Forbidden dj.viboo.top reference found in binary dist/${pdfRel}`);
    }
  }
}

// 5. Paired EN/ZH hreflang & canonical reciprocity check
const siteOrigin = 'https://zane38775.github.io';
for (const pair of pairedRoutes) {
  const enAbs = `${siteOrigin}${pair.en}`;
  const zhAbs = `${siteOrigin}${pair.zh}`;

  for (const [lang, file, expectedCanonical, expectedHtmlLang] of [
    ['en', pair.enFile, enAbs, 'en'],
    ['zh', pair.zhFile, zhAbs, 'zh-Hans'],
  ]) {
    const fullPath = path.join(distDir, file);
    if (!fs.existsSync(fullPath)) continue;
    const html = fs.readFileSync(fullPath, 'utf8');

    if (!html.includes(`<html lang="${expectedHtmlLang}"`)) {
      errors.push(`Expected <html lang="${expectedHtmlLang}"> in dist/${file}`);
    }
    if (!html.includes(`<link rel="canonical" href="${expectedCanonical}">`)) {
      errors.push(`Missing or mismatched canonical (${expectedCanonical}) in dist/${file}`);
    }
    if (!html.includes(`<link rel="alternate" hreflang="en" href="${enAbs}">`)) {
      errors.push(`Missing hreflang="en" (${enAbs}) in dist/${file}`);
    }
    if (!html.includes(`<link rel="alternate" hreflang="zh-Hans" href="${zhAbs}">`)) {
      errors.push(`Missing hreflang="zh-Hans" (${zhAbs}) in dist/${file}`);
    }
    if (!html.includes(`<link rel="alternate" hreflang="x-default" href="${enAbs}">`)) {
      errors.push(`Missing hreflang="x-default" (${enAbs}) in dist/${file}`);
    }
    const oppositeHref = lang === 'en' ? pair.zh : pair.en;
    if (!html.includes(`href="${oppositeHref}"`)) {
      errors.push(`Missing language switch link to "${oppositeHref}" in dist/${file}`);
    }
  }
}

// 6. Sitemap completeness check (all 16 EN + ZH routes)
const sitemapPath = path.join(distDir, 'sitemap.xml');
if (fs.existsSync(sitemapPath)) {
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  const locCount = (sitemapXml.match(/<loc>/g) || []).length;
  if (locCount !== pairedRoutes.length * 2) {
    errors.push(`Expected ${pairedRoutes.length * 2} <loc> entries in sitemap.xml, got ${locCount}`);
  }
  for (const pair of pairedRoutes) {
    for (const route of [pair.en, pair.zh]) {
      const loc = `<loc>${siteOrigin}${route}</loc>`;
      if (!sitemapXml.includes(loc)) {
        errors.push(`Missing sitemap entry ${loc}`);
      }
    }
  }
}

// 7. Internal link resolution check across dist/*.html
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

console.log(
  `OK: Verified ${distFiles.length} dist files, ${srcFiles.length} src files, ${pairedRoutes.length} EN/ZH paired routes (${pairedRoutes.length * 2} pages), bidirectional hreflang, strict single-link ${approvedVibooUrl} (1 on EN/ZH home, 0 everywhere else), 2 resume PDFs, 0 redline hits, and 0 broken internal links.`
);
