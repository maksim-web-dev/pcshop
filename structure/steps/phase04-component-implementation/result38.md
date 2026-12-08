# Step 38 — Form Control Primitives: Input, Radio, Select

**Date:** 2026-12-08  
**Phase:** 4 — Component Implementation  
**Status:** Complete

---

## 1. Executive Summary

Step 38 implemented three controlled form UI primitives (Input, Radio, Select) and applied all targeted Step 37 corrections. The critical nested theme isolation bug was resolved by replacing the ancestor-selector CSS guardian with a CSS custom property inheritance model. Five sub-agents were invoked: design-system-architect (contract verification), frontend-developer (implementation), qa-engineer (E2E tests), code-reviewer (independent review), and visual-reviewer (browser screenshots). After two rounds of correction, all acceptance criteria were met.

Final validation: **339/339 unit + 126/126 E2E pass. TypeScript exit 0. Lint 0 errors. Build exit 0 (no showcase chunks). All 5 Python validators pass.**

Registry: **7/43 components implemented** (ThemeSwitcher, Spinner, Button, IconButton, Input, Radio, Select).

---

## 2. Agent and Skill Invocations

| Agent | Task | Outcome |
|-------|------|---------|
| design-system-architect | Verify component contracts; identify required tokens; review nested theme isolation problem | Confirmed contracts match spec; identified `--btn-primary-gradient` as correct fix pattern; documented missing `--color-status-error-border` and `--color-action-secondary-active` tokens |
| frontend-developer | Implement all Step 38 changes (Step 37 corrections + Input + Radio + Select + showcase + tests) | Implemented; 339/339 unit pass |
| qa-engineer | Add E2E tests for Input/Radio/Select to `primitives.spec.ts` | 55/55 primitives tests pass; 126/126 total E2E pass |
| code-reviewer | Independent review of all ui/ components | 4 blocking + 4 minor findings; all blocking corrected in main session |
| visual-reviewer | Browser screenshots across 3 components × 3 themes × 3 viewports | APPROVED WITH MINOR DEVIATIONS; 36 screenshots saved |

---

## 3. Step 37 Findings and Corrections

### 4.1 — Nested Theme Isolation (RESOLVED)

**Problem:** `[data-theme="gaming"] .btn-primary` selector matches primary buttons inside nested `[data-theme="professional"]` and `[data-theme="premium"]` scopes (used by the three-theme comparison showcase).

**Fix:** Replaced ancestor-selector approach with CSS custom property inheritance in `component-tokens.css`:

```css
:root,
[data-theme="professional"],
[data-theme="premium"] {
  --btn-primary-gradient: none;
}
[data-theme="gaming"] {
  --btn-primary-gradient: linear-gradient(135deg,
    var(--color-action-primary-bg),
    var(--color-action-primary-bg-end));
}
.btn-primary {
  background-image: var(--btn-primary-gradient);
}
.btn-primary:not([aria-disabled="true"]):hover,
.btn-primary:not([aria-disabled="true"]):focus-visible,
.btn-primary:not([aria-disabled="true"]):active {
  background-image: none;
}
.btn-primary[aria-disabled="true"] {
  background-image: none;
}
```

Professional/Premium scopes reset the property to `none`, so nested buttons inherit the correct value regardless of the global theme.

**D9 Decision:** No `--color-status-error-border` token exists. `--color-status-error-fg` is used as the error border token for Input and Select. This reuses an approved color (red in professional/premium, soft red in gaming) without introducing a new token.

### 4.2 — Button (RESOLVED)

- `rounded-button` added to `DISABLED_CLASSES` — border radius preserved in disabled/loading state.
- Min bounding box: `min-h-[44px] min-w-[44px]` on sm/md; `min-h-[48px]` on lg. Verified in E2E.
- Accessible name preserved during loading — `children` span always rendered.
- Click suppression: `handleClick` and `handleKeyDown` check `isInactive`.
- JSDoc comment corrected to describe CSS custom property architecture (not ancestor selector).

### 4.3 — Spinner (RESOLVED)

`spinnerEl` changed from `<div>` to `<span>` — valid phrasing content inside the inline `<span>` container. Overlay variant uses `<div>` as outer wrapper which is correct (never nested inside phrasing content).

### 4.4 — IconButton (RESOLVED)

Active state added to `VARIANT_CLASSES`:
- `default`: `active:bg-action-active` (action token)
- `ghost`: `active:bg-bg-secondary` (surface token — `--color-action-secondary-active` does not exist; documented as TD-15)

### 4.5 — Typography Utility Collision (RESOLVED)

`fontFamily.body` and `fontWeight.body` both generated `font-body` Tailwind utility. Fixed by renaming `fontWeight.body` → `fontWeight['body-weight']` in `tailwind.config.ts`, generating `font-body-weight`. Button.tsx updated to use `font-body font-body-weight` (no inline `style` prop). Zero migration needed — no other files used `font-body` as a weight utility.

### 4.6 — Documentation Consistency (RESOLVED)

- CLAUDE.md Source-of-Truth table updated: D1–D9.
- E2E test count updated to 126/126.
- Phase 3 and Phase 4 directories listed in CLAUDE.md.
- showcase.spec.ts test 3 updated from Input (now implemented) to Badge (still planned).

---

## 4. Component Contracts

### Input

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
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  'aria-describedby'?: string;
}
```

### Radio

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

### Select

```typescript
interface SelectProps {
  id: string;
  label: string;
  value: string;
  options: Array<{ value: string; label: string; disabled?: boolean }>;
  onChange: (value: string) => void;
  disabled?: boolean;
  helperText?: string;
  error?: string;
  /** When provided, overrides the visible label as the accessible name. */
  'aria-label'?: string;
}
```

---

## 5. Implementation Details

### Input (`frontend/src/components/ui/Input.tsx`)

- Fully controlled: parent owns `value`, `onChange` receives string.
- `helperId = ${id}-helper`, `errorId = ${id}-error` for predictable ID generation.
- `aria-describedby` merges caller-provided IDs with generated IDs.
- Error paragraph uses `role="alert"` for live region announcement.
- `aria-invalid={error ? true : undefined}` on the `<input>`.
- Error border: `border-status-error-fg` (D9 decision — no dedicated error-border token).
- Leading/trailing icon slots with `aria-hidden="true"` wrappers.
- `pl-10` / `pr-10` padding adjustment when icons present.
- Min height 44px via `min-h-[44px]`.
- Disabled uses native `disabled` attribute (removes from tab order).

### Radio (`frontend/src/components/ui/Radio.tsx`)

- Native `<input type="radio">` with `opacity-0 absolute` overlay — preserves native keyboard behavior (arrow keys) and accessibility tree presence.
- Custom visual indicator uses `peer-focus-visible:ring-2 peer-focus-visible:ring-focus-ring` for focus ring via Tailwind peer pattern.
- Selected indicator: outer circle `bg-action-primary` + inner dot `bg-action-fg` (theme-aware token; not hardcoded white).
- Indicator centering via `flex items-center justify-center` on the outer visual span.
- `min-h-[44px]` on the flex row wrapper for touch target.

### Select (`frontend/src/components/ui/Select.tsx`)

- Native `<select>` with `appearance-none pr-9` for custom chevron.
- Decorative SVG chevron with `pointer-events-none` — clicks pass through to native select.
- Same label/helper/error pattern as Input.
- Same token classes as Input for bg, border, focus, error, disabled.
- `aria-invalid={error ? true : undefined}` for consistency with Input.
- Native dropdown popup styling is browser/OS controlled — documented limitation.

---

## 6. Token Mapping

| State | CSS Token | Tailwind Class |
|-------|-----------|----------------|
| Input/Select default border | `--color-border-interactive` | `border-border-interactive` |
| Input/Select focus border | `--color-border-active` | `focus:border-border-active` |
| Input/Select focus ring | `--color-focus-ring` | `focus:ring-focus-ring` |
| Input/Select error border | `--color-status-error-fg` (D9) | `border-status-error-fg` |
| Input/Select background | `--color-bg-input` | `bg-bg-input` |
| Input/Select disabled bg | `--color-action-disabled-bg` | `bg-action-disabled-bg` |
| Input/Select disabled text | `--color-action-disabled-fg` | `text-action-disabled-fg` |
| Input/Select radius | `--radius-input` | `rounded-input` |
| Radio selected indicator | `--color-action-primary-bg` | `bg-action-primary` |
| Radio inner dot | `--color-action-primary-fg` | `bg-action-fg` |
| Radio unselected border | `--color-border-interactive` | `border-border-interactive` |
| Radio focus ring | `--color-focus-ring` | `peer-focus-visible:ring-focus-ring` |
| Error text | `--color-status-error-fg` | `text-status-error-fg` |
| Helper text | `--color-text-muted` | `text-text-muted` |
| Button gradient token | `--btn-primary-gradient` | (CSS property, not Tailwind) |

---

## 7. Accessibility Decisions

| Decision | Rationale |
|----------|-----------|
| Input uses `aria-invalid={error ? true : undefined}` | Standard ARIA boolean for invalid state; `undefined` omits the attribute when not in error |
| Select uses `aria-invalid={error ? true : undefined}` | Consistent with Input (corrected from `'true'` string in code review) |
| Error paragraph uses `role="alert"` | Live region for immediate announcement without `aria-live="assertive"` |
| Radio uses opacity-0 native input overlay | Preserves native arrow-key group navigation and browser AT announcements |
| Radio indicator `aria-hidden="true"` | Native input provides accessible role; visual indicator is decorative |
| Select uses native `<select>` | Native keyboard behavior (Up/Down, Enter, Space, type-ahead) preserved; no custom dropdown |
| `aria-describedby` merging in Input | Multiple description sources (helper text, error, caller) must all be associated |
| Visible `<label>` retained with `aria-label` on Select | JSDoc documents that `aria-label` overrides the accessible name — callers must use deliberately |

---

## 8. Showcase Routes and Fixtures

| Component | Route | Scenario Count |
|-----------|-------|----------------|
| Input | `/showcase/primitives/input` | 7 |
| Radio | `/showcase/primitives/radio` | 5 |
| Select | `/showcase/primitives/select` | 5 |

**Input scenarios:** Default, With helper text, Error state, Disabled, Required field, With leading icon, With trailing icon.

**Radio scenarios:** Single selected, Single unselected, Disabled, Disabled selected, Controlled group (16/32/64 GB memory options with scopeId to prevent cross-scope interference).

**Select scenarios:** Default, With helper text, Error state, Disabled, With disabled option (64 GB out of stock).

Each showcase fixture uses `scopeId` / unique `name` attributes for radio groups to prevent cross-scope interference in the three-theme comparison view.

---

## 9. Unit and E2E Test Results

### Unit Tests (Vitest + RTL)

| File | Tests | Status |
|------|-------|--------|
| Input.test.tsx | 27 | PASS |
| Radio.test.tsx | 14 | PASS |
| Select.test.tsx | 20 | PASS |
| Button.test.tsx | 29 | PASS (regressions from Step 37) |
| Spinner.test.tsx | 15 | PASS |
| IconButton.test.tsx | 19 | PASS |
| All other test files | 215 | PASS |
| **Total** | **339/339** | **PASS** |

### E2E Tests (Playwright 1.65.2 / Firefox)

| File | Tests added | Total in file | Status |
|------|-------------|---------------|--------|
| primitives.spec.ts | +27 (Input×10, Radio×8, Select×8, isolation×1) | 55 | PASS |
| showcase.spec.ts | 0 (bug fix only) | unchanged | PASS |
| All other E2E files | — | 71 | PASS |
| **Total** | — | **126/126** | **PASS** |

### Python Validators

| Script | Exit code | Result |
|--------|-----------|--------|
| `token_resolver.py` | 0 | 0 fatal errors, 0 warnings |
| `validate_contrast.py` | 0 | No mandatory FAIL; 7 IMPL_VERIFY |
| `validate_css_tokens.py --strict` | 0 | premium 91, gaming 92, component-tokens 22 tokens |
| `test_validation.py -q` | 0 | 33/33 PASS |
| `test_negative.py -q` | 0 | 9/9 PASS |

---

## 10. Visual Review Findings

**Overall verdict:** APPROVED WITH MINOR DEVIATIONS

| # | Component | Severity | Finding |
|---|-----------|----------|---------|
| 1 | Radio — all themes | Minor | Inner dot uses `bg-action-fg` token (white/near-white per theme) — not explicitly in Radio spec key tokens, but visually correct and architecturally consistent with token rules |
| 2 | Select — Gaming | Cosmetic | Interactive border (#7070B0 on dark bg) is subdued at 1440×900; spec-approved contrast 3.66:1 (above WCAG 1.4.11 minimum) |

Spot-checked computed tokens:
- `--color-border-interactive`: Professional #6B7280, Gaming #7070B0 ✓
- `--color-action-primary-bg`: Professional #2563EB (blue), Gaming #7C3AED (purple) ✓
- `--color-status-error-fg`: Professional #DC2626, Gaming #F87171 (softer red on dark bg) ✓
- `--color-bg-input`: Professional #FFFFFF, Gaming #1D1D2E ✓

**Nested theme isolation verified:** With Gaming global theme active, three-theme comparison correctly renders:
- Professional panel: solid blue Primary button
- Premium panel: solid dark Primary button  
- Gaming panel: purple gradient Primary button

---

## 11. Screenshot Inventory

**Location:** `structure/steps/phase04-component-implementation/artifacts/step38/`  
**Total files:** 37

**Input (13 files):**
- `input-professional-1440x900.png`, `input-premium-1440x900.png`, `input-gaming-1440x900.png`
- `input-professional-768x1024.png`, `input-premium-768x1024.png`, `input-gaming-768x1024.png`
- `input-professional-390x844.png`, `input-premium-390x844.png`, `input-gaming-390x844.png`
- `input-professional-error-1440x900.png`, `input-gaming-error-1440x900.png`
- `input-professional-disabled-1440x900.png`, `input-professional-helpertext-1440x900.png`

**Radio (11 files):**
- `radio-professional-1440x900.png`, `radio-premium-1440x900.png`, `radio-gaming-1440x900.png`
- `radio-professional-768x1024.png`, `radio-premium-768x1024.png`, `radio-gaming-768x1024.png`
- `radio-professional-390x844.png`, `radio-premium-390x844.png`, `radio-gaming-390x844.png`
- `radio-professional-group-1440x900.png`, `radio-gaming-closeup-1440x900.png`

**Select (12 files):**
- `select-professional-1440x900.png`, `select-premium-1440x900.png`, `select-gaming-1440x900.png`
- `select-professional-768x1024.png`, `select-premium-768x1024.png`, `select-gaming-768x1024.png`
- `select-professional-390x844.png`, `select-premium-390x844.png`, `select-gaming-390x844.png`
- `select-professional-error-1440x900.png`, `select-gaming-error-1440x900.png`
- `select-gaming-disabled-1440x900.png`

**Button (1 file):**
- `button-three-theme-comparison-gaming-global-1440x900.png`

---

## 12. Code Review Findings

Reviewed by independent code-reviewer agent. Final verdict after corrections: **APPROVED**.

| ID | Severity | File | Finding | Resolution |
|----|----------|------|---------|------------|
| C-1 | Critical | `Button.tsx:9` | JSDoc described old ancestor-selector pattern | Updated to describe `--btn-primary-gradient` inheritance |
| C-3 | Critical | `Select.tsx:85` | `aria-invalid` used string `'true'` vs boolean `true` in Input | Normalized to `true` (boolean) |
| M-4 | Major | `Select.tsx` | `aria-label` could silently override visible label with no caller guidance | Added JSDoc comment to `aria-label` prop |
| M-5 | Major | `Radio.tsx:74` | `bg-white` hardcoded (violates semantic-token-only rule) | Replaced with `bg-action-fg` |
| m-1 | Minor | `Radio.tsx:74` | `mt-[3px]` hack overriding `m-auto` | Changed visual span to `flex items-center justify-center`; inner dot uses `m-auto` |
| m-2 | Minor | `Input.tsx:69` | Redundant `disabled:` Tailwind variant in conditional disabled branch | Simplified to `cursor-not-allowed opacity-75` |
| m-3 | Minor | `Select.tsx:64` | Same pattern as m-2 | Same fix |

Advisory items (documented, not changed):
- A-1: Focus-visible does not clear gradient — **fixed** (added to component-tokens.css hover/focus-visible/active combined rule)
- A-2: Spinner `aria-hidden` accepts `false` silently — noted for future type narrowing
- A-3: Trailing icon renders during loading — confirmed intentional (trailing icons are positional metadata)
- A-4: Select has no `aria-describedby` passthrough — not in approved spec; documented for future

---

## 13. Remaining Technical Debt

| ID | Description | Severity |
|----|-------------|----------|
| TD-05 | ProductPrice + formatPrice not yet implemented | Low |
| TD-10 | Fonts served from Google CDN | Low |
| TD-13 | react-router high (prod) + vitest/vite/tinypool (dev) vulnerabilities | High |
| TD-14 | backend/Dockerfile openssl uncommitted | Medium |
| TD-15 | `--color-action-secondary-active` token missing; IconButton ghost active uses `--color-bg-secondary` fallback | Low |

**D9 Decision (2026-12-08):** `--color-status-error-fg` is the approved token for error border on Input and Select. No dedicated `--color-status-error-border` token exists in the design system. This reuses the same red color for both error text and error border, which is visually consistent.

---

## 14. Changed Files

| File | Change |
|------|--------|
| `frontend/src/components/ui/Input.tsx` | Created |
| `frontend/src/components/ui/Radio.tsx` | Created |
| `frontend/src/components/ui/Select.tsx` | Created |
| `frontend/src/components/ui/index.ts` | Added Input, Radio, Select exports |
| `frontend/src/components/ui/Button.tsx` | JSDoc corrected; `font-body-weight` class; `rounded-button` in DISABLED_CLASSES |
| `frontend/src/components/ui/Spinner.tsx` | `spinnerEl` div→span |
| `frontend/src/components/ui/IconButton.tsx` | Active state added to VARIANT_CLASSES |
| `frontend/src/themes/component-tokens.css` | Replaced ancestor-selector gaming gradient with `--btn-primary-gradient` CSS custom property; added focus-visible rule |
| `frontend/tailwind.config.ts` | `fontWeight.body` → `fontWeight['body-weight']` |
| `frontend/src/showcase/fixtures/inputFixtures.tsx` | Created (7 scenarios) |
| `frontend/src/showcase/fixtures/radioFixtures.tsx` | Created (5 scenarios) |
| `frontend/src/showcase/fixtures/selectFixtures.tsx` | Created (5 scenarios) |
| `frontend/src/showcase/registry.ts` | Input/Radio/Select updated to `'implemented'` |
| `frontend/src/test/Input.test.tsx` | Created (27 tests) |
| `frontend/src/test/Radio.test.tsx` | Created (14 tests) |
| `frontend/src/test/Select.test.tsx` | Created (20 tests) |
| `frontend/e2e/primitives.spec.ts` | Extended with Input/Radio/Select/isolation tests (55 total) |
| `frontend/e2e/showcase.spec.ts` | Test 3 updated: Input→Badge as planned component reference |
| `CLAUDE.md` | Step 38 bullet; D1–D9; phase updated; TD-15 listed |
| `structure/progress.md` | Task 4.2 entry added |
| `structure/ai/technical-debt.md` | TD-15 added |

---

## 15. Acceptance Criteria Checklist

### Step 37 Corrections
- [x] Nested theme isolation: CSS custom property model; professional/premium nested in gaming shows solid color
- [x] Button: rounded-button in disabled state; min 44px bounding box; accessible name during loading; click suppression preserved
- [x] Spinner: div→span; overlay variant unchanged; decorative usage preserved
- [x] IconButton: active state added with action/surface tokens
- [x] Typography: font-body-weight utility; no collision with font-body
- [x] Documentation: D1–D9; E2E count updated; phase directories listed

### Input Implementation
- [x] Controlled value; onChange receives string
- [x] All 4 input types supported
- [x] Explicit label association (htmlFor/id)
- [x] aria-invalid when error
- [x] aria-describedby merging
- [x] role="alert" error live region
- [x] Native disabled and required attributes
- [x] Decorative icons aria-hidden
- [x] Min 44px interactive height
- [x] Uses --color-border-interactive (not --color-border-default)
- [x] Error border uses approved token (D9: --color-status-error-fg)

### Radio Implementation
- [x] Native input type="radio"
- [x] Fully controlled checked state
- [x] Native group behavior via name attribute
- [x] Custom indicator with peer-focus-visible ring
- [x] Selected state: bg-action-primary + bg-action-fg inner dot
- [x] Disabled: native disabled; onChange cannot fire
- [x] Min 44px interactive wrapper
- [x] Showcase: unique name per comparison scope

### Select Implementation
- [x] Native select and option elements
- [x] Fully controlled value
- [x] Disabled individual options
- [x] appearance-none with decorative SVG chevron
- [x] Same token architecture as Input
- [x] aria-invalid; aria-describedby
- [x] Native keyboard behavior preserved
- [x] Min 44px interactive height

### Testing
- [x] 339/339 unit tests pass
- [x] 126/126 E2E tests pass
- [x] No existing tests weakened or deleted

### Build Quality
- [x] tsc --noEmit: exit 0
- [x] ESLint: 0 errors (29 pre-existing warnings)
- [x] npm run build: exit 0; no showcase chunks in dist
- [x] All 5 Python validators: exit 0

### Visual
- [x] APPROVED WITH MINOR DEVIATIONS
- [x] 36 screenshots across 3 components × 3 themes × 3 viewports
- [x] Nested theme isolation verified in browser

---

## 16. Readiness for Step 39

Step 38 is complete. The form control primitive set (Input, Radio, Select) is now available for use in higher-level components.

**Step 39** should continue Phase 4 component implementation. Based on `component-dependencies.md`, the next group of components likely includes: Checkbox, Badge, Card skeleton, or the first product-domain components. Await explicit instruction.

**Open before Step 39 starts:**
- TD-14 (Dockerfile openssl) should be committed before next Docker rebuild
- TD-13 (dependency vulnerabilities) requires project owner decision on major upgrades