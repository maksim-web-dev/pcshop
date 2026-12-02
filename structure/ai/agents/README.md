# PCShop Custom Subagents

This document explains the purpose, configuration, discovery, and use of custom Claude Code subagents for the PCShop project.

---

## Purpose

Custom subagents are specialized AI agents with focused responsibilities and constrained tool access. They allow complex multi-step tasks (design→architecture→implementation→review) to be delegated to purpose-built agents that carry the right context and constraints for each stage.

Each agent:
- Has a specific role in the development workflow.
- Loads only the context relevant to its task.
- Has constrained tool permissions matching its responsibilities.
- Produces structured output defined by an output contract.

---

## Configuration Directory

Agent definition files are located in:

```
.claude/agents/
  ui-designer.md
  design-system-architect.md
  frontend-architect.md
  frontend-developer.md
  visual-reviewer.md
  code-reviewer.md
  qa-engineer.md
```

Each file uses the Claude Code subagent format: YAML frontmatter with `name`, `description`, and `tools` fields, followed by Markdown instructions.

The `tools:` field (added Step 29) is a comma-separated list of tool identifiers that restricts which tools the agent is offered. Tool names: `Read`, `Write`, `Edit`, `Bash`, `Glob`, `Grep`, `LS`. MCP tools use the `mcp__<server>__<action>` identifier format.

---

## Agent Discovery

Agents are discovered at session start. After creating or modifying an agent definition file, a **session reload is required** before the new agent is available via the Agent tool.

Discovery is not confirmed until the agent appears in a session-start system-reminder or is successfully invoked via the Agent tool.

**Verification levels** (distinct):
1. File exists in `.claude/agents/`
2. Discovered at session start (confirmed by system-reminder or invocation response)
3. Explicitly invoked via Agent tool
4. Returned expected output for a controlled task

**Step 29 status:** All 7 agents discovered and successfully invoked in the Step 29 session. See `smoke-tests.md` for invocation evidence.

**Step 30 status:** All 7 agents re-invoked in WORKFLOW-SMOKE-A and WORKFLOW-SMOKE-B; full multi-agent orchestration workflow validated. See `structure/ai/workflows/smoke-tests.md` for execution evidence.

---

## Agent Invocation

Agents are invoked using the Claude Code `Agent` tool with the `subagent_type` parameter:

```
Agent({
  subagent_type: "ui-designer",
  description: "ProductCard design breakdown",
  prompt: "..."
})
```

The `description` field is a 3–5 word summary. The `prompt` must be self-contained — the agent starts without conversation history.

Agents can also be selected automatically by Claude Code based on the `description` field in the agent definition frontmatter.

---

## Context Isolation

Each agent invocation starts with a fresh context. The agent has no memory of prior conversations unless provided explicitly in the prompt. Always include in the prompt:
- Task ID and objective
- Authorized scope
- Relevant file paths
- Required deliverable
- Known blockers

See `handoff-contract.md` for the full structured task format.

---

## Skills Integration

Agents reference project-local skills stored in `.claude/skills/`:

| Agent | Skill |
|-------|-------|
| design-system-architect | design-system |
| frontend-architect | react-component |
| frontend-developer | react-component, design-system |
| visual-reviewer | visual-review |
| code-reviewer | react-component (reference) |

Skills are loaded by the agent reading the SKILL.md file. There is no automatic preloading — agents must explicitly load their applicable skill via instruction. If the skill cannot be loaded, the agent falls back to loading authoritative specification files directly and reports the fallback.

Do not preload all skills into every agent.

---

## Tool Permissions

Tool access is defined per agent by the `tools` field in the agent definition frontmatter. Boundaries that cannot be enforced by tool restrictions are enforced by instruction-level constraints.

| Agent | Write access | Bash access | Intent |
|-------|-------------|------------|--------|
| ui-designer | No | No | Read-only analysis |
| design-system-architect | No | Yes (validators only) | Read + run deterministic validators |
| frontend-architect | No | No | Read-only planning |
| frontend-developer | Yes | Yes | Authorized implementation |
| visual-reviewer | No | No | Read-only review |
| code-reviewer | No | No | Read-only review |
| qa-engineer | Yes (test files only) | Yes (test runner) | Authorized test creation |

**Important:** Claude Code tool restrictions limit which tool categories are available, but do not enforce directory-level restrictions. Boundaries like "test files only" are instruction-level constraints, not enforced by the tool permission system.

`bypassPermissions` is never used.

### Subagent Permission Isolation (confirmed Step 29)

Session-level permissions in `settings.local.json` do NOT automatically propagate to background subagent contexts. Two categories affected:

| Category | Mechanism | Effect |
|----------|-----------|--------|
| Bash execution patterns | `Bash(python3 *)` allow rule is session-level only | `design-system-architect` Bash blocked in subagent context |
| MCP tool calls | `mcp__playwright__browser_*` are session-level only | `visual-reviewer` MCP browser access blocked in subagent context |

**`tools:` frontmatter vs. permission system:** The `tools:` field restricts which tool categories an agent is offered. This is enforced at the tool-offering layer. The Claude Code permission system (settings.local.json allow/deny rules) applies on top — specific tool calls are still subject to those rules even if the tool is listed in `tools:` frontmatter. These are independent mechanisms.

**TD-04b status: ✅ RESOLVED** (Step 30 pre-task, 2026-12-02)

Both fixes confirmed applied and verified by foreground subagent invocation:
- `design-system-architect` Bash: specific allow entries in `settings.local.json` → all 3 validators auto-approved
- `visual-reviewer` MCP: `mcp__playwright__browser_*` allow entries in `settings.local.json` → all 4 MCP calls auto-approved; screenshot written to disk

**Key rule:** Use foreground subagents (default, no `run_in_background: true`) for tasks requiring Bash validators or MCP browser tools. Background subagents have not been re-tested after the fix.

---

## Model Inheritance

All agents use model inheritance as the default — they run on the model currently active in the parent session. No model is hardcoded in agent definitions at this time.

Future model selection strategies (not yet implemented):
- Architectural reasoning tasks (ui-designer, frontend-architect) → consider Opus for depth.
- Implementation tasks (frontend-developer) → Sonnet for throughput.
- Read-only review tasks (code-reviewer, visual-reviewer) → Sonnet or Haiku for cost.
- Validation and reporting tasks (design-system-architect, qa-engineer) → Sonnet.

Document any explicit model assignment in this README when implemented.

---

## Maintenance Rules

- When a component is added to the catalog, update agent instructions that reference the catalog.
- When an architectural rule changes in CLAUDE.md, update affected agent definitions.
- When a skill is updated, verify that agent instructions referencing that skill remain consistent.
- Do not duplicate complete CLAUDE.md content in agent definitions — reference it.
- Preserve historical agent invocation evidence in `smoke-tests.md`.
- Do not remove or rename agent files without updating all documentation references.
