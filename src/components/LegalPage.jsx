import Seo from './Seo';
import PageHeader from './PageHeader';
import { Container } from './Section';
import { breadcrumbs } from '../lib/jsonld';
import { business } from '../data/site';

/**
 * Legal pages: typography first, no decoration, generous measure.
 *
 * These are drafts. Every one carries the same standing caveat, and none of
 * them is legal advice — the client needs a solicitor to read them before
 * launch, not a web designer.
 */
export default function LegalPage({ meta, title, lead, updated, blocks }) {
  const trail = [
    { label: 'Home', to: '/' },
    { label: title, to: meta.path },
  ];

  return (
    <>
      <Seo meta={meta} schemas={[breadcrumbs(trail)]} />

      <PageHeader trail={trail} eyebrow={`Last reviewed · ${updated}`} title={title} lead={lead} />

      <div className="bg-paper pb-24 lg:pb-32">
        <Container>
          <div className="mb-14 border-l-2 border-brass bg-mist px-6 py-5">
            <p className="u-mono-xs mb-2 text-brass-deep">Draft — not legal advice</p>
            <p className="u-prose font-body text-sm leading-relaxed text-slate">
              This document was drafted for the website build and has not been reviewed by a
              solicitor. {business.legalName} should have it checked, and amended where the
              business actually operates differently, before the site goes live.
            </p>
          </div>

          <div className="max-w-[68ch]">
            {blocks.map((block, i) => (
              <section key={block.heading} className={i === 0 ? '' : 'mt-12'}>
                <h2 className="u-h3 font-display">{block.heading}</h2>

                {block.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 30)}
                    className="mt-4 font-body text-base leading-relaxed text-slate"
                  >
                    {paragraph}
                  </p>
                ))}

                {block.list ? (
                  <ul className="mt-5 space-y-3">
                    {block.list.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 font-body text-base leading-relaxed text-slate"
                      >
                        <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-brass" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            <section className="mt-14 border-t border-mist-deep pt-8">
              <h2 className="u-h3 font-display">Contact</h2>
              <p className="mt-4 font-body text-base leading-relaxed text-slate">
                {business.legalName}, company number {business.companyNumber},{' '}
                {business.address.street}, {business.address.locality}, {business.address.region},{' '}
                {business.address.postcode}.
              </p>
              <p className="mt-3 font-body text-base leading-relaxed text-slate">
                Email{' '}
                <a href={`mailto:${business.email.general}`} className="text-verdigris underline">
                  {business.email.general}
                </a>{' '}
                or call{' '}
                <a href={`tel:${business.phone.href}`} className="font-mono text-verdigris underline">
                  {business.phone.display}
                </a>
                .
              </p>
            </section>
          </div>
        </Container>
      </div>
    </>
  );
}
