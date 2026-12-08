# Step 38 — Form Control Primitives: Input, Radio, Select

## 1. Objective

Continue Phase 4 — Component Implementation.

Implement three reusable UI primitives:

1. Input.
2. Radio.
3. Select.

Also address the targeted Step 37 review findings described below.

Preserve the existing CSS-first, three-theme architecture.

Expected registry after completion:

- Total components: 43.
- Implemented: 7.
- Planned: 36.

## 2. Context loading

Load only the relevant specifications and implementation files:

- CLAUDE.md.
- structure/design/design-system.md.
- structure/design/components/ui-primitives.md — Input, Radio, Select and relevant Step 37 sections.
- structure/design/components/component-states.md.
- structure/design/components/component-variants.md.
- structure/design/components/component-dependencies.md.
- structure/design/components/component-showcase.md.
- Relevant semantic tokens and theme CSS.
- Existing UI primitives.
- Existing showcase infrastructure.
- Existing testing configuration.
- result37.md.

Do not load unrelated page designs or all Stitch exports.

The approved component specifications are authoritative.

## 3. Required AI orchestration

Step 37 was implemented entirely in the main session without actual subagent delegation.

For Step 38, exercise the configured AI development environment through real tool invocations.

Apply the project skills:

- design-system.
- react-component.
- visual-review.

Use the installed frontend-design plugin where appropriate.

Delegate actual tasks to the configured subagents:

### design-system-architect

Before implementation:

- Verify component contracts.
- Identify required semantic tokens.
- Review the nested theme isolation problem.
- Propose the minimum necessary correction.

### frontend-developer

- Implement Step 37 corrections.
- Implement Input, Radio and Select.
- Integrate showcase fixtures.

### qa-engineer

- Design and implement test scenarios.
- Verify accessibility, controlled behavior and native keyboard interaction.
- Execute regression tests.

### code-reviewer

- Review actual implementation independently of the implementation agent.
- Inspect architecture, HTML semantics, accessibility and theme isolation.

### visual-reviewer

- Verify actual browser rendering across the three themes.
- Inspect screenshots and computed styles.
- Report visual and responsive issues.

Use actual configured agent tools, not role simulation within the main session.

Use foreground delegation when direct tool access is required.

If delegation or MCP access fails, report the actual failure and apply the documented fallback workflow.

Record:

- Agent invoked.
- Assigned task.
- Skills used.
- Agent findings.
- Files changed.
- Corrections performed.
- Verification evidence.

Do not fabricate invocations.

Maximum two correction iterations.

## 4. Targeted Step 37 corrections

### 4.1 Nested theme isolation

The current selector:

```css
[data-theme="gaming"] .btn-primary
```

can match primary buttons inside nested Professional and Premium theme scopes when the global theme is Gaming.

Correct this architecture.

Prefer inherited CSS custom properties defined or explicitly reset in every theme scope.

Requirements:

- Gaming primary retains its approved gradient.
- Professional and Premium primary buttons remain solid.
- Nested theme scopes override ancestor themes correctly.
- Hover, active, disabled and loading states remain correct.
- Secondary and ghost variants never receive the primary gradient.
- No JavaScript theme branching.
- No approved color changes.
- No duplicate component implementations.

If introducing a component-level presentation token, document its scope and update relevant token validation.

Do not introduce an independent token registry.

Test the complete combination of three global themes and three nested theme scopes.

### 4.2 Button

- Preserve the approved border radius in disabled and loading states.
- Guarantee a minimum bounding box of 44×44px, including short labels.
- Preserve the accessible name during loading.
- Provide a meaningful accessible loading announcement without duplicate announcements.
- Preserve disabled and loading click suppression.
- Preserve native form submission and reset suppression.

Add regression tests.

### 4.3 Spinner

Correct the invalid div-inside-span HTML structure of the inline variant.

Use valid phrasing content for inline usage.

Preserve:

- All sizes.
- Overlay variant.
- Accessible status announcement.
- Decorative usage.
- Reduced-motion behavior.

### 4.4 IconButton

Review the missing explicit active-state styling against the approved specification.

Use approved action tokens.

Do not invent unsupported visual values.

### 4.5 Typography utility collision

Resolve the known Tailwind font-body utility collision between fontFamily and fontWeight, if possible with a small backward-compatible correction.

Inspect existing usages before changing utility names.

If a wider refactoring is required, record it as technical debt instead.

### 4.6 Documentation consistency

Update current documentation:

- Source-of-truth decisions now include D1–D8.
- Current E2E test count.
- Phase 3 and Phase 4 directories in repository navigation.

Record corrections in result38.md.

Do not rewrite historical result37.md.

## 5. Implement Input

Follow the approved InputProps contract:

```typescript
interface InputProps {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    type?: 'text' | 'search' | 'email' | 'number';
    placeholder?: string;
    helperText?: string;
    error?: string;
    disabled?: boolean;
    required?: boolean;
    maxLength?: number;
    leadingIcon?: ReactNode;
    trailingIcon?: ReactNode;
    'aria-describedby'?: string;
}
```

### Behavior

- Fully controlled input.
- Parent owns the value.
- onChange receives the string value.
- No internal debouncing.
- No search requests.
- No application state dependencies.
- Preserve native input behavior.
- Do not coerce number input values into numbers.

### Styling

Use approved semantic tokens:

- color-bg-input.
- color-border-interactive.
- color-border-active.
- color-focus-ring.
- color-status-error-fg.
- color-action-disabled-bg.
- color-action-disabled-fg.
- radius-input.
- Body typography tokens.

Default and hover borders must use color-border-interactive.

Never use the decorative color-border-default token for interactive input boundaries.

Verify default, hover, focus, error and disabled states.

Use the existing approved token for error presentation. If no appropriate error-border token exists, report the specification gap instead of inventing a color.

### Accessibility

- Native input element.
- Explicit label association using htmlFor and id.
- aria-invalid when an error exists.
- Helper and error text associated using aria-describedby.
- Merge caller-provided aria-describedby IDs with generated IDs.
- Ensure generated ID references resolve to actual elements.
- Announce errors using an appropriate live region.
- Use native disabled and required attributes.
- Decorative icons must not affect the accessible name.
- Minimum 44px interactive height.
- Visible keyboard focus.

Do not suppress or hide Input based on theme or viewport.

The future Gaming desktop Header/SearchOverlay behavior belongs to the shell layer, not this primitive.

## 6. Implement Radio

Follow the approved RadioProps contract:

```typescript
interface RadioProps {
    id: string;
    name: string;
    value: string;
    label: string;
    checked: boolean;
    onChange: (value: string) => void;
    disabled?: boolean;
}
```

### Behavior

- Native input type="radio".
- Fully controlled checked state.
- Parent owns selection.
- onChange receives the raw string value.
- No internal group state.
- No filter or API logic.
- Radios with the same name support native group behavior.
- Disabled radios cannot change the selection.

### Styling

- Selected indicator uses approved primary action token.
- Unselected indicator uses color-border-interactive.
- Visible focus ring.
- Correct selected, unselected, focused and disabled states.
- At least 44px interactive label target.
- Theme-specific appearance through CSS tokens only.

If custom indicator styling is necessary, preserve native input accessibility and keyboard interaction.

### Accessibility

- Associated label.
- Native radio semantics.
- Accessible group label.
- Showcase groups use an appropriately labelled radiogroup or native fieldset/legend.
- Arrow keys change selection according to native browser behavior.
- Tab navigation remains correct.
- Disabled options are skipped as appropriate.

Do not add RadioGroup as a new independent component in the authoritative 43-component catalog.

Group composition may be implemented locally where required.

## 7. Implement Select

Follow the approved SelectProps contract:

```typescript
interface SelectProps {
    id: string;
    label: string;
    value: string;
    options: Array<{
        value: string;
        label: string;
        disabled?: boolean;
    }>;
    onChange: (value: string) => void;
    disabled?: boolean;
    helperText?: string;
    error?: string;
    'aria-label'?: string;
}
```

### Behavior

- Use native select and option elements.
- Fully controlled value.
- onChange returns the selected raw string.
- Preserve option order.
- Support disabled individual options.
- Support disabled select.
- Do not silently change invalid or unavailable parent-controlled values.
- Do not introduce a custom dropdown.
- Do not implement sorting or filtering logic.

### Styling

Reuse the approved Input token architecture for:

- Background.
- Interactive border.
- Focus border.
- Error state.
- Disabled state.
- Radius.
- Typography.

Maintain a minimum 44px interactive height.

Do not rely on styling the browser-native expanded options popup identically across operating systems.

Document native rendering limitations.

### Accessibility

- Explicit label association.
- Native select semantics.
- Preserve native keyboard behavior.
- Associate helper and error descriptions.
- aria-invalid for errors.
- Native disabled behavior.
- Visible focus ring.

## 8. Architecture constraints

All components belong to frontend/src/components/ui/.

Requirements:

- Strict TypeScript.
- Explicit props contracts.
- No any.
- No backend imports.
- No Zustand.
- No TanStack Query.
- No routing.
- No duplicated per-theme components.
- No hardcoded theme colors.
- No unapproved dependencies.

Reuse small shared presentation or accessibility helpers only where meaningful.

Avoid building a general form framework.

Preserve D8 currency decision. Do not implement ProductPrice or currency formatting in this step.

## 9. Component Showcase

Update the existing registry and UI barrel exports.

Canonical routes:

- /showcase/primitives/input
- /showcase/primitives/radio
- /showcase/primitives/select

Create isolated, interactive fixtures.

### Input scenarios

- Default.
- Controlled value.
- Placeholder.
- Search input.
- Email input.
- Number input.
- Helper text.
- Error.
- Helper and error descriptions.
- Required.
- Disabled.
- Maximum length.
- Leading and trailing decorative icons.

### Radio scenarios

- Single selected option.
- Unselected option.
- Disabled option.
- Disabled selected option.
- Controlled group.
- Keyboard navigation.

Use realistic raw values such as "16", "32" and "64", with labels such as "16 GB", "32 GB" and "64 GB".

### Select scenarios

- Default.
- Controlled selection.
- Disabled option.
- Disabled control.
- Helper text.
- Error.
- Long option label.
- Native keyboard navigation.

Support both global theme mode and three-theme comparison mode.

Prevent duplicated element IDs across comparison scopes.

Use unique radio group names for each independent comparison scope.

Ensure selecting a radio in one theme preview does not deselect a radio in another independent preview.

Do not change the global theme when interacting with a nested theme preview.

Preserve existing ThemeSwitcher, Spinner, Button and IconButton fixtures.

## 10. Automated testing

Add Vitest and React Testing Library tests.

Cover:

- Props and defaults.
- Controlled values and event callbacks.
- Native input types.
- Label association.
- Helper and error descriptions.
- Multiple aria-describedby references.
- Required and disabled behavior.
- Radio grouping.
- Disabled radio interaction.
- Select options.
- Disabled options.
- Accessible names.
- Showcase registry consistency.

Add targeted Playwright E2E tests for:

- Actual computed colors and interactive borders.
- Focus visibility across all themes.
- Input typing.
- Native radio arrow-key navigation.
- Native select keyboard navigation.
- Disabled controls.
- Minimum interactive dimensions.
- Nested theme isolation.
- Independent radio group behavior across comparison scopes.
- Direct navigation and browser reload.
- Step 37 regression findings.

Use real browser viewport dimensions for responsive checks.

Do not rely only on JSDOM to verify visual or native browser behavior.

## 11. Visual review

Use Playwright MCP and the visual-review workflow.

Verify the three new components in:

- Professional.
- Premium.
- Gaming.

At:

- 1440×900.
- 768×1024.
- 390×844.

Inspect:

- Interactive borders.
- Selected indicators.
- Background colors.
- Typography.
- Spacing.
- Label readability.
- Error states.
- Disabled states.
- Focus rings.
- Contrast.
- Touch targets.
- Long labels and narrow layouts.

Save representative screenshots in:

structure/steps/phase04-component-implementation/artifacts/step38/

Include a screenshot inventory matching the actual files.

Use the documented fallback if MCP is unavailable.

Evaluate applicable TD-03 browser-dependent checks using actual evidence.

Do not close checks requiring future components.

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

Verify development-only showcase code remains excluded from production builds.

Report exact test counts, exit codes and unresolved warnings.

Do not weaken previous tests.

## 13. Deliverables

Create:

structure/steps/phase04-component-implementation/result38.md

Include:

1. Executive summary.
2. Actual agent and skill invocations.
3. Step 37 findings and corrections.
4. Component contracts.
5. Implementation details.
6. Token mapping.
7. Accessibility decisions.
8. Showcase routes and fixtures.
9. Unit and E2E test results.
10. Visual review findings.
11. Screenshot inventory.
12. Code review findings.
13. Remaining technical debt.
14. Changed files.
15. Acceptance criteria checklist.
16. Readiness for Step 39.

Update CLAUDE.md, structure/progress.md and relevant technical debt documentation.

Ensure the report is complete and not truncated.

## 14. Scope restrictions

Do not implement Badge, Card or Skeleton.

Do not implement FilterSection, SearchInput or SortSelect.

Do not implement complete pages.

Do not change backend business logic or database schema.

Do not delete Docker volumes.

Do not install unapproved dependencies.

Do not perform major dependency upgrades.

Do not rewrite historical reports.

Do not modify original Stitch artifacts.

Do not create Git commits.

Do not start Step 39 automatically.

Stop after implementation, validation and reporting.