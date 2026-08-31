import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import Seo from '../components/Seo';
import Section from '../components/Section';
import PageHeader from '../components/PageHeader';
import ScheduleRail from '../components/ScheduleRail';
import LedgerHeading from '../components/LedgerHeading';
import Reveal from '../components/Reveal';
import CoverageMap from '../components/CoverageMap';
import CtaBand from '../components/CtaBand';

import { routeByPath } from '../data/seo';
import { breadcrumbs } from '../lib/jsonld';
import { towns } from '../data/site';

const meta = routeByPath('/areas');

const trail = [
  { label: 'Home', to: '/' },
  { label: 'Areas', to: '/areas' },
];

const sections = [
  { id: 'map', ref: '01', label: 'Coverage', title: 'Where we work', value: '6 towns' },
  { id: 'towns', ref: '02', label: 'Towns', title: 'Towns we cover', value: '0–16 mi' },
];

export default function Areas() {
  const [hovered, setHovered] = useState(null);

  return (
    <>
      <Seo meta={meta} schemas={[breadcrumbs(trail)]} />
      <ScheduleRail sections={sections} />

      <PageHeader
        trail={trail}
        eyebrow="Service areas"
        title="Based in Hertford. Working across east Hertfordshire."
        lead="We cover the towns we can actually get to. Sixteen miles is the practical edge of that, and we would rather say so than take a building on and then attend it slowly."
      />

      {/* § 01 — The map */}
      <Section tone="paper" size="md">
        <LedgerHeading section={sections[0]} />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <Reveal.Item>
              <CoverageMap activeSlug={hovered} className="w-full" />
            </Reveal.Item>
          </Reveal>

          <Reveal className="lg:col-span-5" stagger={0.03}>
            <Reveal.Item>
              <p className="u-prose font-body text-base leading-relaxed text-slate sm:text-lg">
                The office is on Ladywood Road in Hertford. Everything below is measured from
                there by road, not as the crow flies, because that is the number that decides
                how quickly someone can be standing in front of your building.
              </p>
            </Reveal.Item>

            <Reveal.Item>
              <ul className="mt-8">
                {towns.map((town) => (
                  <li key={town.slug}>
                    <Link
                      to={`/areas/${town.slug}`}
                      onMouseEnter={() => setHovered(town.slug)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(town.slug)}
                      onBlur={() => setHovered(null)}
                      className="group flex items-baseline justify-between gap-4 border-b border-mist-deep py-3.5"
                    >
                      <span className="font-body text-base text-ink transition-colors duration-150 group-hover:text-verdigris">
                        {town.name}
                      </span>
                      <span className="u-mono-xs shrink-0 text-slate">{town.postcodes}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal.Item>
          </Reveal>
        </div>
      </Section>

      {/* § 02 — Town cards */}
      <Section tone="mist" size="lg">
        <LedgerHeading section={sections[1]} />

        <Reveal className="mt-14 grid gap-px bg-mist-deep sm:grid-cols-2 lg:grid-cols-3">
          {towns.map((town) => (
            <Reveal.Item key={town.slug} className="bg-mist">
              <article className="ledger-card group flex h-full flex-col p-6 pb-8 lg:p-7 lg:pb-9">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="u-mono-xs text-brass-deep">{town.postcodes}</p>
                  <p className="u-mono-xs text-slate">
                    {town.miles === 0 ? 'Office' : `${town.miles} mi`}
                  </p>
                </div>

                <h3 className="u-h3 mt-4">
                  <Link to={`/areas/${town.slug}`} className="after:absolute after:inset-0">
                    {town.name}
                  </Link>
                </h3>

                <p className="mt-4 flex-1 font-body text-sm leading-relaxed text-slate">
                  {town.stock.split('. ').slice(0, 2).join('. ')}.
                </p>

                <span className="u-mono-xs mt-6 flex items-center gap-2 text-verdigris">
                  {town.name} page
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

      <CtaBand
        heading="Not sure if you are in the area?"
        body="Send the postcode. If we cannot cover it properly we will say so, and where we can we will usually know someone who can."
      />
    </>
  );
}
