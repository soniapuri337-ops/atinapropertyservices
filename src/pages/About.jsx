import Seo from '../components/Seo';
import Section from '../components/Section';
import PageHeader from '../components/PageHeader';
import ScheduleRail from '../components/ScheduleRail';
import LedgerHeading from '../components/LedgerHeading';
import LedgerRow from '../components/LedgerRow';
import Reveal from '../components/Reveal';
import Figure from '../components/Figure';
import CtaBand from '../components/CtaBand';
import { SourceNote } from '../components/DraftNotice';

import { routeByPath } from '../data/seo';
import { breadcrumbs } from '../lib/jsonld';
import { business } from '../data/site';
import { aboutValues, aboutStory } from '../data/content';

const meta = routeByPath('/about');

const trail = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
];

const sections = [
  { id: 'believe', ref: '01', label: 'What we believe', title: 'What we believe', value: '3 positions' },
  {
    id: 'who',
    ref: '02',
    label: "Who you'll deal with",
    title: 'Who you will deal with',
    value: 'One manager',
  },
  {
    id: 'company',
    ref: '03',
    label: 'The company',
    title: 'The company',
    // Read from the verified source rather than retyped, so a correction in
    // site.js reaches every place the number appears.
    value: `No. ${business.companyNumber}`,
  },
];

export default function About() {
  return (
    <>
      <Seo meta={meta} schemas={[breadcrumbs(trail)]} />
      <ScheduleRail sections={sections} />

      <PageHeader
        trail={trail}
        eyebrow="About ATINA"
        title="Thirty years in property. One building at a time."
        lead="Over 30 years of expertise in the property sector, offering clients low management fees. That is the positioning the business has always had, and it is the only claim on this page that is not still waiting to be checked."
      />

      <Section tone="paper" size="md">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <Reveal.Item>
              {aboutStory.map((para) => (
                <p
                  key={para.slice(0, 24)}
                  className="u-prose mb-5 font-body text-base leading-relaxed text-slate last:mb-0 sm:text-lg"
                >
                  {para}
                </p>
              ))}
            </Reveal.Item>

            {/*
              The founder's history is the client's to tell. Inventing it would
              be the single most damaging thing we could do on this page.
            */}
            <Reveal.Item>
              <SourceNote text="[PLACEHOLDER] FOUNDER_STORY — client to supply. Do not invent." />
              <div className="mt-10 border-l-2 border-brass bg-mist px-6 py-6">
                <p className="u-mono-xs mb-3 text-brass-deep">
                  {'{{ FOUNDER_STORY }}'} — client to supply
                </p>
                <p className="u-prose font-body text-sm leading-relaxed text-slate">
                  Two or three paragraphs on how the business started, what Nick did before
                  it, and why he went out on his own. This is the part readers remember, and
                  it is the part we cannot write for you. Nothing has been invented in its
                  place.
                </p>
              </div>
            </Reveal.Item>
          </Reveal>

          <Reveal className="lg:col-span-5">
            <Reveal.Item>
              <Figure
                src="/images/about/about-hertford-street.svg"
                alt="Hertford town centre street with period buildings"
                width={1600}
                height={1067}
                ratio="3 / 2"
                caption="Hertford — the office is a few minutes from here"
              />
            </Reveal.Item>
          </Reveal>
        </div>
      </Section>

      {/* § 01 — What we believe */}
      <Section tone="mist" size="lg">
        <LedgerHeading section={sections[0]} />

        <Reveal className="mt-14 grid gap-px bg-mist-deep lg:grid-cols-3">
          {aboutValues.map((value) => (
            <Reveal.Item key={value.ref} className="bg-mist">
              <article className="ledger-card flex h-full flex-col p-6 pb-8 lg:p-8">
                <p className="u-mono-xs text-brass-deep">{value.ref}</p>
                <h3 className="u-h3 mt-4">{value.title}</h3>
                <p className="mt-4 font-body text-sm leading-relaxed text-slate">{value.body}</p>
              </article>
            </Reveal.Item>
          ))}
        </Reveal>
      </Section>

      {/* § 02 — Who you'll deal with */}
      <Section tone="paper" size="lg">
        <LedgerHeading section={sections[1]} />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Reveal.Item>
              <Figure
                src="/images/about/about-portrait.svg"
                alt="Portrait of the director — client photograph required"
                width={1200}
                height={1500}
                ratio="4 / 5"
              />
            </Reveal.Item>
          </Reveal>

          <Reveal className="lg:col-span-7">
            <Reveal.Item>
              <SourceNote text="[PLACEHOLDER] DIRECTOR_NAME and DIRECTOR_BIO — ask the client. Do not fill from public records." />
              <p className="u-mono-xs text-brass-deep">{'{{ DIRECTOR_NAME }}'}</p>
              <p className="u-h3 mt-3 font-display">Director</p>

              <div className="mt-6 border-l-2 border-brass bg-mist px-6 py-6">
                <p className="u-mono-xs mb-3 text-brass-deep">
                  {'{{ DIRECTOR_BIO }}'} — client to supply
                </p>
                <p className="u-prose font-body text-sm leading-relaxed text-slate">
                  A short biography, in the director&apos;s own words. Deliberately not
                  populated from Companies House or from any public record: a name scraped off
                  a filing is not the same as a person agreeing to be the face of the business.
                </p>
              </div>

              <p className="u-prose mt-8 font-body text-base leading-relaxed text-slate">
                Whichever building we take on, one named manager holds it. You get a direct
                line and a direct email address, and the person answering has been to your
                building.
              </p>
            </Reveal.Item>
          </Reveal>
        </div>
      </Section>

      {/* § 03 — The company. Verified data only. */}
      <Section tone="ink" size="lg">
        <LedgerHeading section={sections[2]} />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7" stagger={0.04}>
            <Reveal.Item>
              <LedgerRow label="Registered name" value={business.legalName} tone="dark" labelWidth="w-40" />
            </Reveal.Item>
            <Reveal.Item>
              <LedgerRow label="Company no." value={business.companyNumber} tone="dark" labelWidth="w-40" />
            </Reveal.Item>
            <Reveal.Item>
              <LedgerRow label="Jurisdiction" value={business.jurisdiction} tone="dark" labelWidth="w-40" />
            </Reveal.Item>
            <Reveal.Item>
              <LedgerRow
                label="Registered office"
                value={`${business.address.street}, ${business.address.locality}, ${business.address.region}, ${business.address.postcode}`}
                tone="dark"
                labelWidth="w-40"
              />
            </Reveal.Item>
            <Reveal.Item>
              <LedgerRow label="Nature of business" value={business.sic} tone="dark" labelWidth="w-40" />
            </Reveal.Item>
            <Reveal.Item>
              <LedgerRow
                label="Area covered"
                value="Hertford and the surrounding Hertfordshire towns"
                tone="dark"
                labelWidth="w-40"
              />
            </Reveal.Item>
          </Reveal>

          <Reveal className="lg:col-span-5">
            <Reveal.Item>
              <p className="u-prose font-body text-base leading-relaxed text-mist">
                Every line in this block is checkable against the public register. It is here
                because quiet proof costs nothing and because an agent who will not tell you
                which company they trade as is telling you something.
              </p>
            </Reveal.Item>

            {/*
              § 04 Accreditations is deliberately not rendered.

              [DRAFT — no ARMA / RICS / TPO / Propertymark membership has been
              verified. Do not display any accreditation badge until the client
              provides evidence.] The component below is intentionally left
              commented out rather than deleted, so the slot is obvious when
              evidence arrives.

              <Accreditations badges={[...]} />
            */}
            <Reveal.Item>
              <SourceNote text="[DRAFT] Accreditations section withheld. No ARMA / RICS / TPO / Propertymark membership has been verified. Do not display any badge without evidence." />
              <div className="mt-10 border-t border-ink-line pt-6">
                <p className="u-mono-xs text-slate-soft">Accreditations</p>
                <p className="u-prose mt-4 font-body text-sm leading-relaxed text-mist">
                  Not shown. No professional body membership has been verified for this
                  business, and a badge we cannot evidence is worse than no badge at all. The
                  section is built and will be published the day the certificates arrive.
                </p>
              </div>
            </Reveal.Item>
          </Reveal>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
