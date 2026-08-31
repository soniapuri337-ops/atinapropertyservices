import { compliance, complianceFootnote } from '../data/content';

const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

/**
 * The compliance schedule.
 *
 * This is the payoff for the whole ledger device: the point where it stops
 * being a graphic motif and becomes the most useful thing on the page. An
 * RMC director reads this section to find out whether we know the job.
 *
 * A real <table> — this genuinely is tabular data, and a definition-list
 * pastiche would be worse for screen readers than the honest markup.
 *
 * The year strip is aria-hidden: it repeats, in a glanceable form, exactly
 * what the frequency column already states in words. No information is
 * carried by colour or by position alone.
 */
export default function ComplianceLedger({ tone = 'light', showDetail = true }) {
  const dark = tone === 'dark';

  const border = dark ? 'border-ink-line' : 'border-mist-deep';
  const code = dark ? 'text-brass-lift' : 'text-brass-deep';
  const name = dark ? 'text-paper' : 'text-ink';
  const muted = dark ? 'text-mist' : 'text-slate';
  const faint = dark ? 'text-slate-soft' : 'text-slate-soft';
  const cellOn = dark ? 'bg-verdigris-lift' : 'bg-verdigris';
  const cellOff = dark ? 'bg-ink-raised' : 'bg-mist-deep';

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <caption className="sr-only">
            Statutory compliance checks for a residential block, with the code, the
            requirement, the months it typically falls in, and how often it is required.
          </caption>

          <thead>
            <tr className={`border-b ${border}`}>
              <th scope="col" className={`u-mono-xs w-16 pb-3 pr-4 font-normal ${faint}`}>
                Code
              </th>
              <th scope="col" className={`u-mono-xs pb-3 pr-6 font-normal ${faint}`}>
                Requirement
              </th>
              <th
                scope="col"
                className={`u-mono-xs hidden w-40 pb-3 pr-6 font-normal lg:table-cell ${faint}`}
              >
                Typical year
              </th>
              <th scope="col" className={`u-mono-xs w-52 pb-3 font-normal ${faint}`}>
                Frequency
              </th>
            </tr>
          </thead>

          <tbody>
            {compliance.map((row) => (
              <tr key={row.code} className={`border-b ${border} align-top`}>
                <th scope="row" className={`u-mono py-5 pr-4 font-normal ${code}`}>
                  {row.code}
                </th>

                <td className="py-5 pr-6">
                  <span className={`block font-body text-base leading-snug ${name}`}>
                    {row.name}
                  </span>
                  {showDetail ? (
                    <span
                      className={`mt-2 block max-w-[52ch] font-body text-sm leading-relaxed ${muted}`}
                    >
                      {row.detail}
                    </span>
                  ) : null}
                </td>

                <td className="hidden py-5 pr-6 lg:table-cell">
                  <span aria-hidden="true" className="flex gap-px pt-1.5">
                    {MONTHS.map((month, i) => {
                      const on = row.months.includes(i + 1);
                      return (
                        <span
                          key={`${row.code}-${month}-${i}`}
                          className={`h-5 w-2.5 ${on ? cellOn : cellOff}`}
                          title={on ? `Due in month ${i + 1}` : undefined}
                        />
                      );
                    })}
                  </span>
                </td>

                <td className={`u-mono-xs py-5 leading-relaxed ${muted}`}>{row.frequency}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className={`mt-6 max-w-[62ch] font-body text-sm leading-relaxed ${muted}`}>
        {complianceFootnote}
      </p>
    </div>
  );
}
