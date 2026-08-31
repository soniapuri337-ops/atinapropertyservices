import { Link } from 'react-router-dom';
import Wordmark from './Wordmark';
import { business, addressLines, footerServices, legalLinks, towns } from '../data/site';

export default function Footer() {
  return (
    <footer className="on-ink bg-ink text-mist">
      <div className="rail-offset">
        <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Identity */}
            <div className="lg:col-span-4">
              <Link to="/" className="inline-block text-paper">
                <Wordmark />
              </Link>
              <p className="mt-6 max-w-[34ch] font-body text-sm leading-relaxed text-mist">
                Residential block and estate management, and property maintenance, in
                Hertford and the towns around it.
              </p>
            </div>

            {/* Services */}
            <nav aria-labelledby="footer-services" className="lg:col-span-2">
              <h2 id="footer-services" className="u-mono-xs font-mono text-slate-soft">
                Services
              </h2>
              <ul className="mt-5 space-y-3">
                {footerServices.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="font-body text-sm text-mist transition-colors duration-150 hover:text-paper"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Areas */}
            <nav aria-labelledby="footer-areas" className="lg:col-span-3">
              <h2 id="footer-areas" className="u-mono-xs font-mono text-slate-soft">
                Areas covered
              </h2>
              <ul className="mt-5 space-y-3">
                {towns.map((town) => (
                  <li key={town.slug}>
                    <Link
                      to={`/areas/${town.slug}`}
                      className="font-body text-sm text-mist transition-colors duration-150 hover:text-paper"
                    >
                      Property management in {town.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact */}
            <div className="lg:col-span-3">
              <h2 className="u-mono-xs font-mono text-slate-soft">Contact</h2>

              <address className="mt-5 not-italic">
                <p className="font-body text-sm leading-relaxed text-mist">
                  {addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>

                <dl className="mt-5 space-y-2.5">
                  <div className="flex gap-3">
                    <dt className="u-mono-xs w-16 shrink-0 pt-0.5 text-slate-soft">Tel</dt>
                    <dd>
                      <a
                        href={`tel:${business.phone.href}`}
                        className="font-mono text-sm text-paper transition-colors duration-150 hover:text-verdigris-lift"
                      >
                        {business.phone.display}
                      </a>
                    </dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="u-mono-xs w-16 shrink-0 pt-0.5 text-slate-soft">Mobile</dt>
                    <dd>
                      <a
                        href={`tel:${business.mobile.href}`}
                        className="font-mono text-sm text-paper transition-colors duration-150 hover:text-verdigris-lift"
                      >
                        {business.mobile.display}
                      </a>
                    </dd>
                  </div>
                  <div className="flex flex-wrap gap-x-3">
                    <dt className="u-mono-xs w-16 shrink-0 pt-0.5 text-slate-soft">Bookings</dt>
                    <dd>
                      <a
                        href={`mailto:${business.email.bookings}`}
                        className="break-all font-body text-sm text-mist transition-colors duration-150 hover:text-paper"
                      >
                        {business.email.bookings}
                      </a>
                    </dd>
                  </div>
                  <div className="flex flex-wrap gap-x-3">
                    <dt className="u-mono-xs w-16 shrink-0 pt-0.5 text-slate-soft">General</dt>
                    <dd>
                      <a
                        href={`mailto:${business.email.general}`}
                        className="break-all font-body text-sm text-mist transition-colors duration-150 hover:text-paper"
                      >
                        {business.email.general}
                      </a>
                    </dd>
                  </div>
                </dl>
              </address>
            </div>
          </div>

          {/* Statutory bar */}
          <div className="mt-16 border-t border-ink-line pt-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <p className="u-mono-xs max-w-[70ch] leading-relaxed text-slate-soft">
                {business.legalName} · Company no. {business.companyNumber} ·{' '}
                {business.jurisdiction} · {business.address.street},{' '}
                {business.address.locality}, {business.address.region},{' '}
                {business.address.postcode}
              </p>

              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {legalLinks.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="u-mono-xs text-slate-soft transition-colors duration-150 hover:text-mist"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
