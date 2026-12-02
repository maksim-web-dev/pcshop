# Task 1.9 — Shared Design System Specification

Act as a senior Design System architect, React frontend architect and UI/UX engineer specializing in multi-theme applications.

## 1. Read project context

Read:

- structure/project.md
- structure/plan.md
- structure/plan_frontend.md
- structure/plan_design.md
- structure/plan_ai_workflow.md
- structure/plan_frontend_testing.md
- structure/progress.md
- structure/steps/result18.md
- structure/design/design-phase-summary.md
- structure/design/visual-requirements.md
- structure/design/responsive-design.md
- structure/design/responsive-component-matrix.md
- All four page specifications.
- All three theme specifications.
- All nine normalized approved-design-guidance.md files.
- All three original Stitch DESIGN.md files.

Inspect the nine baseline screenshots and corresponding HTML files.

Follow Design Step 8 — Create Shared Design System from plan_design.md.

## 2. Record actual human approval

Record the actual project owner approval status for:

- HomePage V2 for all three themes.
- CatalogPage V1 for all three themes.
- ProductPage V1 for all three themes.
- Design baseline decisions D1–D7.
- The streamlined NotFoundPage and responsive design strategy.

If explicit approval has not been provided, do not fabricate it.

Distinguish baseline design approval from final pre-implementation approval.

Preserve the unresolved currency convention D8.

## 3. Resolve responsive specification inconsistencies

Update responsive-design.md, responsive-component-matrix.md and related current specifications.

Apply the following proposed corrections:

### ProductGrid

- HomePage desktop featured products: 3 columns and 2 rows in all themes.
- CatalogPage desktop: 3 columns as the initial baseline.
- Related Products desktop: up to 3 columns.
- Tablet: normally 2 columns.
- Mobile Premium: 1 column.
- Mobile Gaming and Professional: 2 columns where minimum card width allows.
- Narrow mobile screens: fall back to 1 column.

Grid behavior must depend on both theme and component context.

Do not apply a universal theme-specific column count to every ProductGrid instance.

### Search

- Premium desktop: compact visible search input.
- Professional desktop: visible search input.
- Gaming desktop: search icon opening SearchOverlay.
- Mobile: search icon opening SearchOverlay in all themes.
- Tablet: preserve discoverability and avoid header overflow.
- SearchOverlay must be supported wherever an icon-only search control is used.
- Modal SearchOverlay requires focus management, focus containment, Escape handling and focus restoration.
- Preserve submitted search state across theme and viewport changes.

### FilterDrawer

- Desktop FilterPanel applies filters immediately.
- Tablet and mobile FilterDrawer uses an explicit Apply action.
- Applied filters remain authoritative in URL state.
- Preserve uncommitted filter drafts when switching themes or resizing.
- Define explicit Apply and Cancel behavior.
- Do not silently apply staged filters when resizing.
- Do not generate unnecessary API requests.

### Additional decisions

- Defer optional MobileStickyPurchaseCTA from the initial implementation.
- Footer must contain only supported links and meaningful sections.
- Do not require empty Information or Contact columns.
- Preserve the 44px minimum interactive area project requirement.
- Keep CSS breakpoints separate from screenshot validation widths.

Record these corrections and their rationale.

Preserve previous execution reports.

## 4. Create Shared Design System specification

Create:

structure/design/design-system.md

Define the following sections.

### 4.1 Design System objectives

- Single product identity.
- Three distinct visual themes.
- Shared business functionality.
- Reusable components.
- Consistent interaction patterns.
- Accessibility.
- Responsive behavior.
- Maintainability.
- AI-assisted development.

### 4.2 Source-of-truth hierarchy

Define how the following sources interact:

- Project functional specifications.
- Verified backend API contracts.
- Human-approved design decisions.
- Shared Design System.
- Theme-specific design guidance.
- Page specifications.
- Generated Stitch screenshots.
- Generated Stitch HTML and DESIGN.md files.

Explicitly state:

- Backend contracts are authoritative for runtime data and supported API behavior.
- Generated HTML is a visual reference, not production source code.
- Original Stitch exports must remain unchanged.
- Normalized design documentation resolves inconsistencies in generated artifacts.
- AI agents must report conflicts rather than silently invent resolutions.

### 4.3 Design foundations

Define common rules for:

- Brand identity.
- Visual hierarchy.
- Color semantics.
- Typography hierarchy.
- Layout.
- Spacing.
- Container sizing.
- Borders.
- Shapes.
- Shadows.
- Iconography.
- Product imagery.
- Motion.
- Responsive behavior.
- Accessibility.

Separate shared requirements from theme-specific visual decisions.

## 5. Define Design Token architecture

Describe three token layers:

1. Primitive tokens.
2. Semantic tokens.
3. Component-specific tokens, only where justified.

Define:

- Naming conventions.
- CSS custom property architecture.
- Theme inheritance rules.
- Token mapping to TailwindCSS.
- Token ownership.
- Rules for introducing new tokens.
- Theme-specific overrides.
- Responsive token behavior.
- Semantic color rules.
- Reduced-motion behavior.

Provide illustrative examples.

Do not finalize full token values during this task.

Full token tables will be created in the next task.

Avoid unnecessary component-specific tokens when existing semantic tokens are sufficient.

## 6. Define Multi-Theme Architecture

Specify:

- Theme identifiers: premium, gaming, professional.
- Professional as the default theme.
- Root data-theme attribute.
- Zustand theme state.
- localStorage persistence.
- Safe fallback for invalid or missing persisted values.
- Prevention of incorrect-theme flashing on initial page load.
- Theme-aware font loading and caching.
- Theme switching lifecycle.
- Shared application state.
- Shared API query keys.
- Separation of visual and business logic.

Theme switching must not:

- Reset navigation state.
- Reset cart state.
- Reset search or applied filters.
- Reset gallery selection.
- Reset selected quantity.
- Trigger unnecessary API requests.
- Remount entire pages unnecessarily.

Keep one source of truth for active theme state.

Avoid redundant theme state in multiple providers or stores.

## 7. Define shared component architecture

Create an initial component inventory covering:

### UI primitives

- Button.
- IconButton.
- Input.
- Radio.
- Select.
- Badge.
- Card.
- Skeleton.
- Spinner.
- Dialog.
- Drawer.

### Application shell

- Header.
- Navigation.
- NavigationDrawer.
- Footer.
- SearchInput.
- SearchOverlay.
- ThemeSwitcher.
- CartBadge.
- Breadcrumbs.

### Product and catalog components

- ProductCard.
- ProductGrid.
- ProductPrice.
- AvailabilityIndicator.
- FilterPanel.
- FilterDrawer.
- FilterSection.
- FilterChip.
- SortSelect.
- ResultsCount.
- Pagination.
- ProductGallery.
- QuantitySelector.
- SpecificationTable.
- ProductDescription.
- RelatedProducts.

### Page sections

- HeroBanner.
- CategoryGrid.
- FeaturedProducts.
- PurchaseSection.
- EmptyState.
- ErrorState.
- NotFoundContent.

For each component identify:

- Responsibility.
- Pages using it.
- Shared behavior.
- Theme-specific visual treatment.
- Responsive requirements.
- Dependencies.
- Whether CSS tokens are likely sufficient.
- Whether a presentation variant may be required.

Do not finalize detailed component props or all component state specifications yet.

These will be handled in the component catalog task.

## 8. Define theme-specific presentation strategy

Document when to use:

- CSS custom properties.
- Tailwind responsive utilities.
- CSS layout rules.
- Component presentation variants.

Prefer CSS tokens by default.

Presentation variants must:

- Reuse shared component contracts.
- Reuse shared business logic.
- Receive the same authoritative data.
- Preserve accessibility.
- Preserve user interaction state.
- Avoid unnecessary component remounting.
- Avoid duplicating API requests.

Identify likely presentation variants for:

- HeroBanner.
- ProductCard.
- ProductGallery.
- FilterPanel and FilterDrawer.
- Header search presentation.
- NotFoundContent.

Do not create React implementation files.

## 9. Define accessibility foundations

Specify:

- Semantic HTML.
- Heading hierarchy.
- Accessible names.
- Keyboard interaction.
- Focus-visible behavior.
- Focus management in dialogs and drawers.
- Text contrast requirements.
- Non-text contrast requirements.
- Minimum interactive areas.
- Color-independent status communication.
- Reduced-motion alternatives.
- Image alternative text.
- Responsive reflow requirements.

Use WCAG 2.2 AA as the target.

Do not claim verified compliance.

Distinguish project-specific 44px touch target requirements from minimum WCAG requirements.

Accessibility testing must be performed against the implemented application.

## 10. Define typography and asset strategy

Document:

- Theme-specific font families.
- Font fallback strategy.
- Font licensing verification.
- Theme-aware font loading.
- Prevention of layout shifts.
- Shared icon library strategy.
- Backend product image handling.
- Local decorative asset handling.
- Image fallback behavior.

Do not depend on temporary Google Stitch image URLs in production.

Do not invent confirmed font license or asset availability information.

## 11. Define future frontend file structure

Propose a structure compatible with the existing plan_frontend.md.

Include:

- Shared UI primitives.
- Shared layout components.
- Domain components.
- Theme token files.
- Theme initialization.
- Zustand theme store.
- Theme-aware presentation variants.
- Shared responsive utilities.
- Component showcase.

Do not create application code or directories during this task.

Avoid changing the approved project architecture without documenting the reason.

## 12. Define AI consumption rules

Document how future Claude Code skills and agents should consume the Design System.

Include:

- Required context files for UI implementation.
- How to select the correct theme guidance.
- How to identify reusable components.
- How to avoid hardcoded visual values.
- How to handle missing design tokens.
- How to resolve specification conflicts.
- How to perform visual self-review.
- How to report required design changes.

Define these rules as reusable documentation.

Do not create actual Claude Code skills or agents yet.

## 13. Define Design System governance

Document:

- Rules for introducing a new component.
- Rules for adding a design token.
- Rules for adding a presentation variant.
- Rules for modifying approved designs.
- Visual regression testing requirements.
- Accessibility review requirements.
- Human approval requirements.

Do not approve changes on behalf of the project owner.

## 14. Update project documentation

Update relevant current documentation:

- structure/plan_design.md
- structure/plan_frontend.md
- structure/progress.md
- structure/design/design-phase-summary.md

Record:

- Task 18 review findings and corrections.
- Actual human baseline approval status.
- Shared Design System specification completed.
- Theme-specific Design Tokens as the next task.
- Component catalog and states pending.
- Final design approval pending.

Preserve actual MCP verification status.

Do not claim that Design System components are implemented.

## 15. Constraints

- Documentation only.
- Do not modify application source code.
- Do not modify backend API contracts.
- Do not install dependencies.
- Do not generate new Stitch designs.
- Do not overwrite original Stitch exports.
- Do not finalize full theme token tables.
- Do not create agents or skills yet.
- Do not introduce unsupported business features.
- Do not fabricate human approval.
- Do not claim verified accessibility or responsive compliance.
- Preserve all historical prompts and results.
- Write documentation in English.

## 16. Save execution report

Write the complete report to:

structure/steps/result19.md

Include:

1. Task objective.
2. Actual human approval status.
3. Responsive specification corrections.
4. Shared Design System architecture.
5. Source-of-truth hierarchy.
6. Design Token architecture.
7. Multi-Theme Architecture.
8. Component inventory.
9. Presentation variant strategy.
10. Accessibility foundations.
11. Typography and asset strategy.
12. Proposed frontend structure.
13. AI consumption rules.
14. Created and modified files.
15. Architectural decisions and rationale.
16. Remaining risks and unresolved decisions.
17. Readiness for theme-specific Design Tokens.
18. Task completion status.

Stop after completing Shared Design System specification.

Do not proceed to full theme token definition yet.