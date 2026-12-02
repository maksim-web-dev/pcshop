# PCShop — Application Shell Components

**Version:** 1.0 (2026-12-02)
**Status:** Specification — pending final pre-implementation approval

Components 12–20. These form the persistent navigation and global UI shell rendered on every page.

---

## 12. Header

**Responsibility:** Fixed top navigation bar — logo, navigation, search, cart, theme switcher, mobile menu toggle.

**Usage locations:** All pages (HomePage, CatalogPage, ProductPage, NotFoundPage).

### Props

```typescript
interface HeaderProps {
  currentTheme: ThemeName;
  onThemeChange: (theme: ThemeName) => void;
  cartCount: number;
  currentPath: string;
}
```

**Data ownership:** `currentTheme` from `themeStore`; `cartCount` from cart store; `currentPath` from router.

### Interaction States

- Scroll behavior: Header is fixed/sticky. Optionally adds shadow on scroll (implementation decision).
- Mobile: Hamburger `IconButton` toggles `NavigationDrawer`.
- Gaming desktop: search `IconButton` opens `SearchOverlay`.
- Professional/Premium desktop: `SearchInput` renders inline.

### Key Tokens

`--color-bg-primary`, `--color-text-primary`, `--color-text-link`, `--color-action-selected`, `--shadow-card` (scroll shadow optional), `--z-sticky`, `--header-height-desktop`, `--header-height-mobile`

### Theme-Specific Presentation

| Theme | Header background | Logo style | Nav link style |
|-------|-----------------|-----------|----------------|
| Premium | `--color-bg-primary` (#FAFAF8) | Wordmark only | `--color-text-primary`; active underline |
| Gaming | `--color-bg-primary` (#0F0F1A) | Wordmark + icon | `--color-text-secondary`; cyan active underline |
| Professional | `--color-bg-primary` (#F9FAFB) | Wordmark only | `--color-text-primary`; blue active underline |

### Responsive Behavior

| Viewport | Navigation | Search | Actions |
|----------|-----------|--------|---------|
| Mobile (< 768px) | Hidden; hamburger shows NavigationDrawer | Icon → SearchOverlay | Cart + hamburger |
| Tablet (768–1024px) | Hidden; hamburger | Icon → SearchOverlay | Cart + hamburger |
| Desktop (≥ 1024px) | Navigation component visible | Professional/Premium: SearchInput; Gaming: Icon → SearchOverlay | Cart + ThemeSwitcher |

### Accessibility

- `<header role="banner">` landmark.
- Skip link: "Skip to main content" as first focusable element.
- Mobile nav toggle: `aria-expanded`, `aria-controls="navigation-drawer"`.
- Active nav link: `aria-current="page"`.

### Implementation Constraints

- Header height defined by `--header-height-desktop` / `--header-height-mobile` component tokens.
- `<main>` has `padding-top` equal to header height to prevent content overlap.

### Test Scenarios

1. Gaming desktop: search icon present; no inline SearchInput rendered.
2. Professional desktop: SearchInput visible inline.
3. Mobile: Navigation hidden; hamburger visible.
4. `aria-current="page"` on active nav link.
5. Skip link navigates to `#main-content`.

---

## 13. Navigation

**Responsibility:** Horizontal desktop navigation link list — home, catalog, theme-aware styling.

**Usage locations:** Header (desktop only).

### Props

```typescript
interface NavigationProps {
  items: Array<{ label: string; href: string; }>;
  currentPath: string;
}
```

**Data ownership:** `items` from app config; `currentPath` from router.

### Key Tokens

`--color-text-primary`, `--color-text-secondary`, `--color-action-selected`, `--font-body`, `--size-body-base`

### Accessibility

- `<nav aria-label="Main navigation">` with `<ul>` / `<li>` structure.
- `aria-current="page"` on active item.
- Keyboard: Tab moves between links; Enter/Space activates.

---

## 14. NavigationDrawer

**Responsibility:** Mobile/tablet slide-in navigation panel — full nav links, theme switcher, close button.

**Usage locations:** All pages (mobile/tablet only).

### Props

```typescript
interface NavigationDrawerProps {
  open: boolean;
  onClose: () => void;
  items: Array<{ label: string; href: string; }>;
  currentPath: string;
  currentTheme: ThemeName;
  onThemeChange: (theme: ThemeName) => void;
}
```

**Data ownership:** `open` controlled by Header. Theme from `themeStore`.

**Events:** `onClose` on backdrop click, Escape, close button.

### Key Tokens

Same as Navigation. Plus: `--color-bg-elevated`, `--color-bg-overlay`, `--z-modal`, `--motion-duration-base`

### Responsive Behavior

Visible only on mobile/tablet (< 1024px). Hidden via CSS on desktop.

### Accessibility

Same as Drawer (component 11) + Navigation accessibility requirements.

---

## 15. Footer

**Responsibility:** Page footer — navigation links, copyright, social links (if implemented), theme-aware dark background.

**Usage locations:** All pages.

### Props

```typescript
interface FooterProps {
  currentTheme: ThemeName;
}
```

**Data ownership:** Link data from app config. No API calls.

### Key Tokens

`--color-bg-footer`, `--color-text-footer`, `--color-text-footer-muted`, `--font-body`, `--size-body-sm`, `--size-caption`

### Theme-Specific Presentation

All three themes use a dark footer background (`--color-bg-footer`). Text uses `--color-text-footer` and `--color-text-footer-muted` for secondary links.

Computed contrast (corrected values):
- Premium: footer text #FAFAF8 on #1A1A1A = 16.65:1 ✓; muted #B0B0B0 on #1A1A1A = 8.03:1 ✓
- Gaming: footer text #B0B0CC on #0A0A0F = 9.34:1 ✓; muted #8989A5 on #0A0A0F = 5.82:1 ✓
- Professional: footer text #D1D5DB on #111827 = 12.04:1 ✓; muted #9CA3AF on #111827 = 6.99:1 ✓

### Implementation Constraints

Design decision D6: Unsupported footer links (social links, additional pages not in scope) are not implemented. Only in-scope navigation links appear in footer.

### Accessibility

`<footer role="contentinfo">` landmark. Footer nav uses `<nav aria-label="Footer navigation">`.

---

## 16. SearchInput

**Responsibility:** Inline search text field — visible on Professional and Premium desktop only.

**Usage locations:** Header (Professional/Premium desktop only).

### Props

```typescript
interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (query: string) => void;
  onClear?: () => void;
  placeholder?: string;
  isLoading?: boolean;
}
```

**Data ownership:** Value controlled by parent (Header or search store). Submit navigates to CatalogPage with query param.

**Events:** `onSubmit` on Enter or search button click; `onClear` on clear icon click.

### Key Tokens

Same as Input (component 3). Search icon `--color-text-muted`.

### Responsive Behavior

- Professional/Premium desktop: rendered inline in Header.
- Gaming desktop: NOT rendered — `IconButton` opens `SearchOverlay` instead.
- All mobile/tablet: NOT rendered — `IconButton` opens `SearchOverlay`.

### Accessibility

- `role="search"` on form wrapper.
- Input `aria-label="Search products"`.
- Clear button: `aria-label="Clear search"`.

### Implementation Constraints

Rendering decision is conditional on `currentTheme` and viewport. Gaming desktop renders an `IconButton` in this slot.

---

## 17. SearchOverlay

**Responsibility:** Full-screen search overlay — Gaming desktop, all mobile/tablet themes.

**Usage locations:** Triggered from Header search `IconButton` on Gaming desktop and all mobile/tablet.

### Props

```typescript
interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  initialQuery?: string;
  onSubmit: (query: string) => void;
}
```

**Data ownership:** `open` controlled by Header. Query state internal to overlay.

**Events:** `onClose` on Escape or backdrop click; `onSubmit` navigates to CatalogPage.

### Key Tokens

`--color-bg-elevated`, `--color-bg-overlay`, `--z-modal`, `--color-bg-input`, `--color-border-default`, `--color-focus-ring`, `--motion-duration-base`

### Accessibility

- `role="dialog"` with `aria-modal="true"`, `aria-label="Search"`.
- Focus moves to search input on open; returns to trigger on close.
- `Escape` closes.
- `role="search"` on inner form.

### Implementation Constraints

SearchInput and SearchOverlay are distinct components. SearchOverlay is not a wrapper of SearchInput — it owns its own input element and layout.

---

## 18. ThemeSwitcher

**Responsibility:** Theme selection control — allows switching between Premium, Gaming, Professional.

**Usage locations:** Header (desktop) and NavigationDrawer (mobile).

### Props

```typescript
interface ThemeSwitcherProps {
  currentTheme: ThemeName;          // 'premium' | 'gaming' | 'professional'
  onThemeChange: (theme: ThemeName) => void;
  variant?: 'icon' | 'list';        // 'icon' in header; 'list' in drawer
}
```

**Data ownership:** `currentTheme` from `themeStore`; `onThemeChange` updates store and localStorage.

### ARIA Pattern

Use `role="listbox"` / `role="option"` (not `role="menu"` — Stitch inconsistency I3). The listbox pattern better represents a selection among persistent options.

### Key Tokens

`--color-bg-elevated`, `--color-border-default`, `--color-action-selected`, `--color-action-primary-bg`

### Accessibility

- `role="listbox"` container with `aria-label="Select theme"`.
- Each option: `role="option"` with `aria-selected`.
- Keyboard: `Up/Down` navigate; `Enter/Space` select.
- Selected theme persists in `localStorage` with key `pcshop-theme`.

### Implementation Constraints

Default theme is Professional (design decision D3). Theme initialization uses an inline `<script>` in `index.html` to prevent flash of incorrect theme.

---

## 19. CartBadge

**Responsibility:** Cart icon button with item count badge overlay.

**Usage locations:** Header (all viewports).

### Props

```typescript
interface CartBadgeProps {
  count: number;
  onClick: () => void;
}
```

**Data ownership:** `count` from cart store.

### Key Tokens

`--color-action-primary-bg` for badge pill; `--color-action-primary-fg` for badge text; `--color-text-primary` for cart icon.

### Accessibility

- `aria-label` dynamically reflects count: `"Cart, ${count} item${count !== 1 ? 's' : ''}"`.
- Badge is `aria-hidden="true"` (count conveyed by aria-label).

### Implementation Constraints

Badge hidden when `count === 0`. Not implemented as a full cart page in Phase 1 scope — clicking may show placeholder. Cart page is out of scope.

---

## 20. Breadcrumbs

**Responsibility:** Page location trail — shows current navigation path.

**Usage locations:** CatalogPage (category path), ProductPage (category > product name).

### Props

```typescript
interface BreadcrumbsProps {
  items: Array<{
    label: string;
    href?: string;              // absent on last (current) item
  }>;
}
```

**Data ownership:** Parent page composes from route params and product data.

### Key Tokens

`--color-text-muted` for separator and non-active items; `--color-text-link` for clickable crumbs; `--size-body-sm`

### Accessibility

- `<nav aria-label="Breadcrumb">` wrapping `<ol>`.
- Current page item: `aria-current="page"`.
- Separator (e.g., `/`) is `aria-hidden="true"`.

### Responsive Behavior

On mobile, breadcrumbs may be truncated to show only the immediate parent. Full trail on tablet and desktop.