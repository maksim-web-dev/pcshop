# Task 1.11 — Component Catalog, States, Variants and Token Corrections

Act as a senior Design System architect, React frontend architect and accessibility engineer.

## 1. Read project context

Read:

- structure/project.md
- structure/plan.md
- structure/plan_frontend.md
- structure/plan_design.md
- structure/plan_ai_workflow.md
- structure/plan_frontend_testing.md
- structure/progress.md
- structure/steps/phase01-specification-ai-design/result19.md
- structure/steps/phase01-specification-ai-design/result20.md
- structure/steps/phase01-specification-ai-design/prompt20_human_approval.md
- structure/design/design-system.md
- structure/design/design-phase-summary.md
- structure/design/responsive-design.md
- structure/design/responsive-component-matrix.md
- All four page specifications.
- All three theme specifications.
- All files under structure/design/tokens/.
- All nine normalized page design guidance files.

Inspect the selected desktop design artifacts where relevant.

## 2. Adopt the new steps directory structure

The project owner has reorganized execution records by phase:

- structure/steps/phase01-specification-ai-design/
- structure/steps/phase02-ai_development_environment/

Preserve the actual directory names and global prompt numbering.

Create:

structure/steps/README.md

Document:

- Purpose of phase directories.
- Global sequential prompt numbering.
- Prompt and result file pairing.
- Manual execution records.
- Human approval records.
- Preservation of historical execution records.
- Rules for future phase directories.

Find and correct obsolete steps paths in active project documentation.

Specifically inspect:

- structure/ai/mcp/playwright.md
- structure/design/stitch/catalog/README.md
- structure/design/stitch/catalog/review-v1.md

Search for other obsolete references.

Preserve historical prompt and result files unchanged.

Do not move additional files or rename directories without approval.

Save all new Phase 1 execution records in the phase01-specification-ai-design directory.

## 3. Correct Design Token contrast calculations

Previous token validation contains incorrect and approximate contrast ratios.

Recalculate all documented solid-color pairs programmatically using the WCAG relative luminance formula.

Do not rely on LLM-generated arithmetic.

Use a deterministic local Python or JavaScript validation script.

Validate foreground/background combinations using resolved token values, not comments containing approximate values.

Record ratios to at least two decimal places.

Evaluate pass/fail using unrounded values.

Include the following independently identified discrepancies:

- #707090 on #0A0A0F: approximately 4.15:1.
- #6B7280 on #111827: approximately 3.67:1.
- #22D3EE on #0A0A0F: approximately 10.93:1.
- #F0F0FF on #16161E: approximately 15.94:1.
- #F0F0FF on #8B5CF6: approximately 3.75:1.
- #6B7280 on #F3F4F6: approximately 4.39:1.

Proposed corrections:

### Gaming

- Use #8989A5 for readable muted text.
- Validate this value on all relevant Gaming surfaces.
- Correct footer muted text where necessary.
- Use #7C3AED as the primary CTA gradient light end instead of #8B5CF6.
- Preserve the dark gradient end.
- Define distinct accessible default, hover and active states.
- Do not require a 20px minimum CTA font size solely to compensate for insufficient color contrast.
- Preserve the existing Gaming visual identity.

### Professional

- Use #9CA3AF for footer muted text on the dark footer.
- Use #4B5563 for readable muted text across light surfaces.
- Validate all affected combinations.

### Premium

- Use #5C5C5C or another verified accessible neutral color for readable muted text.
- Keep low-contrast decorative colors separate from readable text tokens.

Treat these corrections as proposed design decisions pending final approval.

Validate actual values before adopting them.

For interactive borders, ensure that the information required to identify an interactive control satisfies applicable non-text contrast requirements.

Do not claim that a low-contrast card border is automatically corrected by adding a shadow.

Distinguish decorative boundaries from necessary interactive boundaries.

## 4. Create reproducible token validation

Create:

structure/design/tokens/validation/validate_contrast.py

Use Python standard library only.

The script must:

- Calculate relative luminance.
- Calculate contrast ratios.
- Validate documented foreground/background pairs.
- Apply appropriate thresholds.
- Report exact calculated values.
- Report pass, fail and implementation-stage verification required.
- Return a non-zero exit status for unresolved mandatory solid-color failures.
- Produce deterministic output.

Create a machine-readable input file containing the actual validation pairs.

Save the execution output in the same validation directory.

Document the execution command and input format.

Do not mark gradient, transparency, focus visibility or shadow-based combinations as verified if they require browser rendering.

Update contrast-validation.md and the affected token specifications.

Do not overwrite historical result20.md.

## 5. Validate token completeness

Inspect actual token declarations.

Verify:

- Unique semantic token names.
- All primitive references resolve.
- No circular references.
- Complete effective values for all three themes.
- Explicit inheritance.
- Consistent token types and units.
- Required action state tokens.
- Gradient token naming and theme-specific behavior.
- Consistency between semantic-tokens.md and theme files.

Calculate the exact semantic token count instead of using an approximate count.

Record unresolved inconsistencies.

Do not claim successful validation without executing the relevant checks.

## 6. Create component catalog

Create:

structure/design/components/README.md

structure/design/components/ui-primitives.md

structure/design/components/application-shell.md

structure/design/components/product-and-catalog.md

structure/design/components/page-sections.md

Use the existing 43-component inventory from design-system.md.

### UI primitives

1. Button
2. IconButton
3. Input
4. Radio
5. Select
6. Badge
7. Card
8. Skeleton
9. Spinner
10. Dialog
11. Drawer

### Application shell

12. Header
13. Navigation
14. NavigationDrawer
15. Footer
16. SearchInput
17. SearchOverlay
18. ThemeSwitcher
19. CartBadge
20. Breadcrumbs

### Product and catalog components

21. ProductCard
22. ProductGrid
23. ProductPrice
24. AvailabilityIndicator
25. FilterPanel
26. FilterDrawer
27. FilterSection
28. FilterChip
29. SortSelect
30. ResultsCount
31. Pagination
32. ProductGallery
33. QuantitySelector
34. SpecificationTable
35. ProductDescription
36. RelatedProducts

### Page sections

37. HeroBanner
38. CategoryGrid
39. FeaturedProducts
40. PurchaseSection
41. EmptyState
42. ErrorState
43. NotFoundContent

Do not introduce additional business features.

If additional components are necessary, document them as proposed additions requiring approval.

## 7. Define component specification format

For every component include:

1. Component identifier.
2. Responsibility.
3. Usage locations.
4. Proposed TypeScript props contract.
5. Input data ownership.
6. Events and callbacks.
7. Shared behavior.
8. Applicable visual variants.
9. Applicable interaction states.
10. Required semantic tokens.
11. Required component tokens.
12. Theme-specific presentation rules.
13. Responsive behavior.
14. Accessibility requirements.
15. State ownership and preservation.
16. Dependencies.
17. Implementation constraints.
18. Test scenarios.
19. Acceptance criteria.
20. Relevant design artifact references.

Use concise specification tables where appropriate.

TypeScript examples are documentation only.

Do not create React source files.

## 8. Define component states

Create:

structure/design/components/component-states.md

Define applicable states for each component.

Consider:

- Default.
- Hover.
- Focus-visible.
- Active or pressed.
- Selected.
- Disabled.
- Loading.
- Empty.
- Error.
- Success.
- In stock.
- Out of stock.
- Missing image.
- Missing description.
- Inactive product.
- Open and closed.
- Expanded and collapsed.

Do not require irrelevant states for every component.

Distinguish:

- Visual interaction states.
- Application states.
- Server request states.
- Business domain states.

Define transition rules and accessibility announcements where appropriate.

## 9. Define component variants

Create:

structure/design/components/component-variants.md

Distinguish:

- Visual variants.
- Size variants.
- Responsive layouts.
- Theme-specific presentation variants.
- Business domain states.

Prefer CSS tokens and layout rules before separate JSX implementations.

Do not create theme-specific components unnecessarily.

In particular:

- Button should use shared contracts and theme tokens.
- ProductCard should evaluate CSS-only presentation before structural variants.
- HeroBanner may require presentation variants.
- SearchInput and SearchOverlay are distinct interaction components.
- FilterPanel and FilterDrawer share filter state and behavior.
- ProductGrid layout depends on theme, viewport and page context.
- RelatedProducts reuses ProductCard and ProductGrid.

Define how component variants preserve shared state.

## 10. Define component dependencies

Create:

structure/design/components/component-dependencies.md

Document the component dependency hierarchy.

Separate:

- UI primitives.
- Shared layout components.
- Domain components.
- Page sections.
- Pages.
- API services.
- State stores.

Identify recommended implementation order.

Prevent circular component dependencies.

Keep API calls in the appropriate service or query layer.

Do not make purely presentational components responsible for API requests.

## 11. Define component showcase requirements

Create:

structure/design/components/component-showcase.md

Specify a future internal development-only component showcase.

Include:

- Theme switching.
- Responsive viewport validation.
- Component variants.
- Component interaction states.
- Mock data.
- Accessibility examples.
- Visual regression testing targets.
- Isolation from production navigation.

Do not install Storybook or another showcase library.

Record the implementation technology as a later decision.

Do not create actual showcase code.

## 12. Define future AI implementation workflow

Document how future AI skills and subagents should use the component catalog.

Include:

- Find the existing component specification.
- Read required design tokens.
- Check relevant page specifications.
- Identify reusable dependencies.
- Implement the smallest required component.
- Validate all applicable themes.
- Validate applicable interaction states.
- Validate responsive behavior.
- Execute relevant tests.
- Report deviations from the specification.

Do not create actual skills or agents yet.

This documentation will become context for the Custom Design System Skill and Custom React Component Skill in Phase 2.

## 13. Update project documentation

Update relevant current documents:

- structure/design/design-system.md
- structure/design/design-phase-summary.md
- structure/design/tokens/README.md
- structure/plan_design.md
- structure/plan_frontend.md
- structure/plan_frontend_testing.md
- structure/progress.md

Record:

- Step 20 review findings.
- Actual corrected contrast calculations.
- Component catalog status.
- Component states and variants status.
- New phase-based steps directory convention.
- Visual baseline approval already received.
- Final pre-implementation approval pending.
- Currency convention D8 unresolved.
- TailwindCSS major version decision pending.
- Actual Playwright MCP verification status.

Identify all remaining blockers before final design approval.

## 14. Constraints

- Design documentation and validation scripts only.
- Do not implement application source code.
- Do not create production CSS files.
- Do not modify backend code or API contracts.
- Do not install dependencies.
- Do not generate new Stitch mockups.
- Do not create AI agents or skills yet.
- Do not overwrite original Stitch artifacts.
- Do not rewrite historical execution records.
- Do not fabricate human approval.
- Do not claim verified full WCAG compliance.
- Write documentation in English.

## 15. Save execution report

Write the complete report to:

structure/steps/phase01-specification-ai-design/result21.md

Include:

1. Task objective.
2. Phase directory organization.
3. Corrected documentation paths.
4. Step 20 review findings.
5. Executed contrast validation results.
6. Token corrections.
7. Exact token inventory and validation results.
8. Component catalog coverage.
9. Component states.
10. Component variants.
11. Component dependency hierarchy.
12. Recommended implementation order.
13. Component showcase specification.
14. Created and modified files.
15. Remaining architectural decisions.
16. Remaining risks and blockers.
17. Readiness for final design approval.
18. Task completion status.

Stop after completing this task.

Do not start frontend implementation or Phase 2.