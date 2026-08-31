import { Link } from 'react-router-dom';

/**
 * Breadcrumb. Mono, interior pages only.
 * The final crumb is the current page and is not a link.
 */
export default function Breadcrumb({ trail, tone = 'light' }) {
  const muted = tone === 'dark' ? 'text-slate-soft' : 'text-slate';
  const current = tone === 'dark' ? 'text-mist' : 'text-ink';
  const hover = tone === 'dark' ? 'hover:text-mist' : 'hover:text-ink';

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {trail.map((crumb, i) => {
          const isLast = i === trail.length - 1;
          return (
            <li key={crumb.to} className="flex items-center gap-2">
              {isLast ? (
                <span className={`u-mono-xs ${current}`} aria-current="page">
                  {crumb.label}
                </span>
              ) : (
                <>
                  <Link
                    to={crumb.to}
                    className={`u-mono-xs transition-colors duration-150 ${muted} ${hover}`}
                  >
                    {crumb.label}
                  </Link>
                  <span aria-hidden="true" className={`u-mono-xs ${muted}`}>
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
