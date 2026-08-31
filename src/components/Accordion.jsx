import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { EASE_QUIET } from '../lib/motion';

/**
 * A real disclosure: <button aria-expanded> controlling a region.
 * Not a div with a click handler, and the panel is removed from the
 * accessibility tree when closed rather than merely hidden by height.
 */
function Row({ faq, tone }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const reduced = useReducedMotion();

  const border = tone === 'dark' ? 'border-ink-line' : 'border-mist-deep';
  const q = tone === 'dark' ? 'text-paper' : 'text-ink';
  const a = tone === 'dark' ? 'text-mist' : 'text-slate';
  const mark = tone === 'dark' ? 'text-brass-lift' : 'text-brass-deep';

  return (
    <div className={`border-b ${border}`}>
      <h3>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-button`}
          className="group flex w-full items-start justify-between gap-6 py-5 text-left"
        >
          <span className={`font-display text-lg leading-snug sm:text-xl ${q}`}>{faq.q}</span>
          <Plus
            aria-hidden="true"
            strokeWidth={1.5}
            className={`mt-1 size-5 shrink-0 transition-transform duration-200 ${mark} ${
              open ? 'rotate-45' : ''
            }`}
          />
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="panel"
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-button`}
            initial={reduced ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduced ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.28, ease: EASE_QUIET }}
            className="overflow-hidden"
          >
            <p className={`u-prose pb-6 pr-10 font-body text-sm leading-relaxed sm:text-base ${a}`}>
              {faq.a}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default function Accordion({ faqs, tone = 'light', className = '' }) {
  return (
    <div className={className}>
      {faqs.map((faq) => (
        <Row key={faq.q} faq={faq} tone={tone} />
      ))}
    </div>
  );
}
