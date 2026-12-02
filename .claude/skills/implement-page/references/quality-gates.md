# implement-page — Quality Gates

Each gate must pass before moving to the next stage. A gate fails if any mandatory condition is not met.

---

## Gate 1 — Planning Gate

**Purpose:** Confirm that the task is fully understood before writing any code.

| Condition | Required |
|-----------|----------|
| Task type classified | ✅ Mandatory |
| Required specifications exist and are readable | ✅ Mandatory |
| API endpoints verified in `structure/project.md` CONTRACT | ✅ Mandatory |
| Component exists in catalog with spec | ✅ Mandatory |
| Dependencies identified | ✅ Mandatory |
| Unsupported functionality excluded (discounts, ratings) | ✅ Mandatory |
| Unresolved design decisions visible and escalated | ✅ Mandatory |
| Currency convention D8 acknowledged if price display involved | ✅ Mandatory |

**Failure action:** Stop. Report missing information to project owner.

---

## Gate 2 — Implementation Gate

**Purpose:** Confirm that implementation is authorized and architecturally sound before writes.

| Condition | Required |
|-----------|----------|
| Explicit authorization for source changes exists | ✅ Mandatory |
| Approved architecture preserved (feature-sliced, CSS-token-first) | ✅ Mandatory |
| All three themes share identical JSX (unless structural difference confirmed) | ✅ Mandatory |
| Semantic tokens used — no hardcoded hex, no raw Tailwind colors | ✅ Mandatory |
| `ui/` components have no store/router/API knowledge | ✅ Mandatory |
| Relevant unit tests planned or included | ✅ Mandatory |
| `isActive === false` handled explicitly (not treated as HTTP error) | ✅ Mandatory |
| `--color-border-interactive` used for input default state | ✅ Mandatory |
| Gaming desktop Header renders SearchOverlay (not SearchInput) | ✅ Mandatory if Header in scope |

**Failure action:** Return to planning. Do not write source code.

---

## Gate 3 — Validation Gate

**Purpose:** Confirm that deterministic checks pass after any implementation or token change.

| Check | Required |
|-------|----------|
| `python3 token_resolver.py` exits 0 | ✅ Mandatory |
| `python3 validate_contrast.py` exits 0 (no mandatory FAIL) | ✅ Mandatory |
| `python3 test_validation.py -q` 25/25 PASS | ✅ Mandatory |
| `npx tsc --noEmit` exits 0 (once frontend initialized) | ✅ Mandatory when available |
| `npm test` all pass (once Vitest configured) | ✅ Mandatory when available |
| Actual commands and exit codes reported | ✅ Mandatory |
| Infrastructure not yet installed → reported as NOT_TESTED or BLOCKED | Required (not a failure) |

**Failure action:** Fix token or TypeScript issues. Do not proceed to review with failing validation.

**7 IMPL_VERIFY pairs** (gradients, overlays, shadows, focus geometry): These are known limitations. They do not block the validation gate. Record their status as IMPL_VERIFY, deferred to Phase 5–6 Playwright verification.

---

## Gate 4 — Review Gate

**Purpose:** Confirm that implementation meets design and code quality standards.

| Condition | Required |
|-----------|----------|
| Code review completed (code-reviewer) | ✅ Mandatory |
| All critical findings addressed or escalated to owner | ✅ Mandatory |
| All major findings addressed or explicitly accepted by owner | ✅ Mandatory |
| Remaining minor/cosmetic findings documented | Required (not blocking) |
| Visual review completed (Mode A minimum) | ✅ Mandatory |
| Mode B visual review if browser available | Recommended (not blocking if unavailable) |
| Static vs browser verification distinguished in review report | ✅ Mandatory |

**Failure action (critical/major findings after 2 correction iterations):** Stop. Escalate to project owner.

---

## Gate 5 — Final Gate

**Purpose:** Confirm that all deliverables are present and the task is ready for human approval.

| Condition | Required |
|-----------|----------|
| All authorized deliverables are present (files created or modified) | ✅ Mandatory |
| Validation evidence recorded (actual exit codes) | ✅ Mandatory |
| Review findings and dispositions recorded | ✅ Mandatory |
| Correction iterations recorded | ✅ Mandatory |
| Remaining IMPL_VERIFY items documented | ✅ Mandatory |
| No unrelated files modified | ✅ Mandatory |
| Workflow execution record written | ✅ Mandatory |

**Human approval required for:**
- Changes to approved design decisions (D1–D7, visual baseline)
- New business functionality
- New dependencies (npm packages)
- Backend contract changes
- Permission expansion in `settings.local.json`
- Transition to next project phase (Phase 3 → Phase 4 → etc.)

**Human approval NOT required for:**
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
| No approval for phase transition | Blocking — wait for owner |