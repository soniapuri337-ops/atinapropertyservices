/**
 * Verified business facts.
 *
 * Everything in this file is [VERIFIED] — confirmed from Companies House,
 * the search index of the old site, the business Facebook page, or a
 * directory listing. Nothing here may be paraphrased, reformatted or
 * "improved". Phone numbers, the address and the company number are
 * reproduced exactly.
 *
 * Draft content lives in content.js and is flagged there.
 */

export const business = {
  name: 'ATINA Property Services',
  legalName: 'ATINA PROPERTY SERVICES LTD',
  companyNumber: '12468639',
  jurisdiction: 'Registered in England & Wales',
  sic: 'Residents property management (SIC 98000)',

  address: {
    street: '56 Ladywood Road',
    locality: 'Hertford',
    region: 'Hertfordshire',
    postcode: 'SG14 2TE',
    country: 'GB',
  },

  // Display form, and the digits-only form for tel: hrefs.
  phone: { display: '01992 93 98 99', href: '+441992939899' },
  mobile: { display: '07831 491045', href: '+447831491045' },

  email: {
    bookings: 'bookings@atinapropertyservices.com',
    general: 'info@atinapropertyservices.com',
  },

  // Verified positioning language from the old site's search index.
  positioning: 'over 30 years of expertise in the property sector … low management fees',
  directoryDescription:
    'specialise in property maintenance, offering a vast array of services to clients in Hertford and all surrounding areas',
};

export const addressLines = [
  business.name,
  business.address.street,
  business.address.locality,
  business.address.region,
  business.address.postcode,
];

export const nav = [
  { label: 'Block Management', to: '/block-management' },
  { label: 'Maintenance', to: '/property-maintenance' },
  // [DRAFT] Remove this one line to drop lettings from the site entirely.
  { label: 'Lettings', to: '/lettings-management' },
  { label: 'About', to: '/about' },
  { label: 'Areas', to: '/areas' },
  { label: 'Contact', to: '/contact' },
];

export const footerServices = [
  { label: 'Block & estate management', to: '/block-management' },
  { label: 'Property maintenance', to: '/property-maintenance' },
  { label: 'Landlord & lettings management', to: '/lettings-management' },
  { label: 'Our work', to: '/work' },
  { label: 'FAQs', to: '/faqs' },
];

export const legalLinks = [
  { label: 'Privacy', to: '/privacy' },
  { label: 'Terms', to: '/terms' },
  { label: 'Cookies', to: '/cookies' },
  { label: 'Accessibility', to: '/accessibility' },
];

/**
 * Service areas.
 *
 * [DRAFT — confirm the real coverage radius with the client.]
 * Verified only as "Hertford and all surrounding areas".
 *
 * `x` / `y` are positions on the 1200x900 coverage map viewBox.
 * Distances are road miles from the Hertford office, rounded.
 */
export const towns = [
  {
    slug: 'hertford',
    name: 'Hertford',
    postcodes: 'SG13, SG14',
    miles: 0,
    x: 545,
    y: 470,
    label: { anchor: 'end', dx: -34, dyName: 4, dyMeta: 36 },
    home: true,
    stock:
      'Hertford is a county town built in layers. Georgian and Victorian terraces run off Fore Street and Port Hill, a good number of them converted into two and three flats with a shared front door and a shared roof. Around the edges — Bengeo, Sele Farm, Foxholes — there are 1960s and 1970s low-rise blocks of eight to twenty-four units, most with communal grounds, bin stores and a car park to look after.',
    note:
      'The office is here, on Ladywood Road. In practice that means a same-day site visit is usually possible, and we are not charging you travel time to attend a leaking gutter.',
  },
  {
    slug: 'ware',
    name: 'Ware',
    postcodes: 'SG12',
    miles: 3,
    x: 602,
    y: 437,
    label: { anchor: 'start', dx: 26, dyName: 2, dyMeta: 34 },
    stock:
      'Ware sits three miles up the Lea from Hertford and shares its housing pattern: a listed and conservation-heavy centre around the High Street and the riverside gazebos, then post-war and modern development outward. The riverside conversions — former maltings turned into flats — are the buildings that most often need a managing agent who understands listed fabric and a complicated service charge.',
    note:
      'Listed and conservation-area buildings carry consent requirements that catch agents out. Works to the fabric of a maltings conversion are not the same job as works to a 1970s block, and the schedule has to say so.',
  },
  {
    slug: 'hoddesdon',
    name: 'Hoddesdon',
    postcodes: 'EN11',
    miles: 7,
    x: 622,
    y: 603,
    label: { anchor: 'start', dx: 26, dyName: 2, dyMeta: 34 },
    stock:
      'Hoddesdon runs down the Lea Valley towards Broxbourne, and its stock is weighted towards later development than Hertford: purpose-built blocks from the 1960s onwards, plus a steady run of newer apartment schemes near the town centre and the station. Larger unit counts, more lifts, and more blocks with a formal RTM company already in place.',
    note:
      'More lifts here than in Hertford, which changes the compliance calendar: a LOLER thorough examination every six months, and a lift maintenance contract that actually gets read before it renews.',
  },
  {
    slug: 'welwyn-garden-city',
    name: 'Welwyn Garden City',
    postcodes: 'AL7, AL8',
    miles: 9,
    x: 354,
    y: 419,
    label: { anchor: 'middle', dx: 0, dyName: -70, dyMeta: -38 },
    stock:
      'Welwyn Garden City was planned, and it shows in the stock. Neo-Georgian estate housing and low-rise flat blocks sit inside a designed landscape with wide verges, mature trees and a lot of communal green space. Estate management here is as much about grounds, trees and boundaries as it is about the buildings themselves.',
    note:
      'Communal grounds are a bigger share of the budget here than almost anywhere else we work. Tree work in particular needs planning against preservation orders rather than being ordered reactively when a branch comes down.',
  },
  {
    slug: 'hatfield',
    name: 'Hatfield',
    postcodes: 'AL9, AL10',
    miles: 11,
    x: 307,
    y: 512,
    label: { anchor: 'middle', dx: 0, dyName: 50, dyMeta: 82 },
    stock:
      'Hatfield has two housing markets side by side: the older town and the substantial modern development on the former aerodrome and around the university. That means a lot of purpose-built apartment blocks of recent construction, many with a high proportion of leaseholders letting to tenants, and a meaningful student rental presence.',
    note:
      'A block with a high proportion of buy-to-let leaseholders needs different communication: most of the people the notices reach are not the people living in the building. Getting the address list right matters more here.',
  },
  {
    slug: 'bishops-stortford',
    name: "Bishop's Stortford",
    postcodes: 'CM23',
    miles: 16,
    x: 833,
    y: 268,
    label: { anchor: 'middle', dx: 0, dyName: -70, dyMeta: -38 },
    stock:
      "Bishop's Stortford is the furthest of the towns we cover, on the Hertfordshire and Essex border. A conservation-area centre with period conversions gives way to modern apartment schemes around the station, which is a fast commuter run into Liverpool Street and has driven a good deal of flat building.",
    note:
      'At sixteen miles this is the edge of the area we cover properly. We will say so at the site visit rather than take a building on and then attend it slowly.',
  },
];

export const townBySlug = (slug) => towns.find((t) => t.slug === slug);
