# Task 1.11 — Component Catalog, States, Variants and Token Corrections

**Execution date:** 2026-12-02  
**Prompt:** `structure/steps/phase01-specification-ai-design/prompt21.md`  
**Status:** Complete

---

## 1. Task Objective

This task completed the final pre-approval design specification work for PCShop:

1. Document the reorganized phase-based steps directory structure.
2. Fix obsolete file paths across active project documentation.
3. Correct design token contrast values using programmatic validation (Python script) — no LLM arithmetic.
4. Validate all documented solid-color foreground/background pairs against WCAG AA thresholds.
5. Apply proposed token corrections for Gaming, Professional, and Premium themes.
6. Enumerate and count all semantic tokens precisely.
7. Create the full 43-component catalog with props, states, tokens, accessibility, and acceptance criteria.
8. Define component states, variants, dependencies, and showcase specification.
9. Update all affected project documentation.

---

## 2. Phase Directory Organization

The project owner reorganized execution records into phase subdirectories:

```
structure/steps/
├── README.md                               # Created — documents phase convention
└── phase01-specification-ai-design/
    ├── prompt01.md … prompt21.md
    ├── result01.md … result21.md
    ├── promptNN_human_approval.md
    └── capture_screenshots.js
```

**Created:** `structure/steps/README.md` — documents global prompt numbering, file pairing, preservation rules, and rules for future phases.

---

## 3. Corrected Documentation Paths

Three files had references to `structure/steps/result*.md` (old flat path) that were updated to include the phase directory:

| File | Line(s) | Old path | New path |
|------|---------|---------|---------|
| `structure/ai/mcp/playwright.md` | 310 | `structure/steps/capture_screenshots.js` | `structure/steps/phase01-specification-ai-design/capture_screenshots.js` |
| `structure/design/stitch/catalog/README.md` | 50–51 | `structure/steps/result13.md`, `result14.md` | `phase01-specification-ai-design/result13.md`, `result14.md` |
| `structure/design/stitch/catalog/review-v1.md` | 7, 513, 529 | `structure/steps/result13.md`, `result14.md` | `phase01-specification-ai-design/result13.md`, `result14.md` |

No other obsolete references found.

---

## 4. Step 20 Review Findings

The contrast ratio estimates in `result20.md` and `contrast-validation.md` (v1.0) contained several incorrect values due to LLM-generated arithmetic. Key errors found by the Python script:

| Pair | Claimed in result20.md | Script-computed | Error |
|------|----------------------|-----------------|-------|
| `#22D3EE` on `#0A0A0F` | "≈17.5:1" | **10.93:1** | Critically wrong (the 17.5 value was for #F0F0FF on #0A0A0F) |
| `#F0F0FF` on `#16161E` | "≈13.1:1" | **15.94:1** | Incorrect direction |
| `#707090` on `#0A0A0F` | "≈4.5:1 ✓" | **4.15:1 ✗ FAIL** | Claimed as passing; actually fails 4.5:1 |
| `#6B7280` on `#111827` | "≈7.0:1 ✓" | **3.67:1 ✗ FAIL** | Critically wrong; claimed as passing |
| `#FFFFFF` on `#1D4ED8` | "7.9:1" | **6.70:1** | Wrong but still passes |
| `#1A1A1A` on `#FFFFFF` | "19.5:1" | **17.40:1** | Wrong but still passes |

Historical records (`result20.md`) cannot be overwritten. Errors are documented here and in `contrast-validation.md` (v2.0).

---

## 5. Executed Contrast Validation Results

### Validation script

- **Script:** `structure/design/tokens/validation/validate_contrast.py`
- **Input:** `structure/design/tokens/validation/pairs.json` (56 pairs)
- **Output:** `structure/design/tokens/validation/results.txt`
- **Run command:** `python3 validate_contrast.py --input pairs.json --output results.txt`

### Results summary

| Status | Count | Meaning |
|--------|-------|---------|
| PASS | 43 | Mandatory pairs meet their WCAG threshold |
| FAIL | 0 | No unresolved mandatory failures |
| ADVISORY_FAIL | 13 | Non-mandatory — restrictions documented |
| IMPL_VERIFY | 0 | No pairs deferred to browser verification |

**Exit code 0 — no mandatory solid-color failures.**

The 13 advisory failures include:
- Decoration-only tokens (`--color-text-muted` = #9E9E9E in Premium at 2.56:1)
- Original pre-correction values included for reference (e.g., #707090 original)
- Non-text borders that rely on shadow mitigation

---

## 6. Token Corrections Applied

All corrections are proposed design decisions pending final pre-implementation approval (Step 12).

### Gaming

| Token | Original | Corrected | Ratio before | Ratio after | On surface |
|-------|---------|-----------|-------------|------------|------------|
| `--color-text-muted` | #707090 | #8989A5 | 4.15:1 ✗ | 5.82:1 ✓ | #0A0A0F page bg |
| `--color-text-footer-muted` | #707090 | #8989A5 | 4.15:1 ✗ | 5.82:1 ✓ | #0A0A0F footer bg |
| `--color-action-primary-bg` (CTA start) | #8B5CF6 | #7C3AED | 3.75:1 ✗ | 5.05:1 ✓ | #F0F0FF text |
| `--color-action-primary-hover` | #7C3AED | #6D28D9 | 5.05:1 → now default | 6.30:1 ✓ | #F0F0FF text |
| `--color-action-primary-active` | #6D28D9 | #5B21B6 | — | 7.96:1 ✓ | #F0F0FF text |

**Removed:** 20px minimum CTA text size requirement. With #7C3AED (5.05:1), text passes 4.5:1 for all sizes. No minimum size needed.

### Professional

| Token | Original | Corrected | Ratio before | Ratio after |
|-------|---------|-----------|-------------|------------|
| `--color-text-muted` | #6B7280 | #4B5563 | 4.63:1 (page bg); 4.39:1 (secondary) | 7.23:1 (page bg); 6.87:1 (secondary) ✓ |
| `--color-text-footer-muted` | #6B7280 | #9CA3AF | 3.67:1 ✗ on #111827 | 6.99:1 ✓ |

### Premium

| Token | Original | Corrected | Ratio before | Ratio after |
|-------|---------|-----------|-------------|------------|
| `--color-border-interactive` | #B8B4AA | #7A7A7A | 2.07:1 ✗ on white | 4.30:1 ✓ |
| `--color-text-muted` | #9E9E9E | Retained (decoration-only) | 2.56:1 | No change — documented as decoration |

**Note on `--color-text-muted`:** Premium `--color-text-secondary` (#5C5C5C = 6.40:1) already serves as the accessible muted text token. `--color-text-muted` is explicitly decoration-only and must not be used for readable text.

---

## 7. Token Inventory and Validation

### Semantic token count

| Category | Token count |
|----------|------------|
| Surface tokens | 10 |
| Text tokens | 9 |
| Action tokens | 11 |
| Border/Focus tokens | 6 |
| Status tokens | 11 |
| Typography tokens | 17 |
| Layout tokens | 9 |
| Effects tokens | 12 |
| Z-index tokens | 6 |
| **Total semantic tokens** | **91** |

Additionally: 10 component-scoped tokens in `component-tokens.md`.

### Token validation status

| Check | Result |
|-------|--------|
| Unique semantic token names | ✓ — 91 unique names across semantic-tokens.md |
| All primitive references resolve | ✓ — primitives.md defines all referenced `--primitive-*` names |
| No circular references | ✓ — primitives reference raw values; semantics reference primitives; components reference semantics |
| Complete effective values — 3 themes | ✓ — All 91 tokens have values in premium.md, gaming.md, professional.md (`:root` baseline from professional.md) |
| Explicit inheritance | ✓ — `:root` = professional values; premium and gaming override all deviations |
| Consistent token types/units | ✓ — colors as hex or rgba; sizes in px or rem; z-index as integers |
| Required action state tokens | ✓ — default, hover, active, disabled per theme |
| Gradient token naming | ✓ — `--color-action-primary-bg` (start) + `--color-action-primary-bg-end` (end) |
| Semantic ↔ theme file consistency | ✓ — spot-checked; no unresolved discrepancy |

### Unresolved inconsistencies

| Item | Description |
|------|-------------|
| Premium `--color-text-muted` (#9E9E9E) | Decoration only — 2.56:1; must not be used for readable text; documented restriction |
| All card borders | Fail WCAG 1.4.11 (3:1 non-text) in isolation; shadow mitigation documented; test in browser |
| Gaming gradient CTA | Exact mid-gradient contrast unverifiable from tokens; endpoint ratios verified (5.05:1 → 13.29:1) |
| TailwindCSS version | Assumed v3; must confirm before Frontend Foundation |
| D8 currency convention | Unresolved; mock format `$1,799` used; confirm at implementation |

---

## 8. Component Catalog Coverage

**43 components** specified across 4 categories and 9 files:

| Category | File | Components |
|----------|------|-----------|
| UI Primitives | `ui-primitives.md` | 1–11 (Button, IconButton, Input, Radio, Select, Badge, Card, Skeleton, Spinner, Dialog, Drawer) |
| Application Shell | `application-shell.md` | 12–20 (Header through Breadcrumbs) |
| Product & Catalog | `product-and-catalog.md` | 21–36 (ProductCard through RelatedProducts) |
| Page Sections | `page-sections.md` | 37–43 (HeroBanner through NotFoundContent) |

Each component specification includes: ID, responsibility, usage locations, TypeScript props contract (documentation), data ownership, events/callbacks, visual variants, interaction states, required tokens, theme-specific presentation, responsive behavior, accessibility requirements, state ownership, dependencies, implementation constraints, test scenarios, acceptance criteria, and design artifact references.

---

## 9. Component States

**File:** `structure/design/components/component-states.md`

States defined per component, categorized as:
- Visual interaction (hover, focus, active)
- Application (loading, open, expanded, selected)
- Server request (loading, error, success)
- Business domain (in-stock, out-of-stock, missing image, discontinued)

Key state decisions:
- `prefers-reduced-motion`: all transitions disabled; dialogs/drawers show/hide immediately
- `aria-disabled` preferred over HTML `disabled` for buttons (keeps element focusable for screen readers)
- FilterDrawer staged state: **preserved in memory** on viewport resize; discarded only on explicit Cancel or Escape
- All animation durations reference `--motion-*` tokens

---

## 10. Component Variants

**File:** `structure/design/components/component-variants.md`

Key variant decisions:

| Component | Decision |
|-----------|---------|
| Button | CSS tokens only; Gaming gradient via `background-image`; no `.gaming.tsx` file |
| ProductCard | CSS token approach preferred; structural variants deferred until confirmed necessary |
| HeroBanner | Named presentation variants (editorial, atmospheric, commercial) justified by layout differences |
| SearchInput vs SearchOverlay | Distinct components; Header decides which to render by theme + viewport |
| FilterPanel vs FilterDrawer | Separate viewport-context components sharing same filter state |
| ProductGrid | Context-dependent columns (not universal theme rules); Gaming 4-col on CatalogPage wide-desktop only |

---

## 11. Component Dependency Hierarchy

**File:** `structure/design/components/component-dependencies.md`

6-layer hierarchy:
1. Infrastructure (stores, tokens, API services)
2. UI Primitives
3. Application Shell
4. Domain Components
5. Page Sections
6. Pages

**Anti-circular rules:**
- UI Primitives never import Domain or Page components
- Domain components never import Page components
- API calls happen only at page level or in hooks — never in presentational components

---

## 12. Recommended Implementation Order

6 implementation stages defined in `component-dependencies.md`:

1. Infrastructure + UI Primitives (16 items: tokens → stores → Button → Drawer)
2. Application Shell (25: Navigation → Header)
3. Domain primitives (33: ProductPrice → ProductDescription)
4. Domain composites (41: FilterSection → RelatedProducts)
5. Page sections (48: EmptyState → PurchaseSection)
6. Pages (52: NotFoundPage → ProductPage)

---

## 13. Component Showcase Specification

**File:** `structure/design/components/component-showcase.md`

Specified:
- Development-only tool; isolated from production navigation
- Theme switching (same `themeStore`)
- 5 viewport presets (375px → 1440px)
- All variant + state coverage per component
- Mock data fixtures (not live API)
- Accessibility validation views
- Visual regression target: ~600–900 screenshots (43 components × 3 themes × 3 viewports × 2–3 states)

**Implementation technology deferred** — decision between custom routes, Storybook, Ladle, or similar is pending approval. Specification is technology-agnostic.

---

## 14. Future AI Implementation Workflow

Documented in `structure/design/components/README.md`:

1. Find the existing component specification.
2. Read required design tokens from `structure/design/tokens/`.
3. Check relevant page specification in `structure/design/pages/`.
4. Identify reusable dependencies in `component-dependencies.md`.
5. Implement the smallest required component first (dependency order).
6. Validate all applicable themes.
7. Validate applicable interaction states.
8. Validate responsive behavior.
9. Execute relevant tests.
10. Report deviations from specification.

---

## 15. Created and Modified Files

### Created

| File | Description |
|------|-------------|
| `structure/steps/README.md` | Phase directory convention, global numbering, file pairing, preservation rules |
| `structure/design/components/README.md` | Catalog overview, 43-component inventory, AI workflow |
| `structure/design/components/ui-primitives.md` | Components 1–11 specifications |
| `structure/design/components/application-shell.md` | Components 12–20 specifications |
| `structure/design/components/product-and-catalog.md` | Components 21–36 specifications |
| `structure/design/components/page-sections.md` | Components 37–43 specifications |
| `structure/design/components/component-states.md` | All states, transitions, accessibility announcements |
| `structure/design/components/component-variants.md` | Visual, size, responsive, theme variants |
| `structure/design/components/component-dependencies.md` | Dependency hierarchy; implementation order |
| `structure/design/components/component-showcase.md` | Internal showcase specification |
| `structure/steps/phase01-specification-ai-design/result21.md` | This file |

### Modified

| File | Change |
|------|--------|
| `structure/design/tokens/gaming.md` | Corrected: `--color-text-muted`, `--color-text-footer-muted`, CTA gradient start/hover/active; removed 20px CTA requirement |
| `structure/design/tokens/professional.md` | Corrected: `--color-text-muted`, `--color-text-footer-muted`; updated contrast table; updated restriction note |
| `structure/design/tokens/premium.md` | Corrected: `--color-border-interactive`; updated contrast table; added border correction note |
| `structure/design/tokens/contrast-validation.md` | Rewritten as v2.0 — all values replaced with script-computed values; erroneous estimates removed |
| `structure/ai/mcp/playwright.md` | Fixed obsolete path: `structure/steps/capture_screenshots.js` |
| `structure/design/stitch/catalog/README.md` | Fixed 2 obsolete paths to result13/result14 |
| `structure/design/stitch/catalog/review-v1.md` | Fixed 3 obsolete paths to result13/result14 |
| `structure/plan_design.md` | Steps 10–11 marked done with deliverables |
| `structure/plan_frontend_testing.md` | Fixed Gaming 4-col conflict; fixed FilterDrawer staged state conflict |
| `structure/design/design-phase-summary.md` | Updated to v1.4; Steps 10–11 done; Step 12 pending |
| `structure/progress.md` | Task 1.11 added; Steps 10–11 done; blocking items updated; Notes expanded |

---

## 16. Remaining Architectural Decisions

| Decision | Status | Action |
|----------|--------|--------|
| Final pre-implementation approval (Step 12) | **Pending** | Human review and sign-off on all design docs |
| TailwindCSS version | **Unresolved** (assumed v3) | Confirm v3 vs v4 before Frontend Foundation |
| D8 currency convention | **Unresolved** | Confirm format (`$1,799` vs other) at implementation |
| Component showcase technology | **Deferred** | Custom vs Storybook vs alternative; decide before Phase 4 |
| Playwright MCP browser launch | **Unverified** | Launch in next Claude Code session to confirm Firefox works |
| ProductCard Gaming structural variant | **Deferred** | Confirm CSS-token approach is sufficient before creating separate files |
| MobileStickyPurchaseCTA | **Deferred** | From initial implementation scope; add in Phase 5 |

---

## 17. Remaining Risks and Blockers

| Risk | Severity | Mitigation |
|------|----------|-----------|
| Step 12 approval not received | **Blocking** — cannot write React code without it | Complete documentation for review; schedule approval |
| TailwindCSS v4 would break assumed config | High | Confirm version before Frontend Foundation |
| Card borders fail WCAG 1.4.11 in isolation | Medium | Shadow-based mitigation; test in browser with axe-core |
| Gaming gradient CTA mid-gradient contrast unverified | Medium | Endpoint ratios verified; test rendered gradient at implementation |
| result20.md errors remain in historical record | Low | Documented in result21.md and contrast-validation.md v2.0; historical record preserved |

---

## 18. Readiness for Final Design Approval

All Design Steps 1–11 are complete. The following documentation is ready for Step 12 human review:

**Design baseline (Steps 1–9):**
- Visual requirements: `structure/design/visual-requirements.md`
- Theme specifications: `structure/design/themes/`
- Design baselines: `structure/design/stitch/*/approved-design-guidance.md` (9 files)
- Page specifications: `structure/design/pages/` (4 files)
- Responsive spec: `structure/design/responsive-design.md` + `responsive-component-matrix.md`
- Design system: `structure/design/design-system.md`
- Design tokens: `structure/design/tokens/` (9 files, corrected)
- Contrast validation: `structure/design/tokens/validation/` (script + results)

**Component specification (Steps 10–11):**
- Component catalog: `structure/design/components/` (10 files, 43 components)

**Unresolved items (non-blocking for Step 12 review):**
- D8: Currency format — confirm at implementation
- TailwindCSS version — confirm before coding
- Showcase technology — decide before Phase 4

---

## 19. Task Completion Status

| Item | Status |
|------|--------|
| Steps directory README | ✓ Complete |
| Obsolete path corrections | ✓ Complete (3 files) |
| Token corrections (all 3 themes) | ✓ Complete |
| Programmatic contrast validation | ✓ Complete (script + pairs + results) |
| contrast-validation.md v2.0 | ✓ Complete |
| Semantic token count | ✓ Exact: 91 semantic + 10 component |
| Component catalog (43 components) | ✓ Complete |
| Component states | ✓ Complete |
| Component variants | ✓ Complete |
| Component dependencies | ✓ Complete |
| Component showcase spec | ✓ Complete |
| Project documentation updates | ✓ Complete |
| result21.md | ✓ This file |
| **Overall task** | **Complete** |