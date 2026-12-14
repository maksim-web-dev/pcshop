import { useId, useState } from 'react';
import { Link } from 'react-router-dom';

// ── Types ─────────────────────────────────────────────────────────────────────

export interface HeroBannerProps {
  headline: string;
  subheadline?: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCta?: {
    label: string;
    href: string;
  };
  backgroundImageUrl?: string;
  backgroundImageAlt?: string;
  backgroundImageWidth?: number;
  backgroundImageHeight?: number;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function HeroBanner({
  headline,
  subheadline,
  ctaLabel,
  ctaHref,
  secondaryCta,
  backgroundImageUrl,
  backgroundImageAlt,
  backgroundImageWidth,
  backgroundImageHeight,
}: HeroBannerProps) {
  const headingId = useId();
  const [erroredUrl, setErroredUrl] = useState<string | undefined>(undefined);
  return (
    <section
      aria-labelledby={headingId}
      className="w-full bg-gradient-to-br from-hero-bg to-hero-bg-end"
    >
      <div className="max-w-page mx-auto px-4 md:px-gutter flex flex-col md:flex-row items-center gap-8 md:gap-12 py-12 md:py-0 min-h-[var(--hero-min-height-mobile)] md:min-h-[var(--hero-min-height-desktop)]">
        <div className="flex-1 w-full text-center md:text-left">
          <h1
            id={headingId}
            className="font-display font-heading text-heading-xl text-text-heading mb-4"
          >
            {headline}
          </h1>
          {subheadline && (
            <p className="font-body text-body-lg text-text-secondary mb-8">{subheadline}</p>
          )}
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 items-center md:items-start justify-center md:justify-start">
            <Link
              to={ctaHref}
              className="btn-primary inline-flex items-center justify-center min-h-[48px] px-8 text-body-lg font-cta font-cta-weight text-transform-display bg-action-primary text-action-fg rounded-button hover:bg-action-hover active:bg-action-active transition-colors duration-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus-ring focus-visible:outline-offset-2"
            >
              {ctaLabel}
            </Link>
            {secondaryCta && (
              <Link
                to={secondaryCta.href}
                className="inline-flex items-center justify-center min-h-[48px] px-8 text-body-lg font-body font-bold bg-transparent text-action-secondary-fg border border-action-secondary-border rounded-button hover:bg-action-secondary-hover transition-colors duration-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus-ring focus-visible:outline-offset-2"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        </div>
        {backgroundImageUrl && erroredUrl !== backgroundImageUrl && (
          <div className="flex-1 w-full">
            <img
              src={backgroundImageUrl}
              alt={backgroundImageAlt ?? ''}
              width={backgroundImageWidth}
              height={backgroundImageHeight}
              className="w-full h-auto object-cover"
              onError={() => setErroredUrl(backgroundImageUrl)}
            />
          </div>
        )}
      </div>
    </section>
  );
}
