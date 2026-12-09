# Step 52 — Utility Page Sections

**Profile: FAST**

## Objective

Implement EmptyState (#41), ErrorState (#42), and NotFoundContent (#43).

Expected registry: 39/43 implemented.

## Implementation

EmptyState:
- Stateless — all display driven by props.
- Default title "No products found", optional message, optional action button.
- `aria-live="polite"` region — announced when dynamically replacing product grid.
- Uses `--color-text-primary`, `--color-text-secondary` tokens.

ErrorState:
- Stateless — error from parent catch or error boundary.
- Default title "Something went wrong", optional message, optional retry callback.
- `role="alert"` for immediate announcement.
- Uses `--color-status-error-fg`, `--color-status-error-bg`, `--color-text-primary` tokens.
- Do not display raw `Error` objects in production output.

NotFoundContent:
- Stateless — renders the 404 content area (not the full page).
- Required elements: 404 indicator (aria-hidden decorative), `<h1>`, message, primary CTA ("Browse all products" → /catalog), secondary CTA ("Go to Home" → /).
- Consult `structure/design/pages/not-found.md` for per-theme visual requirements.
- Theme-specific 404 indicator: Premium (Playfair Display, warm gray), Gaming (Rajdhani uppercase, purple), Professional (Inter bold, light gray).
- Primary CTA receives focus on mount.
- Max content width `max-w-lg`, centered.

## Validation

Run after implementation:

- `npx tsc --noEmit`
- `npm run lint`
- `npm test`

No E2E or build required for FAST profile.

## Deliverables

Create result52.md. Update showcase registry, progress.md, CLAUDE.md.
