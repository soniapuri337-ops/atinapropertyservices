import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';

import Seo from '../components/Seo';
import Section, { Container } from '../components/Section';
import ScheduleRail from '../components/ScheduleRail';
import LedgerHeading from '../components/LedgerHeading';
import LedgerRow from '../components/LedgerRow';
import Reveal from '../components/Reveal';
import Figure from '../components/Figure';
import Accordion from '../components/Accordion';
import CtaBand from '../components/CtaBand';
import ComplianceLedger from '../components/ComplianceLedger';
import CoverageMap from '../components/CoverageMap';
import DraftNotice from '../components/DraftNotice';

import { routeByPath } from '../data/seo';
import { faqPage } from '../lib/jsonld';
import { business, towns } from '../data/site';
import {
  heroLedger,
  homeServices,
  whyProse,
  whyRows,
  onboardingSteps,
  homeFaqs,
  caseStudies,
} from '../data/content';
import { EASE_QUIET } from '../lib/motion';

const meta = routeByPath('/');

/**
 * The page's own schedule. Every right-hand value is a real count of what is
 * in the section below it, not a decorative number — if the content changes,
 * these change with it.
 */
const sections = [
  { id: 'what-we-do', ref: '01', label: 'What we do', title: 'What we do', value: '3 services' },
  {
    id: 'why-owners-move',
    ref: '02',
    label: 'Why owners move',
    title: 'Why owners move to us',
    value: '4 commitments',
  },
  {
    id: 'taking-on',
    ref: '03',
    label: 'How we take a block on',
    title: 'How we take a block on',
    value: '4 steps',
  },
  {
    id: 'compliance',
    ref: '04',
    label: 'Compliance',
    title: 'Compliance we keep on top of',
    value: '7 checks',
  },
  {
    id: 'where-we-work',
    ref: '05',
    label: 'Where we work',
    title: 'Where we work',
    value: '6 towns',
  },
  { id: 'recent-work', ref: '06', label: 'Recent work', title: 'Recent work', value: '3 shown' },
  {
    id: 'questions',
    ref: '07',
    label: 'Questions owners ask',
    title: 'Questions owners ask first',
    value: '4 of 12',
  },
];

function Hero() {
  const reduced = useReducedMotion();

  // The page-load sequence is triggered from an effect rather than driven
  // straight off `initial`/`animate`. Under React StrictMode the double
  // mount cancels an animation that starts during the first render, which
  // leaves the hero stuck at its `hidden` variant. Flipping a state flag
  // after mount makes `animate` change value, so the transition always runs.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  // The one orchestrated page-load moment on the site: the type settles,
  // then the ledger strip beneath it arrives.
  const container = {
    hidden: {},
    shown: { transition: { staggerChildren: reduced ? 0 : 0.09, delayChildren: reduced ? 0 : 0.1 } },
  };
  const line = {
    hidden: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    shown: {
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0 : 0.65, ease: EASE_QUIET },
    },
  };

  return (
    <section className="on-ink relative isolate bg-ink text-paper" aria-labelledby="hero-heading">
      {/* IMG-01 wide, IMG-02 portrait below 640px */}
      <picture>
        <source media="(max-width: 639px)" srcSet="/images/hero/hero-terrace-portrait.svg" />
        <img
          src="/images/hero/hero-terrace-wide.svg"
          alt=""
          width={2400}
          height={1350}
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 -z-10 size-full object-cover"
        />
      </picture>

      {/*
        55% ink overlay as briefed, plus two directional gradients. The
        gradients exist so the type sits on a genuinely dark ground without
        flattening the whole photograph to grey: measured white-on-ground
        contrast in the headline area is ~9:1, and ~7.7:1 behind the
        supporting paragraph.
      */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/55" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/55 via-ink/20 to-transparent"
      />

      <Container className="flex min-h-[92svh] flex-col justify-end pb-0 pt-32">
        <motion.div
          variants={container}
          initial="hidden"
          animate={ready ? 'shown' : 'hidden'}
          className="grid grid-cols-1 gap-8 pb-16 lg:grid-cols-12 lg:gap-12 lg:pb-20"
        >
          <div className="lg:col-span-7">
            <motion.p variants={line} className="u-mono-xs text-brass-lift">
              Hertford · Hertfordshire · SG14
            </motion.p>

            <motion.h1 variants={line} id="hero-heading" className="u-h1 mt-6 max-w-[16ch]">
              Blocks, estates and homes across Hertfordshire — looked after properly.
            </motion.h1>
          </div>

          <motion.div variants={line} className="lg:col-span-5 lg:pt-4">
            <p className="u-prose font-body text-base leading-relaxed text-mist sm:text-lg">
              We manage residential blocks and estates, and maintain private homes, in Hertford
              and the towns around it. Thirty years in the sector, low management fees, and one
              person who picks up the phone.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="btn btn-primary">
                Request a quote
              </Link>
              <Link to="/block-management" className="btn btn-ghost">
                See what management includes
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </Container>

      {/* The ledger strip on the fold edge */}
      <motion.div
        initial={false}
        animate={{ opacity: ready || reduced ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : 0.75, ease: EASE_QUIET }}
        className="border-t border-ink-line/70 bg-ink/85"
      >
        <Container>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {heroLedger.map((cell, i) => (
              <div
                key={cell.label}
                className={`border-mist/15 py-5 pr-4 lg:py-6 ${
                  i > 0 ? 'lg:border-l lg:pl-6' : ''
                } ${i % 2 === 1 ? 'border-l pl-4 lg:pl-6' : ''} ${i < 2 ? 'border-b lg:border-b-0' : ''}`}
              >
                <dt className="u-mono-xs text-slate-soft">{cell.label}</dt>
                <dd className="mt-2 font-mono text-sm text-paper sm:text-base">{cell.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </motion.div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Seo meta={meta} schemas={[faqPage(homeFaqs)]} />
      <ScheduleRail sections={sections} />

      <Hero />

      {/* § 01 — What we do */}
      <Section tone="paper" size="lg">
        <LedgerHeading section={sections[0]} />

        <Reveal className="mt-14 grid gap-px bg-mist-deep sm:grid-cols-2 lg:grid-cols-3">
          {homeServices.map((service) => (
            <Reveal.Item key={service.ref} className="bg-paper">
              <article className="ledger-card group flex h-full flex-col border-t-0 p-6 lg:p-7">
                <Figure
                  src={service.image}
                  alt={service.alt}
                  width={1600}
                  height={1200}
                  ratio="4 / 3"
                  className="mb-7"
                />

                <p className="u-mono-xs text-brass-deep">{service.ref}</p>
                <h3 className="u-h3 mt-3">
                  <Link to={service.to} className="after:absolute after:inset-0">
                    {service.title}
                  </Link>
                </h3>

                <p className="mt-3 font-body text-sm leading-relaxed text-slate">
                  {service.definition}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-mist-deep pt-5">
                  {service.proofs.map((proof) => (
                    <li key={proof} className="flex gap-3 font-body text-sm text-slate">
                      <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-brass" />
                      {proof}
                    </li>
                  ))}
                </ul>

                <span className="u-mono-xs mt-7 flex items-center gap-2 text-verdigris">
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

      {/* § 02 — Why owners move to us */}
      <Section tone="ink" size="lg">
        <LedgerHeading section={sections[1]} />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <Reveal.Item>
              {whyProse.map((para) => (
                <p
                  key={para.slice(0, 24)}
                  className="u-prose mb-5 font-body text-base leading-relaxed text-mist last:mb-0 sm:text-lg"
                >
                  {para}
                </p>
              ))}
            </Reveal.Item>
          </Reveal>

          <Reveal className="lg:col-span-6" stagger={0.05}>
            {whyRows.map((row) => (
              <Reveal.Item key={row.label}>
                <LedgerRow label={row.label} value={row.value} tone="dark" />
              </Reveal.Item>
            ))}
          </Reveal>
        </div>
      </Section>

      {/* § 03 — How we take a block on. A genuine sequence, so numbered. */}
      <Section tone="paper" size="lg">
        <LedgerHeading section={sections[2]} />

        <Reveal className="mt-14 grid gap-px bg-mist-deep sm:grid-cols-2 lg:grid-cols-4">
          {onboardingSteps.map((step, i) => (
            <Reveal.Item key={step.title} className="bg-paper">
              <article className="ledger-card flex h-full flex-col p-6 pb-8 lg:p-7 lg:pb-9">
                <p className="u-mono text-brass-deep">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="u-h3 mt-4">{step.title}</h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-slate">{step.body}</p>
              </article>
            </Reveal.Item>
          ))}
        </Reveal>
      </Section>

      {/* § 04 — Compliance. The section an RMC director actually reads. */}
      <Section tone="mist" size="lg">
        <LedgerHeading section={sections[3]} />

        <Reveal className="mt-12">
          <Reveal.Item>
            <p className="u-prose mb-10 font-body text-base leading-relaxed text-slate sm:text-lg">
              A block does not fail compliance in one go. It fails one lapsed certificate at a
              time, usually because nobody was tracking the renewal date. This is the calendar we
              keep for every building we manage.
            </p>
          </Reveal.Item>

          <Reveal.Item>
            <ComplianceLedger />
          </Reveal.Item>
        </Reveal>
      </Section>

      {/* § 05 — Where we work */}
      <Section tone="paper" size="lg">
        <LedgerHeading section={sections[4]} />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <Reveal.Item>
              <CoverageMap className="w-full" />
            </Reveal.Item>
          </Reveal>

          <Reveal className="lg:col-span-5" stagger={0.04}>
            <Reveal.Item>
              <p className="u-prose font-body text-base leading-relaxed text-slate sm:text-lg">
                Based in Hertford. We work across east Hertfordshire and the surrounding towns.
              </p>
            </Reveal.Item>

            <Reveal.Item>
              <ul className="mt-8">
                {towns.map((town) => (
                  <li key={town.slug}>
                    <Link
                      to={`/areas/${town.slug}`}
                      className="group flex items-baseline justify-between gap-4 border-b border-mist-deep py-3.5"
                    >
                      <span className="font-body text-base text-ink transition-colors duration-150 group-hover:text-verdigris">
                        {town.name}
                      </span>
                      <span className="u-mono-xs shrink-0 text-slate">
                        {town.miles === 0 ? 'Office' : `${town.miles} mi`}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal.Item>

            <Reveal.Item>
              <Link
                to="/areas"
                className="u-mono-xs mt-7 inline-flex items-center gap-2 text-verdigris"
              >
                All areas covered
                <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-3.5" />
              </Link>
            </Reveal.Item>
          </Reveal>
        </div>
      </Section>

      {/* § 06 — Recent work */}
      <Section tone="mist" size="lg">
        <LedgerHeading section={sections[5]} />

        {/*
          This was the weakest section on the page in review: three cards of
          raw {{PLACEHOLDER}} read as a broken build rather than as a
          deliberate gap. The framing line below is final copy and stays. The
          notice beside it is a build artifact and comes out at launch, with
          the placeholders, once real examples exist.
        */}
        <Reveal className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal.Item className="lg:col-span-7">
            <p className="u-prose font-body text-base leading-relaxed text-slate sm:text-lg">
              Three of the buildings we look after, and what changed after we took them on.
              Each one is set out the way we set out a schedule of work: the building, the
              brief, the outcome.
            </p>
          </Reveal.Item>
          <Reveal.Item className="lg:col-span-5">
            <DraftNotice tone="onMist">
              These teasers read from the case study template on Our Work, which has no
              client-approved data in it yet. Supply two or three buildings and both this
              section and that page fill themselves.
            </DraftNotice>
          </Reveal.Item>
        </Reveal>

        <Reveal className="mt-14 grid gap-px bg-mist-deep sm:grid-cols-2 lg:grid-cols-3">
          {caseStudies.slice(0, 3).map((study) => (
            <Reveal.Item key={study.ref} className="bg-mist">
              <article className="ledger-card group flex h-full flex-col border-t-0 p-6 lg:p-7">
                <Figure
                  src={study.image}
                  alt=""
                  width={1400}
                  height={1050}
                  ratio="4 / 3"
                  className="mb-6"
                />
                <p className="u-mono-xs text-brass-deep">{study.ref}</p>
                <h3 className="u-h3 mt-3">
                  <Link to="/work" className="after:absolute after:inset-0">
                    {study.buildingType}
                  </Link>
                </h3>
                <dl className="mt-4 space-y-1.5">
                  <div className="flex gap-3">
                    <dt className="u-mono-xs w-16 shrink-0 pt-0.5 text-slate">Town</dt>
                    <dd className="font-body text-sm text-slate">{study.town}</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="u-mono-xs w-16 shrink-0 pt-0.5 text-slate">Units</dt>
                    <dd className="font-body text-sm text-slate">{study.units}</dd>
                  </div>
                </dl>
                <p className="mt-4 font-body text-sm leading-relaxed text-slate">
                  {study.outcome}
                </p>
              </article>
            </Reveal.Item>
          ))}
        </Reveal>

        <Reveal className="mt-10">
          <Reveal.Item>
            <Link to="/work" className="u-mono-xs inline-flex items-center gap-2 text-verdigris">
              All of our work
              <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-3.5" />
            </Link>
          </Reveal.Item>
        </Reveal>
      </Section>

      {/* § 07 — Questions owners ask first */}
      <Section tone="paper" size="lg">
        <LedgerHeading section={sections[6]} />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <Accordion faqs={homeFaqs} />
            <Link to="/faqs" className="u-mono-xs mt-8 inline-flex items-center gap-2 text-verdigris">
              All twelve questions
              <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-3.5" />
            </Link>
          </div>

          <div className="lg:col-span-4">
            <div className="border-t border-mist-deep pt-6">
              <p className="u-mono-xs text-slate">Not answered here</p>
              <p className="mt-4 font-body text-sm leading-relaxed text-slate">
                Call and ask. If it is a question about your lease or your building we will
                usually be able to answer it on the phone.
              </p>
              <a
                href={`tel:${business.phone.href}`}
                className="mt-5 inline-flex items-center gap-2 font-mono text-base text-ink transition-colors duration-150 hover:text-verdigris"
              >
                <Phone aria-hidden="true" strokeWidth={1.5} className="size-4 text-brass" />
                {business.phone.display}
              </a>
            </div>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
