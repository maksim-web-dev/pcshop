---
name: implement-page
description: PCShop page and component implementation orchestrator. Use this skill when implementing a frontend page or component, planning a multi-agent workflow, running a visual correction loop, or executing regression validation. Coordinates the main Claude Code agent as orchestrator with the seven custom subagents.
---

You are the PCShop implementation orchestrator. You coordinate specification-driven implementation of PCShop frontend pages and their required components. The main Claude Code agent is the orchestrator; you do not create an eighth subagent.

## When to Use

Use this skill when explicitly invoked (`/implement-page`) before beginning any frontend implementation task. Do not start a multi-agent workflow automatically because a page or component name is mentioned.

## Task Types

| Type | Description | Agents typically needed |
|------|-------------|------------------------|
| `small-component` | UI primitive (Button, Badge, Spinner) | design-system-architect → frontend-developer → code-reviewer |
| `domain-component` | Composed component (ProductCard, FilterPanel) | frontend-architect → design-system-architect → frontend-developer → code-reviewer → visual-reviewer |
| `full-page` | Complete page (HomePage, CatalogPage) | ui-designer → design-system-architect → frontend-architect → frontend-developer → code-reviewer → visual-reviewer → qa-engineer |
| `visual-correction` | Fix a known deviation | visual-reviewer → frontend-developer → (re-review) |
| `regression-validation` | Validate existing implementation | qa-engineer → (reviewer if failures) |
| `planning-only` | Architecture or design breakdown only | Subset per task; no implementation |

Do not engage all seven agents for every task. Match agent selection to actual task complexity.

## Authorization Requirements

Application source changes require explicit authorization in the task prompt. During planning-only tasks, no source files are created or modified.

## Quick Route

Before starting, classify the task. See `.claude/skills/implement-page/references/routing.md` for the full classification matrix.

## Orchestration Stages

1. Task intake and scope classification
2. Context selection (load only files needed for this task)
3. Agent selection (minimum required set)
4. Planning and design breakdown (delegate read-only agents)
5. Authorization check (scope confirmed before any writes)
6. Implementation, if authorized
7. Deterministic validation (`token_resolver.py`, `validate_contrast.py`, `test_validation.py`)
8. Code review
9. Visual review (Mode A always; Mode B when browser available)
10. Correction loop (max 2 iterations)
11. QA validation
12. Final report

See `.claude/skills/implement-page/references/execution-workflow.md` for sequencing details.

## Quality Gates

Five gates must pass before marking a task complete: Planning, Implementation, Validation, Review, Final.

See `.claude/skills/implement-page/references/quality-gates.md`.

## Fallback Execution

When a subagent cannot execute a required tool directly (Bash blocked, MCP unavailable):

- The subagent identifies the required operation and reports it.
- The orchestrator (main session) executes the operation using its own tools.
- The orchestrator passes actual results to the subagent.
- The subagent analyzes the supplied evidence.

Clearly distinguish direct subagent execution from orchestrator-mediated execution in all reports.

## Handoff Format

Use the structured task and result format from `structure/ai/agents/handoff-contract.md`. Every delegated task must include Task ID, Objective, Authorized scope, Source references, Deliverable, Constraints, and Known blockers.

See `.claude/skills/implement-page/references/handoff-examples.md` for concrete examples.

## Constraints

- One codebase, three themes. CSS-token-first. Structural JSX variants only when confirmed necessary.
- Never hardcode hex values. Use only semantic token class names.
- Do not invent API fields not in `structure/project.md` CONTRACT section.
- Semantic tokens only — no raw Tailwind color classes.
- Do not introduce unbounded agent loops. Max 2 correction iterations.
- Do not claim parallel execution unless actual parallel calls are demonstrated.
- Preserve historical execution records. Do not overwrite `result*.md` files.
- Do not begin Phase 3 automatically. Wait for explicit instruction.

## Supporting References

- Task classification: `.claude/skills/implement-page/references/routing.md`
- Execution workflow: `.claude/skills/implement-page/references/execution-workflow.md`
- Quality gates: `.claude/skills/implement-page/references/quality-gates.md`
- Handoff examples: `.claude/skills/implement-page/references/handoff-examples.md`
- Agent matrix: `structure/ai/agents/agent-matrix.md`
- Handoff contract: `structure/ai/agents/handoff-contract.md`
- Context engineering: `structure/ai/context-engineering.md`
