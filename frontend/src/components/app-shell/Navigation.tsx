/**
 * Navigation — horizontal desktop navigation link list.
 *
 * Renders <nav aria-label="Main navigation"> with <ul>/<li> structure.
 * Active route indicated by aria-current="page" and bottom border underline.
 * Exact match for "/" (home); prefix match for all other paths.
 *
 * app-shell/ component — no store, router, or API knowledge.
 */

// ── Types ─────────────────────────────────────────────────────────────────────

interface NavItem {
  label: string;
  href: string;
}

interface NavigationProps {
  items: NavItem[];
  currentPath: string;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function Navigation({ items, currentPath }: NavigationProps) {
  return (
    <nav aria-label="Main navigation">
      <ul className="flex items-center gap-6 list-none m-0 p-0">
        {items.map((item) => {
          // Strip query string for comparison — currentPath may include search params
          const pathPart = currentPath.split('?')[0];
          const isActive =
            item.href === '/'
              ? pathPart === '/'
              : pathPart === item.href || pathPart.startsWith(item.href + '/');

          return (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={[
                  'inline-flex items-center pb-0.5 text-body-base font-body',
                  'transition-colors duration-fast',
                  'outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:rounded-sm',
                  isActive
                    ? 'text-action-selected font-medium border-b-2 border-action-selected'
                    : 'text-text-primary hover:text-action-selected border-b-2 border-transparent',
                ].join(' ')}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}