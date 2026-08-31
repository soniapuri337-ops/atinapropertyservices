/**
 * Post-build: turn the SPA shell into one static HTML file per route.
 *
 * Why this exists. The site is a Vite + React SPA, so without this step the
 * only <title> a crawler or a social scraper would see is the shell's. This
 * script writes dist/<route>/index.html for every route with that route's
 * real title, description, canonical, Open Graph tags and JSON-LD baked into
 * the head. Deep links then resolve to a real file on any static host, and
 * the metadata is present with JavaScript disabled.
 *
 * The route table it reads (src/data/seo.js) is the same module the React app
 * reads, so the static head and the client-side head cannot drift apart.
 *
 * It also generates: sitemap.xml, robots.txt, and a per-route OG image.
 *
 * The build FAILS if two routes share a title or a description runs over 158
 * characters. Those are easy mistakes to make and hard to notice.
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

import { routes, notFoundMeta, SITE_URL } from '../src/data/seo.js';
import { business, towns } from '../src/data/site.js';

const DIST = path.resolve('dist');
const MAX_DESCRIPTION = 158;

const escape = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/* ------------------------------------------------------------------
   Validation — fail loudly rather than shipping duplicate titles
   ------------------------------------------------------------------ */

function validateRoutes() {
  const problems = [];
  const seenTitles = new Map();
  const seenPaths = new Set();

  for (const route of routes) {
    if (seenTitles.has(route.title)) {
      problems.push(`Duplicate title on ${route.path} and ${seenTitles.get(route.title)}`);
    }
    seenTitles.set(route.title, route.path);

    if (seenPaths.has(route.path)) problems.push(`Duplicate path: ${route.path}`);
    seenPaths.add(route.path);

    if (route.description.length > MAX_DESCRIPTION) {
      problems.push(
        `Description too long on ${route.path}: ${route.description.length} chars (max ${MAX_DESCRIPTION})`
      );
    }
    if (!route.description.trim()) problems.push(`Empty description on ${route.path}`);
  }

  if (problems.length) {
    console.error('\nSEO validation failed:\n' + problems.map((p) => `  - ${p}`).join('\n') + '\n');
    process.exit(1);
  }

  const longest = Math.max(...routes.map((r) => r.description.length));
  console.log(
    `seo: ${routes.length} routes validated, all titles unique, longest description ${longest}/${MAX_DESCRIPTION}`
  );
}

/* ------------------------------------------------------------------
   Structured data (mirrors src/lib/jsonld.js, kept dependency-free)
   ------------------------------------------------------------------ */

const localBusiness = () => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#business`,
  name: business.name,
  legalName: business.legalName,
  url: SITE_URL,
  image: `${SITE_URL}/og/home.png`,
  logo: `${SITE_URL}/brand/atina-monogram.svg`,
  description:
    'Residential block and estate management, and property maintenance, in Hertford and the surrounding Hertfordshire towns.',
  telephone: business.phone.href,
  email: business.email.general,
  identifier: {
    '@type': 'PropertyValue',
    name: 'Company number',
    value: business.companyNumber,
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.address.street,
    addressLocality: business.address.locality,
    addressRegion: business.address.region,
    postalCode: business.address.postcode,
    addressCountry: business.address.country,
  },
  areaServed: towns.map((town) => ({ '@type': 'City', name: town.name })),
});

/* ------------------------------------------------------------------
   Head injection
   ------------------------------------------------------------------ */

function buildHead(route) {
  const url = `${SITE_URL}${route.path === '/' ? '/' : route.path}`;
  const image = `${SITE_URL}/og/${route.slug}.png`;

  return [
    `<title>${escape(route.title)}</title>`,
    `<meta name="description" content="${escape(route.description)}" />`,
    `<meta name="robots" content="${route.noindex ? 'noindex, follow' : 'index, follow'}" />`,
    `<link rel="canonical" href="${escape(url)}" />`,
    `<meta property="og:title" content="${escape(route.title)}" />`,
    `<meta property="og:description" content="${escape(route.description)}" />`,
    `<meta property="og:url" content="${escape(url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="ATINA Property Services" />`,
    `<meta property="og:locale" content="en_GB" />`,
    `<meta property="og:image" content="${escape(image)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(route.title)}" />`,
    `<meta name="twitter:description" content="${escape(route.description)}" />`,
    `<meta name="twitter:image" content="${escape(image)}" />`,
    `<script type="application/ld+json">${JSON.stringify(localBusiness())}</script>`,
  ]
    .map((line) => `    ${line}`)
    .join('\n');
}

async function writeRoutePages(shell) {
  const marker = /<!-- SEO:HEAD -->[\s\S]*?<!-- \/SEO:HEAD -->/;

  if (!marker.test(shell)) {
    console.error('postbuild: could not find the SEO:HEAD markers in dist/index.html');
    process.exit(1);
  }

  for (const route of routes) {
    const html = shell.replace(
      marker,
      `<!-- SEO:HEAD -->\n${buildHead(route)}\n    <!-- /SEO:HEAD -->`
    );

    const target =
      route.path === '/'
        ? path.join(DIST, 'index.html')
        : path.join(DIST, route.path, 'index.html');

    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, html, 'utf8');
  }

  // SPA fallback for hosts that serve 404.html on an unmatched path.
  const notFound = shell.replace(
    marker,
    `<!-- SEO:HEAD -->\n${buildHead(notFoundMeta)}\n    <!-- /SEO:HEAD -->`
  );
  await writeFile(path.join(DIST, '404.html'), notFound, 'utf8');

  console.log(`html: ${routes.length} static route pages + 404.html`);
}

/* ------------------------------------------------------------------
   sitemap.xml and robots.txt
   ------------------------------------------------------------------ */

async function writeSitemap() {
  const today = new Date().toISOString().slice(0, 10);

  const urls = routes
    .map(
      (route) =>
        `  <url>\n    <loc>${SITE_URL}${route.path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${route.priority.toFixed(1)}</priority>\n  </url>`
    )
    .join('\n');

  const sitemap =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    `${urls}\n` +
    '</urlset>\n';

  await writeFile(path.join(DIST, 'sitemap.xml'), sitemap, 'utf8');

  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
  await writeFile(path.join(DIST, 'robots.txt'), robots, 'utf8');

  console.log(`sitemap: ${routes.length} URLs, robots.txt written`);
}

/* ------------------------------------------------------------------
   Open Graph cards
   ------------------------------------------------------------------ */

const INK = '#17211F';
const PAPER = '#F6F7F5';
const MIST = '#E3E7E3';
const BRASS = '#C9A46A';
const VERDIGRIS = '#7FB49E';
const SLATE = '#8E9B96';

/** Naive but adequate wrap: the card is a fixed width and the copy is short. */
function wrap(text, maxChars, maxLines) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);

  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = `${kept[maxLines - 1].replace(/[.,;:]$/, '')}…`;
    return kept;
  }
  return lines;
}

function ogCard(route) {
  // The title carries the site name after a pipe; the card does not need it.
  const heading = route.title.split('|')[0].trim();
  const lines = wrap(heading, 30, 3);
  const startY = 300 - (lines.length - 1) * 34;

  const body = lines
    .map(
      (line, i) =>
        `<text x="90" y="${startY + i * 68}" font-family="Georgia, 'Times New Roman', serif" font-size="58" fill="${PAPER}">${escape(line)}</text>`
    )
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <rect width="1200" height="630" fill="${INK}"/>

  <g transform="translate(90, 74)">
    <rect width="56" height="56" fill="${PAPER}"/>
    <path d="M13 44 L28 15 L43 44 Z" fill="none" stroke="${BRASS}" stroke-width="3.4" stroke-linejoin="round"/>
    <line x1="20" y1="35" x2="36" y2="35" stroke="${VERDIGRIS}" stroke-width="3.4"/>
    <text x="76" y="26" font-family="Georgia, serif" font-size="26" letter-spacing="6" fill="${PAPER}">ATINA</text>
    <text x="78" y="48" font-family="monospace" font-size="13" letter-spacing="3.4" fill="${SLATE}">PROPERTY SERVICES</text>
  </g>

  <line x1="90" y1="186" x2="1110" y2="186" stroke="${BRASS}" stroke-width="2"/>

  ${body}

  <line x1="90" y1="498" x2="1110" y2="498" stroke="#33403C" stroke-width="1"/>
  <text x="90" y="544" font-family="monospace" font-size="21" letter-spacing="2.6" fill="${MIST}">HERTFORD · HERTFORDSHIRE · SG14 2TE</text>
  <text x="90" y="578" font-family="monospace" font-size="21" letter-spacing="2.6" fill="${VERDIGRIS}">01992 93 98 99</text>
</svg>`;
}

async function writeOgImages() {
  const dir = path.join(DIST, 'og');
  await mkdir(dir, { recursive: true });

  const all = [...routes, notFoundMeta];

  await Promise.all(
    all.map(async (route) => {
      const png = await sharp(Buffer.from(ogCard(route))).png({ quality: 90 }).toBuffer();
      await writeFile(path.join(dir, `${route.slug}.png`), png);
    })
  );

  console.log(`og: ${all.length} share cards rendered to dist/og/`);
}

/* ------------------------------------------------------------------ */

async function run() {
  validateRoutes();

  const shell = await readFile(path.join(DIST, 'index.html'), 'utf8');

  await writeOgImages();
  await writeRoutePages(shell);
  await writeSitemap();

  console.log('postbuild: done\n');
}

run().catch((error) => {
  console.error('postbuild failed:', error);
  process.exit(1);
});
