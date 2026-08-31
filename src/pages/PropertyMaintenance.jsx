import Seo from '../components/Seo';
import Section from '../components/Section';
import PageHeader from '../components/PageHeader';
import ScheduleRail from '../components/ScheduleRail';
import LedgerHeading from '../components/LedgerHeading';
import Reveal from '../components/Reveal';
import Figure from '../components/Figure';
import Accordion from '../components/Accordion';
import CtaBand from '../components/CtaBand';
import DraftNotice, { SourceNote } from '../components/DraftNotice';

import { routeByPath } from '../data/seo';
import { breadcrumbs, faqPage, service } from '../lib/jsonld';
import {
  trades,
  plannedVsReactive,
  plannedVsReactiveNote,
  jobFlow,
  responseTimes,
  responseTimesWarning,
  maintenanceFaqs,
} from '../data/content';

const meta = routeByPath('/property-maintenance');

const trail = [
  { label: 'Home', to: '/' },
  { label: 'Property maintenance', to: '/property-maintenance' },
];

const sections = [
  { id: 'cover', ref: '01', label: 'What we cover', title: 'What we cover', value: '10 trades' },
  {
    id: 'planned',
    ref: '02',
    label: 'Planned vs reactive',
    title: 'Planned against reactive',
    value: '5 year view',
  },
  { id: 'job-flow', ref: '03', label: 'How a job runs', title: 'How a job runs', value: '5 steps' },
  {
    id: 'response',
    ref: '04',
    label: 'Response times',
    title: 'Response times',
    value: '4 bands',
  },
  { id: 'faqs', ref: '05', label: 'Questions', title: 'Questions we get asked', value: '5 asked' },
];

export default function PropertyMaintenance() {
  return (
    <>
      <Seo
        meta={meta}
        schemas={[
          breadcrumbs(trail),
          faqPage(maintenanceFaqs),
          service({
            name: 'Property maintenance',
            description:
              'Reactive repairs and planned works for communal areas, rental property and private homes across Hertford and the surrounding Hertfordshire towns.',
            path: '/property-maintenance',
            serviceType: 'Property maintenance',
          }),
        ]}
      />
      <ScheduleRail sections={sections} />

      <PageHeader
        trail={trail}
        eyebrow="Property maintenance"
        title="Property maintenance across Hertford and the surrounding towns"
        lead="Reactive repairs, planned works and the routine jobs a building needs to stop small problems becoming expensive ones. For blocks we manage, for landlords, and for private homes."
      />

      {/* § 01 — What we cover */}
      <Section tone="paper" size="lg">
        <LedgerHeading section={sections[0]} />

        <SourceNote text="[DRAFT] Trade list is illustrative. Confirm the real trade list with the client before publishing." />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7" stagger={0.03}>
            {trades.map((trade) => (
              <Reveal.Item key={trade.ref}>
                <div className="flex items-baseline gap-5 border-b border-mist-deep py-4">
                  <span className="u-mono-xs w-10 shrink-0 text-brass-deep">{trade.ref}</span>
                  <span className="font-body text-base text-ink">{trade.name}</span>
                </div>
              </Reveal.Item>
            ))}
          </Reveal>

          <Reveal className="lg:col-span-5">
            <Reveal.Item>
              <Figure
                src="/images/services/maintenance-roofline.svg"
                alt="Guttering and downpipe works to a roofline"
                width={1600}
                height={1067}
                ratio="3 / 2"
              />
            </Reveal.Item>
            <Reveal.Item>
              <p className="u-prose mt-8 font-body text-sm leading-relaxed text-slate">
                If the job is not on this list, ask anyway. We would rather tell you we do not
                do it and point you at someone who does than have you chase three numbers.
              </p>
            </Reveal.Item>
          </Reveal>
        </div>
      </Section>

      {/* § 02 — Planned vs reactive */}
      <Section tone="ink" size="lg">
        <LedgerHeading section={sections[1]} />

        <Reveal className="mt-14 grid gap-px bg-ink-line md:grid-cols-2">
          {plannedVsReactive.map((column) => (
            <Reveal.Item key={column.ref} className="bg-ink">
              <article className="ledger-card flex h-full flex-col border-t-0 p-6 pb-8 lg:p-8">
                <p className="u-mono text-brass-lift">{column.ref}</p>
                <h3 className="u-h3 mt-3 text-paper">{column.title}</h3>
                <p className="u-prose mt-4 font-body text-sm leading-relaxed text-mist sm:text-base">
                  {column.body}
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-ink-line pt-5">
                  {column.points.map((point) => (
                    <li key={point} className="flex gap-3 font-body text-sm text-mist">
                      <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-brass-lift" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal.Item>
          ))}
        </Reveal>

        <Reveal className="mt-12">
          <Reveal.Item>
            <p className="u-prose font-display text-xl leading-snug text-paper sm:text-2xl">
              {plannedVsReactiveNote}
            </p>
          </Reveal.Item>
        </Reveal>
      </Section>

      {/* § 03 — How a job runs. A real sequence, so numbered. */}
      <Section tone="paper" size="lg">
        <LedgerHeading section={sections[2]} />

        <Reveal className="mt-14 grid gap-px bg-mist-deep sm:grid-cols-2 lg:grid-cols-5">
          {jobFlow.map((step, i) => (
            <Reveal.Item key={step.title} className="bg-paper">
              <article className="ledger-card flex h-full flex-col p-6 pb-8">
                <p className="u-mono text-brass-deep">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-4 font-display text-lg leading-snug">{step.title}</h3>
                <p className="mt-2.5 font-body text-sm leading-relaxed text-slate">{step.body}</p>
              </article>
            </Reveal.Item>
          ))}
        </Reveal>
      </Section>

      {/* § 04 — Response times */}
      <Section tone="mist" size="lg">
        <LedgerHeading section={sections[3]} />

        <SourceNote text="[DRAFT] Response times are a service level. They MUST be confirmed with the client before this page goes live." />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7" stagger={0.05}>
            {responseTimes.map((band) => (
              <Reveal.Item key={band.code}>
                <div className="flex flex-col gap-2 border-b border-mist-deep py-5 sm:flex-row sm:items-baseline sm:gap-6">
                  <span className="u-mono w-36 shrink-0 text-brass-deep">{band.code}</span>
                  <span className="flex-1 font-body text-base text-ink">{band.name}</span>
                  <span className="u-mono-xs shrink-0 text-slate">{band.value}</span>
                </div>
              </Reveal.Item>
            ))}
          </Reveal>

          <div className="lg:col-span-5">
            <DraftNotice tone="onMist">{responseTimesWarning}</DraftNotice>
          </div>
        </div>
      </Section>

      {/* § 05 — FAQs */}
      <Section tone="paper" size="lg">
        <LedgerHeading section={sections[4]} />
        <div className="mt-12 max-w-4xl">
          <Accordion faqs={maintenanceFaqs} />
        </div>
      </Section>

      <CtaBand
        heading="Tell us what is broken."
        body="Give us the address and what is happening. We will attend, put a price in writing, and start once you have said yes to it."
      />
    </>
  );
}
