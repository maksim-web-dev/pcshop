# Task 1.10 — Define Theme-Specific Design Tokens

Act as a senior Design System architect, frontend architect and accessibility engineer specializing in multi-theme React applications.

## 1. Read project context

Read:

- structure/project.md
- structure/plan.md
- structure/plan_frontend.md
- structure/plan_design.md
- structure/plan_frontend_testing.md
- structure/progress.md
- structure/steps/result19.md
- structure/design/design-system.md
- structure/design/design-phase-summary.md
- structure/design/visual-requirements.md
- structure/design/responsive-design.md
- structure/design/responsive-component-matrix.md
- All four page specifications.
- All three theme specifications.
- All nine normalized approved-design-guidance.md files.
- All three original Stitch DESIGN.md files.

Inspect the nine baseline screenshots and corresponding HTML files.

## 2. Verify actual human approval

Check whether the project owner has explicitly approved:

- HomePage V2 for all three themes.
- CatalogPage V1 for all three themes.
- ProductPage V1 for all three themes.
- Design decisions D1–D7.
- NotFoundPage and responsive design strategy.

Do not fabricate approval.

If approval is missing, stop before finalizing design tokens and record the blocker in result20.md.

Keep currency convention D8 unresolved.

Distinguish visual baseline approval from final pre-implementation approval.

## 3. Address Step 19 review findings

Validate and resolve the following issues in current documentation:

### Component inventory

- Count the actual unique components.
- Correct the reported component count.
- Do not count RelatedProducts twice.
- Distinguish reusable components, layout alternatives and theme-specific presentation variants.

### Presentation strategy

- SearchInput and SearchOverlay are separate components with different interaction models.
- FilterPanel and FilterDrawer are separate responsive presentation containers sharing filtering logic.
- Do not automatically require separate ProductCard JSX for Gaming.
- Prefer CSS tokens and CSS layout before introducing structural presentation variants.
- Decorative differences alone do not justify duplicated components.

### Source of truth

- Project functional specifications define product scope and required behavior.
- Verified backend contracts define available runtime data and supported API behavior.
- Human-approved design decisions define visual and UX requirements.
- Report conflicts between these authority domains.
- Do not silently remove functional requirements or invent API capabilities.

### Theme initialization

- Define early theme initialization before the first visible render.
- Do not claim that main.tsx initialization alone guarantees prevention of incorrect-theme flashing.
- Keep one authoritative persisted theme value.
- Handle invalid or missing localStorage values.
- Handle unavailable localStorage safely.

### Font loading

- Load fonts required by the actual active theme.
- Do not assume Professional is active on every startup.
- Treat inactive-theme font prefetching as an optional optimization.
- Provide a fallback strategy where requestIdleCallback is unsupported.
- Do not claim verified font licensing until checked.

### Responsive consistency

Verify that the previous responsive corrections are applied consistently across all current specifications.

### Implementation boundary

This task produces design specifications only.

Do not create frontend/src/themes CSS files.

Do not create or modify tailwind.config.ts.

Actual CSS and Tailwind implementation belongs to the Frontend Foundation phase after final design approval and AI development environment setup.

Preserve historical execution reports.

## 4. Create token documentation

Create:

structure/design/tokens/README.md

structure/design/tokens/primitives.md

structure/design/tokens/semantic-tokens.md

structure/design/tokens/premium.md

structure/design/tokens/gaming.md

structure/design/tokens/professional.md

structure/design/tokens/component-tokens.md

structure/design/tokens/contrast-validation.md

structure/design/tokens/tailwind-mapping.md

Define a canonical naming convention consistent with design-system.md.

Resolve inconsistent semantic token names across existing documentation.

## 5. Define primitive tokens

Include:

- Color palette values.
- Font families.
- Font weights.
- Font sizes.
- Line heights.
- Letter spacing.
- Spacing scale.
- Border widths.
- Border radii.
- Shadow values.
- Motion durations.
- Easing functions.
- Opacity values.
- Layering values where applicable.

Use primitive tokens as raw values.

Components must not directly depend on theme-specific raw colors.

Avoid unnecessary primitive tokens that have no practical usage.

## 6. Define semantic tokens

Create a shared semantic token inventory.

Include roles for:

### Surfaces

- Page background.
- Primary surface.
- Secondary surface.
- Elevated surface.
- Card surface.
- Input surface.
- Overlay.
- Footer surface.

### Text

- Primary text.
- Secondary text.
- Muted text.
- Inverse text.
- Link text.
- Disabled text.
- Footer text.
- Footer muted text.

### Actions

- Primary action background.
- Primary action foreground.
- Primary action hover.
- Primary action active.
- Secondary action.
- Disabled action.
- Selected state.

### Borders and focus

- Default border.
- Interactive border.
- Active border.
- Focus ring.
- Focus ring width.
- Focus ring offset.

### Semantic status colors

- Success foreground and background.
- Warning foreground and background.
- Error foreground and background.
- Information foreground and background.
- In-stock indicator.
- Out-of-stock indicator.

### Typography and layout

- Display font.
- Body font.
- Heading scale.
- Body text scale.
- Caption scale.
- Page max width.
- Responsive page gutter.
- Section spacing.
- Grid gap.
- Component spacing.

### Effects

- Card radius.
- Button radius.
- Badge radius.
- Input radius.
- Card shadow.
- Hover shadow.
- Dialog shadow.
- Motion duration.
- Motion easing.
- Reduced-motion behavior.

All required semantic tokens must have effective values in every theme.

Explicit inheritance is permitted when documented.

## 7. Define theme-specific token tables

For each theme, provide:

- Token name.
- Primitive reference or literal specification value.
- Resolved value.
- Intended usage.
- Source reference.
- Accessibility considerations.
- Reason for deviation from the original Stitch output, if applicable.

Use the established design baselines:

### Premium

- Warm neutral backgrounds.
- Graphite primary actions.
- Playfair Display headings.
- DM Sans body typography.
- Generous spacing.
- Restrained borders and shadows.

### Gaming

- Dark atmospheric backgrounds.
- Purple primary actions.
- Cyan accents.
- Rajdhani headings.
- Inter body typography.
- Controlled glow effects.
- Readable technical information.

### Professional

- Light neutral backgrounds.
- Blue primary actions.
- Graphite text.
- Inter typography.
- Balanced commercial density.
- Clear interactive elements.

Preserve theme identity while correcting inaccessible color combinations.

Do not copy inaccessible values merely because they occur in generated artifacts.

## 8. Validate color contrast

Calculate contrast ratios using the WCAG relative luminance formula.

Use deterministic calculations rather than approximate visual judgment.

Validate at least:

- Primary text on page backgrounds.
- Secondary and muted text on all relevant surfaces.
- Link text.
- Primary action text in default, hover and active states.
- Secondary action text.
- Success, warning, error and information text.
- Availability indicators.
- Footer text and footer muted text.
- Relevant interactive component boundaries.
- Focus indicator colors against adjacent surfaces.

Use:

- 4.5:1 for normal text.
- 3:1 for qualifying large text.
- 3:1 for applicable non-text contrast requirements.

Do not incorrectly treat normal 14px or 14px bold text as large text.

Document applicable exceptions separately.

For gradients, transparency, image backgrounds and overlays, evaluate actual composited colors where possible or mark validation as requiring implementation-stage testing.

Correct failing token combinations while preserving the intended visual direction.

Record:

- Theme.
- Foreground token and value.
- Background token and value.
- Calculated contrast ratio.
- Required threshold.
- Pass or fail.
- Proposed correction.
- Corrected contrast ratio.

Include a reproducible calculation method.

Token-level contrast checks do not establish full WCAG compliance.

## 9. Define responsive token behavior

Specify effective values for:

- Mobile.
- Tablet.
- Desktop.

Include:

- Page gutters.
- Container sizing.
- Heading sizes.
- Section spacing.
- Grid gaps.
- Header height.
- Filter sidebar width.
- Relevant component dimensions.

Preserve the existing CSS breakpoint strategy.

Keep screenshot validation widths separate.

Ensure grid columns remain context-dependent, not globally determined by theme.

## 10. Define component-specific tokens

Introduce component tokens only where shared semantic tokens are insufficient.

Consider:

- Header height.
- HeroBanner dimensions.
- ProductCard image aspect ratio.
- FilterPanel width.
- ProductGallery aspect ratio.
- Skeleton presentation.
- Dialog and Drawer dimensions.

Document the rationale for every component-specific token.

Do not encode business logic into visual tokens.

## 11. Define TailwindCSS mapping

Create a documentation-only mapping between semantic tokens and TailwindCSS utilities.

Include illustrative examples for:

- Background.
- Text color.
- Border.
- Font family.
- Font size.
- Spacing.
- Border radius.
- Box shadow.
- Focus ring.
- Motion duration.

Inspect the existing project specification for the intended TailwindCSS major version.

Do not mix TailwindCSS v3 and v4 configuration conventions.

If the version is unresolved, document that decision as pending rather than introducing an incompatible implementation.

Do not create actual configuration files.

## 12. Define icon and typography strategy

Recommend one consistent icon library for React.

Evaluate:

- Visual consistency.
- Accessibility.
- Tree shaking.
- Licensing.
- TypeScript support.
- Dependency size.

Consider Lucide React as the initial candidate.

Do not install dependencies.

Document proposed font loading and fallback strategies.

Verify licensing where actual sources are available.

Mark unverified information explicitly.

## 13. Validate token completeness

Check:

- Every required semantic token resolves in all three themes.
- Token names are unique.
- No undefined primitive references.
- No circular token references.
- Valid color values.
- Consistent units.
- Consistent state tokens.
- Explicit inheritance.
- Consistent responsive behavior.
- Complete relevant contrast validation.

Document a reproducible validation process.

## 14. Update project documentation

Update relevant current specifications:

- structure/design/design-system.md
- structure/design/design-phase-summary.md
- structure/plan_design.md
- structure/plan_frontend.md
- structure/progress.md

Record:

- Step 19 corrections.
- Actual human approval status.
- Theme-specific Design Tokens specification status.
- Component catalog as the next task.
- Component states and final design approval as pending.

Preserve actual Playwright MCP verification status.

## 15. Constraints

- Documentation only.
- Do not implement frontend source code.
- Do not create CSS implementation files.
- Do not modify Tailwind configuration.
- Do not modify backend code or API contracts.
- Do not install dependencies.
- Do not create agents or skills yet.
- Do not generate new Stitch designs.
- Do not overwrite original Stitch artifacts.
- Do not overwrite historical prompts or reports.
- Do not fabricate human approval.
- Do not fabricate accessibility results.
- Write documentation in English.

## 16. Save execution report

Write the complete execution report to:

structure/steps/result20.md

Include:

1. Task objective.
2. Actual human approval status.
3. Step 19 corrections.
4. Primitive token architecture.
5. Semantic token inventory.
6. Theme-specific token decisions.
7. Component-specific tokens.
8. Actual contrast calculations.
9. Accessibility corrections.
10. Responsive token behavior.
11. TailwindCSS mapping.
12. Icon and typography strategy.
13. Token completeness validation.
14. Created and modified files.
15. Remaining risks and unresolved decisions.
16. Readiness for component catalog creation.
17. Task completion status.

Stop after completing this task.

Do not proceed to component catalog implementation.