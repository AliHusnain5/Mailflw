export default function Button({ children, isLoading, loadingText = 'Please wait…', className = '', ...props }) {
  return (
    <button
      className={`inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-700 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_4px_10px_-4px_rgba(11,42,68,0.2)] transition hover:not-disabled:scale-[1.01] hover:not-disabled:bg-brand-600 hover:not-disabled:shadow-[0_8px_16px_-6px_rgba(11,42,68,0.25)] active:not-disabled:scale-[0.98] active:not-disabled:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-70 ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <>
          <span className="h-[18px] w-[18px] animate-spin rounded-full border-2 border-white/30 border-t-white" />
          {loadingText}
        </>
      ) : (
        children
      )}
    </button>
  );
}