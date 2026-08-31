/**
 * The Schedule Rail, register three: a row of the ledger.
 *
 * A mono label in a fixed left column, a plain-English value on the right,
 * hairline between rows. The same anatomy as the section headers and the
 * compliance table, so the page reads as one document rather than as a
 * stack of unrelated blocks.
 */
export default function LedgerRow({ label, value, note, tone = 'light', labelWidth = 'w-28' }) {
  const dark = tone === 'dark';
  const border = dark ? 'border-ink-line' : 'border-mist-deep';
  const labelColour = dark ? 'text-brass-lift' : 'text-brass-deep';
  const valueColour = dark ? 'text-paper' : 'text-ink';
  const noteColour = dark ? 'text-mist' : 'text-slate';

  return (
    <div className={`flex flex-col gap-1 border-b py-5 sm:flex-row sm:gap-6 ${border}`}>
      <span className={`u-mono-xs shrink-0 pt-1 ${labelWidth} ${labelColour}`}>{label}</span>
      <div>
        <p className={`font-body text-base leading-snug ${valueColour}`}>{value}</p>
        {note ? (
          <p className={`mt-1.5 max-w-[54ch] font-body text-sm leading-relaxed ${noteColour}`}>
            {note}
          </p>
        ) : null}
      </div>
    </div>
  );
}
