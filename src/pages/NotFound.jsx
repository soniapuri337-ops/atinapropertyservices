import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';

import Seo from '../components/Seo';
import { Container } from '../components/Section';
import { LedgerRule } from '../components/LedgerHeading';
import { notFoundMeta } from '../data/seo';
import { business } from '../data/site';
import { homeServices, notFoundHelp } from '../data/content';

export default function NotFound() {
  return (
    <>
      <Seo meta={notFoundMeta} />

      <div className="bg-paper pb-24 pt-36 lg:pb-32 lg:pt-44">
        <Container>
          <LedgerRule label="§ 404" value="Page not found" />

          <h1 className="u-h1 mt-8 max-w-[16ch]">That page is not here.</h1>

          <p className="u-prose mt-6 font-body text-base leading-relaxed text-slate sm:text-lg">
            {notFoundHelp}
          </p>

          <ul className="mt-12 grid gap-px bg-mist-deep sm:grid-cols-3">
            {homeServices.map((service) => (
              <li key={service.ref} className="bg-paper">
                <Link
                  to={service.to}
                  className="ledger-card group flex h-full flex-col p-6 lg:p-7"
                >
                  <span className="u-mono-xs text-brass-deep">{service.ref}</span>
                  <span className="u-h3 mt-3 font-display">{service.title}</span>
                  <span className="u-mono-xs mt-6 flex items-center gap-2 text-verdigris">
                    Go there
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Link to="/" className="btn btn-ghost">
              Back to the homepage
            </Link>
            <a href={`tel:${business.phone.href}`} className="btn btn-primary font-mono">
              <Phone aria-hidden="true" strokeWidth={1.5} className="size-4" />
              {business.phone.display}
            </a>
          </div>
        </Container>
      </div>
    </>
  );
}
