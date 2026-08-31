import Seo from '../components/Seo';
import Section from '../components/Section';
import PageHeader from '../components/PageHeader';
import ScheduleRail from '../components/ScheduleRail';
import LedgerHeading from '../components/LedgerHeading';
import Reveal from '../components/Reveal';
import Accordion from '../components/Accordion';
import CtaBand from '../components/CtaBand';

import { routeByPath } from '../data/seo';
import { breadcrumbs, faqPage } from '../lib/jsonld';
import { faqGroups } from '../data/content';

const meta = routeByPath('/faqs');

const trail = [
  { label: 'Home', to: '/' },
  { label: 'FAQs', to: '/faqs' },
];

const sections = faqGroups.map((group, i) => ({
  id: `faq-${i + 1}`,
  ref: String(i + 1).padStart(2, '0'),
  label: group.title,
  title: group.title,
  value: `${group.faqs.length} asked`,
}));

const allFaqs = faqGroups.flatMap((group) => group.faqs);

export default function Faqs() {
  return (
    <>
      <Seo meta={meta} schemas={[breadcrumbs(trail), faqPage(allFaqs)]} />
      <ScheduleRail sections={sections} />

      <PageHeader
        trail={trail}
        eyebrow={`${allFaqs.length} questions`}
        title="The questions owners and landlords actually ask"
        lead="Grouped by what you are trying to find out. If yours is not here, call and ask — most questions about a lease or a building can be answered on the phone."
      />

      {faqGroups.map((group, i) => (
        <Section key={group.ref} tone={i % 2 === 0 ? 'paper' : 'mist'} size="md">
          <LedgerHeading section={sections[i]} />
          <Reveal className="mt-12 max-w-4xl">
            <Reveal.Item>
              <Accordion faqs={group.faqs} />
            </Reveal.Item>
          </Reveal>
        </Section>
      ))}

      <CtaBand
        heading="Still not answered?"
        body="Send the question with the address of the building. If it needs the lease to answer properly we will say so, and we will read it as part of the site visit."
      />
    </>
  );
}
