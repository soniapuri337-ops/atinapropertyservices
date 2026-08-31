import Seo from '../components/Seo';
import Section from '../components/Section';
import PageHeader from '../components/PageHeader';
import ScheduleRail from '../components/ScheduleRail';
import LedgerHeading from '../components/LedgerHeading';
import Reveal from '../components/Reveal';
import Figure from '../components/Figure';
import CtaBand from '../components/CtaBand';
import DraftNotice, { SourceNote } from '../components/DraftNotice';

import { routeByPath } from '../data/seo';
import { breadcrumbs } from '../lib/jsonld';
import { caseStudies, workWarning } from '../data/content';

const meta = routeByPath('/work');

const trail = [
  { label: 'Home', to: '/' },
  { label: 'Our work', to: '/work' },
];

const sections = [
  { id: 'studies', ref: '01', label: 'Case studies', title: 'Buildings we look after', value: '4 slots' },
];

const FIELDS = [
  { key: 'buildingType', label: 'Building' },
  { key: 'town', label: 'Town' },
  { key: 'units', label: 'Units' },
  { key: 'taken', label: 'Taken on' },
];

/**
 * The case study template.
 *
 * The layout is finished. The data is deliberately empty.
 *
 * A well-designed empty case-study template is a strong pitch asset — it
 * shows the client exactly what their evidence will look like once they
 * supply it. A fabricated one is a liability: invented buildings, invented
 * unit counts and invented outcomes are the fastest way to lose a pitch and
 * the only way to lose it permanently.
 */
export default function Work() {
  return (
    <>
      <Seo meta={meta} schemas={[breadcrumbs(trail)]} />
      <ScheduleRail sections={sections} />

      <SourceNote text="[DRAFT] All case study content on this page is illustrative structure only. Populate with real, client-approved examples before this site goes live." />

      <PageHeader
        trail={trail}
        eyebrow="Our work"
        title="The buildings, and what changed after we took them on"
        lead="Four buildings, set out the same way we set out a schedule of work: what it is, what was wrong when we arrived, what we did, and what is different now."
        aside={<DraftNotice className="mt-8">{workWarning}</DraftNotice>}
      />

      <Section tone="paper" size="lg">
        <LedgerHeading section={sections[0]} />

        <Reveal className="mt-14 space-y-px bg-mist-deep" stagger={0.06}>
          {caseStudies.map((study, i) => (
            <Reveal.Item key={study.ref} className="bg-paper">
              <article className="ledger-card border-t-0 py-10 lg:py-12">
                <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-4">
                    <Figure
                      src={study.image}
                      alt=""
                      width={1400}
                      height={1050}
                      ratio="4 / 3"
                    />
                  </div>

                  <div className="lg:col-span-8">
                    <div className="flex items-center gap-4">
                      <span className="u-mono text-brass-deep">{study.ref}</span>
                      <span aria-hidden="true" className="h-px flex-1 bg-mist-deep" />
                      <span className="u-mono-xs text-slate">
                        {String(i + 1).padStart(2, '0')} / {String(caseStudies.length).padStart(2, '0')}
                      </span>
                    </div>

                    <dl className="mt-7 grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4">
                      {FIELDS.map((field) => (
                        <div key={field.key}>
                          <dt className="u-mono-xs text-slate">{field.label}</dt>
                          <dd className="mt-2 font-mono text-sm text-slate-soft">
                            {study[field.key]}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-8 grid gap-6 border-t border-mist-deep pt-7 sm:grid-cols-2">
                      <div>
                        <p className="u-mono-xs text-slate">What we did</p>
                        <p className="mt-2.5 font-mono text-sm leading-relaxed text-slate-soft">
                          {study.did}
                        </p>
                      </div>
                      <div>
                        <p className="u-mono-xs text-slate">Outcome</p>
                        <p className="mt-2.5 font-mono text-sm leading-relaxed text-slate-soft">
                          {study.outcome}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal.Item>
          ))}
        </Reveal>

        <Reveal className="mt-14">
          <Reveal.Item>
            <div className="border-l-2 border-brass bg-mist px-6 py-6">
              <p className="u-mono-xs mb-3 text-brass-deep">What we need from you</p>
              <p className="u-prose font-body text-sm leading-relaxed text-slate">
                Two or three buildings you are happy to be named against, the unit count, and
                one honest sentence about what was wrong when you took them on. Photographs
                from a phone are fine and are better than stock. That is enough to fill this
                page, and this page is the one that converts a sceptical director.
              </p>
            </div>
          </Reveal.Item>
        </Reveal>
      </Section>

      <CtaBand
        heading="Your building could be the next entry."
        body="Send us the address, the number of units and what is going wrong. We will come and look at it, and you will get a written fee proposal within a week."
      />
    </>
  );
}
