# PCShop — Orchestration Execution Model

**Version:** 1.1 (2026-12-08) — Execution profiles added

---

## Execution Profiles

Three profiles govern agent selection, validation depth, and review scope. Choose the profile that matches the task complexity; do not over-engineer simple tasks.

### FAST
**When:** Stateless/decorative primitive (Badge, Skeleton, Icon). One-session implementation with no behavioral logic.  
**Agents:** Orchestrator inline — no subagents required.  
**Validation:** `tsc --noEmit` + unit tests only.  
**Visual:** None required; optional single desktop screenshot.  
**E2E:** Targeted showcase route smoke test only.

### STANDARD
**When:** Behavioral component (Dialog, Drawer, interactive primitives). Focus management, keyboard behavior, or cross-theme rendering involved.  
**Agents:** `frontend-developer` (implementation) + `code-reviewer` (independent). No other agents unless a specific gap requires them.  
**Validation:** `tsc --noEmit` + unit tests + targeted E2E for new behavior.  
**Visual:** Three-theme comparison desktop + one mobile viewport per component.  
**E2E:** New behavior paths, accessibility attributes, keyboard interaction.

### FULL
**When:** Phase/group closure, 5+ component batch, or any change that could regress the full component catalog.  
**Agents:** `frontend-developer` + `code-reviewer` + `qa-engineer` (regression scope) + `visual-reviewer` (all implemented components).  
**Validation:** Complete regression suite — `tsc`, lint, full unit, full E2E, production build, Python token validators.  
**Visual:** All implemented components × all themes × desktop + mobile.  
**E2E:** Full suite pass required before closure.

**Profile selection is mandatory.** Record the chosen profile in the step result file. Escalate to FULL only when regression risk is confirmed.

---

## Orchestrator Role

The main Claude Code session is the orchestrator. It:

- Maintains task identity and authorized scope across all delegations.
- Passes structured handoffs using the format in `structure/ai/agents/handoff-contract.md`.
- Collects actual execution evidence (exit codes, file lists, review findings).
- Detects conflicting agent recommendations and escalates to the project owner.
- Prevents parallel edits to the same files.
- Avoids redundant context loading across consecutive delegations.

The orchestrator does **not** delegate to itself or create a recursive agent loop.

---

## Execution Stages

| Stage | Action |
|-------|--------|
| 1. Task intake | Record task ID, type, objective, authorization status |
| 2. Scope classification | Classify as small-component / domain-component / full-page / visual-correction / regression-validation / planning-only |
| 3. Context selection | Load only files needed; anti-pattern: loading all 9 approved-design-guidance files for one component |
| 4. Agent selection | Name selected agents and reason for each; name omitted agents and reason |
| 5. Dependency analysis | Identify which agents depend on prior agent outputs |
| 6. Planning and design breakdown | Delegate read-only agents; collect structured results |
| 7. Authorization check | Confirm scope, file list, no new dependencies before any write |
| 8. Implementation (if authorized) | Delegate to frontend-developer with approved plan |
| 9. Deterministic validation | Run validators; report actual exit codes |
| 10. Code review | Delegate to code-reviewer (read-only) |
| 11. Visual review | Mode A always; Mode B when browser available |
| 12. Correction loop | Max 2 iterations; collect → deduplicate → prioritize → fix → revalidate |
| 13. QA validation | Phase 2: test plan only; Phase 3+: actual execution |
| 14. Final report | Record all deliverables, evidence, findings, blockers |

For detailed sequencing, see `.claude/skills/implement-page/references/execution-workflow.md`.

---

## Handoff Format

Every delegated task must include in its prompt:
- Task ID (format: `{phase}-{type}-{sequence}-{agent}-{iteration}`, e.g., `P3-small-01-dsa-01`)
- Agent name
- Objective
- Authorized scope
- Source references (exact file paths)
- Required deliverable
- Constraints
- Known blockers

Every agent result must include:
- Task ID
- Completion status (COMPLETE / PARTIAL / BLOCKED)
- Context inspected (file list)
- Findings / deliverable

Authoritative format: `structure/ai/agents/handoff-contract.md`
Concrete examples: `.claude/skills/implement-page/references/handoff-examples.md`

---

## Parallel Execution

Independent read-only review tasks (code-reviewer + visual-reviewer in Mode A) may run in parallel. Use a single message with multiple Agent tool calls.

**Constraint:** Do not claim parallel execution unless actual parallel tool calls are made in the same message. Sequential tool calls are not parallel.

---

## Fallback Execution Model

When a subagent cannot execute a required tool directly (Bash blocked, MCP unavailable):

```
subagent  → identifies required operation
orchestrator → evaluates authorization
orchestrator → executes operation (Bash / MCP)
orchestrator → passes actual result to subagent
subagent  → analyzes supplied evidence
```

**Provenance labeling** is mandatory in all reports:

| Label | Meaning |
|-------|---------|
| `[direct: {agent-name}]` | Subagent ran the tool itself |
| `[mediated: orchestrator → {agent-name}]` | Orchestrator ran, subagent analyzed |
| `[orchestrator]` | Orchestrator analysis only, no subagent delegation |

Do not fabricate tool execution provenance. Report `BLOCKED` or `NOT_TESTED` when the tool could not run.

---

## Correction Loop Policy

Maximum 2 iterations per task.

**Per confirmed critical/major finding:**
1. Collect all findings from code-reviewer + visual-reviewer.
2. Remove duplicates.
3. Prioritize: critical > major > minor > cosmetic.
4. Delegate scoped correction to frontend-developer (authorized scope only).
5. Re-run deterministic validation.
6. Re-run affected review(s).
7. Record: original finding → correction → re-review result.

If mandatory failures remain after 2 iterations: **stop, report, escalate to project owner**.

Do not silently change approved specifications to make a review pass.

---

## State Tracking

Use lightweight Markdown records per task (workflow execution records). Do not introduce a database, orchestration service, or external state store.

Each record is saved to `structure/steps/phase0N-{name}/result{NN}.md`. Do not overwrite historical records.

Required fields: Task ID, workflow type, objective, authorized scope, selected agents, execution order, delegation evidence, validation evidence, review findings, correction iterations, human decisions, completion status, remaining blockers.
