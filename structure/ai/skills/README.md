# PCShop — Claude Code Skills

**Version:** 1.6 (2026-12-02)
**Phase:** 2 — AI Development Environment (Steps 24–30)

---

## Overview

This directory documents Claude Code skills used in PCShop development. It distinguishes between
external plugin-provided skills and future custom project skills.

---

## Skill Types

### External Plugin Skills

Installed from the official Anthropic plugin marketplace via `/plugin install <name>@claude-plugins-official`.

Installed at user scope: `~/.claude/plugins/marketplaces/claude-plugins-official/plugins/<name>/`

| Skill | Plugin | Status | Docs |
|-------|--------|--------|------|
| `frontend-design` | `frontend-design@claude-plugins-official` | Installed — user scope | [frontend-design.md](frontend-design.md) |

### Custom Project Skills

Repository-local skills created specifically for PCShop. Stored at `.claude/skills/` (project scope).
Discovery requires a session started from this project root (or session reload after creation).

| Skill | File | Step | Status |
|-------|------|------|--------|
| `design-system` | `.claude/skills/design-system/SKILL.md` | Step 25 | **Active** — confirmed `/design-system` invocation |
| `react-component` | `.claude/skills/react-component/SKILL.md` | Step 26 | **Discovered** — instruction corrections applied Step 28; SKILL.md read by agents in Step 29 session; explicit `/react-component` invocation not yet recorded |
| `visual-review` | `.claude/skills/visual-review/SKILL.md` | Step 27 | **Discovered** — instruction corrections applied Step 28; SKILL.md read by agents in Step 29 session; explicit `/visual-review` invocation not yet recorded |
| `implement-page` | `.claude/skills/implement-page/SKILL.md` | Step 30 | **Discovered** — appeared in session system-reminder after creation; explicit `/implement-page` invocation not yet recorded; WORKFLOW-SMOKE-A and SMOKE-B executed as manual orchestration |

---

## Skill Locations

| Type | Location | Scope | Availability |
|------|----------|-------|-------------|
| Plugin skill | `~/.claude/plugins/marketplaces/<marketplace>/plugins/<plugin>/skills/<skill>/SKILL.md` | User (all projects) | Available in all Claude Code sessions for this user |
| Custom project skill | `.claude/skills/<skill>/SKILL.md` | Project | Available only in sessions started from this project root |

---

## Skill Documentation Structure

Each skill has its own documentation file in this directory:

| File | Contents |
|------|---------|
| `frontend-design.md` | Official Anthropic Frontend Design plugin: installation, compatibility, usage for PCShop |
| `frontend-design-smoke-test.md` | Controlled smoke test: invocation, output, evaluation |
| `design-system.md` | Custom Design System Skill: purpose, metadata, context strategy, validation, usage |
| `design-system-smoke-test.md` | Custom skill smoke test: input, manual output, validation results, comparison |
| `react-component.md` | Custom React Component Skill: purpose, metadata, workflow, testing, cooperation |
| `react-component-smoke-test.md` | Button + ProductCard briefs; skill activation status; skill cooperation analysis |
| `visual-review.md` | Custom Visual Review Skill: purpose, two modes, workflow, severity taxonomy, Playwright integration |
| `visual-review-smoke-test.md` | Button static review (Mode A); activation status; four-skill cooperation analysis |

---

## Installed Plugin Configuration

Plugin installation is managed by Claude Code's plugin system, not by `settings.json` or project
configuration files. The plugin registry lives under `~/.claude/plugins/`.

**Version-controlled in this repository:**
- This `structure/ai/skills/` documentation directory
- `.claude/settings.local.json` (MCP configuration, permissions — no plugin entries)

**Version-controlled custom skills:**
- `.claude/skills/design-system/` — Custom Design System Skill (created Step 25)
- `.claude/skills/react-component/` — Custom React Component Skill (created Step 26)
- `.claude/skills/visual-review/` — Custom Visual Review Skill (created Step 27)
- `.claude/skills/implement-page/` — Implementation Orchestration Skill (created Step 30)

**NOT version-controlled:**
- `~/.claude/plugins/` — user-specific plugin cache (machine-local)
- Plugin binaries and SKILL.md files (managed by plugin system)

**Reinstallation:** Any team member can reinstall the plugin with:
```
/plugin install frontend-design@claude-plugins-official
```

---

## Differences: Skills vs. Subagents vs. CLAUDE.md vs. MCP Tools

| Mechanism | What it is | Scope | Persistent? |
|-----------|-----------|-------|-------------|
| CLAUDE.md | Persistent context file auto-loaded every session | Project | Yes — always loaded |
| Skill (SKILL.md) | Structured task instructions loaded on demand | User or project | No — only when invoked |
| Subagent | A separate Claude instance with a specific system prompt and tool set | Session | No — created per task |
| MCP tool | External service integration (browser, database, API) | Project (via `.mcp.json`) | Yes — available when configured |

**Key distinction:**
- CLAUDE.md tells Claude about the project context.
- A skill tells Claude HOW to approach a specific task type.
- A subagent is a Claude instance delegated a subtask.
- An MCP tool gives Claude access to an external capability.

Skills are NOT subagents. A skill is a set of instructions; a subagent is a separate process.
Both can be active simultaneously — a subagent can invoke a skill.

---

## Skill-to-Agent Mapping (Step 28)

Custom subagents (defined in `.claude/agents/`) reference project skills for specialized expertise. See `structure/ai/agents/agent-matrix.md` for the full mapping.

| Agent | Required skill | Fallback if unavailable |
|-------|---------------|------------------------|
| design-system-architect | design-system | Load spec files directly; report fallback |
| frontend-architect | react-component | Load spec files directly; report fallback |
| frontend-developer | react-component, design-system | Load spec files directly; report fallback |
| visual-reviewer | visual-review | Load spec files directly; report fallback |
| code-reviewer | react-component (reference) | Load CLAUDE.md architecture rules directly |
| ui-designer | frontend-design (supplementary) | Use page spec + design guidance directly |
| qa-engineer | None required | Load testing strategy docs directly |

Skills are not preloaded into agents automatically. Each agent must explicitly load its applicable skill via instruction.

---

## Execution Records

Smoke tests and controlled invocations are recorded in `structure/steps/phase02-ai_development_environment/`.
Not in this directory. This directory is documentation only.