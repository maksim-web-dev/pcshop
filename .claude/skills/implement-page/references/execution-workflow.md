# implement-page — Execution Workflow

## Orchestrator responsibilities

The main Claude Code agent is the orchestrator. It:
- Maintains task identity and authorized scope across all agent delegations.
- Passes structured handoffs using the format in `structure/ai/agents/handoff-contract.md`.
- Collects actual execution evidence (exit codes, file lists, review findings).
- Detects conflicting agent recommendations and escalates to the project owner.
- Prevents parallel edits to the same files.
- Avoids redundant context loading across consecutive delegations.

Independent read-only review tasks (code-reviewer + visual-reviewer in Mode A) may run in parallel.
Do not claim parallel execution unless actual parallel tool calls are made.

## Stage-by-stage sequence

### Stage 1 — Task intake

Record:
- Task ID (format: `{phase}-{type}-{sequence}`, e.g., `P3-small-01`)
- Workflow type (small-component / domain-component / full-page / etc.)
- Requested objective
- Authorization status (planning-only or implementation authorized)

### Stage 2 — Scope classification

Apply routing rules from `routing.md`. Confirm:
- Component exists in catalog (`structure/design/components/`)
- Required API endpoints exist in `structure/project.md` CONTRACT section
- No out-of-scope functionality requested (discounts, ratings, reviews → reject)

### Stage 3 — Context selection

Load only files needed for the task. Record each file loaded and why.
Anti-pattern: loading all 9 approved-design-guidance files for a single component.

### Stage 4 — Agent selection

Name each agent selected and state why. Name each agent omitted and state why.
Example: "qa-engineer omitted: test execution requires Phase 3+ Vitest infrastructure."

### Stage 5 — Planning and design breakdown

Delegate read-only agents in routing order. Collect structured results.
Each delegation must use the handoff task format.

For design-system-architect:
- Provide: component name, theme scope, relevant catalog file path
- Expect: token resolution table, validator commands and actual exit codes
- If Bash blocked in subagent context: orchestrator runs validators, passes output to agent

For frontend-architect:
- Provide: component spec, resolved tokens, backend contract reference
- Expect: TypeScript props interface, state ownership, file list, dependency list

### Stage 6 — Authorization check

Before any write action:
1. Confirm task is in authorized phase (Phase 3+) for source changes.
2. Confirm implementation plan is complete.
3. Confirm file list is explicit.
4. Confirm no new dependencies or backend changes.

If authorization is absent: stop. Report. Request owner decision.

### Stage 7 — Implementation

Delegate to frontend-developer with:
- Approved implementation plan
- Resolved token values
- Exact authorized file list
- Known blockers (e.g., frontend not initialized)

Do not delegate write access until Stage 6 passes.

### Stage 8 — Deterministic validation

Run after every implementation or token change:

```bash
cd structure/design/tokens/validation
python3 token_resolver.py      # Exit 0 required
python3 validate_contrast.py   # Exit 0 required (no mandatory FAIL)
python3 test_validation.py -q  # 25/25 PASS required
```

If frontend exists:
```bash
cd frontend && npx tsc --noEmit   # Exit 0 required
cd frontend && npm test           # All tests must pass
```

Report actual exit codes. Never claim passing validation without execution.

### Stage 9 — Code review

Delegate to code-reviewer:
- Provide: diff or file list, implementation plan, relevant CLAUDE.md sections
- Expect: findings by severity (critical/major/minor/cosmetic), evidence, recommended corrections

Code-reviewer is read-only. Never give it Write or Edit access.

### Stage 10 — Visual review

**Mode A (always available):** Compare implementation brief against approved-design-guidance.

**Mode B (when browser available):**
- Direct: visual-reviewer navigates via Playwright MCP (requires explicit allow entries in settings.local.json)
- Mediated: orchestrator captures screenshots, passes to visual-reviewer for analysis

Distinguish Mode A, Mode B direct, and Mode B mediated in all reports.

### Stage 11 — Correction loop

Maximum 2 iterations per task.

For each confirmed critical/major finding:
1. Collect all findings from code-reviewer + visual-reviewer.
2. Remove duplicate findings.
3. Prioritize critical > major > minor.
4. Delegate scoped correction to frontend-developer (authorized scope only).
5. Re-run validation.
6. Re-run affected review(s).
7. Record: original finding → correction → re-review result.

If mandatory failures remain after 2 iterations: stop. Report. Request owner decision.

Do not silently change approved specifications to make a review pass.

### Stage 12 — QA validation

Delegate to qa-engineer:
- Phase 2: test planning only (no test file creation)
- Phase 3+: test implementation + actual execution (Vitest + Playwright)

Report actual test results with exit codes.

### Stage 13 — Final report

Record all deliverables, evidence, findings, corrections, limitations, and remaining blockers.
Use the workflow execution record format from `structure/ai/agents/handoff-contract.md`.

## Fallback execution model

When a subagent cannot execute a tool directly:

```
subagent → identifies required operation
orchestrator → evaluates authorization
orchestrator → executes operation (Bash / MCP)
orchestrator → passes actual result to subagent
subagent → analyzes supplied evidence
```

**Label every result** with its provenance:
- `[direct: design-system-architect]` — subagent ran the command itself
- `[mediated: orchestrator → design-system-architect]` — orchestrator ran, subagent analyzed
- `[orchestrator]` — orchestrator analysis, no subagent delegation

Do not fabricate tool execution provenance.