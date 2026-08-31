import { AlertTriangle } from 'lucide-react';

/**
 * A visible notice that the content below has not been approved by the client.
 *
 * Used only where publishing unapproved copy would carry real risk:
 *   - /work, where the case studies are structure with no data behind them
 *   - /lettings-management, where the service itself is unconfirmed
 *   - the maintenance response times, which are effectively a service level
 *
 * Everything else that is [DRAFT] is itemised in CONTENT-TO-APPROVE.md rather
 * than banner-flagged, so the pitch still reads as a finished site.
 *
 * Remove these components at launch, not the copy underneath them.
 */
export default function DraftNotice({ children, className = '', tone = 'onPaper' }) {
  // The notice has to stay distinguishable from whatever it sits on, so the
  // fill inverts against the section ground rather than always being mist.
  const ground = tone === 'onMist' ? 'bg-paper' : 'bg-mist';

  return (
    <aside
      className={`border border-l-2 border-mist-deep border-l-brass px-5 py-4 sm:px-6 ${ground} ${className}`}
      aria-label="Content approval notice"
    >
      <p className="u-mono-xs mb-2 flex items-center gap-2 text-brass-deep">
        <AlertTriangle aria-hidden="true" strokeWidth={1.5} className="size-3.5" />
        Draft — not client approved
      </p>
      <p className="max-w-[68ch] font-body text-sm leading-relaxed text-slate">{children}</p>
    </aside>
  );
}

/**
 * Emits a real HTML comment into the rendered DOM, so the flag survives
 * "view source" as well as the visible notice.
 */
export function SourceNote({ text }) {
  return <span style={{ display: 'none' }} dangerouslySetInnerHTML={{ __html: `<!-- ${text} -->` }} />;
}
