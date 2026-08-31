/**
 * Section shell.
 *
 * Tone and padding are applied as utilities here rather than as component
 * classes, so nothing can silently cancel out via selector specificity —
 * the failure mode where `.section { padding }` and `.cta { padding }` fight
 * and the winner depends on source order.
 *
 * Alternating tones matter to the design: the ledger rules would become
 * wallpaper if every section sat on the same ground, so paper, mist and ink
 * are rotated deliberately down each page.
 */
const TONES = {
  paper: 'bg-paper text-ink',
  mist: 'bg-mist text-ink',
  ink: 'on-ink bg-ink text-paper',
};

const SIZES = {
  sm: 'py-14 lg:py-20',
  md: 'py-20 lg:py-28',
  lg: 'py-24 lg:py-32',
};

export default function Section({
  tone = 'paper',
  size = 'md',
  children,
  className = '',
  ...rest
}) {
  return (
    <section className={`${TONES[tone]} ${className}`} {...rest}>
      <div className="rail-offset">
        <div className={`mx-auto max-w-[1180px] px-5 sm:px-8 ${SIZES[size]}`}>{children}</div>
      </div>
    </section>
  );
}

/** Same horizontal rhythm, no vertical padding and no tone. */
export function Container({ children, className = '' }) {
  return (
    <div className="rail-offset">
      <div className={`mx-auto max-w-[1180px] px-5 sm:px-8 ${className}`}>{children}</div>
    </div>
  );
}
