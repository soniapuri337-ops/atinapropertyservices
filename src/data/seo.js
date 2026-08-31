/**
 * The route table.
 *
 * This module is the single source of truth for every route's metadata and
 * it is imported by BOTH the React app and the Node build scripts
 * (scripts/postbuild.mjs). Keep it free of JSX and browser globals.
 *
 * Rules enforced here:
 *   - every route has a unique title; no two pages share one
 *   - every description is under 158 characters (checked at build time)
 *   - every route declares its own canonical path and OG image slug
 */

import { towns } from './site.js';

export const SITE_URL = (
  (typeof process !== 'undefined' && process.env && process.env.VITE_SITE_URL) ||
  'https://www.atinapropertyservices.com'
).replace(/\/$/, '');

const staticRoutes = [
  {
    path: '/',
    slug: 'home',
    title: 'Block Management & Property Maintenance in Hertford | ATINA',
    description:
      'Residential block and estate management, and property maintenance, across Hertford and east Hertfordshire. Thirty years in property, low management fees.',
    priority: 1.0,
  },
  {
    path: '/block-management',
    slug: 'block-management',
    title: 'Block & Estate Management for RMCs and RTM Companies | ATINA',
    description:
      'Fixed per-unit block management in Hertford: service-charge budgets, compliance, contractors and Section 20 works. Quoted in writing before you commit.',
    priority: 0.9,
  },
  {
    path: '/property-maintenance',
    slug: 'property-maintenance',
    title: 'Property Maintenance in Hertford & Hertfordshire | ATINA',
    description:
      'Reactive repairs and planned works for communal areas, rental property and private homes across Hertford, Ware, Hoddesdon and the surrounding towns.',
    priority: 0.9,
  },
  {
    path: '/lettings-management',
    slug: 'lettings-management',
    title: 'Landlord & Lettings Management in Hertfordshire | ATINA',
    description:
      'Tenant find, rent collection and full management for single properties and small portfolios in and around Hertford. Fees quoted per property.',
    priority: 0.7,
  },
  {
    path: '/about',
    slug: 'about',
    title: 'About ATINA Property Services | Hertford, Hertfordshire',
    description:
      'Thirty years in the property sector, managing residential blocks and estates from an office in Hertford. Company number 12468639, and low management fees.',
    priority: 0.7,
  },
  {
    path: '/areas',
    slug: 'areas',
    title: 'Areas We Cover | Property Management in East Hertfordshire',
    description:
      "Based in Hertford, working across Ware, Hoddesdon, Welwyn Garden City, Hatfield and Bishop's Stortford. Find the town nearest your building.",
    priority: 0.8,
  },
  {
    path: '/work',
    slug: 'work',
    title: 'Our Work | Blocks and Estates We Manage | ATINA',
    description:
      'Buildings we look after across Hertfordshire, set out as a schedule: the building, what was wrong when we took it on, and what changed.',
    priority: 0.6,
  },
  {
    path: '/faqs',
    slug: 'faqs',
    title: 'FAQs | Block Management, Fees and Switching Agent | ATINA',
    description:
      'Plain answers on service charges, Section 20 notices, reserve funds, notice periods and changing managing agent, from a Hertford block manager.',
    priority: 0.8,
  },
  {
    path: '/contact',
    slug: 'contact',
    title: 'Contact ATINA | Request a Quote | Hertford 01992 93 98 99',
    description:
      'Tell us about the building and we will come and look at it. Call 01992 93 98 99, email us, or send the enquiry form for a written fee proposal.',
    priority: 0.9,
  },
  {
    path: '/privacy',
    slug: 'privacy',
    title: 'Privacy Notice | ATINA Property Services',
    description:
      'How ATINA Property Services collects, uses and stores personal data under UK GDPR, and how to exercise your rights over the data we hold.',
    priority: 0.3,
  },
  {
    path: '/terms',
    slug: 'terms',
    title: 'Terms of Use | ATINA Property Services',
    description:
      'The terms on which you may use the ATINA Property Services website, and the limits of what the information published here is intended to do.',
    priority: 0.3,
  },
  {
    path: '/cookies',
    slug: 'cookies',
    title: 'Cookie Notice | ATINA Property Services',
    description:
      'What this website stores on your device and why. ATINA Property Services sets no advertising, analytics or third-party tracking cookies.',
    priority: 0.3,
  },
  {
    path: '/accessibility',
    slug: 'accessibility',
    title: 'Accessibility Statement | ATINA Property Services',
    description:
      'How this website is built to meet WCAG 2.2 AA, what we have tested, the parts we know fall short, and how to tell us about a barrier.',
    priority: 0.3,
  },
];

const townRoutes = towns.map((town) => ({
  path: `/areas/${town.slug}`,
  slug: `areas-${town.slug}`,
  title: `Property Management & Maintenance in ${town.name} | ATINA`,
  description:
    town.miles === 0
      ? `Block management and property maintenance in ${town.name}, ${town.postcodes}. Our office is here, so a site visit is usually same day. Call 01992 93 98 99.`
      : `Block management and property maintenance in ${town.name}, ${town.postcodes} — ${town.miles} miles from our Hertford office. Fees quoted per building.`,
  priority: 0.6,
}));

export const routes = [...staticRoutes, ...townRoutes];

export const routeByPath = (path) => routes.find((r) => r.path === path);

/** Metadata for the 404 route. Excluded from the sitemap on purpose. */
export const notFoundMeta = {
  path: '/404',
  slug: '404',
  title: 'Page not found | ATINA Property Services',
  description:
    'That page is not here. Links to block management, maintenance and lettings, or call 01992 93 98 99 and we will point you at the right thing.',
  noindex: true,
};
