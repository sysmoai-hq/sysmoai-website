/**
 * Post-build script: generates per-route static HTML files with the correct
 * <title>, <meta>, canonical, OG, and JSON-LD tags baked in, so crawlers
 * that fetch any URL see page-specific meta — not the generic SPA shell.
 *
 * Each file also carries the page's prerendered body (headings, text, links),
 * rendered at build time from the same React components by the SSR bundle in
 * dist/server. Crawlers that do not run JavaScript therefore read the real
 * content. In the browser the app still mounts with createRoot and replaces
 * this markup; it is a static snapshot, not hydrated.
 *
 * Also generates an up-to-date sitemap.xml from the same route config.
 *
 * Run: tsx scripts/generate-static.ts  (after both vite builds, see "build"
 * in package.json)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist', 'public');

// tsx resolves .js → .ts automatically in Node ESM mode
const { seoConfig } = (await import('../src/data/seo.js')) as typeof import('../src/data/seo');
const { blogPosts } = (await import('../src/data/blogPosts.js')) as typeof import('../src/data/blogPosts');
const { blogPostsMeta } = (await import('../src/data/blogMeta.js')) as typeof import('../src/data/blogMeta');
const { priceFor, priceLabel } = (await import('../src/data/prices.js')) as typeof import('../src/data/prices');
const { toBlogMeta } = (await import('../src/data/blogMetaRule.js')) as typeof import('../src/data/blogMetaRule');

// ---------------------------------------------------------------------------
// 0. blogMeta.ts (what the browser uses for titles and descriptions) must
//    match blogPosts.ts, or a page's tags change once JavaScript runs.
// ---------------------------------------------------------------------------

if (JSON.stringify(blogPostsMeta) !== JSON.stringify(blogPosts.map(toBlogMeta))) {
  console.error('ERROR: src/data/blogMeta.ts is out of date with blogPosts.ts. Run "pnpm run sync:blog-meta".');
  process.exit(1);
}

// ---------------------------------------------------------------------------
// 1. Read the base index.html produced by vite build
// ---------------------------------------------------------------------------

const indexPath = path.join(DIST, 'index.html');
if (!fs.existsSync(indexPath)) {
  console.error(`ERROR: ${indexPath} not found. Run "vite build" first.`);
  process.exit(1);
}

// The "/" route overwrites dist/public/index.html with the prerendered home
// page, so the untouched shell from vite build is kept beside the SSR bundle.
// A fresh vite build refreshes the copy; running this script again reuses it.
const ROOT_PLACEHOLDER = '<div id="root"></div>';
const SERVER_DIR = path.join(ROOT, 'dist', 'server');
const shellPath = path.join(SERVER_DIR, 'shell.html');
const builtIndexHtml = fs.readFileSync(indexPath, 'utf-8');
if (builtIndexHtml.includes(ROOT_PLACEHOLDER)) {
  fs.mkdirSync(SERVER_DIR, { recursive: true });
  fs.writeFileSync(shellPath, builtIndexHtml, 'utf-8');
} else if (!fs.existsSync(shellPath)) {
  console.error(`ERROR: ${ROOT_PLACEHOLDER} not found in ${indexPath} and no saved shell at ${shellPath}. Run "vite build" first.`);
  process.exit(1);
}
const baseHtml = fs.readFileSync(shellPath, 'utf-8');

const serverEntryPath = path.join(SERVER_DIR, 'entry-server.js');
if (!fs.existsSync(serverEntryPath)) {
  console.error(
    `ERROR: ${serverEntryPath} not found. Run "vite build --ssr src/entry-server.tsx --outDir dist/server" first.`,
  );
  process.exit(1);
}
const { render } = (await import(pathToFileURL(serverEntryPath).href)) as typeof import('../src/entry-server');

// ---------------------------------------------------------------------------
// 2. Helper: inject page-specific tags into the HTML shell
// ---------------------------------------------------------------------------

function escAttr(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function escText(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildHead(
  title: string,
  description: string,
  canonical: string,
  ogTitle: string,
  ogDescription: string,
  ogImage: string,
  ogType: string,
  schemas: unknown[],
): string {
  const schemaBlocks = schemas
    .map(
      (s, i) =>
        `  <script type="application/ld+json" data-page-schema="${i}">${JSON.stringify(s)}</script>`,
    )
    .join('\n');

  return `  <title>${escText(title)}</title>
  <meta name="description" content="${escAttr(description)}" />
  <link rel="canonical" href="${escAttr(canonical)}" />
  <meta property="og:title" content="${escAttr(ogTitle)}" />
  <meta property="og:description" content="${escAttr(ogDescription)}" />
  <meta property="og:url" content="${escAttr(canonical)}" />
  <meta property="og:image" content="https://sysmoai.com/opengraph.jpg" />
  <meta property="og:type" content="${escAttr(ogType)}" />
  <meta property="og:site_name" content="SYSmoAI" />
  <meta property="og:locale" content="en_US" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@sysmoai" />
  <meta name="twitter:title" content="${escAttr(ogTitle)}" />
  <meta name="twitter:description" content="${escAttr(ogDescription)}" />
  <meta name="twitter:image" content="https://sysmoai.com/opengraph.jpg" />
${schemaBlocks}`;
}

const PLACEHOLDER_COMMENT = '<!-- SEO_PLACEHOLDER -->';

function injectIntoHtml(html: string, headContent: string): string {
  // Remove existing title, description meta, canonical, OG, Twitter, and JSON-LD blocks
  let result = html;

  result = result.replace(/<title>[^<]*<\/title>/i, '');
  result = result.replace(/<meta\s+name="description"[^>]*>/gi, '');
  result = result.replace(/<link\s+rel="canonical"[^>]*>/gi, '');
  result = result.replace(/<meta\s+property="og:[^"]*"[^>]*>/gi, '');
  result = result.replace(/<meta\s+property="twitter:[^"]*"[^>]*>/gi, '');
  result = result.replace(/<meta\s+name="twitter:[^"]*"[^>]*>/gi, '');
  result = result.replace(/<script\s+type="application\/ld\+json"[\s\S]*?<\/script>/gi, '');

  // Insert new head content AFTER <meta charset> so charset stays first,
  // then fall back to inserting immediately after <head> if no charset tag.
  const charsetMatch = result.match(/<meta\s+charset[^>]*>/i);
  if (charsetMatch && charsetMatch.index !== undefined) {
    const insertAt = charsetMatch.index + charsetMatch[0].length;
    result = result.slice(0, insertAt) + '\n' + headContent + result.slice(insertAt);
  } else {
    result = result.replace(/<head>/i, `<head>\n${headContent}`);
  }
  return result;
}

// Put the prerendered markup inside #root. A replacer function is used so
// that "$" in the content (prices such as $50) is not read as a replace pattern.
function injectBody(html: string, bodyHtml: string): string {
  return html.replace(ROOT_PLACEHOLDER, () => `<div id="root">${bodyHtml}</div>`);
}

// ---------------------------------------------------------------------------
// 3. Write per-route HTML files
// ---------------------------------------------------------------------------

const llmsTxt = fs.readFileSync(path.join(ROOT, 'public', 'llms.txt'), 'utf-8');

let generated = 0;
let skipped = 0;

for (const [route, seo] of Object.entries(seoConfig)) {
  const routePath = route === '/' ? '' : route;
  const dir = path.join(DIST, routePath);
  const file = path.join(dir, 'index.html');

  fs.mkdirSync(dir, { recursive: true });

  const headContent = buildHead(
    seo.title,
    seo.description,
    seo.canonical,
    seo.ogTitle ?? seo.title,
    seo.ogDescription ?? seo.description,
    seo.ogImage ?? 'https://sysmoai.com/opengraph.jpg',
    seo.ogType ?? 'website',
    seo.schemas ?? [],
  );

  const bodyHtml = await render(route);
  if (!/<h1[\s>]/.test(bodyHtml)) {
    console.error(`ERROR: prerendered body for ${route} has no <h1>; refusing to write an empty page.`);
    process.exit(1);
  }
  // A route in seoConfig with no matching <Route> renders the NotFound screen.
  if (bodyHtml.includes('data-testid="link-404-home"')) {
    console.error(`ERROR: ${route} prerendered as the "not found" screen; it has no <Route> in App.tsx.`);
    process.exit(1);
  }

  // A price in the structured data must be the price a visitor reads on the page.
  const price = priceFor(route.replace('/services/', ''));
  if (price && !bodyHtml.includes(priceLabel(price))) {
    console.error(`ERROR: ${route} has ${priceLabel(price)} in its structured data but not in its text.`);
    process.exit(1);
  }
  if (price && !llmsTxt.includes(priceLabel(price))) {
    console.error(`ERROR: public/llms.txt does not give the current price of ${route} (${priceLabel(price)}).`);
    process.exit(1);
  }

  const finalHtml = injectBody(injectIntoHtml(baseHtml, headContent), bodyHtml);
  fs.writeFileSync(file, finalHtml, 'utf-8');
  generated++;
}

console.log(`✓ Generated ${generated} static HTML files (${skipped} skipped)`);

// ---------------------------------------------------------------------------
// 3b. 404.html — served with HTTP status 404 for every URL that has no file
//     (assets.not_found_handling = "404-page" in wrangler.jsonc). It is the
//     same app shell, so the SPA still shows its "not found" screen, but the
//     head says noindex and carries no canonical, Open Graph or JSON-LD tags.
// ---------------------------------------------------------------------------

const notFoundHead = `  <title>Page not found | SYSmoAI</title>
  <meta name="description" content="This page does not exist on sysmoai.com." />`;

const robotsTag = /<meta\s+name="robots"[^>]*>/i;
if (!robotsTag.test(baseHtml)) {
  console.error('ERROR: no <meta name="robots"> tag in index.html; cannot mark 404.html as noindex.');
  process.exit(1);
}
const notFoundHtml = injectIntoHtml(baseHtml, notFoundHead).replace(
  robotsTag,
  '<meta name="robots" content="noindex" />',
);
fs.writeFileSync(path.join(DIST, '404.html'), notFoundHtml, 'utf-8');
console.log('✓ Generated 404.html (noindex)');

// ---------------------------------------------------------------------------
// 4. Generate dynamic sitemap.xml — URLs derived from seoConfig (not hard-coded)
// ---------------------------------------------------------------------------

const TODAY = new Date().toISOString().slice(0, 10);
const SITE_URL = 'https://sysmoai.com';

// Priority / changefreq rules by route pattern (first match wins)
function routeMeta(route: string): { changefreq: string; priority: string } {
  if (route === '/') return { changefreq: 'weekly', priority: '1.0' };
  if (route === '/services' || route === '/pricing') return { changefreq: 'weekly', priority: '0.9' };
  if (route.startsWith('/services/')) return { changefreq: 'monthly', priority: '0.9' };
  if (route === '/blog') return { changefreq: 'weekly', priority: '0.8' };
  if (route === '/answers') return { changefreq: 'weekly', priority: '0.85' };
  if (route.startsWith('/answers/')) return { changefreq: 'monthly', priority: '0.85' };
  if (route.startsWith('/privacy') || route.startsWith('/terms') || route.startsWith('/refund')) {
    return { changefreq: 'yearly', priority: '0.3' };
  }
  return { changefreq: 'monthly', priority: '0.8' };
}

// Derive static entries from seoConfig, excluding non-canonical routes (e.g. /results → canonical /proof)
const staticUrlEntries = Object.entries(seoConfig)
  // Skip blog post routes (handled separately below with accurate publishDate)
  .filter(([route]) => !route.startsWith('/blog/'))
  // Only include routes where the canonical URL matches the route itself
  .filter(([route, seo]) => {
    const expected = route === '/' ? SITE_URL : `${SITE_URL}${route}`;
    return seo.canonical === expected || seo.canonical === `${expected}/`;
  })
  .map(([route, _seo]) => {
    const loc = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`;
    const { changefreq, priority } = routeMeta(route);
    return { loc, lastmod: TODAY, changefreq, priority };
  });

// Blog posts get accurate lastmod from their publishDate field
const blogUrlEntries = blogPosts.map((post) => ({
  loc: `${SITE_URL}/blog/${post.slug}`,
  lastmod: post.publishDate ?? TODAY,
  changefreq: 'monthly',
  priority: '0.7',
}));

const allEntries = [...staticUrlEntries, ...blogUrlEntries];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allEntries
  .map(
    (e) =>
      `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf-8');
console.log(`✓ Generated sitemap.xml with ${allEntries.length} URLs`);

// Also update the public/ copy so dev server serves it too
fs.writeFileSync(path.join(ROOT, 'public', 'sitemap.xml'), sitemapXml, 'utf-8');
console.log(`✓ Updated public/sitemap.xml`);
