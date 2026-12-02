# implement-page — Handoff Examples

The authoritative format is in `structure/ai/agents/handoff-contract.md`. These examples show the format applied to common PCShop tasks.

---

## Example A — small-component: Button token resolution task to design-system-architect

### Input (orchestrator → design-system-architect)

```markdown
## Task

**Task ID:** P3-small-01-dsa-01
**Agent:** design-system-architect
**Objective:** Resolve all semantic tokens for the Button component (#1) across all three themes and confirm validator status.

**Authorized scope:** Read token files and component spec; run python3 validators only.

### Source references
- `structure/design/components/ui-primitives.md` §Button: component spec with token names
- `structure/design/tokens/semantic-tokens.md`: semantic token definitions
- `structure/design/tokens/professional.md`: Professional theme token values
- `structure/design/tokens/gaming.md`: Gaming theme token values
- `structure/design/tokens/premium.md`: Premium theme token values

### Required deliverable
Token resolution table: state × token name → resolved hex × three themes.
Validator commands executed with actual exit codes and output summary.

### Constraints
- Do not create or modify any source files.
- Do not write React code.
- Report any specification conflicts found.

### Acceptance criteria
- Table covers all required Button states: default, hover, active, disabled, loading.
- Validator commands executed and exit codes reported.
- Gaming gradient CTA noted separately (uses background-image, not background-color).

### Available validation tools
```bash
cd structure/design/tokens/validation
python3 token_resolver.py      # expect exit 0
python3 validate_contrast.py   # expect exit 0
```

### Known blockers
- None for this task (validators auto-approved in foreground subagent context as of Step 30).
```

### Expected result (design-system-architect → orchestrator)

```markdown
## Result

**Agent:** design-system-architect
**Task ID:** P3-small-01-dsa-01
**Completion status:** COMPLETE
**Review date:** {date}

### Context inspected
- `structure/design/components/ui-primitives.md` §Button: token names for all states
- `structure/design/tokens/professional.md`: baseline + all three theme files

### Findings / Deliverable
| State | Token | Professional | Gaming | Premium |
|-------|-------|-------------|--------|---------|
| Primary bg default | `--color-action-primary-bg` | #2563EB | gradient | #1A1A1A |
| ...

### Commands executed
| Command | Exit code | Output summary |
|---------|-----------|----------------|
| python3 token_resolver.py | 0 | 0 fatal errors, all tokens resolve |
| python3 validate_contrast.py | 0 | 67 PASS / 0 FAIL / 13 ADVISORY / 7 IMPL_VERIFY |
```

---

## Example B — domain-component: ProductCard props contract to frontend-architect

### Input (orchestrator → frontend-architect)

```markdown
## Task

**Task ID:** P3-domain-01-fa-01
**Agent:** frontend-architect
**Objective:** Define TypeScript props interface, state ownership, and component dependencies for ProductCard (#21).

**Authorized scope:** Read component spec, page spec, and project.md CONTRACT. No source file writes.

### Source references
- `structure/design/components/product-and-catalog.md` §ProductCard: component spec
- `structure/project.md` §CONTRACT: Product type definition and API field names

### Required deliverable
- TypeScript `ProductCardProps` interface
- State ownership table (which state lives where)
- Dependency list (sub-components required)
- Proposed file: `frontend/src/components/ProductCard/ProductCard.tsx`

### Constraints
- Use only API fields from `structure/project.md` CONTRACT. No `salePrice`, `discount`, `ratings`.
- `isActive: false` must be handled explicitly (not as an HTTP error).
- No structural JSX variants unless confirmed necessary.

### Acceptance criteria
- Props interface uses `Product` type from `structure/project.md`.
- State ownership covers: cart state, loading state, image error state.
- File path follows feature-sliced convention from `structure/plan_frontend.md`.

### Known blockers
- Frontend not initialized; plan only — no actual files created.
```

---

## Example C — visual review mediated handoff

When the orchestrator captures browser evidence and passes it to the visual-reviewer:

### Input (orchestrator → visual-reviewer)

```markdown
## Task

**Task ID:** P3-page-01-vr-01
**Agent:** visual-reviewer
**Objective:** Review Button component implementation against approved design guidance. Mode B via supplied browser evidence.

**Authorized scope:** Read approved-design-guidance files and analyze supplied evidence. No source file writes.

### Source references
- `structure/design/stitch/homepage/professional/approved-design-guidance.md`: Button spec in context

### Supplied evidence (orchestrator-mediated)
Screenshots captured by main session:
- `{path}/button-professional-1440.png` — 1440×900 professional theme
- `{path}/button-gaming-1440.png` — 1440×900 gaming theme
- `{path}/button-premium-1440.png` — 1440×900 premium theme
Accessibility snapshot: [text of snapshot]

### Required deliverable
Structured deviation report per format in visual-review SKILL.md.

### Constraints
- Mode B evidence was captured by orchestrator (not direct subagent MCP). Label all browser-based findings as "[mediated: orchestrator → visual-reviewer]".
- Do not claim direct browser execution.
```

---

## Example D — correction loop

After code-reviewer finding, delegate targeted fix to frontend-developer:

### Input (orchestrator → frontend-developer)

```markdown
## Task

**Task ID:** P3-small-01-fd-02  (iteration 2 — correction)
**Agent:** frontend-developer
**Objective:** Fix finding CR-01: `aria-disabled` on Button does not suppress keyboard handler.

**Authorized scope:** Modify `frontend/src/components/ui/Button/Button.tsx` only. No other files.

### Source references
- Code review finding CR-01 (see attached evidence): keyboard handler not suppressed when aria-disabled="true"
- `CLAUDE.md §Accessibility`: "aria-disabled alone does NOT prevent activation — also suppress pointer events and keyboard handlers"

### Required deliverable
- Modified `Button.tsx` with `onKeyDown` and `onClick` suppressed when `aria-disabled` is true
- No other changes

### Constraints
- Do not modify `Button.test.tsx` without explicit authorization.
- Do not introduce new props or change the existing props interface.

### Acceptance criteria
- `onClick` and `onKeyDown` are no-ops when `aria-disabled === 'true'`
- `npx tsc --noEmit` exits 0

### Available validation tools
```bash
cd frontend && npx tsc --noEmit   # expect exit 0 (once frontend initialized)
```

### Known blockers
- Frontend not yet initialized in Phase 2 — TypeScript check is BLOCKED.
```

---

## Handoff anti-patterns (do not use)

| Anti-pattern | Problem |
|--------------|---------|
| "Read the relevant files and implement the Button" | Missing authorized scope, no file list, no acceptance criteria |
| Agent invents missing API field `salePrice` | Should report as blocker and stop |
| Agent claims "tests pass" without running them | Report as PARTIAL with BLOCKED status |
| Agent resolves conflict between approved-design-guidance and token spec silently | Must report conflict explicitly |
| Orchestrator delegates all 7 agents for a Button color fix | Unnecessary — 2–3 agents sufficient |
