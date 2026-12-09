// ── Types ─────────────────────────────────────────────────────────────────────

export interface ErrorStateProps {
  title?: string;
  message?: string;
  retry?: () => void;
  // Error object is accepted for type compatibility but not rendered (security).
  error?: Error;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function ErrorState({
  title = 'Something went wrong',
  message,
  retry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center text-center py-16 px-4"
    >
      <div
        className="w-12 h-12 rounded-full bg-status-error-bg flex items-center justify-center mb-4"
        aria-hidden="true"
      >
        <span className="text-heading-md font-body font-bold text-status-error-fg">!</span>
      </div>
      <h2 className="text-heading-md font-heading text-text-heading mb-2">{title}</h2>
      {message && (
        <p className="text-body-base font-body text-text-secondary mb-6 max-w-sm">{message}</p>
      )}
      {retry && (
        <button
          type="button"
          onClick={retry}
          className="inline-flex items-center justify-center min-h-[44px] px-4 text-body-base font-body font-bold bg-transparent text-status-error-fg border border-status-error-fg rounded-button hover:bg-status-error-bg transition-colors duration-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus-ring focus-visible:outline-offset-2"
        >
          Try again
        </button>
      )}
    </div>
  );
}
