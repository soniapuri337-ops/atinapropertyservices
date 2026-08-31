/**
 * Generates the favicon set and web manifest from the monogram.
 *
 * Runs before `vite build` so the files sit in public/ and are copied into
 * dist/ like any other static asset — and so they exist in dev too.
 *
 * The monogram is a placeholder mark (an A drawn as a gable with a verdigris
 * tie-bar). When the client supplies a real logo, replace the SVG below and
 * re-run: `node scripts/generate-icons.mjs`.
 */

import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const PUBLIC = path.resolve('public');

const INK = '#17211F';
const BRASS = '#C9A46A';
const VERDIGRIS = '#7FB49E';

/** The monogram, drawn at a given box size. */
const monogram = (size) => {
  const s = (n) => (n / 128) * size;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
  <rect width="${size}" height="${size}" fill="${INK}"/>
  <path d="M${s(30)} ${s(95)} L${s(64)} ${s(30)} L${s(98)} ${s(95)} Z" fill="none" stroke="${BRASS}" stroke-width="${s(7)}" stroke-linejoin="round"/>
  <line x1="${s(45)}" y1="${s(77)}" x2="${s(83)}" y2="${s(77)}" stroke="${VERDIGRIS}" stroke-width="${s(7)}" stroke-linecap="round"/>
</svg>`;
};

const manifest = {
  name: 'ATINA Property Services',
  short_name: 'ATINA',
  description:
    'Residential block and estate management, and property maintenance, in Hertford and Hertfordshire.',
  start_url: '/',
  display: 'standalone',
  background_color: '#F6F7F5',
  theme_color: '#17211F',
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
};

async function run() {
  await mkdir(PUBLIC, { recursive: true });

  // Scalable favicon.
  await writeFile(path.join(PUBLIC, 'favicon.svg'), monogram(128), 'utf8');

  // Raster sizes.
  const sizes = [
    { file: 'apple-touch-icon.png', size: 180 },
    { file: 'icon-192.png', size: 192 },
    { file: 'icon-512.png', size: 512 },
  ];

  await Promise.all(
    sizes.map(async ({ file, size }) => {
      const png = await sharp(Buffer.from(monogram(size))).png().toBuffer();
      await writeFile(path.join(PUBLIC, file), png);
    })
  );

  await writeFile(path.join(PUBLIC, 'site.webmanifest'), JSON.stringify(manifest, null, 2), 'utf8');

  console.log(`icons: favicon.svg + ${sizes.length} PNG sizes + site.webmanifest`);
}

run().catch((error) => {
  console.error('Icon generation failed:', error);
  process.exit(1);
});
