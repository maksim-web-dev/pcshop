# Visual Review Skill — Deviation Report Template

Use this template for every review invocation. Fill all fields. Remove example rows before saving.

---

## Template

```markdown
## Visual Review Report
Subject: {page name | component name}
Theme: {premium | gaming | professional | all}
Viewport: {390px | 768px | 1440px | all}
Mode: {static | browser}
Review date: {YYYY-MM-DD}
Reference: {approved-design-guidance path | component spec}

### Summary
Overall status: {PASS | FAIL | PENDING_FIXES | IMPL_VERIFY}
Critical: {count}
Major: {count}
Minor: {count}
Cosmetic: {count}
IMPL_VERIFY: {count}

### Findings

| # | Component | Dimension | Severity | Deviation | Evidence | Suggested fix |
|---|-----------|-----------|----------|-----------|----------|---------------|
| 1 | {name} | {dimension} | {severity} | {description} | {reference} | {action} |

### IMPL_VERIFY items

| # | Check | Reason | Deferred to |
|---|-------|--------|-------------|
| 1 | {check name} | {why static analysis cannot verify} | Phase 3+ Playwright |

### Review conclusion

{One paragraph: overall status, critical issues that must be fixed, minor items that may be accepted, deferred IMPL_VERIFY items.}
```

---

## Field Definitions

| Field | Required | Values / format |
|-------|----------|----------------|
| Subject | Yes | Page name or component name |
| Theme | Yes | `premium`, `gaming`, `professional`, or `all` |
| Viewport | Yes | `390px`, `768px`, `1440px`, or `all` |
| Mode | Yes | `static` (Mode A) or `browser` (Mode B) |
| Review date | Yes | ISO date YYYY-MM-DD |
| Reference | Yes | Path to approved-design-guidance or component spec |
| Overall status | Yes | See approval thresholds below |
| Severity | Yes (per finding) | `critical`, `major`, `minor`, `cosmetic`, `IMPL_VERIFY` |
| Evidence — Mode A | Yes (per finding) | Section reference in brief/spec (e.g., "Button spec §Interaction States") |
| Evidence — Mode B | Yes (per finding) | Screenshot filename + crop coordinates (e.g., "screenshot-gaming-desktop.png @ x:120 y:340 w:200 h:80") |
| Suggested fix | Yes (per finding) | Actionable: specific token to use, specific spec section to follow |

---

## Approval Thresholds

| Status | Condition |
|--------|-----------|
| `PASS` | 0 critical, 0 major findings |
| `PENDING_FIXES` | ≥1 critical or ≥1 major findings |
| `IMPL_VERIFY` | 0 critical/major; ≥1 IMPL_VERIFY items documented |
| `FAIL` | Critical finding with no actionable fix (requires design review) |

---

## Example — Critical finding (Mode A)

| # | Component | Dimension | Severity | Deviation | Evidence | Suggested fix |
|---|-----------|-----------|----------|-----------|----------|---------------|
| 1 | Button (primary) | Color | critical | Background uses hardcoded `#7C3AED` instead of `--color-action-primary-bg` | Implementation brief §Token Mapping, row 1 | Replace with `var(--color-action-primary-bg)` |

---

## Example — Cosmetic finding (Mode B)

| # | Component | Dimension | Severity | Deviation | Evidence | Suggested fix |
|---|-----------|-----------|----------|-----------|----------|---------------|
| 1 | ProductCard | Layout | cosmetic | Product title has 1–2px extra margin below image on mobile compared to Stitch reference | screenshot-premium-mobile.png @ x:0 y:220 w:390 h:60 | Acceptable variation — Stitch pixel rendering; no change required |

---

## Example — IMPL_VERIFY item

| # | Check | Reason | Deferred to |
|---|-------|--------|-------------|
| 1 | Gaming CTA gradient mid-point contrast (#F0F0FF on ~#5A1FA5) | Gradient mid-point color is browser-rendered; worst-case solid colors already pass separately | Phase 3+ Playwright |
