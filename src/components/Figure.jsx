/**
 * Image slot.
 *
 * Every image carries explicit width and height so the browser reserves the
 * box before the file arrives — that is what keeps CLS at zero. The intrinsic
 * dimensions come from IMAGE-BRIEF.md and must not be changed when a real
 * photograph replaces the placeholder: keep the filename and the ratio, swap
 * `.svg` for `.webp`.
 *
 * `alt` is required. Pass alt="" explicitly for a genuinely decorative slot.
 */
export default function Figure({
  src,
  alt,
  width,
  height,
  className = '',
  imgClassName = '',
  ratio,
  priority = false,
  caption,
}) {
  return (
    <figure className={className}>
      <div
        className="overflow-hidden bg-mist"
        style={ratio ? { aspectRatio: ratio } : undefined}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : undefined}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </div>
      {caption ? <figcaption className="u-mono-xs mt-3 text-slate">{caption}</figcaption> : null}
    </figure>
  );
}
