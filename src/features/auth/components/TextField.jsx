export default function TextField({
  id,
  label,
  error,
  required,
  badge,
  hint,
  className = '',
  ...inputProps
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="mb-3.5">
      <label htmlFor={id} className="mb-1 flex flex-wrap items-center gap-1.5 text-xs font-semibold tracking-wide text-brand-700">
        <span>
          {label}
          {required && (
            <span aria-hidden="true" className="ml-0.5 font-bold text-danger-600">
              *
            </span>
          )}
        </span>
        {badge}
      </label>
      <input
        id={id}
        className={`w-full rounded-xl border-[1.5px] bg-brand-50 px-3.5 py-2.5 text-sm text-brand-900 placeholder:text-sm placeholder:text-brand-300 transition focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-brand-400/10 ${
          error ? 'border-danger-600' : 'border-brand-200'
        } ${className}`}
        aria-invalid={!!error}
        aria-describedby={describedBy}
        {...inputProps}
      />
      {hint && !error && (
        <p id={hintId} className="mt-1 pl-0.5 text-[0.7rem] text-brand-400">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1 text-xs text-danger-700">
          {error}
        </p>
      )}
    </div>
  );
}