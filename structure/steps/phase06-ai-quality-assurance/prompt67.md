# Step 67 — Image Assets and Visual Completion

**Profile: STANDARD**

## Objective

Resolve TD-16 where possible by completing HomePage hero and category imagery according to approved designs.

Load the HomePage specification and its three approved design guidance files.

## Image assets

- Inspect existing approved assets and Stitch references.
- Use authorized local photography assets where available.
- Organize static frontend assets under public/images/hero and public/images/categories.
- Prefer optimized WebP images.
- Match each theme's approved photographic direction.
- Do not copy unavailable, unlicensed or fabricated external image URLs.
- If suitable assets are missing, create an asset requirements manifest for owner review and report the blocker.

## Implementation

- Connect HeroBanner and CategoryGrid to available assets.
- Preserve approved hero proportions and responsive layouts.
- Preserve API-provided product imageUrls and existing fallbacks.
- Reserve image dimensions to prevent layout shifts.
- Use appropriate loading behavior and accessible alt text.
- Do not introduce backend media storage.

## Shared correction

Remove ProductCard's dependency on global themeStore for SpecBadge presentation.

Use isolated CSS component tokens for theme-specific CPU badge visibility.

Verify all three themes and nested theme scopes.

## Validation

Run targeted unit and affected browser tests, typecheck and lint.

Verify image loading, fallback behavior, responsive layout and hero overlay contrast where actual assets are available.

Recapture affected visual candidates.

Do not claim TD-16 resolved while required assets remain missing.

## Deliverables

Create result67.md with asset inventory, provenance, actual validation, screenshots and remaining blockers.

Update technical debt, deviation register, progress.md and CLAUDE.md.

No new dependencies, backend changes, commits or subsequent prompts.

Do not approve the visual baseline.

Stop and await owner review.