# PCShop — Multi-Agent Workflow Architecture

**Version:** 1.0 (2026-12-02)
**Phase:** 2 — AI Development Environment (Step 30)

This directory documents the orchestrated multi-agent workflow that drives PCShop frontend implementation.

---

## Documents in this directory

| File | Contents |
|------|---------|
| [orchestration.md](orchestration.md) | Orchestrator responsibilities, execution model, fallback strategy, provenance labeling |
| [task-routing.md](task-routing.md) | Task classification, agent selection per task type, context loading rules |
| [quality-gates.md](quality-gates.md) | Five quality gates, acceptance conditions, human approval boundaries |
| [smoke-tests.md](smoke-tests.md) | WORKFLOW-SMOKE-A and WORKFLOW-SMOKE-B execution evidence |

---

## Overview

The main Claude Code session acts as the **orchestrator**. It delegates specialized sub-tasks to purpose-built subagents defined in `.claude/agents/`. It does not create an eighth agent.

The `/implement-page` skill (`.claude/skills/implement-page/SKILL.md`) is the entry point for frontend implementation workflows. It provides task routing, execution sequencing, and quality gate definitions.

---

## Agent Roster

| Agent | Capability | Write access |
|-------|-----------|-------------|
| `ui-designer` | Page design breakdown, component layout | No |
| `design-system-architect` | Token resolution, validator execution | No (Bash: validators only) |
| `frontend-architect` | Implementation architecture, TypeScript contracts | No |
| `frontend-developer` | Component and page implementation | Yes |
| `code-reviewer` | Code quality, TypeScript, accessibility, architecture | No |
| `visual-reviewer` | Visual fidelity vs approved design guidance (Mode A + B) | No |
| `qa-engineer` | Test planning and execution | Yes (test files only) |

Full agent definitions: `.claude/agents/`
Agent responsibility matrix: `structure/ai/agents/agent-matrix.md`
Permission boundaries: `structure/ai/agents/README.md`

---

## Workflow Entry Points

| Task type | Invocation | Skill |
|-----------|-----------|-------|
| Any frontend implementation | `/implement-page` | `implement-page` |
| Token design or audit | `/design-system` | `design-system` |
| Single component implementation | `/react-component` | `react-component` |
| Visual fidelity review | `/visual-review` | `visual-review` |

---

## Permission Architecture

Foreground subagents (default, no `run_in_background: true`) inherit explicit allow entries from `settings.local.json`. Background subagents do not.

Required allow entries:
- `Bash(python3 token_resolver.py)` — design-system-architect validator execution
- `Bash(python3 validate_contrast.py)` — design-system-architect
- `Bash(python3 test_validation.py -q)` — design-system-architect
- `mcp__playwright__browser_*` — visual-reviewer browser tools

See `structure/ai/agents/README.md §Subagent Permission Isolation` for full details.

---

## Known Limitations (Step 30)

- Background subagents: permission propagation untested; use foreground for Bash/MCP tasks.
- Frontend not initialized: TypeScript checks and test execution are BLOCKED until Phase 3.
- Visual review Mode B (browser): requires running frontend dev server (Phase 3+).
- 7 IMPL_VERIFY contrast pairs: deferred to Phase 3–6 Playwright verification.
