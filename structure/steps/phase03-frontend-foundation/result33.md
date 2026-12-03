# Result 33 — Theme Management and ThemeSwitcher

**Prompt:** prompt33.md  
**Task:** 3.3 — Theme Management and ThemeSwitcher  
**Date:** 2026-12-03  
**Status:** Complete

---

## Summary

Task 3.3 implemented production-ready theme management for the PCShop React application: a Zustand store with safe localStorage persistence, a bootstrap FOIC-prevention script, a DOM synchronization subscription, and the production ThemeSwitcher component following the ARIA listbox pattern. Additionally, the CSS token validator was rewritten (v2) with scope-aware duplicate detection and var() reference validation.

---

## Files Created or Modified

### New source files

| File | Description |
|------|-------------|
| `frontend/src/store/themeStore.ts` | Zustand theme store: safe persistence, idempotent setTheme, error handling |
| `frontend/src/components/app-shell/ThemeSwitcher.tsx` | Listbox/option ARIA, roving tabindex, keyboard nav, icon+list variants |
| `frontend/src/test/themeStore.test.ts` | 11 Vitest unit tests (store behavior and error branches) |
| `frontend/src/test/ThemeSwitcher.test.tsx` | 19 Vitest + RTL tests (rendering, pointer, keyboard, store integration) |
| `frontend/e2e/theme-management.spec.ts` | 13 Playwright E2E tests (12 required scenarios + Home/End) |

### Modified source files

| File | Change |
|------|--------|
| `frontend/src/types/theme.ts` | Added THEME_NAMES, THEME_DEFAULT, THEME_STORAGE_KEY, isThemeName guard |
| `frontend/index.html` | Bootstrap IIFE for FOIC prevention; Google Fonts preconnect; documented key/format |
| `frontend/src/main.tsx` | Module-scope DOM sync subscription (initial + subscribe) |
| `frontend/src/components/dev/TokenPreview.tsx` | Refactored to useThemeStore; role="note" on dev warning |
| `frontend/src/App.tsx` | dev/prod split via import.meta.env.DEV |
| `frontend/e2e/tokens.spec.ts` | Exact value assertions for all three themes; Tailwind pipeline test; reduced-motion assertion |
| `frontend/package.json` | engines: node >=24.0.0 |

### Validator changes

| File | Change |
|------|--------|
| `structure/design/tokens/validation/validate_css_tokens.py` | Rewritten v2: scope-aware duplicate detection, var() reference validation, circular detection, `--themes-dir` CLI argument |
| `structure/design/tokens/validation/test_validation.py` | 8 new tests (TestCSSValidatorFixtures), total 33 |

### Artifacts

| File | Description |
|------|-------------|
| `artifacts/step33/desktop-professional.png` | Desktop 1440×900, professional theme |
| `artifacts/step33/desktop-premium.png` | Desktop 1440×900, premium theme |
| `artifacts/step33/desktop-gaming.png` | Desktop 1440×900, gaming theme |
| `artifacts/step33/mobile-professional.png` | Mobile 390×844, professional theme |
| `artifacts/step33/mobile-premium.png` | Mobile 390×844, premium theme |
| `artifacts/step33/mobile-gaming.png` | Mobile 390×844, gaming theme |
| `artifacts/step33/npm-audit-all.json` | 8 vulnerabilities (all require major version bumps — deferred) |
| `artifacts/step33/npm-audit-prod.json` | 2 production vulnerabilities (react-router HIGH, react-router-dom MODERATE) |

---

## Architecture Decisions

### 1. Persistence format: raw string (not JSON envelope)

The bootstrap script in `index.html` runs before React and must be able to read the stored theme without JSON.parse. The themeStore therefore writes a raw string (`'professional'`, `'premium'`, `'gaming'`) directly via `localStorage.setItem('pcshop-theme', next)`. An intentional duplication exists: both the bootstrap IIFE and themeStore hardcode the key string — documented with inline comments explaining why.

### 2. DOM synchronization: module-scope subscription (not useEffect)

DOM sync via `document.documentElement.dataset.theme` is handled in `frontend/src/main.tsx` at module scope (not inside a React component or useEffect). This ensures:
- Initial sync happens before React first render
- All future store changes propagate without depending on a component being mounted
- React StrictMode double-invocation does not affect correctness

### 3. ThemeSwitcher focus state: keyboardPos nullable pattern

The roving-tabindex position uses `const [keyboardPos, setKeyboardPos] = useState<number | null>(null)` with `const focusedIndex = keyboardPos !== null ? keyboardPos : THEME_NAMES.indexOf(theme)`. When `keyboardPos` is null (no active keyboard navigation), `focusedIndex` is derived from the live store `theme` value — so external `setTheme` calls are reflected automatically. This avoids both a stale `focusedIndex` state and the ESLint `react-hooks/set-state-in-effect` rule that blocks `setState` inside `useEffect`.

### 4. ARIA: listbox, not menu

ThemeSwitcher uses `role="listbox"` / `role="option"` / `aria-selected`. The menu/menuitem pattern is incorrect here because theme selection is persistent state, not a transient action.

---

## Validation Results

### TypeScript
```
Exit: 0 (strict mode, no errors)
```

### ESLint
```
Exit: 0 (no errors)
```

### Unit tests
```
Tests  32 passed (3 test files)
  themeStore.test.ts:    11/11 PASS
  ThemeSwitcher.test.tsx: 19/19 PASS
  App.smoke.test.tsx:      2/2  PASS
```

Note: ThemeSwitcher keyboard tests emit React act() warnings (programmatic `.focus()` triggers state updates outside act()); warnings are non-failing.

### E2E tests
```
28 passed (3 spec files)
  app.smoke.spec.ts:          3/3  PASS
  theme-management.spec.ts:  13/13 PASS
  tokens.spec.ts:            12/12 PASS
```

### Production build
```
Exit: 0
dist/assets/index-*.js:   179KB (gzip: 57KB)
dist/assets/index-*.css:   28KB (gzip:  6KB)
TokenPreview: 0 occurrences in production bundle (correctly excluded)
```

### Python validators
```
token_resolver.py:              PASS
validate_contrast.py:           67 PASS, 0 FAIL, 0 TOKEN_ERROR, 13 ADVISORY_FAIL, 7 IMPL_VERIFY, Exit 0
validate_css_tokens.py --strict: PASS, Exit 0
test_validation.py -q:          33/33 PASS
```

### Browser console (E2E session)
```
Errors:   0
Warnings: 51
  - 2x React Router future-flag warnings (expected from react-router-dom v6)
  - 49x Firefox glyph-bbox corrections for Rajdhani woff2 (upstream font file issue, non-blocking)
```

---

## Code Review Findings and Resolutions

| ID | Severity | Finding | Resolution |
|----|----------|---------|------------|
| C1 | Critical | `aria-controls` removed when popover closes (`open ? listboxId : undefined`) | Changed to unconditional `aria-controls={listboxId}` |
| M2 | Major | `role="banner"` on dev warning `<div>` in TokenPreview (landmark misuse) | Changed to `role="note"` |
| M3 | Major | `focusedIndex` not resynchronized on external theme change | Replaced with `keyboardPos` nullable pattern; `focusedIndex` derived from `theme` when `keyboardPos` is null |

---

## Known Limitations and Open Items

### Fonts remain on Google Fonts CDN (TD-10)

Self-hosted WOFF2 integration was deferred. All four families (Inter, DM Sans, Playfair Display, Rajdhani) load via CDN. The Rajdhani font file has 49 glyph-bbox issues reported by Firefox — an upstream Google Fonts woff2 quality issue. Recorded as TD-10 in technical-debt.md.

### Design conflicts deferred to owner approval

- C-01: layout-max-width discrepancy (1200px stitch vs 1440px spec)
- C-02: professional homepage max-width
- C-03: gaming badge radius override

### IMPL_VERIFY pairs (7)

Require browser-stage Playwright verification; deferred to Phase 3–6 per original plan.

### act() warnings in ThemeSwitcher tests

Keyboard tests emit non-failing RTL act() warnings from programmatic `.focus()` calls triggering state updates outside act(). Tests pass. Wrapping bare `.focus()` calls in `act()` is a future test-ergonomics improvement.

---

## QA Sign-off

**Status: PASS**  
All test gates cleared. Three code review corrections applied and verified. Font loading correctly documented. TokenPreview excluded from production bundle confirmed. No blocking concerns.