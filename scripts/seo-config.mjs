/** Shared site SEO constants (single source for sitemap, robots, and HTML head). */
export const SITE_ORIGIN = 'https://applelamps.github.io';
export const SITE_PATH = '/gsmg-everything';
export const SITE_URL = `${SITE_ORIGIN}${SITE_PATH}/`;

export const PAGE = {
  path: '/',
  lastmod: '2026-12-03',
  ogImage: 'og-image.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt:
    'GSMG.IO 5 BTC Puzzle Walkthrough — field notes style title card on warm paper background.',
  twitterCard: 'summary_large_image',
  title: 'GSMG.IO 5 BTC Puzzle Walkthrough | Steps & Solutions',
  description:
    'A phase-by-phase walkthrough of the GSMG.IO 5 BTC puzzle, with original artifacts, documented solutions and open questions.',
  headline: 'GSMG.IO 5 BTC Puzzle: Steps and Solutions',
  datePublished: '2026-12-02',
  dateModified: '2026-12-03',
  authorName: 'Apple Lamps',
  authorUrl: 'https://github.com/AppleLamps',
};

export function jsonLdGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
        url: SITE_URL,
        name: PAGE.title,
        description: PAGE.description,
        inLanguage: 'en',
        publisher: { '@id': `${SITE_URL}#author` },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}#author`,
        name: PAGE.authorName,
        url: PAGE.authorUrl,
      },
      {
        '@type': 'Article',
        '@id': `${SITE_URL}#article`,
        headline: PAGE.headline,
        description: PAGE.description,
        datePublished: PAGE.datePublished,
        dateModified: PAGE.dateModified,
        author: { '@id': `${SITE_URL}#author` },
        isPartOf: { '@id': `${SITE_URL}#website` },
        mainEntityOfPage: SITE_URL,
        inLanguage: 'en',
      },
    ],
  };
}

export function headMetaHtml() {
  const ogImageUrl = new URL(PAGE.ogImage, SITE_URL).href;
  const jsonLd = JSON.stringify(jsonLdGraph()).replace(/</g, '\\u003c');
  return `<!-- SEO:BEGIN -->
<meta name="description" content="${PAGE.description}">
<link rel="canonical" href="${SITE_URL}">
<meta name="author" content="${PAGE.authorName}">
<link rel="icon" type="image/svg+xml" href="favicon.svg">
<meta name="theme-color" content="#231e19">
<meta property="og:type" content="article">
<meta property="og:site_name" content="GSMG.IO Puzzle Walkthrough">
<meta property="og:title" content="${PAGE.title}">
<meta property="og:description" content="${PAGE.description}">
<meta property="og:url" content="${SITE_URL}">
<meta property="og:locale" content="en_US">
<meta property="og:image" content="${ogImageUrl}">
<meta property="og:image:width" content="${PAGE.ogImageWidth}">
<meta property="og:image:height" content="${PAGE.ogImageHeight}">
<meta property="og:image:alt" content="${PAGE.ogImageAlt}">
<meta name="twitter:card" content="${PAGE.twitterCard}">
<meta name="twitter:title" content="${PAGE.title}">
<meta name="twitter:description" content="${PAGE.description}">
<meta name="twitter:image" content="${ogImageUrl}">
<script type="application/ld+json">${jsonLd}</script>
<!-- SEO:END -->`;
}
