import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import Wordmark from './Wordmark';
import { business, nav } from '../data/site';
import { EASE_QUIET } from '../lib/motion';

/**
 * Header.
 *
 * Fixed at all times, so the transparent-over-hero to solid-on-scroll change
 * is a paint change only. Nothing in the document reflows, which is what
 * keeps CLS at zero through the transition.
 *
 * The phone number is treated as a primary action, not as contact metadata:
 * for a landlord with a leaking roof the number IS the call to action.
 */
export default function Header({ transparent = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  // Over the hero the header sits on a dark overlay and inverts.
  const overHero = transparent && !scrolled;
  const shellTone = overHero
    ? 'on-ink border-transparent text-paper'
    : 'border-mist-deep bg-paper text-ink';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${shellTone}`}
      >
        <div className="rail-offset">
          <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-20">
            <Link
              to="/"
              className="shrink-0"
              aria-label="ATINA Property Services — home"
            >
              <Wordmark />
            </Link>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-5 xl:gap-6">
                {nav.map((item) => (
                  <li key={item.to}>
                    {/*
                      The active state is colour plus a brass underline, never
                      a weight change: bolding the current item would resize it
                      and shift the whole nav on every navigation.
                    */}
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `whitespace-nowrap border-b-2 pb-0.5 font-body text-sm transition-colors duration-150 ${
                          overHero ? 'text-mist hover:text-paper' : 'text-slate hover:text-ink'
                        } ${
                          isActive
                            ? `border-brass ${overHero ? 'text-paper' : 'text-ink'}`
                            : 'border-transparent'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={`tel:${business.phone.href}`}
                className={`u-mono-xs hidden items-center gap-2 whitespace-nowrap transition-colors duration-150 md:inline-flex ${
                  overHero ? 'text-paper hover:text-mist' : 'text-ink hover:text-verdigris'
                }`}
              >
                <Phone aria-hidden="true" strokeWidth={1.5} className="size-3.5" />
                <span>{business.phone.display}</span>
              </a>

              <Link to="/contact" className="btn btn-primary hidden sm:inline-flex">
                Request a quote
              </Link>

              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="-mr-2 inline-flex size-10 items-center justify-center lg:hidden"
              >
                <Menu aria-hidden="true" strokeWidth={1.5} className="size-6" />
                <span className="sr-only">Open menu</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="on-ink fixed inset-0 z-50 flex flex-col bg-ink text-paper lg:hidden"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: reduced ? 0 : 0.24, ease: EASE_QUIET }}
          >
            <div className="flex h-16 shrink-0 items-center justify-between px-5">
              <Wordmark />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="-mr-2 inline-flex size-10 items-center justify-center"
              >
                <X aria-hidden="true" strokeWidth={1.5} className="size-6" />
                <span className="sr-only">Close menu</span>
              </button>
            </div>

            <nav aria-label="Primary, mobile" className="flex-1 overflow-y-auto px-5 py-6">
              <ul>
                {nav.map((item, i) => (
                  <li key={item.to} className="border-b border-ink-line">
                    <Link
                      to={item.to}
                      className="flex items-baseline gap-4 py-4 font-display text-2xl font-normal tracking-tight"
                    >
                      <span className="u-mono-xs w-6 shrink-0 text-brass-lift">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="shrink-0 border-t border-ink-line px-5 py-6">
              <a
                href={`tel:${business.phone.href}`}
                className="flex items-center gap-3 font-display text-2xl text-paper"
              >
                <Phone aria-hidden="true" strokeWidth={1.5} className="size-5 text-brass-lift" />
                {business.phone.display}
              </a>
              <a
                href={`mailto:${business.email.general}`}
                className="mt-3 block break-all font-body text-sm text-mist"
              >
                {business.email.general}
              </a>
              <Link to="/contact" className="btn btn-primary mt-5 w-full">
                Request a quote
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
