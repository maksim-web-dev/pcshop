# implement-page — Task Classification and Agent Routing

## Step 1: Classify the task

| Input | Classification |
|-------|---------------|
| Single primitive component (Button, Badge, Input, Skeleton, Pagination, ThemeSwitcher, Spinner, Divider) | `small-component` |
| Composed component with business data (ProductCard, FilterPanel, CategoryNav, Header, Footer, etc.) | `domain-component` |
| Full page (HomePage, CatalogPage, ProductPage, NotFoundPage) | `full-page` |
| Deviation correction from visual reviewer | `visual-correction` |
| Existing implementation needs test validation | `regression-validation` |
| Analysis or planning only, no source writes | `planning-only` |

## Step 2: Select minimum required agents

### small-component

No design breakdown needed unless token ambiguity exists.

```
1. design-system-architect  — resolve tokens; run validators (or orchestrator runs validators)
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

Add ui-designer only if the component requires a design breakdown not obvious from the catalog spec.

### full-page

```
1. ui-designer              — design breakdown from spec + design guidance
2. design-system-architect  — token resolution, validators
3. frontend-architect       — implementation architecture
4. [scope + authorization check]
5. frontend-developer       — page + component implementation
6. code-reviewer            — code review
7. visual-reviewer          — visual review (Mode A + Mode B when available)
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

## Step 3: Identify context to load

Match to task type. See `structure/ai/context-engineering.md §11`.

| Task | Minimum context |
|------|----------------|
| small-component | One catalog file + `semantic-tokens.md` + one theme token file |
| domain-component | Same + relevant page spec if applicable |
| full-page | `pages/{page}.md` + `approved-design-guidance` (page × theme) + `design-system.md` + tokens |
| visual-correction | `approved-design-guidance` (page × theme) + screenshot + affected component spec |
| regression-validation | Existing test file + component spec |

Do not load all 9 approved-design-guidance files for a single-component task.

## Routing Decision Rules

- If the component catalog already specifies the component clearly → skip ui-designer.
- If tokens are unambiguous from the catalog spec → design-system-architect can be brief or skipped for small-components.
- If frontend-architect produces a plan that is complete and unambiguous → skip plan review delegation; proceed to authorization check.
- If code-reviewer finds 0 critical/major issues → skip correction loop; proceed to QA.
- Never require all seven agents for a Button fix or a spacing correction.

## Authorization Check (before any writes)

Before frontend-developer creates or modifies any source file, the orchestrator must confirm:

1. Task is within Phase 3+ authorized scope.
2. Implementation plan is approved (by human or unambiguous from spec).
3. Authorized file list is explicit.
4. No backend contract changes are required.
5. No new dependencies are introduced without approval.

If any check fails: stop, report to project owner, do not proceed.
