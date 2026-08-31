/**
 * The wordmark lockup.
 *
 * [PLACEHOLDER] This is not the client's real logo — the original was never
 * recovered. The monogram is an A drawn as a gable with a verdigris tie-bar,
 * which is a defensible identity concept in its own right and can be offered
 * as part of the pitch. Swap it out the moment a real mark arrives.
 *
 * Built inline rather than loaded from /brand/*.svg so the mark inherits
 * currentColor and can sit on both the paper and the ink grounds without a
 * second file.
 */
export default function Wordmark({ className = '', showTagline = true }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 36 36"
        aria-hidden="true"
        className="size-8 shrink-0 sm:size-9"
        fill="none"
      >
        <rect width="36" height="36" fill="currentColor" />
        <path
          d="M8 27 L18 8 L28 27 Z"
          fill="none"
          stroke="var(--color-brass-lift)"
          strokeWidth="2"
        />
        <line
          x1="12.5"
          y1="21.5"
          x2="23.5"
          y2="21.5"
          stroke="var(--color-verdigris-lift)"
          strokeWidth="2"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.2rem] font-normal tracking-[0.2em] sm:text-[1.35rem]">
          ATINA
        </span>
        {showTagline ? (
          <span className="u-mono-xs mt-1.5 opacity-70">Property Services</span>
        ) : null}
      </span>
    </span>
  );
}
