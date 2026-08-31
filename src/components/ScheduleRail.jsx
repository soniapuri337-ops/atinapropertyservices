import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';

/**
 * The Schedule Rail, register two: a fixed schedule in the left margin,
 * listing the current page's sections the way a surveyor's schedule lists
 * items of work. It is navigation and it is the identity at once.
 *
 * Shown only at >=1280px. Below that it is display:none and contributes
 * nothing to layout — the `rail-offset` padding that keeps content clear of
 * it is behind the same breakpoint, so the two can never disagree.
 *
 * Active state is carried by three things, not by colour alone: a brass tick,
 * a weight change, and aria-current.
 */
export default function ScheduleRail({ sections }) {
  const [active, setActive] = useState(sections?.[0]?.id ?? null);

  useEffect(() => {
    if (!sections?.length) return undefined;

    const nodes = sections
      .map((s) => document.getElementById(s.id))
      .filter((node) => node !== null);

    if (!nodes.length) return undefined;

    // Track the last heading to have crossed the top third of the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-12% 0px -70% 0px', threshold: 0 }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [sections]);

  if (!sections?.length) return null;

  return (
    <nav
      aria-label="Sections on this page"
      className="fixed left-0 top-0 z-30 hidden h-screen w-52 bg-paper xl:block"
    >
      <div className="flex h-full flex-col justify-center border-r border-mist-deep pr-5 pl-7">
        <p className="u-mono-xs mb-5 text-slate-soft">Schedule</p>

        <ol className="space-y-0">
          {sections.map((section) => {
            const isActive = active === section.id;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="group flex items-baseline gap-2.5 border-b border-mist-deep py-2.5 transition-colors duration-150 last:border-b-0"
                >
                  <span
                    className={`u-mono-xs shrink-0 tabular-nums ${
                      isActive ? 'text-brass-deep' : 'text-slate-soft'
                    }`}
                  >
                    {section.ref}
                  </span>

                  <span
                    className={`flex-1 font-body text-xs leading-snug transition-colors duration-150 ${
                      isActive
                        ? 'font-medium text-ink'
                        : 'text-slate group-hover:text-ink'
                    }`}
                  >
                    {section.label}
                  </span>

                  <Check
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className={`mt-0.5 size-3.5 shrink-0 text-brass transition-opacity duration-150 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
