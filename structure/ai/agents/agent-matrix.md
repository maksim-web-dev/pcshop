# PCShop Agent Matrix

Summary of all seven custom subagents: roles, responsibilities, inputs, outputs, skills, tools, and permission boundaries.

---

## Matrix Overview

| Agent | Role | Read-only? | Skill | Key output |
|-------|------|-----------|-------|-----------|
| ui-designer | Translate page specs into design breakdowns | Yes | frontend-design (supplementary) | Design breakdown, component list, responsive requirements |
| design-system-architect | Resolve tokens, run validators | Yes (+ validators) | design-system | Token resolution, contrast results, validation evidence |
| frontend-architect | Define implementation architecture | Yes | react-component | Implementation plan, TypeScript contracts, state plan |
| frontend-developer | Implement authorized components and tests | No | react-component, design-system | Modified files, test results, validation evidence |
| visual-reviewer | Compare implementation against design refs | Yes | visual-review | Deviation report, severity classification |
| code-reviewer | Review code for correctness and architecture | Yes | react-component (reference) | Findings by severity, recommended corrections |
| qa-engineer | Derive test scenarios, run authorized tests | No (test files) | — | Test plan, actual test results, coverage summary |

---

## Detailed Agent Descriptions

### ui-designer

**Responsibilities:** Translate approved page specifications into component-level design breakdowns. Identify visual hierarchy, component variants, responsive requirements, and open design questions.

**Required input:** Page/component name, page spec path, approved-design-guidance path, scope (theme/viewport).

**Output:** Component list (catalog names + numbers), theme-specific differences, applicable states, responsive layout per viewport, open questions, proposed handoff.

**Skills:** `frontend-design:frontend-design` (supplementary creative guidance; project constraints always govern).

**Tools (frontmatter):** `Read, Glob, Grep, LS` — enforced at tool-offering layer. No Write, Bash, or MCP access.

**Permission boundary:** Technically enforced via `tools:` frontmatter (read-only tool set). No application code changes possible through listed tools.

**Dependencies:** None (first agent in design→implementation chain).

---

### design-system-architect

**Responsibilities:** Resolve semantic and component token requirements across all three themes. Verify cross-theme consistency. Identify missing tokens. Run deterministic Python validators. Detect specification conflicts.

**Required input:** Design breakdown or component specification, token scope, theme(s) in scope.

**Output:** Token inventory (canonical names), resolved hex values per theme, component token usage, contrast results (actual validator output), token gaps, specification conflicts, IMPL_VERIFY items.

**Skills:** `design-system`.

**Tools (frontmatter):** `Read, Glob, Grep, LS, Bash` — Bash is listed and offered to the agent. This agent is NOT technically read-only: Bash can modify files if misused. The validator-only restriction is instruction-level, not enforced by the tool permission system.

**Permission boundary — IMPORTANT LIMITATION:** The session's `settings.local.json` Bash allowlist (`Bash(python3 *)`) does NOT automatically apply to subagent contexts. Validators may be blocked in background subagent invocations. Main-session execution of validators is the reliable path. Explicit subagent Bash permission grants require investigation.

**Dependencies:** May receive design breakdown from ui-designer.

---

### frontend-architect

**Responsibilities:** Define implementation architecture. Identify component dependencies. Define TypeScript props interfaces. Determine state ownership. Specify API integration. Define implementation order and test strategy.

**Required input:** Functional requirements or design breakdown, resolved token requirements, backend contracts (`structure/project.md`), scope.

**Output:** Component dependency graph, file list, TypeScript contracts, state management plan, API integration plan, implementation order, test strategy, open architectural questions.

**Skills:** `react-component`.

**Tools (frontmatter):** `Read, Glob, Grep, LS` — enforced at tool-offering layer. No Write, Bash, or MCP access.

**Permission boundary:** Technically enforced via `tools:` frontmatter (read-only tool set). No production implementation changes possible through listed tools.

**Dependencies:** Receives token resolution from design-system-architect. May receive design breakdown from ui-designer.

---

### frontend-developer

**Responsibilities:** Implement approved React components and pages. Follow the supplied plan. Reuse existing components. Implement shared behavior across themes. Write unit tests. Run available validators.

**Required input:** Explicit authorization, approved implementation plan, component/page specs, resolved tokens, authorized file scope.

**Output:** Created/modified file list, implementation summary, actual test results (exit codes + counts), validation evidence, deviations from plan, remaining limitations.

**Skills:** `react-component`, `design-system`.

**Tools (frontmatter):** `Read, Write, Edit, Bash, Glob, Grep, LS` — full implementation tool set. Write and Edit access does not enforce directory restrictions — scope constraint is instruction-level only.

**Permission boundary:** Instruction-level. Authorized file scope must be explicit in task prompt. No unauthorized scope expansion. No commits or pushes without project owner instruction. Application changes require explicit authorization before writing any file. Do not implement during Step 29 (Phase 2).

**Dependencies:** Requires approved implementation plan from frontend-architect and resolved tokens from design-system-architect.

---

### visual-reviewer

**Responsibilities:** Review implementation briefs (Mode A) or rendered UI (Mode B). Compare against approved design references. Verify theme fidelity. Identify deviations. Classify severity. Document IMPL_VERIFY items.

**Required input:** Implementation brief or component/page, review scope (theme/viewport/states), approved design guidance paths, mode (A or B).

**Output:** Structured deviation report (findings table with severity, evidence, suggested fix), IMPL_VERIFY table, review conclusion (PASS / PENDING_FIXES / FAIL / IMPL_VERIFY).

**Skills:** `visual-review`.

**Tools (frontmatter):** `Read, Glob, Grep, LS` + 11 Playwright MCP tools: `browser_navigate`, `browser_snapshot`, `browser_take_screenshot`, `browser_resize`, `browser_find`, `browser_console_messages`, `browser_close`, `browser_tabs`, `browser_wait_for`, `browser_evaluate`, `browser_hover`, `browser_click`. No Write, Edit, or Bash. `browser_run_code_unsafe` explicitly excluded.

**Permission boundary — KNOWN LIMITATION:** Playwright MCP tools in `tools:` frontmatter are offered at the tool-providing layer. However, actual MCP tool execution requires explicit permission entries in `settings.local.json`. Subagent context does NOT inherit the main session's permission allowlist. Confirmed BLOCKED in Step 29 smoke test. Fix: add all 11 `mcp__playwright__browser_*` entries to `settings.local.json`.

**Dependencies:** Requires approved design guidance files. Mode B requires running frontend + MCP permission allowlist fix.

---

### code-reviewer

**Responsibilities:** Review source code correctness. Verify architectural compliance. Check TypeScript contracts. Detect duplicated state/logic. Detect unsafe API assumptions. Review accessibility implementation. Review test quality. Detect unauthorized scope expansion.

**Required input:** Implementation diff or file list, implementation plan, component specifications, explicit review classification (planning vs. production code).

**Output:** Findings grouped by severity (critical/major/minor/cosmetic), file + line references, evidence (specific code or spec line), expected behavior, recommended correction, review conclusion.

**Skills:** `react-component` (reference — load relevant sections).

**Tools (frontmatter):** `Read, Glob, Grep, LS` — enforced at tool-offering layer. No Write, Bash, or MCP access. No automatic code fixes possible through listed tools.

**Permission boundary:** Technically enforced via `tools:` frontmatter (read-only tool set). No source code changes.

**Dependencies:** Reviews output from frontend-developer (code) or frontend-architect (plan).

---

### qa-engineer

**Responsibilities:** Derive test scenarios. Review coverage. Implement authorized tests (Phase 3+). Execute available tests. Validate theme switching and state preservation. Prepare visual regression coverage. Report reproducible failures.

**Required input:** Approved implementation or component/page under test, specifications, test plan, explicit authorization for test file creation.

**Output:** Test plan (Phase 2), or test implementation + actual results (Phase 3+), coverage gaps, reproduction steps for failures.

**Skills:** None required (draws from component specs and testing strategy docs directly).

**Tools (frontmatter):** `Read, Write, Edit, Bash, Glob, Grep, LS` — full test toolset. Write and Edit access does NOT automatically restrict to test directories — this boundary is instruction-level only.

**Permission boundary:** Instruction-level. No production source file modifications. Test planning only during Phase 2 (Steps 28–29). Explicit authorization required before any file is created.

**Dependencies:** Requires approved implementation from frontend-developer or reviewed plan from code-reviewer.

---

## Task Participation by Scenario

Not all agents participate in every task. Use the minimum set required.

| Scenario | Required agents | Optional |
|----------|----------------|----------|
| Small UI primitive (e.g., Button) | design-system-architect → frontend-developer | visual-reviewer (brief review) |
| Domain component (e.g., ProductCard) | ui-designer → design-system-architect → frontend-architect → frontend-developer | visual-reviewer, code-reviewer |
| Complete page implementation | ui-designer → design-system-architect → frontend-architect → frontend-developer → visual-reviewer → code-reviewer | qa-engineer |
| Visual correction task | visual-reviewer → frontend-developer | code-reviewer |
| Regression testing task | qa-engineer | code-reviewer (review test quality) |

**Rule:** Match the agent set to the actual task complexity. A Button state fix does not need all seven agents.
