# PCShop — UI Primitives

**Version:** 1.0 (2026-12-02)
**Status:** Specification — pending final pre-implementation approval

Components 1–11. These are the foundational building blocks consumed by all other components.

---

## 1. Button

**Responsibility:** Primary interactive text control — labels, optional leading/trailing icon, loading state.

**Usage locations:** All pages — HeroBanner CTA, PurchaseSection CTA, FilterPanel apply/clear, EmptyState action, Dialog actions.

### Props

```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';          // default: 'md'
  type?: 'button' | 'submit' | 'reset'; // default: 'button'
  disabled?: boolean;
  loading?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  children: ReactNode;
  'aria-label'?: string;              // required when no visible text
}
```

**Data ownership:** Controlled by parent — no internal state except loading indicator timing.

**Events:** `onClick` — bubbles to parent; suppressed when `disabled` or `loading`.

**Shared behavior:** Focus ring on focus-visible. 44×44px minimum touch target (via padding). Disabled and loading states use `aria-disabled="true"` to retain focusability (intentional for CTA buttons). `aria-disabled` alone does NOT prevent activation — pointer events and keyboard handlers must also be suppressed. Loading state shows Spinner, suppresses clicks, and prevents duplicate submission.

### Visual Variants

| Variant | Background | Foreground | Border |
|---------|-----------|-----------|--------|
| primary | `--color-action-primary-bg` | `--color-action-primary-fg` | none |
| secondary | transparent | `--color-action-secondary-fg` | `--color-action-secondary-border` |
| ghost | transparent | `--color-text-primary` | none |

### Interaction States

| State | Visual change |
|-------|--------------|
| default | Base variant styles |
| hover | primary: `--color-action-primary-hover`; secondary: `--color-action-secondary-hover` bg tint |
| focus-visible | 2px focus ring `--color-focus-ring`, offset 2px |
| active | primary: `--color-action-primary-active` |
| disabled | `--color-action-disabled-bg` / `--color-action-disabled-fg`; cursor not-allowed |
| loading | Spinner replaces or precedes label; non-interactive |

### Key Tokens

`--color-action-primary-bg`, `--color-action-primary-fg`, `--color-action-primary-hover`, `--color-action-primary-active`, `--color-action-secondary-fg`, `--color-action-secondary-border`, `--color-action-secondary-hover`, `--color-action-disabled-bg`, `--color-action-disabled-fg`, `--color-focus-ring`, `--focus-ring-width`, `--focus-ring-offset`, `--radius-button`, `--font-body`, `--weight-body`, `--size-body-base`

### Theme Presentation

| Theme | Primary CTA background | Notes |
|-------|----------------------|-------|
| Premium | `#1A1A1A` graphite | Simple solid fill |
| Gaming | `#7C3AED` → `#3B0764` gradient | CSS `background: linear-gradient(...)` |
| Professional | `#2563EB` blue | Simple solid fill |

Gaming `primary` variant uses a linear gradient — set via `background-image` on the button element. The gradient does not apply to `secondary` or `ghost` variants.

### Responsive Behavior

No structural layout change. Touch targets are 44×44px minimum on all viewports via padding.

### Accessibility

- `role="button"` (implicit for `<button>`)
- `aria-disabled="true"` when disabled — retains focus; suppresses pointer and keyboard activation in component logic
- `aria-busy="true"` when loading — prevents duplicate submission; `aria-disabled` also set during loading
- Keyboard: `Space` and `Enter` activate; both must be blocked when disabled or loading
- Loading: meaningful text ("Loading…" or similar) for screen readers via visually hidden span or `aria-label` update

### Dependencies: Spinner (loading state)

### Test Scenarios

1. All three variants render with correct theme tokens.
2. Focus ring appears on keyboard focus, not mouse click.
3. `onClick` not fired when `disabled=true`.
4. `onClick` not fired when `loading=true`.
5. Gaming primary renders CSS gradient.
6. `aria-disabled` present when disabled; element remains focusable.

### Acceptance Criteria

- 44×44px minimum touch target on all viewports.
- Gaming gradient CTA: #F0F0FF text on #7C3AED gradient start = 5.05:1 ✓
- Focus ring 2px offset visible on all three themes.
- All variants pass in Gaming, Premium, Professional.

**Design artifacts:** All theme HeroBanner and PurchaseSection designs.

---

## 2. IconButton

**Responsibility:** Icon-only interactive control with mandatory accessible label.

**Usage locations:** Header (CartBadge, search toggle, mobile menu); ThemeSwitcher; QuantitySelector increment/decrement; Gallery navigation.

### Props

```typescript
interface IconButtonProps {
  'aria-label': string;               // required — no default
  icon: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'ghost';
  disabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
}
```

**Data ownership:** Stateless; parent controls `disabled`.

**Shared behavior:** Same focus ring behavior as Button. 44×44px minimum touch target.

### Interaction States

Same as Button: default, hover, focus-visible, active, disabled.

### Key Tokens

Same action tokens as Button. `--color-text-primary` for icon fill on ghost variant.

### Accessibility

- `aria-label` required — describes the action, not the icon appearance.
- Icon is `aria-hidden="true"`.
- When used as toggle (e.g., menu open/close), include `aria-expanded` and `aria-controls`.

### Test Scenarios

1. Screen reader announces `aria-label` only (not icon content).
2. Touch target ≥ 44×44px on mobile.

### Acceptance Criteria

- No icon button without `aria-label` passes accessibility lint.
- 44×44px touch target satisfied.

---

## 3. Input

**Responsibility:** Single-line text input field with label, helper text, error display, and character limits.

**Usage locations:** SearchInput (embeds Input), forms (not in Phase 1 scope beyond search).

### Props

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

**Data ownership:** Controlled — parent owns value state.

**Events:** `onChange` on every keystroke. No internal debouncing — parent decides.

### Interaction States

| State | Visual change |
|-------|--------------|
| default | `--color-bg-input` bg; `--color-border-interactive` border |
| hover | `--color-border-interactive` border (same visible level; focus ring distinguishes focus) |
| focus | `--color-border-active` border; focus ring |
| error | Error border color (theme-specific red); `--color-status-error-fg` helper text |
| disabled | `--color-action-disabled-bg`; `--color-action-disabled-fg` text |

### Key Tokens

`--color-bg-input`, `--color-border-interactive`, `--color-border-active`, `--color-focus-ring`, `--color-status-error-fg`, `--color-action-disabled-bg`, `--color-action-disabled-fg`, `--radius-input`, `--font-body`, `--size-body-base`

### Accessibility

- `<label>` associated via `htmlFor={id}`.
- Helper/error text uses `aria-describedby`.
- Error state: `aria-invalid="true"` on input.
- `role="alert"` or `aria-live="polite"` on error container.

### Implementation Constraints

- Gaming: visible search input is NOT rendered on desktop (`SearchOverlay` instead, responsive correction I9).
- Input default and hover border uses `--color-border-interactive` — not `--color-border-default` (decorative only). `--color-border-default` must never be used as the border of an interactive control.
- Interactive border values (WCAG 1.4.11 ≥3:1 on input bg): Premium #7A7A7A (4.30:1 ✓); Gaming #7070B0 (3.66:1 ✓); Professional #6B7280 (4.83:1 ✓).

### Test Scenarios

1. Error state with `aria-invalid` and `aria-describedby` pointing to error text.
2. Focus ring visible on keyboard navigation.
3. Gaming: Input not rendered on desktop — `SearchInput` triggers `SearchOverlay`.

---

## 4. Radio

**Responsibility:** Single-selection control within a `RadioGroup` — used in `FilterSection`.

### Props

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

**Data ownership:** Controlled by `FilterSection`/`RadioGroup`.

### Key Tokens

`--color-action-primary-bg` for selected indicator; `--color-border-interactive` for unselected ring (must meet WCAG 1.4.11 3:1 on adjacent bg); `--color-focus-ring`.

### Accessibility

- Native `<input type="radio">` with explicit `<label>`.
- Groups use `role="radiogroup"` with `aria-labelledby`.
- Keyboard: arrow keys move selection within group.

---

## 5. Select

**Responsibility:** Dropdown single-selection — used by `SortSelect` and `FilterSection` range selectors.

### Props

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
  'aria-label'?: string;
}
```

**Data ownership:** Controlled.

**Implementation note:** Use native `<select>` for Phase 1 — custom dropdown deferred. Native select provides keyboard navigation and screen reader support without custom ARIA work.

### Key Tokens

Same as Input for border, focus, and error states.

---

## 6. Badge

**Responsibility:** Small inline label — product category tag, status label, "New" indicator. Sale badges are not supported in the current scope.

### Props

```typescript
interface BadgeProps {
  label: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md';
}
```

**Data ownership:** Stateless — props only.

### Key Tokens

| Variant | Background | Foreground |
|---------|-----------|-----------|
| default | `--color-bg-secondary` | `--color-text-secondary` |
| success | `--color-status-success-bg` | `--color-status-success-fg` |
| warning | `--color-status-warning-bg` | `--color-status-warning-fg` |
| error | `--color-status-error-bg` | `--color-status-error-fg` |
| info | `--color-status-info-bg` | `--color-status-info-fg` |

**Border radius:** `--radius-badge`

### Accessibility

Purely presentational. If a badge conveys meaning not available elsewhere (e.g., "Out of stock"), duplicate the information in nearby accessible text.

---

## 7. Card

**Responsibility:** General-purpose elevated container surface — wraps product cards, dialog bodies, elevated UI sections.

### Props

```typescript
interface CardProps {
  children: ReactNode;
  as?: 'article' | 'section' | 'div' | 'li';
  className?: string;
  onClick?: () => void;         // makes card interactive
  'aria-label'?: string;        // required when card is interactive
}
```

**Data ownership:** Stateless container.

**Shared behavior:** When `onClick` is provided, card is interactive. Must have `aria-label` and keyboard activation.

### Key Tokens

`--color-bg-card`, `--shadow-card`, `--shadow-card-hover` (when interactive), `--radius-card`, `--color-border-default`

### Theme-Specific Notes

| Theme | Card surface | Border | Shadow |
|-------|-------------|--------|--------|
| Premium | `#FFFFFF` on `#FAFAF8` | `#E5E0DB` decorative | Ambient shadow provides accessible boundary |
| Gaming | `#16161E` on `#0A0A0F` | `#2A2A3E` | Purple glow on hover |
| Professional | `#FFFFFF` on `#F9FAFB` | `#E5E7EB` decorative | Subtle shadow provides accessible boundary |

Card border contrast fails WCAG 1.4.11 (3:1) on all three themes when measured in isolation. The shadow provides the accessible visual boundary.

---

## 8. Skeleton

**Responsibility:** Loading placeholder with optional shimmer animation.

### Props

```typescript
interface SkeletonProps {
  variant: 'text' | 'rectangular' | 'circular';
  width?: string | number;
  height?: string | number;
  lines?: number;               // for 'text' variant
  animate?: boolean;            // default: true
}
```

**Data ownership:** Stateless.

**Shared behavior:** Respects `prefers-reduced-motion` — disables shimmer animation.

### Key Tokens

`--color-bg-skeleton-base`, `--color-bg-skeleton-highlight`, `--motion-duration-slow`, `--radius-card`

### Accessibility

- Container: `aria-hidden="true"` or `role="presentation"`.
- Parent loading region: `aria-busy="true"` and `aria-live="polite"`.

---

## 9. Spinner

**Responsibility:** Inline or overlay loading indicator.

### Props

```typescript
interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'inline' | 'overlay';
  'aria-label'?: string;        // default: "Loading"
}
```

**Shared behavior:** Respects `prefers-reduced-motion`. `aria-live="polite"` region parent.

### Key Tokens

`--color-action-primary-bg` or `--color-text-secondary` for spinner color. `--motion-duration-slow` for animation.

### Accessibility

- `role="status"` with visually hidden `aria-label`.
- Overlay variant: traps no focus (non-blocking); blocking overlays use Dialog.

---

## 10. Dialog

**Responsibility:** Modal dialog — focus trap, backdrop overlay, keyboard close.

### Props

```typescript
interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  actions?: ReactNode;         // footer action buttons
  size?: 'sm' | 'md' | 'lg';
  'aria-describedby'?: string;
}
```

**Data ownership:** Parent controls `open`. Dialog manages internal focus trap while open.

**Events:** `onClose` fires on backdrop click, `Escape` key, or explicit close button.

### Key Tokens

`--color-bg-elevated`, `--color-bg-overlay`, `--shadow-dialog`, `--radius-card`, `--z-modal`, `--motion-duration-base`

### Accessibility

- `role="dialog"` with `aria-modal="true"`, `aria-labelledby` pointing to title.
- Focus moves to first focusable element when opened; returns to trigger on close.
- `Escape` closes dialog.
- Backdrop click closes dialog.
- `aria-describedby` for body content if provided.

### Implementation Constraints

Max-width from `--dialog-max-width` (480px component token).

---

## 11. Drawer

**Responsibility:** Side panel — mobile navigation, mobile filter — with overlay and slide animation.

### Props

```typescript
interface DrawerProps {
  open: boolean;
  onClose: () => void;
  side?: 'left' | 'right';     // default: 'right'
  title: string;
  children: ReactNode;
  size?: 'sm' | 'md' | 'full'; // default: 'md' — honors --drawer-max-width-tablet
}
```

**Data ownership:** Parent controls `open`. Drawer manages focus trap while open.

**Events:** `onClose` on overlay click, `Escape` key, close button.

### Key Tokens

`--color-bg-elevated`, `--color-bg-overlay`, `--z-modal`, `--motion-duration-base`, `--motion-easing-out`

### Responsive Behavior

| Viewport | Width |
|----------|-------|
| Mobile | 100% (full-width) |
| Tablet | `--drawer-max-width-tablet` (400px) |
| Desktop | Drawers generally replaced by inline panels; NavigationDrawer and FilterDrawer may still appear at tablet breakpoint on desktop edge cases |

### Accessibility

- `role="dialog"` (or `complementary` for persistent sidebars) with `aria-modal="true"`.
- Same focus management as Dialog.
- `Escape` closes.
- Overlay backdrop is `aria-hidden` and not focusable.