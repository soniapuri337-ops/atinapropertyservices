import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import Reveal from './Reveal';
import { LedgerRule } from './LedgerHeading';
import { business } from '../data/site';

/**
 * The quote band. Used once per page, near the bottom. Never twice.
 *
 * The two actions are deliberately different in kind: one is a form for the
 * RMC director who wants a written proposal, one is a phone number for the
 * landlord whose roof is leaking. Both audiences get their own exit.
 */
export default function CtaBand({
  heading = 'Tell us about the building.',
  body = 'Send us the address, the number of units and what is going wrong. We will come and look at it, and you will get a written fee proposal within a week.',
}) {
  return (
    <section aria-labelledby="cta-heading" className="on-ink bg-ink text-paper">
      <div className="rail-offset">
        <div className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8 lg:py-28">
          <Reveal>
            <Reveal.Item>
              <LedgerRule label="Next step" value="Site visit" tone="dark" />
            </Reveal.Item>

            <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-16">
              <Reveal.Item className="lg:col-span-6">
                <h2 id="cta-heading" className="u-h2 max-w-[16ch] text-paper">
                  {heading}
                </h2>
              </Reveal.Item>

              <Reveal.Item className="lg:col-span-6">
                <p className="u-prose font-body text-base leading-relaxed text-mist">{body}</p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link to="/contact" className="btn btn-primary">
                    Request a quote
                  </Link>
                  <a href={`tel:${business.phone.href}`} className="btn btn-ghost font-mono">
                    <Phone aria-hidden="true" strokeWidth={1.5} className="size-4" />
                    {business.phone.display}
                  </a>
                </div>
              </Reveal.Item>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
