# PCShop Agent Handoff Contract

Defines the structured format for tasks delegated to agents and results returned from agents. Use these formats consistently to ensure agents have sufficient context and produce actionable outputs.

---

## Task Format (input to agent)

Every delegated task must include the following fields. Omitting required fields leads to agents inventing scope or stopping early.

```markdown
## Task

**Task ID:** {step-number}-{agent-name}-{sequence} (e.g., 29-frontend-developer-01)
**Agent:** {agent name}
**Objective:** {one sentence: what must be produced}
**Authorized scope:** {exactly what the agent may read, write, or run}

### Source references
- {file path or URL}: {why this file is relevant}
- ...

### Required deliverable
{Precise description of what must be produced — format, structure, content.}

### Constraints
- {Hard constraint the agent must not violate}
- ...

### Acceptance criteria
- {Verifiable condition for the deliverable to be accepted}
- ...

### Available validation tools
{Commands that can be run, with expected exit codes.}

### Known blockers
- {TD-04: Playwright MCP unverified — Mode B unavailable}
- {Frontend not initialized — Vitest/Playwright not installed}
- ...
```

**Guidance:**
- Task ID must be unique within the step.
- Authorized scope must be explicit. "Read relevant files" is not sufficient.
- Source references must include file paths, not vague descriptions.
- Acceptance criteria must be verifiable from the agent's output — not subjective.
- Known blockers prevent agents from attempting unavailable actions.

---

## Result Format (output from agent)

Every agent result must follow this structure. Agents that omit sections make their output difficult to integrate downstream.

```markdown
## Result

**Agent:** {agent name}
**Task ID:** {task-id from input}
**Completion status:** {COMPLETE | PARTIAL | BLOCKED | FAILED}
**Review date:** {date}

### Context inspected
- {file path}: {what was relevant in this file}
- ...

### Findings / Deliverable
{The primary output: design breakdown, token table, implementation plan, deviation report, review findings, test plan, etc.}

### Created and modified files
| File | Action | Description |
|------|--------|-------------|
| {path} | created / modified / read-only | {what changed} |

### Commands executed
| Command | Exit code | Output summary |
|---------|-----------|----------------|
| {command} | {0 or N} | {summary} |

### Assumptions
- {Any assumption made due to ambiguous or missing input}

### Unresolved blockers
- {Any blocker that prevented complete task execution, with reason}

### Recommended next action
{Which agent should act next, and what their task should be.}
```

**Guidance:**
- Completion status must reflect actual state — PARTIAL if anything was deferred.
- Commands executed must include actual exit codes — never fabricated.
- Assumptions must be explicit so they can be validated or corrected.
- Recommended next action closes the loop for the orchestrating agent or project owner.

---

## Handoff Sequence (typical)

For a domain component implementation:

```
1. ui-designer         → design breakdown
2. design-system-architect → token resolution + validation
3. frontend-architect  → implementation plan
4. frontend-developer  → implementation + unit tests (authorized)
5. visual-reviewer     → deviation report (Mode A brief review)
6. code-reviewer       → findings + corrections
7. qa-engineer         → test plan (Phase 2) or test execution (Phase 3+)
```

Not every task requires all seven stages. Skip stages that are not relevant to the task complexity.

---

## Common Anti-Patterns

| Anti-pattern | Correct behavior |
|--------------|-----------------|
| Prompt omits authorized scope | Always state exactly what the agent may modify |
| Agent invents missing API fields | Report as blocker; stop and escalate |
| Agent claims test execution without infrastructure | Mark as PARTIAL with known blocker |
| Agent resolves specification conflict silently | Report conflict explicitly in result |
| Result omits commands executed section | Always record actual commands and exit codes |
| Cascading agents without checking prior output | Each agent verifies predecessor output before proceeding |
