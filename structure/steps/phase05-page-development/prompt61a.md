# Step 61a — Visual Regression Infrastructure Corrections

**Execution profile: FULL**

## Objective

Complete the remaining requirements of Step 61 and correct the screenshot matrix before AI-assisted visual review.

The current 36 PNG files are unapproved screenshot candidates.

Do not begin Step 62 or approve visual baselines.

## 1. Correct NotFoundPage screenshots

The current visual tests navigate to `/product/not-a-valid-uuid`, which renders ProductPage's ProductNotFound state instead of NotFoundPage.

Use an unmatched application route, such as `/non-existent-page`.

Assert:

- Exact H1: "Page Not Found".
- Document title: "404 — Page Not Found | PCShop".
- Visible 404 indicator.
- Browse all products link.
- Go to Home link.
- Expected data-theme.

Replace all nine incorrect NotFoundPage screenshot candidates.

Do not modify ProductPage or production routing.

## 2. Complete the remaining E2E reliability gate

Review unfulfilled requirements from prompt61.md.

Complete the following:

- Fixture-backed pagination with limit=50.
- Default limit omission after actual URL serialization.
- Exact filter URL parameters and API request assertions after Apply.
- Backdrop dismissal of a genuinely modified draft.
- Request observation throughout staging and viewport resizing.
- Desktop FilterPanel showing only applied filters.
- Actual keyboard focus release from the closed drawer.
- Remaining cross-theme critical behavioral scenarios.

Use deterministic fixtures when necessary.

Observe requests before the action begins. Do not treat two requestAnimationFrames as sufficient proof that asynchronous requests cannot occur.

Invoke QA Engineer to verify the actual behavioral assertions.

Report each requirement as PASS, FAIL or BLOCKED.

Do not proceed to screenshot capture if the reliability gate fails.

## 3. Separate candidates from approved baselines

Implement physical and operational separation between:

- Unapproved screenshot candidates.
- Approved regression baselines.
- Actual screenshots from comparison runs.
- Pixel difference artifacts.

Provide separate commands:

- npm run test:visual:capture
- npm run test:visual:reproducibility
- npm run test:visual:compare
- npm run test:visual:report

The capture command must never overwrite approved baselines.

The baseline comparison command must explicitly disable snapshot updates and fail if required approved baselines are missing.

Verify that comparison does not create or modify baseline files.

Do not create approved baselines during this step.

## 4. Reference environment

Document:

- Operating system or pinned Docker environment.
- Exact Node.js version.
- Exact Playwright version.
- Exact Firefox version.
- Device scale factor.
- Locale and timezone.
- Viewport dimensions.
- Font configuration.
- Backend dataset version.
- Application execution mode and startup commands.

Avoid silently reusing an unknown application instance.

Prefer a controlled production-build environment where practical.

## 5. Deterministic visual test data

Ensure all visual tests use a reproducible dataset.

Use verified fixed seed data or typed, contract-compatible visual API fixtures.

CatalogPage must demonstrate:

- Populated product grid.
- Selected product type and category.
- Meaningful dynamic filters.
- Pagination where supported by the controlled dataset.

ProductPage must demonstrate:

- Product gallery.
- PurchaseSection.
- Description and specifications.
- Populated Related Products section.

HomePage must demonstrate all required sections.

Use actual approved assets where available and documented deterministic placeholders otherwise.

Do not introduce new business functionality or backend changes.

Escape XML-sensitive characters in generated SVG placeholder text.

## 6. Font and image readiness

Do not rely solely on document.fonts.ready.

Verify the expected theme fonts are available and have loaded successfully.

Verify that required images have completed loading and decoding.

Wait for all relevant page sections and API responses before screenshot capture.

Assert expected headings and intended content states.

If required fonts are unavailable, report the environment blocker rather than silently accepting fallback rendering.

Do not modify production font configuration without approval.

## 7. Reproducibility measurements

Capture the complete 36-image matrix twice into separate candidate run directories.

Compare the two runs without modifying either set.

Report per screenshot:

- Image dimensions.
- Number of differing pixels.
- Percentage of differing pixels.
- Identical or differing status.

Use zero tolerance for the initial diagnostic comparison.

Investigate any differences and justify any proposed nonzero threshold.

Do not report all images as identical solely because comparisons passed within a tolerance.

## 8. Visual review manifest

Create a machine-readable manifest for all 36 screenshot candidates.

Include:

- Theme.
- Page.
- Route.
- Viewport width and height.
- Screenshot path.
- Dataset or fixture reference.
- Approved design guidance path.
- Capture status.
- Reproducibility measurements.
- Known limitations.

Use the nine approved Stitch design references for HomePage, CatalogPage and ProductPage.

For NotFoundPage, use `structure/design/pages/not-found.md`.

Use responsive-design.md for tablet and mobile behavior.

Do not invent missing Stitch references.

## 9. Validation

Include playwright.visual.config.ts in TypeScript validation.

Run:

- npm test
- npm run typecheck
- npm run lint
- npm run build
- npm run test:e2e
- Both complete screenshot capture runs
- Visual reproducibility comparison
- Candidate/baseline isolation checks
- All five Python validators

Invoke independent Code Reviewer and QA Engineer agents.

Report exact results and environment blockers.

## 10. Execution records

Create:

`structure/steps/phase06-ai-quality-assurance/result61a.md`

Include:

- Corrections implemented.
- E2E reliability gate checklist.
- Screenshot matrix.
- Reference environment.
- Manifest path.
- Reproducibility measurements.
- Baseline isolation verification.
- Actual validation results.
- Independent reviewer findings.
- Remaining blockers.

Update CLAUDE.md, plan.md and progress.md.

Correct the outdated repository navigation test count and Phase 6 status.

Preserve historical prompt and result files.

## Scope restrictions

- No redesign.
- No backend modifications.
- No unrelated production code changes.
- No new dependencies without approval.
- No modifications to original Stitch artifacts.
- No automatic baseline approval.
- No automatic commits.
- Do not begin Step 62.

Stop after Step 61a and await project-owner review.