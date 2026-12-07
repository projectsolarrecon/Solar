import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const SITE_ORIGIN = 'https://thesolarproject.org';
const FORBIDDEN_ORIGIN = ['https://solar', 'project.org'].join('');
const TEXT_EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.html', '.txt', '.xml']);

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(fullPath));
    else if (TEXT_EXTENSIONS.has(path.extname(entry.name))) files.push(fullPath);
  }
  return files;
}

const filesToCheck = [
  ...(await walk(path.join(ROOT, 'src'))),
  ...(await walk(path.join(ROOT, 'public'))),
  path.join(ROOT, 'index.html'),
];

const forbiddenHits = [];
for (const file of filesToCheck) {
  const content = await readFile(file, 'utf8');
  if (!content.includes(FORBIDDEN_ORIGIN)) continue;
  forbiddenHits.push(path.relative(ROOT, file).replaceAll('\\', '/'));
}

if (forbiddenHits.length) {
  throw new Error(
    `Deprecated site origin found in indexing-facing files:\n${forbiddenHits.map((file) => ` - ${file}`).join('\n')}`,
  );
}

const robots = await readFile(path.join(ROOT, 'public', 'robots.txt'), 'utf8');
const expectedSitemapDeclaration = `Sitemap: ${SITE_ORIGIN}/sitemap.xml`;
if (!robots.includes(expectedSitemapDeclaration)) {
  throw new Error(`robots.txt must contain: ${expectedSitemapDeclaration}`);
}

const sitemap = await readFile(path.join(ROOT, 'public', 'sitemap.xml'), 'utf8');
const requiredUrls = [
  `${SITE_ORIGIN}/blog/the-man-on-the-map-wasnt-the-danger`,
  `${SITE_ORIGIN}/resources/state-registry/states/hi`,
  `${SITE_ORIGIN}/resources/risk-assessment-guide`,
  `${SITE_ORIGIN}/resources/registry-effectiveness-evidence-guide`,
];

for (const url of requiredUrls) {
  if (!sitemap.includes(`<loc>${url}</loc>`)) {
    throw new Error(`Generated sitemap is missing expected canonical URL: ${url}`);
  }
}

const forbiddenSitemapFragments = [
  '/resources/resource-guide-sandbox',
  '/resources/legislative-tracker/2099-',
  '/resources/state-registry/states/ss',
  '/resources/state-registry/states/xf',
  '/resources/state-registry/states/xo',
  '/resources/state-registry/states/xt',
];
for (const fragment of forbiddenSitemapFragments) {
  if (sitemap.includes(fragment)) {
    throw new Error(`Generated sitemap contains a non-indexable preview route: ${fragment}`);
  }
}

const app = await readFile(path.join(ROOT, 'src', 'App.tsx'), 'utf8');
const blog = await readFile(path.join(ROOT, 'src', 'data', 'blogPosts.ts'), 'utf8');
const routes = new Set([...app.matchAll(/<Route\b[^>]*\bpath=["']([^"']+)["'][^>]*>/g)].map(match => match[1]));
const blogPaths = [...blog.matchAll(/(?:\bpath|["']path["'])\s*:\s*["'](\/blog\/[^"']+)["']/g)].map(match => match[1]);
if (!blogPaths.length) throw new Error('No published blog paths found.');
for (const route of new Set([...blogPaths, '/blog/archive'])) {
  if (!routes.has(route) || !sitemap.includes('<loc>' + SITE_ORIGIN + route + '</loc>')) {
    throw new Error('Missing routed or sitemap-listed blog page: ' + route);
  }
}
const archive = await readFile(path.join(ROOT, 'src', 'pages', 'BlogArchive.tsx'), 'utf8');
const blogPage = await readFile(path.join(ROOT, 'src', 'pages', 'Blog.tsx'), 'utf8');
if (!archive.includes('allBlogPosts') || !archive.includes('to={post.path}') || !blogPage.includes('to="/blog/archive"')) {
  throw new Error('Blog archive must link published metadata from the blog landing page.');
}
const redirects = await readFile(path.join(ROOT, 'public', '_redirects'), 'utf8');
const housingRedirect = /^\/resources\/housing-search\s+\/resources\/housing-search-guide\s+301\s*$/m;
const fallback = /^\/\*\s+\/index\.html\s+200\s*$/m;
const redirectMatch = housingRedirect.exec(redirects);
const fallbackMatch = fallback.exec(redirects);
if (!redirectMatch || !fallbackMatch || redirectMatch.index > fallbackMatch.index ||
    sitemap.includes('<loc>' + SITE_ORIGIN + '/resources/housing-search</loc>') ||
    !sitemap.includes('<loc>' + SITE_ORIGIN + '/resources/housing-search-guide</loc>')) {
  throw new Error('Legacy housing redirect must precede the SPA fallback and point to the canonical guide.');
}

console.log('Indexing configuration checks passed.');
