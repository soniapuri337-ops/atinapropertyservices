import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import Seo from '../components/Seo';
import Section from '../components/Section';
import PageHeader from '../components/PageHeader';
import ScheduleRail from '../components/ScheduleRail';
import LedgerHeading from '../components/LedgerHeading';
import LedgerRow from '../components/LedgerRow';
import Reveal from '../components/Reveal';
import CoverageMap from '../components/CoverageMap';
import CtaBand from '../components/CtaBand';

import { routeByPath } from '../data/seo';
import { breadcrumbs } from '../lib/jsonld';
import { business, townBySlug } from '../data/site';
import { homeServices } from '../data/content';

const sections = [
  { id: 'stock', ref: '01', label: 'The housing stock', title: 'What we manage here', value: null },
  { id: 'services', ref: '02', label: 'Services', title: 'What we do in the town', value: '3 services' },
  { id: 'getting-there', ref: '03', label: 'Getting there', title: 'Getting to you', value: null },
];

/**
 * Per-town pages.
 *
 * Each page carries genuinely town-specific writing — the housing stock, the
 * kind of blocks that dominate it, and a note about what that changes for a
 * managing agent. That is the difference between a local landing page and a
 * doorway page, and doorway pages get de-indexed.
 *
 * If a town cannot carry two real paragraphs, drop it from `towns` in
 * src/data/site.js rather than shipping a paragraph with the name swapped.
 */
export default function AreaTown() {
  const { town: slug } = useParams();
  const town = townBySlug(slug);

  if (!town) return <Navigate to="/areas" replace />;

  const meta = routeByPath(`/areas/${town.slug}`);

  const trail = [
    { label: 'Home', to: '/' },
    { label: 'Areas', to: '/areas' },
    { label: town.name, to: `/areas/${town.slug}` },
  ];

  const pageSections = [
    { ...sections[0], value: town.postcodes },
    sections[1],
    { ...sections[2], value: town.miles === 0 ? 'Office here' : `${town.miles} mi` },
  ];

  return (
    <>
      <Seo meta={meta} schemas={[breadcrumbs(trail)]} />
      <ScheduleRail sections={pageSections} />

      <PageHeader
        trail={trail}
        eyebrow={`${town.postcodes} · ${town.miles === 0 ? 'Our office' : `${town.miles} miles from Hertford`}`}
        title={`Property management and maintenance in ${town.name}`}
        lead={town.note}
      />

      {/* § 01 — The housing stock */}
      <Section tone="paper" size="md">
        <LedgerHeading section={pageSections[0]} />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <Reveal.Item>
              <p className="u-prose font-body text-base leading-relaxed text-slate sm:text-lg">
                {town.stock}
              </p>
              <p className="u-prose mt-5 font-body text-base leading-relaxed text-slate sm:text-lg">
                We manage blocks and estates of that kind, and we maintain private houses in the
                same streets. The fee is quoted per building after a site visit, and the site
                visit is free.
              </p>
            </Reveal.Item>
          </Reveal>

          <Reveal className="lg:col-span-5" stagger={0.04}>
            <Reveal.Item>
              <LedgerRow label="Postcodes" value={town.postcodes} labelWidth="w-32" />
            </Reveal.Item>
            <Reveal.Item>
              <LedgerRow
                label="From office"
                value={town.miles === 0 ? 'The office is in this town' : `${town.miles} miles by road`}
                labelWidth="w-32"
              />
            </Reveal.Item>
            <Reveal.Item>
              <LedgerRow label="County" value="Hertfordshire" labelWidth="w-32" />
            </Reveal.Item>
            <Reveal.Item>
              <LedgerRow label="Enquiries" value={business.phone.display} labelWidth="w-32" />
            </Reveal.Item>
          </Reveal>
        </div>
      </Section>

      {/* § 02 — Services */}
      <Section tone="mist" size="lg">
        <LedgerHeading section={pageSections[1]} />

        <Reveal className="mt-14 grid gap-px bg-mist-deep lg:grid-cols-3">
          {homeServices.map((svc) => (
            <Reveal.Item key={svc.ref} className="bg-mist">
              <article className="ledger-card group flex h-full flex-col p-6 pb-8 lg:p-7 lg:pb-9">
                <p className="u-mono-xs text-brass-deep">{svc.ref}</p>
                <h3 className="u-h3 mt-3">
                  <Link to={svc.to} className="after:absolute after:inset-0">
                    {svc.title}
                  </Link>
                </h3>
                <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-slate">
                  {svc.definition}
                </p>
                <span className="u-mono-xs mt-6 flex items-center gap-2 text-verdigris">
                  Read more
                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
              </article>
            </Reveal.Item>
          ))}
        </Reveal>
      </Section>

      {/* § 03 — Getting there */}
      <Section tone="paper" size="md">
        <LedgerHeading section={pageSections[2]} />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <Reveal.Item>
              <CoverageMap activeSlug={town.slug} className="w-full" />
            </Reveal.Item>
          </Reveal>

          <Reveal className="lg:col-span-5">
            <Reveal.Item>
              <p className="u-prose font-body text-base leading-relaxed text-slate sm:text-lg">
                {town.miles === 0
                  ? 'The office is on Ladywood Road, so attending a building here is a short drive rather than a scheduled journey. In practice that usually means a same-day visit for anything urgent.'
                  : `${town.name} is ${town.miles} miles from the office by road. That is close enough to attend an emergency the same day and to carry out routine inspections without the travel showing up in your service charge.`}
              </p>

              <Link
                to="/areas"
                className="u-mono-xs mt-8 inline-flex items-center gap-2 text-verdigris"
              >
                All areas covered
                <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-3.5" />
              </Link>
            </Reveal.Item>
          </Reveal>
        </div>
      </Section>

      <CtaBand
        heading={`Tell us about your building in ${town.name}.`}
        body="Send the address, the number of units and what is going wrong. We will come and look at it, and you will get a written fee proposal within a week."
      />
    </>
  );
}
