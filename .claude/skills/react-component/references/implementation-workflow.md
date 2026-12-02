# React Component Skill — Implementation Workflow

Detailed reference for implementing PCShop React components. Supplements SKILL.md. Use this document when you need implementation depth beyond the SKILL.md summary.

---

## 1. Identify Component and Scope

Before loading any context, establish:

- **Component name** — matches the catalog entry (e.g., `Button`, `ProductCard`).
- **Task type** — implementation, refactoring, test-only, planning brief.
- **Target layer** — UI primitive, application shell, domain component, or page section.
- **Authorization status** — production React code requires explicit authorization. Planning briefs do not.

For a planning brief: complete steps 2–7 and deliver the brief. Stop before step 9.

---

## 2. Locate Catalog Specification

Load the minimum relevant catalog file (see context-map.md):

- UI primitives → `structure/design/components/ui-primitives.md`
- Product and catalog → `structure/design/components/product-and-catalog.md`
- Application shell → `structure/design/components/application-shell.md`
- Page sections → `structure/design/components/page-sections.md`

The catalog spec is the authoritative behavioral contract for the component. It defines:
- Purpose and responsibility
- Required and optional props
- Visual states
- Interaction behavior
- Theme-specific notes

---

## 3. Load Design Tokens and Guidance

**Preferred:** Invoke the design-system skill (`/design-system`) to get resolved token values, contrast validation, and specification compliance.

**Fallback (if skill is unavailable):**
1. Load `structure/design/tokens/semantic-tokens.md`
2. Load the relevant theme token file for the task (or all three for cross-theme work)
3. Run `python3 structure/design/tokens/validation/token_resolver.py` for validation
4. Report the fallback explicitly

**Token usage rules:**
- Use only canonical semantic token names (e.g., `--color-action-primary-bg`)
- Never use hardcoded hex or raw Tailwind color values
- Component tokens (`--header-height-desktop`, etc.) are for layout/structural values only
- Identify whether a value comes from the professional baseline or a theme override

---

## 4. Architectural Constraints

### Single codebase rule

Implement one `ComponentName.tsx` serving all three themes via CSS tokens. Only create `ComponentName.gaming.tsx` if there is a confirmed structural JSX difference (a different element tree, not just different token values). Currently all 43 specified components have no confirmed structural differences.

### Component isolation rule

A `ui/` component does not:
- Import from stores (`uiStore`, `cartStore`, `themeStore`)
- Call API services or hooks that fetch data
- Import from React Router (`useNavigate`, `Link`)

If a `ui/` component needs behavior from these, it receives it via props (callbacks, data, `href` strings).

### File and directory structure

```
frontend/src/
├── components/ui/Button/
│   ├── Button.tsx          # component implementation
│   ├── Button.test.tsx     # unit tests
│   └── index.ts            # re-export
├── components/ProductCard/
│   ├── ProductCard.tsx
│   ├── ProductCard.test.tsx
│   └── index.ts
```

---

## 5. TypeScript Props Contract

Checklist for every component interface:

```ts
// 1. Named interface (not inline type)
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  // 2. Explicit variant and size enums
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  // 3. Loading state prop (separate from disabled)
  isLoading?: boolean;
  // 4. Event callbacks named on[Action]
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  // 5. Children typed
  children: React.ReactNode;
}
```

**Rules:**
- Extend native HTML attribute interfaces where appropriate (`React.ButtonHTMLAttributes`, `React.InputHTMLAttributes`, etc.)
- Discriminated unions for mutually exclusive states: `status: 'idle' | 'loading' | 'error' | 'success'`
- `field?: Type` for optional; `field: Type | null` for nullable required fields
- Do not invent backend API fields not in `structure/project.md` CONTRACT section
- Use types from `shared/` for data types shared between frontend and backend

---

## 6. Component States

For the component's applicable states, define the CSS token usage and accessibility behavior:

| State | CSS approach | Accessibility |
|-------|-------------|---------------|
| Default | No modifier class | Base semantic HTML |
| Hover | `:hover` pseudo-class + CSS token | No ARIA needed |
| Focus-visible | `:focus-visible` + `--color-focus-ring` | Visible ring required |
| Active | `:active` pseudo-class | No ARIA needed |
| Selected | CSS class `.is-selected` | `aria-selected="true"` |
| Disabled (form input) | Native `disabled` attribute | Removed from tab order |
| Disabled (CTA button) | `aria-disabled="true"` + pointer/keyboard suppression | Remains in tab order |
| Loading | `aria-busy="true"` + spinner | `aria-live` announcement |
| Error | CSS class `.has-error` + error message | `aria-describedby` to error |
| Empty | Conditional render | Meaningful empty state text |

Only implement states that apply to the specific component.

---

## 7. Design System Integration

**Using the design-system skill:**

Invoke `/design-system` to get:
- Resolved token values per theme for the component
- Contrast validation results for the component's color pairs
- Component specification compliance check
- Any specification conflicts

**Without the design-system skill:**

Load the minimum token files, run validators manually, and document the fallback:
```
cd structure/design/tokens/validation
python3 token_resolver.py           # validates token integrity
python3 validate_contrast.py        # validates contrast pairs
```

**Token resolution chain (for reference):**
- Gaming override → Professional baseline → Primitives
- Premium override → Professional baseline → Primitives
- Professional → Primitives

If a component spec references a token not found in the validation output, report it as a blocker.

---

## 8. State Management Integration

**For `ui/` components:** props and callbacks only. No store imports.

**For domain components that need store access:**
```ts
// Hook wraps store access — component receives plain props
function useProductCardData(productId: string) {
  const addToCart = useCartStore((s) => s.addItem);
  const { data: product } = useQuery({ queryKey: ['product', productId], ... });
  return { product, addToCart };
}

// Component receives plain props
interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}
```

**TanStack Query queryKey convention:**
```ts
queryKey: ['products', { page, search, filters, sort }]  // OK — URL params in key
queryKey: ['products', theme, { page }]                   // WRONG — theme is CSS-only
```

---

## 9. Implementation Checklist (before marking complete)

- [ ] TypeScript interface defined and exported
- [ ] Component renders without TypeScript errors (`npx tsc --noEmit`)
- [ ] All applicable states handled
- [ ] Semantic HTML used (`<button>` not `<div onClick>`)
- [ ] Only semantic CSS tokens used (no hardcoded hex)
- [ ] Disabled behavior correct (native vs. `aria-disabled` per element type)
- [ ] Loading state: `aria-busy`, announcement, duplicate submission prevented
- [ ] Focus ring visible (`:focus-visible`, `--color-focus-ring`)
- [ ] `prefers-reduced-motion` respected
- [ ] Mobile touch targets ≥ 44px for primary CTAs
- [ ] Unit tests cover all variants and states
- [ ] Validation commands executed and pass

---

## 10. Remaining Limitations (Phase 2)

The following cannot be fully implemented or verified in Phase 2:

| Limitation | Unblocked by |
|-----------|-------------|
| Frontend TypeScript compile (`npx tsc --noEmit`) | Phase 3 — frontend initialization |
| Vitest + RTL unit tests (`npm test`) | Phase 3 — frontend initialization |
| Playwright E2E and visual regression | Phase 5 — frontend implementation complete |
| WCAG compliance (contrast, focus geometry) | Phase 3+ — Playwright browser verification |
| Component showcase rendering | Phase 3 — dev showcase setup |
| Required component token refs in catalog specs | Architecture change required (not yet implemented) |

Document any limitation explicitly. Do not claim verified behavior that requires browser-stage confirmation.
