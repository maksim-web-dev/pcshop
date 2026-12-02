# React Component Skill — Context Map

Maps component task types to the minimum required authoritative context.
Load only what the specific task needs. Do not load all catalog files for a single component.

---

## Task → Required Context

| Task | Required files | Optional | Never load |
|------|---------------|----------|------------|
| UI primitive implementation (Button, Input, Badge, etc.) | Component spec from `ui-primitives.md` + `semantic-tokens.md` + one theme token file | `component-states.md` if state coverage is complex | All catalog files; all 3 theme files; Stitch HTML |
| Domain component (ProductCard, FilterPanel, etc.) | Component spec from `product-and-catalog.md` + `semantic-tokens.md` + relevant theme token file | `responsive-design.md` for responsive behavior | Unrelated catalog files; Stitch HTML |
| Page implementation | `design/pages/{page}.md` + `design/stitch/{page}/{theme}/approved-design-guidance.md` + `design-system.md` + `semantic-tokens.md` + one theme token file | `responsive-design.md` | All 9 guidance files; all Stitch HTML; all theme files |
| Token usage check | `semantic-tokens.md` + affected theme file only | `component-tokens.md` for layout tokens | Full design documentation |
| Responsive behavior | `responsive-design.md` + `responsive-component-matrix.md` + component spec | Page spec for page-level context | All 9 guidance files; Stitch HTML |
| Accessibility audit | `design-system.md §6` + `component-states.md` | Running app via Playwright | Token specs; Stitch HTML |
| TypeScript contract definition | Component spec + `structure/project.md` CONTRACT section | `shared/` types | Backend implementation files |
| Component test creation | Component source file being tested + `plan_frontend_testing.md` | Page spec for behavior requirements | Design guidance files; token files |
| Refactoring | Component source file + CLAUDE.md architecture rules | Component spec for behavioral requirements | Design guidance files |
| Implementation brief (planning only) | Component spec + `semantic-tokens.md` + relevant theme token file | Design-system skill for resolved token values | Stitch HTML |

---

## Component Catalog Location

| Component group | Catalog file | Components (#) |
|----------------|-------------|----------------|
| UI primitives (#1–11) | `structure/design/components/ui-primitives.md` | Button, IconButton, Input, Radio, Select, Badge, Card, Skeleton, Spinner, Dialog, Drawer |
| Application shell (#12–20) | `structure/design/components/application-shell.md` | Header, Navigation, NavigationDrawer, Footer, SearchInput, SearchOverlay, ThemeSwitcher, CartBadge, Breadcrumbs |
| Product and catalog (#21–36) | `structure/design/components/product-and-catalog.md` | ProductCard, ProductGrid, ProductPrice, AvailabilityIndicator, FilterPanel, FilterDrawer, FilterSection, FilterChip, SortSelect, ResultsCount, Pagination, ProductGallery, QuantitySelector, SpecificationTable, ProductDescription, RelatedProducts |
| Page sections (#37–43) | `structure/design/components/page-sections.md` | HeroBanner, CategoryGrid, FeaturedProducts, PurchaseSection, EmptyState, ErrorState, NotFoundContent |
| Component states reference | `structure/design/components/component-states.md` | — |
| Component variants reference | `structure/design/components/component-variants.md` | — |

---

## Token File Location

| Scope | File |
|-------|------|
| Semantic baseline (all themes) | `structure/design/tokens/semantic-tokens.md` |
| Primitive values | `structure/design/tokens/primitives.md` |
| Premium theme overrides | `structure/design/tokens/premium.md` |
| Gaming theme overrides | `structure/design/tokens/gaming.md` |
| Professional baseline | `structure/design/tokens/professional.md` |
| Component-specific tokens | `structure/design/tokens/component-tokens.md` |
| Tailwind mapping | `structure/design/tokens/tailwind-mapping.md` |

---

## Source-of-Truth Hierarchy

When sources conflict, follow this priority (highest wins):

1. `structure/project.md` CONTRACT section (API fields, pagination, filters)
2. Human-approved decisions (D1–D7, visual baseline, Phase 1 approval)
3. `structure/design/design-system.md` (token architecture, component contracts)
4. Per-page approved design guidance (`stitch/{page}/{theme}/approved-design-guidance.md`)
5. Page specifications (`design/pages/{page}.md`)
6. Stitch HTML (visual reference only — not production code)

Never silently resolve a conflict. Report it explicitly.

---

## Anti-Patterns to Avoid

- Loading all 5 catalog files for a single component task.
- Loading all 3 theme token files when only one theme is relevant.
- Loading all 9 approved-design-guidance files for a component spec question.
- Using Stitch HTML as a code reference rather than a visual reference.
- Loading backend source files for a frontend component task.
