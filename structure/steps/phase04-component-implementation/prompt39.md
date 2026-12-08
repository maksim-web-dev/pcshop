# Step 39 — Display Primitives: Badge, Card, Skeleton

## 1. Objective

Continue Phase 4 — Component Implementation.

Implement three reusable UI primitives:

1. Badge.
2. Card.
3. Skeleton.

Apply the targeted Step 38 review corrections described below.

Preserve the existing CSS-first three-theme architecture.

Expected component registry after completion:

- Total: 43.
- Implemented: 10.
- Planned: 33.

Previous validation baseline:

- Unit: 339/339.
- E2E: 126/126.
- Python validation tests: 33/33.
- Python negative tests: 9/9.
- Token resolver, contrast validator and strict CSS validator: PASS.

## 2. Context loading

Load only relevant files and specification sections:

- CLAUDE.md.
- structure/design/design-system.md.
- structure/design/components/ui-primitives.md — sections 6, 7 and 8.
- structure/design/components/component-states.md.
- structure/design/components/component-variants.md.
- structure/design/components/component-dependencies.md.
- structure/design/components/component-showcase.md.
- Relevant token specifications and theme CSS.
- Existing UI component implementations.
- Showcase registry, fixtures and testing infrastructure.
- result38.md.
- Current technical debt documentation.

Do not load unrelated page specifications or all Stitch exports.

The authoritative 43-component catalog governs implementation scope.

Checkbox is not an approved component and must not be implemented.

## 3. AI orchestration

Continue the actual subagent delegation workflow exercised in Step 38.

Invoke the relevant project skills:

- design-system.
- react-component.
- visual-review.

Use the installed frontend-design plugin where appropriate.

Delegate actual tasks:

### design-system-architect

- Verify Badge, Card and Skeleton contracts.
- Identify exact token mappings.
- Review interactive Card accessibility requirements.
- Identify contrast and shadow-related specification gaps.
- Review TD-03 checks applicable to these components.

### frontend-developer

- Apply targeted Step 38 corrections.
- Implement Badge, Card and Skeleton.
- Integrate showcase scenarios.
- Add unit tests.

### qa-engineer

- Implement targeted Playwright tests.
- Verify keyboard interactions, reduced motion and theme isolation.
- Execute regression validation.

### code-reviewer

- Review actual implementation independently.
- Inspect component contracts, HTML semantics and accessibility.
- Inspect interactive Card composition and event behavior.
- Report blocking and advisory findings separately.

### visual-reviewer

- Inspect actual rendered components.
- Verify all three themes and required viewports.
- Collect screenshots and computed-style evidence.

Use actual configured agent invocations rather than role simulation.

Record agent invocation evidence, skills used, assigned tasks, findings, changed files and corrections.

If delegation or MCP access is unavailable, report the actual blocker and apply the documented fallback workflow.

Maximum two correction iterations.

## 4. Targeted Step 38 corrections

### 4.1 Radio interactive target

The current Radio implementation has a 44px-high wrapper, but its native radio and associated label do not cover the entire wrapper.

Correct this so that the actual interactive target meets the 44px requirement.

Prefer a native label composition that makes the complete intended row clickable.

Requirements:

- Preserve explicit accessible labeling.
- Preserve native radio semantics.
- Preserve checked and disabled behavior.
- Preserve peer-focus-visible styling.
- Preserve native arrow-key navigation.
- Support long and multiline labels.
- Do not introduce duplicate change callbacks.

Add browser tests that click the whitespace within the intended interactive row.

Do not use only the wrapper bounding box as proof of touch-target compliance.

### 4.2 Button loading announcement

Current Button uses aria-busy and a decorative Spinner.

Provide a meaningful accessible loading announcement while preserving the original accessible button name.

Avoid duplicate announcements.

Review whether an external visually hidden live region is necessary.

Preserve existing disabled/loading activation suppression, form behavior and keyboard focus.

Add regression tests.

### 4.3 Nested theme isolation

Complete the theme isolation test matrix:

- Professional global theme × three nested themes.
- Premium global theme × three nested themes.
- Gaming global theme × three nested themes.

Verify computed primary Button background images and colors.

Do not rely exclusively on class-name assertions.

### 4.4 Helper and error descriptions

Review Input and Select behavior when both helperText and error are provided.

The existing implementation replaces helper text with error text.

Check this against the approved contract.

If retained, document the behavior explicitly and test that aria-describedby references only rendered elements.

If the specification requires both messages, correct the implementation and associated tests.

Do not silently invent new component contracts.

### 4.5 D9 approval status

The current implementation uses --color-status-error-fg as the error border token.

Preserve this provisional implementation.

D9 is proposed and recommended, but explicit project-owner approval has not yet been recorded.

Do not list D9 as human-approved until the owner explicitly approves it.

Do not modify approved color values.

### 4.6 Documentation

Correct stale E2E counts and phase directory references in CLAUDE.md.

Preserve historical result files.

## 5. Implement Badge

Follow the authoritative contract:

```typescript
interface BadgeProps {
  label: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md';
}
```

### Behavior

- Stateless, presentational component.
- Render the supplied label.
- Support all five variants.
- Support both sizes.
- No internal state.
- No click handlers.
- No business logic.

### Token mapping

| Variant | Background | Foreground |
|---|---|---|
| default | color-bg-secondary | color-text-secondary |
| success | color-status-success-bg | color-status-success-fg |
| warning | color-status-warning-bg | color-status-warning-fg |
| error | color-status-error-bg | color-status-error-fg |
| info | color-status-info-bg | color-status-info-fg |

Use radius-badge and approved typography and spacing tokens.

Verify the existing variant and size specifications.

Do not hardcode theme colors.

### Accessibility

- Prefer appropriate inline semantic HTML.
- Text remains readable and available to assistive technology.
- Do not use color as the only means of conveying status.
- No unnecessary role="alert" or aria-live.
- No tabindex for a non-interactive badge.
- If status meaning is otherwise unavailable, the consuming component must provide appropriate accessible text.

Do not implement sale, discount, promotional pricing or strikethrough badges.

### Showcase

Include:

- All five variants.
- Both sizes.
- Long labels.
- Category examples.
- Status examples.
- Multiple badges displayed together.

## 6. Implement Card

Follow the authoritative contract:

```typescript
interface CardProps {
  children: ReactNode;
  as?: 'article' | 'section' | 'div' | 'li';
  className?: string;
  onClick?: () => void;
  'aria-label'?: string;
}
```

### Behavior

- Stateless container.
- Support all approved semantic element variants.
- Preserve children.
- Preserve caller-provided className.
- Without onClick: non-interactive container.
- With onClick: interactive card with keyboard activation and accessible name.

### Token mapping

Use:

- color-bg-card.
- shadow-card.
- shadow-card-hover.
- radius-card.
- color-border-default.
- color-focus-ring.
- Approved motion duration and easing tokens.

Professional:

- White card surface.
- Subtle elevated shadow.

Premium:

- White card surface.
- Approved ambient shadow.

Gaming:

- Approved dark card surface.
- Purple hover glow using existing shadow tokens.

Hover elevation applies to interactive cards, not all static cards.

### Interactive behavior

- Pointer activation invokes onClick exactly once.
- Enter and Space support keyboard activation.
- Space must not scroll the page while activating an interactive card.
- Visible focus indication.
- Non-interactive cards must not become unnecessary keyboard tab stops.
- Interactive cards require a meaningful accessible name.
- Preserve semantic HTML wherever possible.

Review how interactive semantics combine with the as prop.

Do not silently sacrifice article, section or list semantics.

If a contract ambiguity requires a design decision, report it.

### Nested interactive content

Future ProductCard may contain links, Add to Cart buttons and other interactive controls.

Do not create nested buttons, nested links or inappropriate nested interactive roles.

Document supported composition:

- Static Card containing interactive children.
- Interactive Card with no nested interactive controls unless a valid, explicitly documented composition is implemented.

Verify that static Card does not intercept child control interactions.

Do not implement ProductCard in this step.

### Accessibility and contrast

Card borders use decorative color-border-default.

Do not replace decorative border tokens with interactive border tokens without an approved reason.

The current specification expects shadow and focus treatments to establish visual boundaries.

Do not claim that a shadow automatically satisfies WCAG non-text contrast.

Evaluate applicable TD-03 browser-dependent checks and report actual evidence or remaining limitations.

### Showcase

Include:

- Static div.
- Article.
- Section.
- List item within valid list markup.
- Interactive card with a click counter.
- Keyboard interaction.
- Long content.
- Static card containing a Button.
- Hover and focus states.

## 7. Implement Skeleton

Follow the authoritative contract:

```typescript
interface SkeletonProps {
  variant: 'text' | 'rectangular' | 'circular';
  width?: string | number;
  height?: string | number;
  lines?: number;
  animate?: boolean;
}
```

### Behavior

- Stateless placeholder.
- Support text, rectangular and circular variants.
- Support string and numeric dimensions.
- Support multiple lines for text variant.
- animate defaults to true.
- animate=false disables animation.

Define dimension and line-count defaults according to the specification.

Document any unspecified implementation defaults.

Do not introduce unnecessary application state.

### Token mapping

Use:

- color-bg-skeleton-base.
- color-bg-skeleton-highlight.
- motion-duration-slow.
- radius-card.

Use existing token architecture for shimmer presentation.

If component-specific animation declarations are necessary, keep them local and documented.

No hardcoded theme colors.

No external animation dependencies.

### Reduced motion

Respect prefers-reduced-motion: reduce.

Disable shimmer while preserving the placeholder surface.

Verify reduced motion in a real browser.

### Accessibility

Skeleton is decorative.

Use aria-hidden="true" or the approved presentation semantics.

Do not announce every skeleton independently.

The parent loading region owns aria-busy and loading announcements.

Skeleton must not be interactive or focusable.

### Showcase

Include:

- Single text line.
- Multiple text lines.
- Rectangular placeholder.
- Circular placeholder.
- Custom numeric dimensions.
- Custom CSS dimensions.
- Animated and static placeholders.
- Representative product-layout loading composition using only existing primitives.

Do not implement a separate ProductCardSkeleton component or add it to the authoritative registry.

## 8. Architecture requirements

All new components belong to frontend/src/components/ui/.

Follow existing export and testing conventions.

Requirements:

- Strict TypeScript.
- Explicit props interfaces.
- No any.
- No API, router, Zustand or TanStack Query dependencies.
- No duplicated theme-specific component implementations.
- No hardcoded theme colors.
- No unapproved dependencies.
- No unnecessary abstractions.

Ensure all components work under nested data-theme scopes.

Preserve D8 and defer currency formatting implementation until ProductPrice.

## 9. Component Showcase

Update the existing UI exports and registry.

Canonical routes:

- /showcase/primitives/badge
- /showcase/primitives/card
- /showcase/primitives/skeleton

Use the existing canonical registry identifiers.

Support:

- Global theme mode.
- Three-theme comparison mode.
- Existing viewport controls.

Preserve all seven previously implemented component fixtures.

Use independent interaction state for each theme preview where appropriate.

Do not modify the global themeStore when interacting with nested previews.

Expected registry:

- Total: 43.
- Implemented: 10.
- Planned: 33.

Mark new components implemented only after implementation and validation are complete.

## 10. Automated testing

Add Vitest and React Testing Library tests.

### Badge

- Default props.
- All variants.
- Both sizes.
- Label rendering.
- Non-interactive semantics.
- Accessible text.

### Card

- Default element.
- All as variants.
- Children and className.
- Static card has no unnecessary interactive role or tabindex.
- Interactive accessible name.
- Pointer activation.
- Enter activation.
- Space activation.
- No duplicate callbacks.
- Static card containing an independently interactive child.
- Valid list markup.

### Skeleton

- All variants.
- Numeric and string dimensions.
- Text line counts.
- Default animation.
- Disabled animation.
- Decorative accessibility semantics.
- No focusable content.

### Playwright E2E

Verify:

- Actual computed Badge foreground/background colors.
- Applicable text contrast.
- Card background, radius and shadow across themes.
- Interactive hover shadow.
- Focus visibility.
- Keyboard activation.
- Space does not scroll the page.
- Static Card child Button interaction.
- Skeleton animation and reduced-motion behavior.
- Correct dimensions and responsive layout.
- Nested theme isolation.
- Direct navigation and browser reload.
- Step 38 regression corrections.

Do not use only JSDOM to verify computed styles or native browser interactions.

## 11. Visual review

Use Playwright MCP and the existing visual-review workflow.

Review all three new components in:

- Professional.
- Premium.
- Gaming.

Use real browser viewports:

- 1440×900.
- 768×1024.
- 390×844.

Inspect:

- Badge contrast and typography.
- Badge radius and long-label behavior.
- Card surface and border.
- Card shadow and hover elevation.
- Gaming hover glow.
- Interactive focus indication.
- Skeleton base and highlight colors.
- Animation and reduced-motion behavior.
- Narrow viewport layouts.
- Nested theme independence.

Save representative screenshots under:

structure/steps/phase04-component-implementation/artifacts/step39/

Provide an exact screenshot inventory.

Use actual computed styles and screenshots as evidence.

Apply the documented fallback workflow if MCP is blocked.

Evaluate applicable TD-03 browser-dependent checks.

Do not close checks that require future domain components or complete pages.

## 12. Regression validation

From frontend/ execute:

- npx tsc --noEmit
- npm run lint
- npm test
- npm run build
- npm run test:e2e

From structure/design/tokens/validation/ execute:

- python3 token_resolver.py
- python3 validate_contrast.py
- python3 validate_css_tokens.py --strict
- python3 test_validation.py -q
- python3 test_negative.py -q

Verify that development-only showcase modules remain excluded from production bundles.

Report actual commands, exit codes, test counts, warnings and failures.

Do not weaken or delete existing tests to make validation pass.

## 13. Documentation and deliverables

Create:

structure/steps/phase04-component-implementation/result39.md

Include:

1. Executive summary.
2. Actual agent and skill invocations.
3. Context loaded.
4. Step 38 review corrections.
5. Component contracts.
6. Implementation and architecture details.
7. Token mapping.
8. Interactive Card composition rules.
9. Accessibility decisions.
10. Showcase routes and fixtures.
11. Unit and E2E results.
12. Visual review and screenshot inventory.
13. Code review findings and corrections.
14. Remaining technical debt.
15. Changed files.
16. Acceptance criteria checklist.
17. Readiness for Step 40.

Update CLAUDE.md, structure/progress.md and relevant technical debt documentation.

Keep TD-13 dependency security debt open.

Keep TD-14 infrastructure correction status accurate.

Preserve TD-15 unless an approved design decision resolves the missing active-state token.

Ensure the execution report is complete and not truncated.

## 14. Scope restrictions

Do not implement Dialog or Drawer.

Do not implement Checkbox.

Do not implement ProductCard, ProductGrid, ProductPrice or other domain components.

Do not implement complete pages.

Do not modify backend business logic or database schema.

Do not delete Docker volumes.

Do not install unapproved dependencies.

Do not perform major dependency upgrades.

Do not create unapproved design decisions.

Do not modify original Stitch artifacts.

Do not rewrite historical execution reports.

Do not create Git commits.

Do not begin Step 40 automatically.

Stop after implementation, validation and reporting.