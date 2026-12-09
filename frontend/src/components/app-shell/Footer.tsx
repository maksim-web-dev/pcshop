/**
 * Footer — page footer landmark.
 *
 * Dark-background footer present on all pages.
 * Theme differences handled entirely via CSS tokens — no structural JSX variants.
 * Implements D6: only in-scope navigation links (Home, Catalog).
 *
 * app-shell/ component — uses react-router-dom Link for SPA navigation.
 */

import { Link } from 'react-router-dom';

// ── Constants ─────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Catalog', href: '/catalog' },
];

// ── Component ─────────────────────────────────────────────────────────────────

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer role="contentinfo" className="bg-footer text-footer">
      <div className="max-w-page mx-auto px-gutter py-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 list-none m-0 p-0">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  className={[
                    'text-body-sm text-footer',
                    'no-underline hover:opacity-80 transition-opacity',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:rounded-sm',
                  ].join(' ')}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-caption text-footer-muted m-0">
          © {year} PCShop. All rights reserved.
        </p>
      </div>
    </footer>
  );
}