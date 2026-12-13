import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        /* Surfaces */
        'bg-page':               'var(--color-bg-page)',
        'bg-primary':            'var(--color-bg-primary)',
        'bg-secondary':          'var(--color-bg-secondary)',
        'bg-elevated':           'var(--color-bg-elevated)',
        'bg-card':               'var(--color-bg-card)',
        'bg-input':              'var(--color-bg-input)',
        'bg-overlay':            'var(--color-bg-overlay)',
        'bg-footer':             'var(--color-bg-footer)',
        'bg-skeleton-base':      'var(--color-bg-skeleton-base)',
        'bg-skeleton-highlight': 'var(--color-bg-skeleton-highlight)',

        /* Text */
        'text-primary':          'var(--color-text-primary)',
        'text-secondary':        'var(--color-text-secondary)',
        'text-muted':            'var(--color-text-muted)',
        'text-inverse':          'var(--color-text-inverse)',
        'text-link':             'var(--color-text-link)',
        'text-disabled':         'var(--color-text-disabled)',
        'text-footer':           'var(--color-text-footer)',
        'text-footer-muted':     'var(--color-text-footer-muted)',
        'text-heading':          'var(--color-text-heading)',

        /* Actions */
        'action-primary':        'var(--color-action-primary-bg)',
        'action-primary-end':    'var(--color-action-primary-bg-end)',
        'action-fg':             'var(--color-action-primary-fg)',
        'action-hover':          'var(--color-action-primary-hover)',
        'action-active':         'var(--color-action-primary-active)',
        'action-secondary-bg':   'var(--color-action-secondary-bg)',
        'action-secondary-fg':   'var(--color-action-secondary-fg)',
        'action-secondary-border': 'var(--color-action-secondary-border)',
        'action-secondary-hover': 'var(--color-action-secondary-hover)',
        'action-disabled-bg':    'var(--color-action-disabled-bg)',
        'action-disabled-fg':    'var(--color-action-disabled-fg)',
        'action-selected':       'var(--color-action-selected)',

        /* Borders and Focus */
        'border-default':        'var(--color-border-default)',
        'border-interactive':    'var(--color-border-interactive)',
        'border-active':         'var(--color-border-active)',
        'focus-ring':            'var(--color-focus-ring)',

        /* Status */
        'status-success-fg':     'var(--color-status-success-fg)',
        'status-success-bg':     'var(--color-status-success-bg)',
        'status-warning-fg':     'var(--color-status-warning-fg)',
        'status-warning-bg':     'var(--color-status-warning-bg)',
        'status-error-fg':       'var(--color-status-error-fg)',
        'status-error-bg':       'var(--color-status-error-bg)',
        'status-info-fg':        'var(--color-status-info-fg)',
        'status-info-bg':        'var(--color-status-info-bg)',
        'status-instock-fg':     'var(--color-status-instock-fg)',
        'status-instock-dot':    'var(--color-status-instock-dot)',
        'status-outofstock-fg':  'var(--color-status-outofstock-fg)',

        /* Component-specific */
        'not-found-indicator':   'var(--color-not-found-indicator)',
        'hero-bg':               'var(--color-hero-bg)',
        'hero-bg-end':           'var(--color-hero-bg-end)',
        /* SpecBadge */
        'spec-badge-bg':   'var(--color-spec-badge-bg)',
        'spec-badge-text': 'var(--color-spec-badge-text)',
        /* AvailabilityIndicator */
        'availability-instock-text':    'var(--color-availability-instock-text)',
        'availability-outofstock-text': 'var(--color-availability-outofstock-text)',
      },

      fontFamily: {
        display:      ['var(--font-display)'],
        body:         ['var(--font-body)'],
        'page-h1':    ['var(--font-page-h1)'],
        'cta':        ['var(--cta-font-family)'],
        'section-h2': ['var(--font-section-h2)'],
      },

      fontSize: {
        'heading-xl': ['var(--size-heading-xl)', { lineHeight: 'var(--leading-heading)' }],
        'heading-lg': ['var(--size-heading-lg)', { lineHeight: 'var(--leading-heading)' }],
        'heading-md': ['var(--size-heading-md)', { lineHeight: 'var(--leading-heading)' }],
        'heading-sm': ['var(--size-heading-sm)', { lineHeight: 'var(--leading-heading)' }],
        'body-lg':    ['var(--size-body-lg)',    { lineHeight: 'var(--leading-body)' }],
        'body-base':  ['var(--size-body-base)',  { lineHeight: 'var(--leading-body)' }],
        'body-sm':    ['var(--size-body-sm)',    { lineHeight: 'var(--leading-body)' }],
        'caption':    ['var(--size-caption)',    { lineHeight: 'var(--leading-body)' }],
        'price':      ['var(--size-price)',      { lineHeight: 'var(--leading-heading)' }],
      },

      fontWeight: {
        heading:       'var(--weight-heading)',
        'body-weight': 'var(--weight-body)',
        'cta-weight':  'var(--cta-font-weight)',
      },

      spacing: {
        'section': 'var(--layout-section-spacing-desktop)',
        'gutter':  'var(--layout-gutter-desktop)',
        'grid-gap': 'var(--layout-grid-gap)',
        'component-gap': 'var(--layout-component-gap)',
      },

      maxWidth: {
        page: 'var(--layout-page-max-width)',
      },

      borderRadius: {
        card:   'var(--radius-card)',
        button: 'var(--radius-button)',
        badge:  'var(--radius-badge)',
        input:  'var(--radius-input)',
        'spec-badge': 'var(--radius-spec-badge)',
      },

      boxShadow: {
        'card':       'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
        'dialog':     'var(--shadow-dialog)',
      },

      transitionDuration: {
        base: 'var(--motion-duration-base)',
        fast: 'var(--motion-duration-fast)',
        slow: 'var(--motion-duration-slow)',
      },

      transitionTimingFunction: {
        base: 'var(--motion-easing)',
        out:  'var(--motion-easing-out)',
      },

      zIndex: {
        raised:    'var(--z-raised)',
        dropdown:  'var(--z-dropdown)',
        sticky:    'var(--z-sticky)',
        overlay:   'var(--z-overlay)',
        modal:     'var(--z-modal)',
        toast:     'var(--z-toast)',
      },
    },
  },
  plugins: [],
};

export default config;