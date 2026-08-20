import { useId, useState } from 'react';

export default function PasswordField({ id, label, error, required, ...inputProps }) {
  const [visible, setVisible] = useState(false);
  const fallbackId = useId();
  const fieldId = id || fallbackId;

  return (
    <div className="mb-3.5">
      <label htmlFor={fieldId} className="mb-1 block text-xs font-semibold tracking-wide text-brand-700">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 font-bold text-danger-600">
            *
          </span>
        )}
      </label>
      <div className="relative flex items-center">
        <input
          id={fieldId}
          type={visible ? 'text' : 'password'}
          className={`w-full rounded-xl border-[1.5px] bg-brand-50 px-3.5 py-2.5 pr-10 text-sm text-brand-900 placeholder:text-sm placeholder:text-brand-300 transition focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-brand-400/10 ${
            error ? 'border-danger-600' : 'border-brand-200'
          }`}
          aria-invalid={!!error}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          {...inputProps}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute right-3 flex items-center justify-center text-brand-400 transition hover:text-brand-700 focus-visible:rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-400"
        >
          {visible ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      </div>
      {error && (
        <p id={`${fieldId}-error`} className="mt-1 text-xs text-danger-700">
          {error}
        </p>
      )}
    </div>
  );
}

function EyeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M1.5 12s4-7.5 10.5-7.5S22.5 12 22.5 12s-4 7.5-10.5 7.5S1.5 12 1.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.9 10.9 0 0 1 12 4.5c6.5 0 10.5 7.5 10.5 7.5a17.3 17.3 0 0 1-3.4 4.3M6.6 6.6C3.4 8.5 1.5 12 1.5 12s4 7.5 10.5 7.5a10.6 10.6 0 0 0 5.4-1.5" />
      <path d="M9.9 10a3 3 0 0 0 4.2 4.2" />
    </svg>
  );
}