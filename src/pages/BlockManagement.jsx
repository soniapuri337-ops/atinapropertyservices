import Seo from '../components/Seo';
import Section from '../components/Section';
import PageHeader from '../components/PageHeader';
import ScheduleRail from '../components/ScheduleRail';
import LedgerHeading from '../components/LedgerHeading';
import LedgerRow from '../components/LedgerRow';
import Reveal from '../components/Reveal';
import Figure from '../components/Figure';
import Accordion from '../components/Accordion';
import CtaBand from '../components/CtaBand';
import ComplianceLedger from '../components/ComplianceLedger';

import { routeByPath } from '../data/seo';
import { breadcrumbs, faqPage, service } from '../lib/jsonld';
import {
  blockIncluded,
  section20Intro,
  section20Stages,
  feesPoints,
  switchingSteps,
  blockFaqs,
} from '../data/content';

const meta = routeByPath('/block-management');

const trail = [
  { label: 'Home', to: '/' },
  { label: 'Block management', to: '/block-management' },
];

const sections = [
  {
    id: 'included',
    ref: '01',
    label: "What's included",
    title: 'What is included',
    value: '6 areas',
  },
  {
    id: 'compliance',
    ref: '02',
    label: 'Compliance',
    title: 'The compliance we carry',
    value: '7 checks',
  },
  {
    id: 'section-20',
    ref: '03',
    label: 'Section 20',
    title: 'Section 20 major works',
    value: '3 stages',
  },
  { id: 'fees', ref: '04', label: 'Fees', title: 'How the fee works', value: 'Per unit' },
  {
    id: 'switching',
    ref: '05',
    label: 'Switching agent',
    title: 'Switching from your current agent',
    value: '4 steps',
  },
  { id: 'faqs', ref: '06', label: 'Questions', title: 'Questions directors ask', value: '6 asked' },
];

export default function BlockManagement() {
  return (
    <>
      <Seo
        meta={meta}
        schemas={[
          breadcrumbs(trail),
          faqPage(blockFaqs),
          service({
            name: 'Block and estate management',
            description:
              'Day-to-day management of residential blocks and estates for RMCs, RTM companies and freeholders in Hertford and east Hertfordshire.',
            path: '/block-management',
            serviceType: 'Residential block management',
          }),
        ]}
      />
      <ScheduleRail sections={sections} />

      <PageHeader
        trail={trail}
        eyebrow="Block & estate management"
        title="Block and estate management for RMCs, RTM companies and freeholders"
        lead="We run residential blocks and estates in and around Hertford — the money, the compliance, the contractors and the communication. Fixed fees per unit, quoted before you commit."
      />

      {/* § 01 — What is included */}
      <Section tone="paper" size="lg">
        <LedgerHeading section={sections[0]} />

        <Reveal className="mt-14 grid gap-px bg-mist-deep sm:grid-cols-2 lg:grid-cols-3">
          {blockIncluded.map((panel) => (
            <Reveal.Item key={panel.ref} className="bg-paper">
              <article className="ledger-card flex h-full flex-col p-6 pb-8 lg:p-7 lg:pb-9">
                <p className="u-mono text-brass-deep">{panel.ref}</p>
                <h3 className="u-h3 mt-3">{panel.title}</h3>

                <ul className="mt-5 space-y-3 border-t border-mist-deep pt-5">
                  {panel.items.map((item) => (
                    <li key={item} className="flex gap-3 font-body text-sm leading-relaxed text-slate">
                      <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-brass" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal.Item>
          ))}
        </Reveal>
      </Section>

      {/* § 02 — Compliance, in full */}
      <Section tone="mist" size="lg">
        <LedgerHeading section={sections[1]} />

        <Reveal className="mt-12">
          <Reveal.Item>
            <p className="u-prose mb-10 font-body text-base leading-relaxed text-slate sm:text-lg">
              Every building we manage has a compliance calendar with renewal dates tracked
              against it. The certificates matter, but the actions inside them matter more: a
              fire risk assessment with twelve open recommendations is not compliance, it is a
              list.
            </p>
          </Reveal.Item>
          <Reveal.Item>
            <ComplianceLedger />
          </Reveal.Item>
        </Reveal>
      </Section>

      {/* § 03 — Section 20 */}
      <Section tone="ink" size="lg">
        <LedgerHeading section={sections[2]} />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Reveal.Item>
              {section20Intro.map((para) => (
                <p
                  key={para.slice(0, 24)}
                  className="u-prose mb-5 font-body text-base leading-relaxed text-mist last:mb-0 sm:text-lg"
                >
                  {para}
                </p>
              ))}
            </Reveal.Item>

            <Reveal.Item>
              <Figure
                src="/images/services/block-compliance-file.svg"
                alt="Compliance folder holding certificates for a managed block"
                width={1200}
                height={1500}
                ratio="4 / 5"
                className="mt-10 hidden lg:block"
              />
            </Reveal.Item>
          </Reveal>

          <Reveal className="lg:col-span-7" stagger={0.05}>
            {section20Stages.map((stage) => (
              <Reveal.Item key={stage.ref}>
                <article className="ledger-card border-t-0 border-b border-ink-line py-7">
                  <div className="flex gap-6">
                    <p className="u-mono-xs w-14 shrink-0 pt-1.5 text-brass-lift">{stage.ref}</p>
                    <div>
                      <h3 className="u-h3 text-paper">{stage.title}</h3>
                      <p className="u-prose mt-3 font-body text-sm leading-relaxed text-mist sm:text-base">
                        {stage.body}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal.Item>
            ))}

            <Reveal.Item>
              <p className="u-prose mt-8 font-body text-sm leading-relaxed text-slate-soft">
                We run the consultation, draft the notices, log every observation and its
                response, and keep the dates. If a challenge comes later, the file is the
                defence.
              </p>
            </Reveal.Item>
          </Reveal>
        </div>
      </Section>

      {/* § 04 — Fees */}
      <Section tone="paper" size="lg">
        <LedgerHeading section={sections[3]} />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Reveal.Item>
              <p className="u-prose font-body text-base leading-relaxed text-slate sm:text-lg">
                We are not going to publish a number we have not quoted you. Buildings differ
                too much for a headline figure to mean anything, and a price list that needs
                four asterisks is worse than no price list.
              </p>
              <p className="u-prose mt-5 font-body text-base leading-relaxed text-slate sm:text-lg">
                What we can tell you is the structure, and it does not change between clients.
              </p>
            </Reveal.Item>
          </Reveal>

          <Reveal className="lg:col-span-7" stagger={0.05}>
            {feesPoints.map((point) => (
              <Reveal.Item key={point.label}>
                <LedgerRow label={point.label} value={point.value} />
              </Reveal.Item>
            ))}
            <Reveal.Item>
              <p className="mt-8 font-body text-base text-ink">
                We quote per building after the site visit.
              </p>
            </Reveal.Item>
          </Reveal>
        </div>
      </Section>

      {/* § 05 — Switching agent */}
      <Section tone="mist" size="lg">
        <LedgerHeading section={sections[4]} />

        <Reveal className="mt-14 grid gap-px bg-mist-deep sm:grid-cols-2 lg:grid-cols-4">
          {switchingSteps.map((step, i) => (
            <Reveal.Item key={step.title} className="bg-mist">
              <article className="ledger-card flex h-full flex-col p-6 pb-8 lg:p-7 lg:pb-9">
                <p className="u-mono text-brass-deep">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="u-h3 mt-4">{step.title}</h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-slate">{step.body}</p>
              </article>
            </Reveal.Item>
          ))}
        </Reveal>
      </Section>

      {/* § 06 — FAQs */}
      <Section tone="paper" size="lg">
        <LedgerHeading section={sections[5]} />
        <div className="mt-12 max-w-4xl">
          <Accordion faqs={blockFaqs} />
        </div>
      </Section>

      <CtaBand
        heading="Send us the lease and the last set of accounts."
        body="That, the address and the number of units is enough for us to tell you whether we are the right fit. If we are, you get a written fee proposal within a week of the site visit."
      />
    </>
  );
}
