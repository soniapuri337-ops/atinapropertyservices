import { motion, useReducedMotion } from 'framer-motion';
import { ruleDraw, VIEWPORT } from '../lib/motion';

/**
 * The Schedule Rail, register one: a ledger row that introduces a section.
 *
 *   § 02   WHY OWNERS MOVE TO US  ─────────────────────  4 COMMITMENTS
 *   Why owners move to us
 *
 * The hairline draws in from the left, 600ms, once. The right-hand value is
 * always a real datum about the section below it (a count, a duration, a
 * postcode) — never a decorative number. If a section has no honest value to
 * put there, omit `value` and the rule simply runs to the edge.
 */
export default function LedgerHeading({ section, level = 2, className = '' }) {
  const reduced = useReducedMotion();
  const { id, ref, label, title, value } = section;
  const Heading = `h${level}`;

  return (
    <header id={id} className={`scroll-mt-28 ${className}`}>
      <div className="flex items-center gap-3 sm:gap-4">
        <span className="u-mono-xs shrink-0 text-brass-deep">§&nbsp;{ref}</span>

        <span className="u-mono-xs hidden shrink-0 text-slate sm:inline">{label}</span>

        <motion.span
          aria-hidden="true"
          className="rule-draw h-px min-w-6 flex-1 bg-brass"
          variants={ruleDraw(reduced)}
          initial="hidden"
          whileInView="shown"
          viewport={VIEWPORT}
        />

        {value ? <span className="u-mono-xs shrink-0 text-slate">{value}</span> : null}
      </div>

      <Heading className="u-h2 mt-5 max-w-[24ch] sm:mt-6">{title}</Heading>
    </header>
  );
}

/**
 * The same device without a heading, for use inside a section that already
 * has one — a sub-rule that separates blocks without shouting.
 */
export function LedgerRule({ label, value, tone = 'light' }) {
  const reduced = useReducedMotion();
  const rule = tone === 'dark' ? 'bg-brass-lift' : 'bg-brass';
  const text = tone === 'dark' ? 'text-mist' : 'text-slate';

  return (
    <div className="flex items-center gap-4">
      {label ? <span className={`u-mono-xs shrink-0 ${text}`}>{label}</span> : null}
      <motion.span
        aria-hidden="true"
        className={`rule-draw h-px min-w-6 flex-1 ${rule}`}
        variants={ruleDraw(reduced)}
        initial="hidden"
        whileInView="shown"
        viewport={VIEWPORT}
      />
      {value ? <span className={`u-mono-xs shrink-0 ${text}`}>{value}</span> : null}
    </div>
  );
}
