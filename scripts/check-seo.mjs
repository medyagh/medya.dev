import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import config from '../astro.config.mjs';

const site = new URL(config.site);
const pages = ['talks', 'blog', 'projects'];
const readOutput = (path) => readFile(join('dist', path), 'utf8');
const locations = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

const index = locations(await readOutput('sitemap-index.xml'));
assert.ok(index.length > 0, 'Sitemap index contains no sitemaps');
const sitemapUrls = [];
for (const location of index) {
  const url = new URL(location);
  assert.equal(url.origin, site.origin, `Unexpected sitemap origin: ${location}`);
  assert.match(url.pathname, /^\/sitemap-\d+\.xml$/, `Unexpected sitemap path: ${location}`);
  sitemapUrls.push(...locations(await readOutput(url.pathname.slice(1))));
}

for (const page of pages) {
  const canonical = new URL(`/${page}/`, site).href;
  assert.equal(sitemapUrls.filter((url) => url === canonical).length, 1, `${canonical} must occur once in the sitemap`);
  assert.ok(!sitemapUrls.includes(canonical.slice(0, -1)), `Non-canonical sitemap URL: ${canonical.slice(0, -1)}`);

  const html = await readOutput(`${page}/index.html`);
  const canonicalTags = [...html.matchAll(/<link\b[^>]*\brel=["']canonical["'][^>]*>/gi)];
  assert.equal(canonicalTags.length, 1, `${page} must have one canonical tag`);
  assert.match(canonicalTags[0][0], new RegExp(`\\bhref=["']${canonical.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`));
  assert.doesNotMatch(html, /<meta\b[^>]*http-equiv=["']refresh["']/i, `${page} must not be a redirect page`);
}

for (const location of sitemapUrls) {
  const url = new URL(location);
  assert.equal(url.origin, site.origin, `Unexpected page origin: ${location}`);
  const outputPath = url.pathname.endsWith('/')
    ? join(url.pathname.slice(1), 'index.html')
    : url.pathname.slice(1);
  const html = await readOutput(outputPath);
  for (const match of html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)) {
    const target = new URL(match[1], url);
    if (target.origin === site.origin && pages.some((page) => target.pathname === `/${page}`)) {
      assert.fail(`Non-canonical internal link on ${location}: ${match[1]}`);
    }
  }
}

const robots = await readOutput('robots.txt');
assert.ok(robots.includes(`Sitemap: ${new URL('/sitemap-index.xml', site).href}`), 'robots.txt must advertise the sitemap index');
console.log('SEO checks passed for /talks/, /blog/, and /projects/.');
