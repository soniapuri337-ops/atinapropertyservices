/**
 * Form field.
 *
 * Every input gets a real <label for> — never a placeholder standing in for
 * one. Errors are tied to the input with aria-describedby and marked
 * aria-invalid, so a screen reader announces the problem when the field
 * takes focus rather than leaving it to a red border nobody can hear.
 */
export default function Field({
  id,
  label,
  hint,
  error,
  required = false,
  children,
  className = '',
}) {
  const describedBy = [error ? `${id}-error` : null, hint ? `${id}-hint` : null]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={className}>
      <label htmlFor={id} className="u-mono-xs block text-slate">
        {label}
        {required ? (
          <span className="ml-1.5 text-brass-deep" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-1.5 normal-case tracking-normal text-slate-soft">(optional)</span>
        )}
      </label>

      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 font-body text-xs text-slate-soft">
          {hint}
        </p>
      ) : null}

      <div className="mt-2">
        {children({
          id,
          'aria-invalid': error ? 'true' : undefined,
          'aria-describedby': describedBy || undefined,
          'aria-required': required || undefined,
          className: 'field-input',
        })}
      </div>

      {error ? (
        <p id={`${id}-error`} className="mt-2 font-body text-xs text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
