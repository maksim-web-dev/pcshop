# Step 67b — Image Asset Integration

**Profile: STANDARD**

## Objective

Integrate the prepared local image assets into HomePage and resolve TD-16.

## Implementation

- Verify all eight WebP assets under frontend/public/images.
- Connect theme-specific hero images through HERO_CONFIGS.
- Map category images using actual product type slugs: laptop, pc, monitor, keyboard, mouse.
- Preserve existing API contracts and product imageUrls.
- Preserve approved responsive hero proportions.
- Implement accessible alt text, appropriate image loading and error fallbacks.
- Prevent layout shifts and horizontal overflow.
- Document AI-generated asset provenance.

## Validation

- Verify all images load successfully.
- Check all three themes at 1440×900, 768×1024 and 390×844.
- Verify theme switching updates hero imagery without resetting application state.
- Complete deferred image-dependent IMPL_VERIFY contrast checks using actual pairs.json IDs.
- Run targeted tests, typecheck and lint.
- Capture nine updated HomePage visual candidates.

## Deliverables

Create result67b.md.

Update asset-requirements.md, technical-debt.md, deviation register, progress.md and CLAUDE.md.

Resolve TD-16 only if required assets and associated checks pass.

No new dependencies, backend changes, commits or unrelated redesigns.

Do not approve the visual baseline automatically.

Stop and await owner review.