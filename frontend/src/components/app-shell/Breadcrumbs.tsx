/**
 * Breadcrumbs — page location trail.
 *
 * Renders a <nav aria-label="Breadcrumb"> with <ol> structure.
 * Last item gets aria-current="page"; separators are aria-hidden.
 * Linked items use --color-text-link; current page uses --color-text-primary.
 *
 * app-shell/ component — no store, router, or API knowledge.
 */

// ── Types ─────────────────────────────────────────────────────────────────────

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

// ── Component ─────────────────────────────────────────────────────────────────

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  if (items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-y-1 text-body-sm">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;

          return (
            <li key={idx} className="flex items-center">
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="mx-1.5 text-text-muted select-none"
                >
                  /
                </span>
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className="text-text-primary font-medium truncate max-w-[12rem] sm:max-w-xs"
                >
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.href}
                  className="text-text-link hover:underline truncate max-w-[10rem] sm:max-w-xs"
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}