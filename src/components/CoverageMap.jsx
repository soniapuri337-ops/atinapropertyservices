import { towns } from '../data/site';

/**
 * IMG-19 — the coverage map, drawn rather than screenshotted.
 *
 * A Google Maps screenshot is a licensing problem and a generic one. This is
 * a simplified Hertfordshire silhouette with the towns we cover plotted on it.
 *
 * The towns are positioned to scale: 22px per road mile from the Hertford
 * office, on their real bearings. That is what makes the two coverage rings
 * meaningful rather than decorative — the 16-mile ring is the edge of the
 * area, and you can see which towns sit inside it.
 *
 * It is presentational. Every town is reachable from the chip list beside it,
 * so nothing is available only by clicking a dot.
 */

const OFFICE = { x: 545, y: 470 };
const PX_PER_MILE = 22;

const RINGS = [
  { miles: 10, label: '10 MI' },
  { miles: 16, label: '16 MI' },
];

export default function CoverageMap({ activeSlug = null, className = '' }) {
  return (
    <svg
      viewBox="0 0 1200 900"
      className={className}
      role="img"
      aria-label="Simplified map of Hertfordshire showing the towns ATINA covers, plotted to scale by road distance from the Hertford office: Hertford, Ware at 3 miles, Hoddesdon at 7, Welwyn Garden City at 9, Hatfield at 11, and Bishop's Stortford at 16."
    >
      {/* County silhouette, simplified */}
      <path
        d="M168 402
           C 200 320, 258 262, 330 236
           C 420 205, 520 190, 612 158
           C 700 130, 800 168, 872 224
           C 916 258, 902 320, 884 372
           C 906 430, 900 486, 862 520
           C 830 560, 780 626, 726 682
           C 668 742, 576 790, 494 776
           C 410 762, 340 716, 282 664
           C 224 612, 178 520, 168 402 Z"
        fill="var(--color-mist)"
        stroke="var(--color-mist-deep)"
        strokeWidth="2"
      />

      {/* Coverage rings from the office */}
      {RINGS.map((ring) => (
        <g key={ring.miles}>
          <circle
            cx={OFFICE.x}
            cy={OFFICE.y}
            r={ring.miles * PX_PER_MILE}
            fill="none"
            stroke="var(--color-brass)"
            strokeWidth="1.5"
            strokeDasharray="6 9"
            opacity="0.55"
          />
          <text
            x={OFFICE.x}
            y={OFFICE.y - ring.miles * PX_PER_MILE + 24}
            textAnchor="middle"
            fontFamily="var(--font-mono)"
            fontSize="26"
            letterSpacing="3"
            fill="var(--color-brass-deep)"
            opacity="0.85"
          >
            {ring.label}
          </text>
        </g>
      ))}

      {/*
        A Lea valley line used to run through here. It was removed: at the
        size this map actually renders it read as a crease in the paper, and
        nobody was going to decode it as a river. The rings carry the meaning.
      */}

      {towns.map((town) => {
        const isActive = activeSlug === town.slug;
        const isHome = Boolean(town.home);
        const r = isHome ? 14 : 10;
        const { anchor, dx, dyName, dyMeta } = town.label;

        return (
          <g key={town.slug}>
            {isHome ? (
              <circle
                cx={town.x}
                cy={town.y}
                r="26"
                fill="none"
                stroke="var(--color-brass)"
                strokeWidth="2.5"
              />
            ) : null}

            {isActive ? (
              <circle
                cx={town.x}
                cy={town.y}
                r={r + 13}
                fill="none"
                stroke="var(--color-verdigris)"
                strokeWidth="2.5"
              />
            ) : null}

            <circle
              cx={town.x}
              cy={town.y}
              r={r}
              fill={isHome ? 'var(--color-brass-deep)' : 'var(--color-verdigris)'}
            />

            <text
              x={town.x + dx}
              y={town.y + dyName}
              textAnchor={anchor}
              fontFamily="var(--font-mono)"
              fontSize="34"
              letterSpacing="2.6"
              fill="var(--color-ink)"
            >
              {town.name.toUpperCase()}
            </text>

            <text
              x={town.x + dx}
              y={town.y + dyMeta}
              textAnchor={anchor}
              fontFamily="var(--font-mono)"
              fontSize="27"
              letterSpacing="2.2"
              fill="var(--color-slate)"
            >
              {isHome ? 'OFFICE' : `${town.miles} MI`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
