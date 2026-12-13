import { Link } from 'react-router-dom';

// ── Types ─────────────────────────────────────────────────────────────────────

export interface NotFoundContentProps {
  title?: string;
  message?: string;
  homeHref?: string;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function NotFoundContent({
  title = 'Page Not Found',
  message = 'The page you are looking for does not exist.',
  homeHref = '/',
}: NotFoundContentProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="max-w-lg w-full">
        <p
          aria-hidden="true"
          className="font-display font-heading text-not-found-indicator leading-none select-none mb-6 text-[4rem] sm:text-[6rem] lg:text-[8rem] text-transform-display"
        >
          404
        </p>
        <h1 className="text-heading-lg font-display font-heading text-text-heading mb-4 text-transform-display">{title}</h1>
        <p className="text-body-base font-body text-text-secondary mb-8">{message}</p>
        <div className="flex flex-col items-center gap-4">
          <Link
            to="/catalog"
            autoFocus
            className="btn-primary inline-flex items-center justify-center w-full sm:w-auto min-h-[48px] px-6 text-body-lg font-cta font-cta-weight bg-action-primary text-action-fg rounded-button hover:bg-action-hover active:bg-action-active transition-colors duration-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus-ring focus-visible:outline-offset-2 text-transform-display"
          >
            Browse all products
          </Link>
          <Link
            to={homeHref}
            className="text-body-sm font-body text-text-link hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus-ring focus-visible:outline-offset-2 rounded text-transform-display"
          >
            Go to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
