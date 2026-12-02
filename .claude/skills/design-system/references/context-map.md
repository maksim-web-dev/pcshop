# Design System Skill — Context Selection Map

Load only files relevant to the current task. This matrix maps task types to authoritative files.

---

## Single Component Analysis

**Goal:** Understand visual requirements for one component in one theme.

Load:
1. Component spec file (from `structure/design/components/` catalog)
2. `structure/design/tokens/semantic-tokens.md` (token definitions)
3. Relevant theme file: `premium.md`, `gaming.md`, or `professional.md`

Do NOT load: all catalog files, all theme files, all page specs.

---

## Theme-Specific Token Selection

**Goal:** Identify which tokens apply in a given theme.

Load:
1. `structure/design/tokens/semantic-tokens.md` (baseline)
2. The specific theme file (`premium.md`, `gaming.md`, or `professional.md`)
3. `structure/design/tokens/primitives.md` only if resolving primitive aliases

---

## Cross-Theme Component Analysis

**Goal:** Compare component behavior and tokens across all three themes.

Load:
1. Component spec file
2. `structure/design/tokens/semantic-tokens.md`
3. All three theme files: `premium.md`, `gaming.md`, `professional.md`

---

## Design Token Changes

**Goal:** Add, rename, or update a semantic or theme token.

Load:
1. `structure/design/tokens/semantic-tokens.md`
2. All three theme files (to check coverage and override impact)
3. `structure/design/tokens/component-tokens.md` if component tokens are affected
4. `structure/design/tokens/validation/pairs.json` to check affected contrast pairs

---

## Responsive Design Questions

**Goal:** Understand layout behavior at different viewports.

Load:
1. `structure/design/responsive-design.md`
2. Component spec file
3. Relevant page spec (`structure/design/pages/{page}.md`) if page-level behavior needed

---

## Page-Level Design Compliance

**Goal:** Verify component arrangement and token usage for a full page.

Load:
1. `structure/design/pages/{page}.md` (page spec)
2. `structure/design/stitch/{page}/{theme}/approved-design-guidance.md` (visual baseline)
3. `structure/design/design-system.md` (architecture rules)
4. `structure/design/tokens/semantic-tokens.md`
5. Relevant theme token file

Load all three `approved-design-guidance.md` files only for cross-theme page comparison.

---

## Accessibility Requirements

**Goal:** Determine accessibility constraints for a component or interaction.

Load:
1. Component spec file (accessibility section)
2. `structure/design/components/component-states.md`
3. `structure/design/design-system.md` (accessibility rules section)

For contrast requirements also load the relevant section of `semantic-tokens.md` and run the contrast validator.

---

## Design Specification Conflicts

**Goal:** Identify and report conflicts between specs.

Load:
1. All relevant specs (component, page, token) for the conflicting area
2. `structure/design/design-baseline.md` (authoritative artifact index)

Report conflicts explicitly. Do not silently resolve them.

---

## Component Token Questions

Load:
- `structure/design/tokens/component-tokens.md` (Canonical Defaults section first)

The `:root {}` block defines default values. Per-section `[data-theme]` entries document theme-specific overrides.

---

## Anti-Patterns

| Anti-pattern | Impact |
|-------------|--------|
| Loading all 9 `approved-design-guidance` files for a single component | Context window saturation |
| Loading all 5 catalog files for a single component task | Irrelevant content displaces needed context |
| Loading all theme files for a single-theme task | Confusion about which values apply |
| Loading `primitives.md` for tasks that only need semantic token names | Unnecessary depth |