export default function AlertBanner({ message, variant = 'error' }) {
  if (!message) return null;

  const isSuccess = variant === 'success';

  return (
    <div
      role="alert"
      aria-live="polite"
      className={`mb-4 flex items-center gap-2 rounded-xl border-l-4 px-4 py-2.5 text-sm ${
        isSuccess
          ? 'border-success-600 bg-success-50 text-success-700'
          : 'border-danger-600 bg-danger-50 text-danger-700'
      }`}
    >
      <span aria-hidden="true" className="text-base leading-none">
        {isSuccess ? '✓' : '⚠'}
      </span>
      <span>{message}</span>
    </div>
  );
}