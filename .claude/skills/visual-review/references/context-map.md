# Visual Review Skill — Context Map

For each review subject type, load only the files listed. Do not load all design documentation for a targeted review.

---

## Review Subject → Required Context

| Review subject | Required context files |
|---------------|----------------------|
| Single UI component (e.g., Button, Input) | Component spec from catalog + `semantic-tokens.md` + relevant theme token file |
| Application shell component (Header, Footer) | `application-shell.md` + `semantic-tokens.md` + all 3 theme token files + relevant viewport section of `responsive-design.md` |
| Domain component (ProductCard, FilterPanel) | `product-and-catalog.md` + `semantic-tokens.md` + relevant theme token file |
| Full page — single theme | `approved-design-guidance` (page × theme) + page spec + `design-system.md` + `semantic-tokens.md` + relevant theme token file |
| Full page — all themes | All 3 `approved-design-guidance` (page × all themes) + page spec + `design-system.md` + `semantic-tokens.md` + all 3 theme token files |
| Responsive layout only | `responsive-design.md` + component spec + page spec |
| Token usage only | `semantic-tokens.md` + affected theme token file(s) |

**Anti-pattern:** Loading all 9 approved-design-guidance files for a single-component review. This saturates context with irrelevant detail.

---

## Approved Design Guidance File Paths

| Page | Theme | File |
|------|-------|------|
| HomePage | Premium | `structure/design/stitch/homepage/premium/approved-design-guidance.md` |
| HomePage | Gaming | `structure/design/stitch/homepage/gaming/approved-design-guidance.md` |
| HomePage | Professional | `structure/design/stitch/homepage/professional/approved-design-guidance.md` |
| CatalogPage | Premium | `structure/design/stitch/catalog/premium/approved-design-guidance.md` |
| CatalogPage | Gaming | `structure/design/stitch/catalog/gaming/approved-design-guidance.md` |
| CatalogPage | Professional | `structure/design/stitch/catalog/professional/approved-design-guidance.md` |
| ProductPage | Premium | `structure/design/stitch/product/premium/approved-design-guidance.md` |
| ProductPage | Gaming | `structure/design/stitch/product/gaming/approved-design-guidance.md` |
| ProductPage | Professional | `structure/design/stitch/product/professional/approved-design-guidance.md` |
| NotFoundPage | All themes | `structure/design/pages/not-found.md` (no Stitch guidance; spec is authoritative) |

---

## Component Catalog File Paths

| Catalog | Components |
|---------|-----------|
| `structure/design/components/ui-primitives.md` | 1–11: Button, IconButton, Input, Radio, Select, Badge, Card, Skeleton, Spinner, Dialog, Drawer |
| `structure/design/components/application-shell.md` | 12–20: Header, Navigation, NavigationDrawer, Footer, SearchInput, SearchOverlay, ThemeSwitcher, CartBadge, Breadcrumbs |
| `structure/design/components/product-and-catalog.md` | 21–36: ProductCard, ProductGrid, ProductPrice, AvailabilityIndicator, FilterPanel, FilterDrawer, FilterSection, FilterChip, SortSelect, ResultsCount, Pagination, ProductGallery, QuantitySelector, SpecificationTable, ProductDescription, RelatedProducts |
| `structure/design/components/page-sections.md` | 37–43: HeroBanner, CategoryGrid, FeaturedProducts, PurchaseSection, EmptyState, ErrorState, NotFoundContent |
| `structure/design/components/component-states.md` | All states for all 43 components |

---

## Token File Paths

| Token file | Contents |
|-----------|---------|
| `structure/design/tokens/semantic-tokens.md` | 91 required semantic tokens — baseline definitions |
| `structure/design/tokens/premium.md` | Premium theme override values |
| `structure/design/tokens/gaming.md` | Gaming theme override values |
| `structure/design/tokens/professional.md` | Professional theme values (also :root baseline) |
| `structure/design/tokens/component-tokens.md` | 11 component layout tokens + 9 theme overrides |

---

## Source-of-Truth Hierarchy for Reviews

When the approved-design-guidance conflicts with another source, resolve in this order (highest wins):

1. Human-approved decisions (D1–D7, visual baseline, Phase 1 approval)
2. `structure/design/stitch/{page}/{theme}/approved-design-guidance.md` — per-page per-theme authority
3. `structure/design/design-system.md` — token architecture and component contracts
4. Canonical token specifications (`semantic-tokens.md` + theme files)
5. Component specifications (catalog files)
6. Page specifications (`structure/design/pages/{page}.md`)

Report conflicts explicitly. Never silently invent a resolution.
