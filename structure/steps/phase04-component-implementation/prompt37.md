# Step 37 — Foundation Primitives: Spinner, Button, IconButton

## 1. Authorization and previous phase closure

The project owner authorizes Phase 4 — Component Implementation.

Phase 3 Foundation is approved for continued local development.

Independent validation performed after Step 36a:

- Token resolver: PASS.
- Contrast validator: PASS, no mandatory solid-color failures.
- CSS validator v4 strict: PASS.
- Validation tests: 33/33.
- Negative tests: 9/9.

Previously reported frontend validation:

- Unit tests: 212/212.
- E2E tests: 71/71.

The project owner manually confirmed:

- Docker Compose services are running.
- PostgreSQL schema synchronized using Prisma db push.
- Database seeded with 22 products, 10 categories and 5 product types.
- Real backend API endpoints return successful responses.
- /dev/api renders successfully.
- /showcase renders successfully.
- The previous OpenSSL and Prometheus bind-mount blockers were resolved.

Record these results in the current approval and progress documentation. Distinguish owner-confirmed evidence, independently verified results and Claude Code execution results.

### Approved decision D8 — Currency Format

The project owner approves:

- Currency: USD.
- Locale: en-US.
- Symbol: $.
- Exactly two fractional digits.
- Thousands separator: comma.
- Decimal separator: period.
- Use Intl.NumberFormat.
- Identical formatting across all three themes.
- Backend Decimal string values remain unchanged.
- Currency conversion is out of scope.

Example: "1799.00" → "$1,799.00".

Resolve TD-05 at the decision level. Implement the shared currency formatter later, together with ProductPrice.

Update the relevant decision register, component specification, technical debt, Phase 3 approval, progress tracker and CLAUDE.md.

TD-13 security remediation remains open. Do not perform unapproved dependency upgrades. Do not deploy to production.

Do not rewrite historical execution results.

## 2. Objective

Implement three production-quality, reusable UI primitives:

1. Spinner.
2. Button.
3. IconButton.

Implement them in dependency order.

All three must support Professional, Premium and Gaming themes using the existing CSS-first theme architecture.

## 3. Context loading

Load only relevant context:

- CLAUDE.md.
- structure/design/design-system.md.
- structure/design/components/ui-primitives.md — sections for Button, IconButton and Spinner.
- structure/design/components/component-states.md.
- structure/design/components/component-variants.md.
- structure/design/components/component-dependencies.md.
- structure/design/components/component-showcase.md.
- Relevant semantic and component token specifications.
- Existing frontend theme CSS files.
- Existing showcase registry, fixtures and routing.
- Existing testing configuration.

Do not load unrelated page specifications or all Stitch exports.

## 4. AI workflow

Use the established Phase 2 workflow.

Apply the react-component and design-system skills.

Use the visual-review skill during visual validation.

Delegate actual work to the relevant configured subagents according to the orchestration rules:

- design-system-architect: token and contract verification.
- frontend-developer: component implementation.
- qa-engineer: test scenarios and automated validation.
- code-reviewer: correctness and architecture review.
- visual-reviewer: three-theme browser verification.

Use the installed frontend-design plugin where appropriate.

Record actual agent invocations, responsibilities, findings and corrections.

Do not claim an agent was invoked unless delegation actually occurred.

Use a maximum of two correction iterations before reporting unresolved issues.

## 5. Implement Spinner

Follow the authoritative Spinner component contract.

Requirements:

- Implement all specified sizes.
- Use existing semantic tokens.
- Support meaningful accessible loading announcements.
- Support decorative usage inside another accessible loading control.
- Avoid duplicate screen-reader announcements.
- Respect prefers-reduced-motion.
- Do not introduce external animation dependencies.
- Do not use hardcoded theme colors.
- Do not import application state, routing or API services.

Verify the exact Spinner props and behavior against its specification before implementation.

## 6. Implement Button

Follow the approved ButtonProps contract.

Variants:

- primary
- secondary
- ghost

Sizes:

- sm
- md
- lg

Supported states:

- default
- hover
- focus-visible
- active
- disabled
- loading

Support:

- Optional leading icon.
- Optional trailing icon.
- Button, submit and reset types.
- Accessible label.
- Loading indicator using Spinner.
- Parent-controlled click handler.

### Theme requirements

Professional:

- Blue primary action using existing semantic tokens.

Premium:

- Graphite primary action using existing semantic tokens.

Gaming:

- Gradient primary action using approved gradient tokens.
- Gradient applies only to the primary variant.
- Ensure hover, active, disabled and loading states do not accidentally retain an inappropriate gradient.

Use CSS custom properties and shared component styles.

Do not use themeStore or JavaScript theme branching for purely visual differences.

### Interaction and accessibility requirements

- Native button element.
- Minimum 44×44px interactive target in every size.
- Visible keyboard focus ring using approved width, offset and color tokens.
- aria-disabled for disabled and loading states according to the approved specification.
- Retain keyboard focus where required.
- Prevent pointer and keyboard activation while disabled or loading.
- Suppress the consumer onClick handler while disabled or loading.
- Prevent native form submission or reset caused by disabled or loading controls.
- Preserve the accessible name while loading.
- Set aria-busy during loading.
- Prevent duplicate submission.
- Verify Space and Enter behavior in a real browser.

Do not add an icon-only Button variant. IconButton is a separate authoritative component.

## 7. Implement IconButton

Follow the approved IconButtonProps contract.

Requirements:

- Mandatory aria-label.
- Icon content hidden from assistive technology.
- default and ghost variants.
- sm, md and lg sizes.
- Minimum 44×44px interactive target.
- Default, hover, active, focus-visible and disabled states.
- Support the documented aria-expanded and aria-controls use cases.
- Prevent disabled activation.
- Reuse shared styles and interaction logic where appropriate.
- Default to type="button" to avoid accidental form submission.
- Do not introduce an icon library without explicit approval.

Use existing project icons or simple fixture SVG icons for demonstration.

## 8. Architecture requirements

Place reusable components in the existing frontend UI component structure.

Follow existing project naming, export and test conventions.

All components must:

- Use strict TypeScript.
- Have explicit props contracts.
- Contain no any.
- Have no router, Zustand or API dependencies.
- Have no duplicated per-theme implementations.
- Use approved tokens for visual styling.
- Work inside nested data-theme scopes.
- Preserve identical interaction behavior across themes.

If a required token is missing or specifications conflict, report the conflict. Do not silently invent design decisions or modify approved token values.

## 9. Component Showcase

Update the existing showcase registry.

Mark Spinner, Button and IconButton as implemented only after their implementations and tests are complete.

Create isolated showcase fixtures covering:

### Spinner

- All sizes.
- Accessible loading usage.
- Decorative usage.
- Reduced-motion behavior.

### Button

- All three variants.
- All three sizes.
- Leading and trailing icons.
- Disabled state.
- Loading state.
- Click interaction.
- Keyboard interaction.
- Form submission behavior.

### IconButton

- Both variants.
- All three sizes.
- Disabled state.
- Multiple representative icons.
- Accessible labels.
- Toggle attributes.

Support both existing showcase modes:

- Global theme mode.
- Three-theme comparison mode.

Nested theme comparisons must use CSS theme scopes without modifying the global themeStore.

Preserve the existing ThemeSwitcher showcase.

Expected registry after completion:

- Total: 43.
- Implemented: 4.
- Planned: 39.

Use the existing registry's canonical route identifiers. Do not invent new component IDs.

## 10. Automated testing

Add Vitest and React Testing Library tests for all three components.

Cover:

- Component props and rendering.
- Accessible names and roles.
- All supported variants and sizes.
- Loading and disabled states.
- Click suppression.
- Form submission and reset suppression.
- Spinner accessibility.
- Decorative icon accessibility.
- Toggle ARIA attributes.
- Existing theme architecture compatibility.
- Showcase registry consistency.

Add targeted Playwright E2E tests for:

- Actual computed theme styles.
- Gaming primary gradient.
- Absence of gradient on secondary and ghost variants.
- Disabled and loading activation prevention.
- Keyboard focus visibility.
- Enter and Space behavior.
- Real 44×44px minimum bounding boxes.
- Reduced-motion behavior.
- All three theme comparison scopes.
- Direct navigation and page reload.

Use real browser viewport sizes for responsive validation. Showcase container presets alone are insufficient to validate viewport-dependent behavior.

## 11. Visual verification

Use Playwright MCP and the existing visual-review workflow.

Review each implemented component in:

- Professional.
- Premium.
- Gaming.

Verify desktop, tablet and mobile viewports:

- 1440×900.
- 768×1024.
- 390×844.

Inspect:

- Theme tokens.
- Typography.
- Border radius.
- Spacing and dimensions.
- Contrast.
- Gradient presentation.
- Loading indicators.
- Disabled states.
- Focus-ring geometry.
- Touch targets.

Save representative screenshots under:

structure/steps/phase04-component-implementation/artifacts/step37/

Perform static visual review and browser-based review.

If Playwright MCP is blocked, use the documented fallback workflow with actual Playwright evidence. Explicitly report unavailable checks.

Evaluate applicable TD-03 browser-dependent checks. Do not close checks that require components not yet implemented.

## 12. Regression validation

Execute:

From frontend/:

- npx tsc --noEmit
- npm run lint
- npm test
- npm run build
- npm run test:e2e

From structure/design/tokens/validation/:

- python3 token_resolver.py
- python3 validate_contrast.py
- python3 validate_css_tokens.py --strict
- python3 test_validation.py -q
- python3 test_negative.py -q

Verify that development-only showcase code remains excluded from the production build.

Report actual commands, exit codes, test counts, warnings and failures.

Do not weaken existing tests to make them pass.

## 13. Documentation and deliverables

Create:

structure/steps/phase04-component-implementation/result37.md

Include:

1. Executive summary.
2. Phase 3 closure and approved D8 decision.
3. Context loaded.
4. Actual skills and agent invocations.
5. Component implementation details.
6. Token mapping.
7. Accessibility decisions.
8. Showcase routes and scenarios.
9. Unit and E2E test results.
10.