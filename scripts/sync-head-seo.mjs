#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { headMetaHtml } from './seo-config.mjs';

const indexPath = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs', 'index.html');
let html = readFileSync(indexPath, 'utf8');
const block = headMetaHtml().replace(/\n/g, '');
const re = /<!-- SEO:BEGIN -->[\s\S]*?<!-- SEO:END -->/;
if (!re.test(html)) {
  console.error('SEO markers not found in docs/index.html');
  process.exit(1);
}
html = html.replace(re, block);
writeFileSync(indexPath, html, 'utf8');
console.log('Updated SEO head block in docs/index.html');
