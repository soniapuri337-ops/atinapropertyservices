/**
 * Shared motion values.
 *
 * The whole site uses one small vocabulary of movement:
 *   - reveals rise 12px and fade, staggered 40ms, once, no scale, no blur
 *   - the ledger rule draws left to right over 600ms, once
 *   - hover transitions are 160ms
 *
 * Everything collapses to instant under prefers-reduced-motion. That is
 * handled by passing `reduced` (from framer-motion's useReducedMotion) into
 * these factories rather than by duplicating variants at each call site.
 */

export const EASE_QUIET = [0.22, 0.61, 0.36, 1];

export const REVEAL_STAGGER = 0.04;

/** Container that staggers its children's reveals. */
export const revealGroup = (reduced, stagger = REVEAL_STAGGER) => ({
  hidden: {},
  shown: {
    transition: reduced ? { staggerChildren: 0 } : { staggerChildren: stagger },
  },
});

/** A single revealed item: 12px rise plus fade. */
export const revealItem = (reduced) => ({
  hidden: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 },
  shown: {
    opacity: 1,
    y: 0,
    transition: reduced ? { duration: 0 } : { duration: 0.5, ease: EASE_QUIET },
  },
});

/** The ledger hairline, drawing in from the left. */
export const ruleDraw = (reduced) => ({
  hidden: reduced ? { scaleX: 1 } : { scaleX: 0 },
  shown: {
    scaleX: 1,
    transition: reduced ? { duration: 0 } : { duration: 0.6, ease: EASE_QUIET },
  },
});

/** Viewport config used by every scroll reveal. Fires once. */
export const VIEWPORT = { once: true, amount: 0.2, margin: '0px 0px -8% 0px' };
