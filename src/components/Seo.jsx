import { useEffect } from 'react';
import { SITE_URL } from '../data/seo.js';
import { localBusiness } from '../lib/jsonld.js';

/**
 * Head management for client-side navigation.
 *
 * The FIRST paint of every route already carries correct head tags: they are
 * baked into each route's index.html by scripts/postbuild.mjs at build time,
 * so crawlers and social scrapers see real static metadata without running
 * any JavaScript. This component keeps the head correct afterwards, when the
 * router changes page without a document load.
 *
 * Both paths read from the same route table (src/data/seo.js), so they cannot
 * drift apart.
 */

const upsertMeta = (attr, key, content) => {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const upsertLink = (rel, href) => {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

const setJsonLd = (id, data) => {
  const existing = document.getElementById(id);
  if (existing) existing.remove();
  if (!data) return;
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.id = id;
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
};

export default function Seo({ meta, schemas = [] }) {
  const { title, description, path, slug, noindex } = meta;

  useEffect(() => {
    const url = `${SITE_URL}${path}`;
    const ogImage = `${SITE_URL}/og/${slug}.png`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');
    upsertLink('canonical', url);

    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', 'ATINA Property Services');
    upsertMeta('property', 'og:locale', 'en_GB');
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImage);

    setJsonLd('ld-business', localBusiness());
  }, [title, description, path, slug, noindex]);

  useEffect(() => {
    schemas.forEach((schema, i) => setJsonLd(`ld-page-${i}`, schema));
    const count = schemas.length;
    return () => {
      for (let i = 0; i < count; i += 1) {
        const el = document.getElementById(`ld-page-${i}`);
        if (el) el.remove();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(schemas)]);

  return null;
}
