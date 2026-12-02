# PCShop — Claude Code Skills

**Version:** 1.0 (2026-12-02)
**Phase:** 2 — AI Development Environment (Step 24)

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

None installed yet. Planned for Steps 25–27.

| Skill | Planned step | Status |
|-------|-------------|--------|
| Design System Skill | Step 25 | Pending |
| React Component Skill | Step 26 | Pending |
| Visual Review Skill | Step 27 | Pending |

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
| (future) `design-system.md` | Custom Design System Skill (Step 25) |
| (future) `react-component.md` | Custom React Component Skill (Step 26) |
| (future) `visual-review.md` | Custom Visual Review Skill (Step 27) |

---

## Installed Plugin Configuration

Plugin installation is managed by Claude Code's plugin system, not by `settings.json` or project
configuration files. The plugin registry lives under `~/.claude/plugins/`.

**Version-controlled in this repository:**
- This `structure/ai/skills/` documentation directory
- `.claude/settings.local.json` (MCP configuration, permissions — no plugin entries)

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

## Execution Records

Smoke tests and controlled invocations are recorded in `structure/steps/phase02-ai_development_environment/`.
Not in this directory. This directory is documentation only.