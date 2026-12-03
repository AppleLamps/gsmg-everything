#!/usr/bin/env node
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGE, SITE_URL } from './seo-config.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const docs = join(root, 'docs');

const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}sitemap.xml
`;

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}</loc>
    <lastmod>${PAGE.lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;

writeFileSync(join(docs, 'robots.txt'), robots, 'utf8');
writeFileSync(join(docs, 'sitemap.xml'), sitemap, 'utf8');
console.log('Wrote docs/robots.txt and docs/sitemap.xml');
