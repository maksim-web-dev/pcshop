# PCShop — Quality Gates

**Version:** 1.0 (2026-12-02)

For the full gate specification, see:
`.claude/skills/implement-page/references/quality-gates.md`

This document summarizes the gate structure and records gate status from Step 30 smoke tests.

---

## Gate Summary

| Gate | Purpose | Key conditions |
|------|---------|----------------|
| 1 — Planning | Task understood before coding | Spec exists, API verified, out-of-scope excluded, blockers visible |
| 2 — Implementation | Architecture sound before writes | Authorization confirmed, tokens semantic, JSX shared, no hardcoded hex |
| 3 — Validation | Deterministic checks pass | All 3 validators exit 0, TypeScript exits 0 (once available) |
| 4 — Review | Design and code quality confirmed | Critical/major findings addressed, static/browser distinguished |
| 5 — Final | All deliverables present | Evidence recorded, IMPL_VERIFY documented, no unrelated changes |

---

## Gate 3 — Deterministic Validation Commands

Run after every implementation or token change:

```bash
cd structure/design/tokens/validation
python3 token_resolver.py      # Exit 0 required
python3 validate_contrast.py   # Exit 0 required (no mandatory FAIL)
python3 test_validation.py -q  # 25/25 PASS required
```

Once frontend is initialized:
```bash
cd frontend && npx tsc --noEmit   # Exit 0 required
cd frontend && npm test           # All tests pass
```

**Rule:** Report actual exit codes. Never claim passing validation without execution. Report `BLOCKED` or `NOT_TESTED` when infrastructure is unavailable.

---

## Human Approval Boundaries

**Required for:**
- Changes to approved design decisions (D1–D7, visual baseline)
- New business functionality
- New dependencies (npm packages)
- Backend contract changes
- Permission expansion in `settings.local.json`
- Transition to next project phase (Phase 2 → Phase 3 → etc.)

**Not required for:**
- Routine corrections already covered by the authorized task
- Minor formatting or spacing fixes within tolerance
- Test file additions within authorized test scope

---

## Blocking vs Non-Blocking Conditions

| Condition | Classification |
|-----------|---------------|
| Token validation fatal error | Blocking — fix before review |
| Hardcoded hex in component | Blocking — violates core rule |
| Fabricated API field | Blocking — stop and escalate |
| IMPL_VERIFY contrast check unverified | Non-blocking — document and defer |
| Advisory contrast failure | Non-blocking — document |
| Minor spacing deviation | Non-blocking — document |
| Test infrastructure not installed | Non-blocking — BLOCKED status |
| Phase transition without authorization | Blocking — wait for owner |

---

## Gate Status — Step 30 Smoke Tests

### WORKFLOW-SMOKE-A (Button — planning-only, no implementation)

| Gate | Status | Notes |
|------|--------|-------|
| Gate 1 — Planning | PASS | Component spec found, API not relevant (UI primitive), out-of-scope excluded |
| Gate 2 — Implementation | PASS (brief only) | Authorization confirmed planning-only; no source writes |
| Gate 3 — Validation | PASS | token_resolver exit 0, validate_contrast exit 0 (67 PASS, 0 FAIL), test_validation 25/25 PASS |
| Gate 4 — Review | PASS | code-reviewer found 2 major findings; corrected by fd-02; re-review PASS |
| Gate 5 — Final | PASS | Implementation brief produced; no source files created |

### WORKFLOW-SMOKE-B (CatalogPage — full-page, planning-only)

| Gate | Status | Notes |
|------|--------|-------|
| Gate 1 — Planning | PASS with blockers | 3 blockers found (BLOCKER-1: Gaming column count, BLOCKER-2: FilterSection type, OPEN-6: FilterChip tokens); blockers documented and visible |
| Gate 2 — Implementation | NOT REACHED | Planning-only mode; no implementation authorized |
| Gate 3 — Validation | PASS | Same validator results as SMOKE-A (token files not changed) |
| Gate 4 — Review | PASS (plan review) | code-reviewer: 3 CRITICAL + 4 MAJOR + 3 MINOR on architecture plan; visual-reviewer: 5 MAJOR + 4 MINOR + 10 IMPL_VERIFY; findings documented |
| Gate 5 — Final | PASS | Planning artifacts produced; blockers documented; no source files created |

**Note:** Gate 1 "PASS with blockers" means planning is complete but implementation cannot proceed until blockers are resolved with project owner. This is the correct behavior — not a gate failure.
