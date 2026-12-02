# PCShop — Component States

**Version:** 1.0 (2026-12-02)
**Status:** Specification — pending final pre-implementation approval

---

## State Categories

| Category | Description | Examples |
|----------|-------------|---------|
| Visual interaction | CSS pseudo-states triggered by user input | hover, focus, active, visited |
| Application | UI-level states from component logic | loading, open, expanded, selected |
| Server request | States during async operations | loading, error, success, stale |
| Business domain | States from product/inventory data | in-stock, out-of-stock, discontinued, inactive |

---

## State Definitions by Component

### Button (1) and IconButton (2)

| State | Trigger | Visual | Accessibility |
|-------|---------|--------|--------------|
| default | — | Base variant tokens | — |
| hover | `:hover` | `--color-action-primary-hover` / secondary bg tint | — |
| focus-visible | `:focus-visible` | 2px focus ring `--color-focus-ring`, offset 2px | — |
| active | `:active` | `--color-action-primary-active` | — |
| disabled | `disabled` prop | `--color-action-disabled-*` tokens; cursor not-allowed | `aria-disabled="true"`; remains focusable |
| loading | `loading` prop | Spinner shown; non-interactive | `aria-busy="true"` |

**Transition rules:** hover/focus transitions use `--motion-duration-fast` (100ms). `prefers-reduced-motion`: no transitions.

---

### Input (3), Select (5)

| State | Trigger | Visual | Accessibility |
|-------|---------|--------|--------------|
| default | — | `--color-bg-input` bg; `--color-border-default` border | — |
| hover | `:hover` | `--color-border-interactive` border | — |
| focus | `:focus-visible` | `--color-border-active`; focus ring | — |
| error | `error` prop non-null | Error border; `--color-status-error-fg` helper text | `aria-invalid="true"`; `aria-describedby` to error text |
| disabled | `disabled` prop | `--color-action-disabled-*` | `disabled` attribute (native form elements can use HTML disabled) |
| filled | value non-empty | No visual change (unless clearable) | — |

---

### Radio (4)

| State | Trigger | Visual |
|-------|---------|--------|
| unchecked | default | Empty ring |
| checked | selected | Filled with `--color-action-primary-bg` |
| hover | `:hover` | Soft ring highlight |
| focus-visible | `:focus-visible` | Focus ring on radio control |
| disabled | `disabled` prop | Muted |

---

### Badge (6)

No interactive states. Static display only.

---

### Card (7)

| State | Trigger | Visual | Note |
|-------|---------|--------|------|
| default | — | `--shadow-card` | — |
| hover | `:hover` (interactive cards) | `--shadow-card-hover`; card lifts | Only when `onClick` provided |
| focus-visible | `:focus-visible` on linked card | Focus ring | ProductCard links |
| loading | `loading` prop on parent | Skeleton fills card area | — |

---

### Skeleton (8)

| State | Condition | Visual |
|-------|-----------|--------|
| animating | `animate=true` (default) | Shimmer: `--color-bg-skeleton-base` → `--color-bg-skeleton-highlight` |
| static | `animate=false` or `prefers-reduced-motion` | Solid `--color-bg-skeleton-base` |

---

### Spinner (9)

| State | Condition | Visual |
|-------|-----------|--------|
| spinning | default | CSS rotation animation |
| static | `prefers-reduced-motion` | Pulsing opacity instead of rotation |

---

### Dialog (10)

| State | Trigger | Visual | Accessibility |
|-------|---------|--------|--------------|
| closed | `open=false` | Hidden (not in DOM, or `display:none`) | — |
| opening | `open` changes to true | Fade/slide in; `--motion-duration-base` | Focus moves to first focusable element |
| open | `open=true` | Visible; backdrop overlay | `aria-modal="true"` |
| closing | `open` changes to false | Fade/slide out | Focus returns to trigger element |

**Transition rules:** Animation uses `--motion-duration-base` (200ms). `prefers-reduced-motion`: no animation (immediate show/hide).

---

### Drawer (11)

Same open/closed/opening/closing states as Dialog. Side panel slides in from `side` direction.

---

### Header (12)

| State | Condition | Visual |
|-------|-----------|--------|
| default | — | `--color-bg-primary` |
| scrolled | scroll Y > 0 | Optional shadow added (implementation decision) |
| mobile-menu-open | NavigationDrawer open | Backdrop may appear behind nav |

---

### Navigation (13)

| State | Condition | Visual | Accessibility |
|-------|-----------|--------|--------------|
| default | — | `--color-text-primary` or `--color-text-secondary` | — |
| active | `currentPath` matches | `--color-action-selected`; underline | `aria-current="page"` |
| hover | `:hover` | Subtle text darkening | — |
| focus-visible | `:focus-visible` | Focus ring | — |

---

### NavigationDrawer (14)

Same states as Drawer (11). Additionally: nav item hover, focus, active states from Navigation.

---

### SearchInput (16) and SearchOverlay (17)

| State | Trigger | Visual |
|-------|---------|--------|
| default | — | Input default state |
| focused | `:focus` | Input focus state |
| has-value | value non-empty | Clear icon appears |
| loading | `isLoading=true` | Spinner in trailing icon slot |
| overlay-open | `open=true` (SearchOverlay) | Full-screen overlay, backdrop |
| overlay-closed | `open=false` | Hidden |

---

### ThemeSwitcher (18)

| State | Condition | Visual | Accessibility |
|-------|-----------|--------|--------------|
| option-default | — | `--color-bg-elevated` | `role="option"` |
| option-selected | `currentTheme` matches | `--color-action-primary-bg` indicator | `aria-selected="true"` |
| option-hover | `:hover` | Subtle bg tint | — |
| option-focus | `:focus-visible` | Focus ring | — |

---

### ProductCard (21)

| State | Condition | Visual | Note |
|-------|-----------|--------|------|
| default | — | `--shadow-card` | — |
| hover | `:hover` | `--shadow-card-hover` | Gaming: purple glow |
| loading | `loading=true` | Skeleton fills card | — |
| missing-image | `imageUrl` absent | Placeholder image or themed fallback | Alt text = product name |
| in-stock | `stockStatus='in_stock'` | AvailabilityIndicator green; CTA enabled | — |
| out-of-stock | `stockStatus='out_of_stock'` | AvailabilityIndicator red; CTA disabled | CTA: `aria-disabled="true"` |
| discontinued | `stockStatus='discontinued'` | Filtered server-side; not shown in listing | — |

---

### ProductGallery (32)

| State | Condition | Visual | Accessibility |
|-------|-----------|--------|--------------|
| thumbnail-default | — | `--color-border-default` border | — |
| thumbnail-hover | `:hover` | `--color-border-interactive` border | — |
| thumbnail-selected | active thumbnail | `--color-border-active` border | `aria-pressed="true"` |
| missing-image | `url` absent | Placeholder with product name | Alt = product name |

---

### FilterPanel (25) and FilterDrawer (26)

| State | Condition | Note |
|-------|-----------|------|
| section-expanded | `defaultExpanded=true` or user action | FilterSection is open |
| section-collapsed | user collapsed it | FilterSection is closed |
| filter-active | filters selected | FilterChips shown above results |
| loading | API loading | Skeletons in filter options |
| filter-state-preserved | resize from mobile to desktop | Selections NOT discarded; preserved in memory |

---

### QuantitySelector (33)

| State | Condition | Visual | Accessibility |
|-------|-----------|--------|--------------|
| default | — | Enabled +/- buttons | — |
| at-min | `value === min` | Decrement `disabled` | Decrement `aria-disabled="true"` |
| at-max | `value === max` | Increment `disabled` | Increment `aria-disabled="true"` |
| out-of-stock | stockStatus 'out_of_stock' | Full component `disabled` | — |

---

### PurchaseSection (40)

| State | Condition | Visual | Accessibility |
|-------|-----------|--------|--------------|
| default | product loaded, in-stock | All controls enabled | — |
| loading | API loading | Skeleton placeholders | `aria-busy="true"` |
| out-of-stock | `stockStatus='out_of_stock'` | CTA disabled; availability warning | CTA `aria-disabled="true"` |
| adding | `onAddToCart` called, pending | Spinner in CTA | `aria-busy="true"` |
| added | add success | Brief success indication | Announce to screen reader |
| error | add fails | Error message | `aria-live="assertive"` |

---

### EmptyState (41) and ErrorState (42)

| Component | State | Trigger |
|-----------|-------|---------|
| EmptyState | visible | Zero products returned from API |
| ErrorState | visible | API or network error |

Both are static display — no interactive states beyond their optional retry button.

---

## Transition Rules

| Rule | Implementation |
|------|---------------|
| All hover transitions | `transition: color, background-color, border-color, box-shadow var(--motion-duration-fast) var(--motion-easing)` |
| Dialog/Drawer open/close | Fade + slide; `var(--motion-duration-base) var(--motion-easing-out)` |
| Card hover shadow | `transition: box-shadow var(--motion-duration-base) var(--motion-easing)` |
| `prefers-reduced-motion` | All CSS transitions disabled; show/hide is immediate |

---

## Accessibility Announcement Rules

| Trigger | Announcement | Method |
|---------|-------------|--------|
| Filter applied | "Showing N results" | `aria-live="polite"` on ResultsCount |
| Dialog opens | Dialog title | Focus moved to dialog; title read by screen reader |
| Error occurs | Error message | `role="alert"` or `aria-live="assertive"` |
| Cart item added | "Added {product} to cart" | `aria-live="polite"` region |
| Spinner appears (loading) | "Loading" | `role="status"` with visually hidden label |