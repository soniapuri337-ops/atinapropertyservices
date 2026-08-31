import Seo from '../components/Seo';
import Section from '../components/Section';
import PageHeader from '../components/PageHeader';
import ScheduleRail from '../components/ScheduleRail';
import LedgerHeading from '../components/LedgerHeading';
import Reveal from '../components/Reveal';
import Accordion from '../components/Accordion';
import CtaBand from '../components/CtaBand';
import DraftNotice, { SourceNote } from '../components/DraftNotice';

import { routeByPath } from '../data/seo';
import { breadcrumbs, faqPage, service } from '../lib/jsonld';
import {
  lettingsWarning,
  lettingsTiers,
  landlordObligations,
  lettingsFaqs,
} from '../data/content';

const meta = routeByPath('/lettings-management');

const trail = [
  { label: 'Home', to: '/' },
  { label: 'Lettings management', to: '/lettings-management' },
];

const sections = [
  { id: 'tiers', ref: '01', label: 'Service levels', title: 'Three levels of service', value: '3 tiers' },
  {
    id: 'obligations',
    ref: '02',
    label: 'Landlord obligations',
    title: 'What the law requires of you',
    value: '6 duties',
  },
  { id: 'faqs', ref: '03', label: 'Questions', title: 'Questions landlords ask', value: '5 asked' },
];

/**
 * [DRAFT — confirm ATINA actually offers lettings before publishing.]
 *
 * Only property management and maintenance are verified services. This page
 * is built so it can be deleted cleanly: remove this file, its route in
 * App.jsx, and the single Lettings entry in `nav` in src/data/site.js.
 */
export default function LettingsManagement() {
  return (
    <>
      <Seo
        meta={meta}
        schemas={[
          breadcrumbs(trail),
          faqPage(lettingsFaqs),
          service({
            name: 'Landlord and lettings management',
            description:
              'Tenant find, rent collection and full management for single properties and small portfolios in and around Hertford.',
            path: '/lettings-management',
            serviceType: 'Lettings management',
          }),
        ]}
      />
      <ScheduleRail sections={sections} />

      <SourceNote text="[DRAFT] ENTIRE PAGE UNCONFIRMED. Only property management and maintenance are verified services. Confirm ATINA offers lettings before publishing, or delete this route." />

      <PageHeader
        trail={trail}
        eyebrow="Landlord & lettings management"
        title="Letting and managing single properties and small portfolios"
        lead="Finding a tenant is the easy part. Keeping the property compliant, the rent arriving and the tenancy documented is the work, and it is the part that costs you if it is done badly."
        aside={<DraftNotice className="mt-8">{lettingsWarning}</DraftNotice>}
      />

      {/* § 01 — Tiers */}
      <Section tone="paper" size="lg">
        <LedgerHeading section={sections[0]} />

        <Reveal className="mt-14 grid gap-px bg-mist-deep lg:grid-cols-3">
          {lettingsTiers.map((tier) => (
            <Reveal.Item key={tier.ref} className="bg-paper">
              <article className="ledger-card flex h-full flex-col p-6 pb-8 lg:p-8">
                <p className="u-mono-xs text-brass-deep">{tier.code}</p>
                <h3 className="u-h3 mt-4">{tier.title}</h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-slate">{tier.body}</p>

                <ul className="mt-6 flex-1 space-y-3 border-t border-mist-deep pt-5">
                  {tier.items.map((item) => (
                    <li key={item} className="flex gap-3 font-body text-sm text-slate">
                      <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-brass" />
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="u-mono-xs mt-7 border-t border-mist-deep pt-5 text-slate">
                  Fee quoted per property
                </p>
              </article>
            </Reveal.Item>
          ))}
        </Reveal>
      </Section>

      {/* § 02 — Landlord obligations */}
      <Section tone="ink" size="lg">
        <LedgerHeading section={sections[1]} />

        <Reveal className="mt-12">
          <Reveal.Item>
            <p className="u-prose mb-10 font-body text-base leading-relaxed text-mist sm:text-lg">
              These are not optional and the penalties for missing them fall on you, not on the
              agent. On full management we handle all six. On the other tiers we will tell you
              what is outstanding, but doing it stays with you.
            </p>
          </Reveal.Item>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <caption className="sr-only">
                Landlord legal obligations, what each requires, and whether ATINA handles it.
              </caption>
              <thead>
                <tr className="border-b border-ink-line">
                  <th scope="col" className="u-mono-xs w-20 pb-3 pr-4 font-normal text-slate-soft">
                    Code
                  </th>
                  <th scope="col" className="u-mono-xs pb-3 pr-6 font-normal text-slate-soft">
                    Requirement
                  </th>
                  <th scope="col" className="u-mono-xs w-56 pb-3 font-normal text-slate-soft">
                    On full management
                  </th>
                </tr>
              </thead>
              <tbody>
                {landlordObligations.map((duty) => (
                  <tr key={duty.code} className="border-b border-ink-line align-top">
                    <th scope="row" className="u-mono py-5 pr-4 font-normal text-brass-lift">
                      {duty.code}
                    </th>
                    <td className="py-5 pr-6">
                      <span className="block font-body text-base text-paper">{duty.name}</span>
                      <span className="mt-2 block max-w-[54ch] font-body text-sm leading-relaxed text-mist">
                        {duty.body}
                      </span>
                    </td>
                    <td className="u-mono-xs py-5 leading-relaxed text-mist">{duty.handled}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Section>

      {/* § 03 — FAQs */}
      <Section tone="paper" size="lg">
        <LedgerHeading section={sections[2]} />
        <div className="mt-12 max-w-4xl">
          <Accordion faqs={lettingsFaqs} />
        </div>
      </Section>

      <CtaBand
        heading="Tell us about the property."
        body="The address, whether it is currently let, and which of the three levels you think you need. We will confirm what it costs and what is outstanding on the compliance side."
      />
    </>
  );
}
