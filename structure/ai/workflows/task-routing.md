# PCShop — Task Routing and Agent Selection

**Version:** 1.0 (2026-12-02)

For the full classification matrix and routing rules, see:
`.claude/skills/implement-page/references/routing.md`

This document summarizes routing decisions and records observations from Step 30 smoke tests.

---

## Task Classification

| Input | Classification |
|-------|---------------|
| Single primitive component (Button, Badge, Input, Skeleton, etc.) | `small-component` |
| Composed component with business data (ProductCard, FilterPanel, etc.) | `domain-component` |
| Full page (HomePage, CatalogPage, ProductPage, NotFoundPage) | `full-page` |
| Deviation correction from visual reviewer | `visual-correction` |
| Existing implementation needs test validation | `regression-validation` |
| Analysis or planning only, no source writes | `planning-only` |

---

## Minimum Agent Sets

### small-component

```
1. design-system-architect  — resolve tokens; run validators
2. frontend-developer       — implement component + unit tests (requires authorization)
3. code-reviewer            — review implementation
4. visual-reviewer          — Mode A brief review (optional unless complex)
5. qa-engineer              — test plan (Phase 2) or execution (Phase 3+)
```

Omit ui-designer and frontend-architect for well-specified primitives.

### domain-component

```
1. frontend-architect       — props contract, state ownership, dependencies
2. design-system-architect  — token resolution, validators
3. frontend-developer       — implementation (requires authorization)
4. code-reviewer            — review
5. visual-reviewer          — Mode A always; Mode B when browser available
6. qa-engineer              — test plan or execution
```

### full-page

```
1. ui-designer              — design breakdown from spec + design guidance
2. design-system-architect  — token resolution, validators
3. frontend-architect       — implementation architecture
4. [scope + authorization check]
5. frontend-developer       — implementation
6. code-reviewer            — code review
7. visual-reviewer          — visual review (Mode A + Mode B)
8. [correction loop — max 2 iterations]
9. qa-engineer              — test execution
10. [final report]
```

### visual-correction

```
1. visual-reviewer          — capture deviation evidence (Mode B)
2. frontend-developer       — targeted correction (authorized scope only)
3. visual-reviewer          — re-review corrected component
4. code-reviewer            — if structural change
```

### regression-validation

```
1. qa-engineer              — run tests, report failures
2. visual-reviewer          — if visual failures
3. code-reviewer            — if architectural failures
4. frontend-developer       — corrections only if authorized
```

---

## Authorization Check (before any writes)

Before frontend-developer creates or modifies any source file, confirm:

1. Task is within Phase 3+ authorized scope.
2. Implementation plan is approved (by human or unambiguous from spec).
3. Authorized file list is explicit.
4. No backend contract changes required.
5. No new dependencies introduced without approval.

If any check fails: stop, report, do not proceed.

---

## Context Loading Rules

| Task | Minimum context |
|------|----------------|
| small-component | One catalog file + `semantic-tokens.md` + one theme token file |
| domain-component | Same + relevant page spec if applicable |
| full-page | `pages/{page}.md` + `approved-design-guidance` (page × theme) + `design-system.md` + tokens |
| visual-correction | `approved-design-guidance` (page × theme) + screenshot + affected component spec |
| regression-validation | Existing test file + component spec |

**Anti-pattern:** Loading all 9 approved-design-guidance files, all 5 catalog files, and all token files for a single-component task.

---

## Routing Observations from Step 30 Smoke Tests

### WORKFLOW-SMOKE-A (Button — small-component)

- **Agents used:** design-system-architect, frontend-developer, code-reviewer (3 agents)
- **Agents omitted:** ui-designer (Button spec is unambiguous in catalog), frontend-architect (primitive), visual-reviewer (Mode A only needed), qa-engineer (test plan was part of brief)
- **Correction loop triggered:** Yes — code-reviewer found 2 major findings (F-01: onClick type, F-02: className prop); frontend-developer corrected; re-review PASS
- **Routing verdict:** Correct minimum agent set for a well-specified primitive.

### WORKFLOW-SMOKE-B (CatalogPage — full-page, planning-only)

- **Agents used:** All 7 (ui-designer, design-system-architect, frontend-architect, frontend-developer, code-reviewer, visual-reviewer, qa-engineer)
- **Routing verdict:** Correct for a full-page task with complex cross-theme layout.
- **Key finding:** Agent numbering discrepancy — ui-designer used an older component catalog numbering; design-system-architect identified the correct authoritative numbering. Both agents operated correctly given their assigned context.
- **Blockers surfaced:** 3 blockers (Gaming column count, FilterSection type contract, FilterChip token conflicts) that must be resolved before Phase C implementation.
