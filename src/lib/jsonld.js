/**
 * Structured data builders.
 *
 * Every claim in here is drawn from site.js (verified facts) or from the
 * route table. Nothing is invented. `priceRange` is deliberately omitted:
 * we do not have an approved figure and a guessed one would be a fabricated
 * business fact in machine-readable form, which is worse than in prose.
 *
 * No aggregateRating, no review, no award — none of those are verified.
 */

import { business, towns } from '../data/site.js';
import { SITE_URL } from '../data/seo.js';

const abs = (path) => `${SITE_URL}${path}`;

export const localBusiness = () => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#business`,
  name: business.name,
  legalName: business.legalName,
  url: SITE_URL,
  image: abs('/og/home.png'),
  logo: abs('/brand/atina-monogram.svg'),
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
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'Bookings',
      telephone: business.mobile.href,
      email: business.email.bookings,
      areaServed: 'GB',
      availableLanguage: 'English',
    },
  ],
  areaServed: towns.map((town) => ({
    '@type': 'City',
    name: town.name,
    address: {
      '@type': 'PostalAddress',
      addressRegion: 'Hertfordshire',
      addressCountry: 'GB',
    },
  })),
});

export const breadcrumbs = (trail) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((crumb, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: crumb.label,
    item: abs(crumb.to),
  })),
});

export const faqPage = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
});

export const service = ({ name, description, path, serviceType }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  serviceType,
  url: abs(path),
  provider: { '@id': `${SITE_URL}/#business` },
  areaServed: towns.map((town) => ({ '@type': 'City', name: town.name })),
});
