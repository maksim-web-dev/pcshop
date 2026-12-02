# Frontend Design Skill — PCShop Documentation

**Version:** 1.0 (2026-12-02)
**Phase:** 2 — AI Development Environment (Step 24)
**Status:** Installed — user scope

---

## Purpose

The Frontend Design Skill is an Anthropic-published Claude Code plugin skill that guides Claude
toward generating high-quality, visually distinctive frontend code. Its default goal is to avoid
generic "AI slop" aesthetics by committing to bold, opinionated design directions.

For PCShop, this skill is useful ONLY when constrained to spec-driven output. Its natural behavior
(invent new fonts, create bold new aesthetics, generate React code) conflicts with PCShop's
requirement to implement pre-approved designs using approved semantic tokens.

---

## Official Source

| Item | Value |
|------|-------|
| Marketplace | `claude-plugins-official` (Anthropic official plugin marketplace) |
| Plugin identifier | `frontend-design@claude-plugins-official` |
| Authors | Prithvi Rajasekaran (prithvi@anthropic.com), Alexander Bricken (alexander@anthropic.com) |
| License | Apache License 2.0 |
| Reference | [Frontend Aesthetics Cookbook](https://github.com/anthropics/claude-cookbooks/blob/main/coding/prompting_for_frontend_aesthetics.ipynb) |

---

## Installation

### Prerequisites

- Claude Code 2.x (tested on 2.1.145)
- Official plugin marketplace accessible

### Installation command (run in Claude Code CLI)

```
/plugin install frontend-design@claude-plugins-official
```

After installation, run `/reload-plugins` to apply.

### Installation scope

**User scope** — installed globally for the current user. Available in all Claude Code sessions,
regardless of which project is active. NOT tied to this repository.

---

## Installation Status

| Item | Value |
|------|-------|
| Installed | Yes — 2026-12-02 |
| Installation location | `~/.claude/plugins/marketplaces/claude-plugins-official/plugins/frontend-design/` |
| Cache location | `~/.claude/plugins/cache/claude-plugins-official/frontend-design/unknown/` |
| Skill SKILL.md | `~/.claude/plugins/marketplaces/claude-plugins-official/plugins/frontend-design/skills/frontend-design/SKILL.md` |
| Skill identifier | `frontend-design:frontend-design` |
| Activation confirmed | Yes — appears in session system-reminder as user-invocable skill |
| Plugin version | Not exposed by plugin system (version field shows `unknown` in cache path) |

---

## Plugin Structure

```
~/.claude/plugins/marketplaces/claude-plugins-official/plugins/frontend-design/
├── LICENSE          Apache License 2.0
├── README.md        Human-readable overview and usage examples
└── skills/
    └── frontend-design/
        └── SKILL.md  Actual skill definition (frontmatter + instructions)
```

---

## Skill Discovery and Invocation

### Discovery

After installation, the skill appears in the Claude Code session's system-reminder under
"user-invocable skills" with identifier `frontend-design:frontend-design`.

The skill is NOT auto-loaded into every session. It is listed as AVAILABLE and can be explicitly
invoked.

### Activation modes

| Mode | Mechanism | Notes |
|------|-----------|-------|
| Automatic | Claude recognizes frontend task requests and invokes the skill | Per README: "Claude automatically uses this skill for frontend work" |
| Explicit | `Skill` tool call: `skill: "frontend-design:frontend-design"` | Explicit invocation with optional `args` parameter |

### Invocation via args

The `args` parameter controls what task the skill performs. Because the skill's default behavior
is creative code generation, PCShop tasks MUST pass explicit constraints via args:

```
skill: "frontend-design:frontend-design"
args: "PCShop [component] implementation brief. CONSTRAINTS: Do NOT generate React code.
       Do NOT introduce new fonts, colors, or animations. Use only approved semantic tokens.
       Produce a [specific output type] covering [specific requirements]."
```

---

## SKILL.md Frontmatter

```yaml
name: frontend-design
description: Create distinctive, production-grade frontend interfaces with high design quality.
             Use this skill when the user asks to build web components, pages, or applications.
             Generates creative, polished code that avoids generic AI aesthetics.
license: Complete terms in LICENSE.txt
```

---

## Skill Instructions (Summary)

The full SKILL.md instructs Claude to:

1. **Design Thinking phase:** Choose a bold aesthetic direction (purpose, tone, differentiation)
   before writing any code.
2. **Implement production code** in HTML/CSS/JS or React/Vue — functional, visually striking,
   cohesive.
3. **Typography:** Choose distinctive, unexpected fonts. Explicitly avoid Inter, Roboto, Arial.
4. **Color:** Commit to a cohesive aesthetic. Use CSS variables for consistency.
5. **Motion:** Implement animations and micro-interactions. CSS-only preferred; React Motion when
   available. High-impact page-load reveals; hover surprises.
6. **Spatial composition:** Unexpected layouts, asymmetry, diagonal flow, grid-breaking elements.
7. **Visual details:** Gradient meshes, noise textures, geometric patterns, dramatic shadows,
   custom cursors, grain overlays.

The skill explicitly prohibits: Inter, Roboto, Arial, purple gradients on white backgrounds,
predictable layouts, cookie-cutter design.

---

## PCShop Compatibility Analysis

### Compatible instructions

| Instruction | PCShop alignment |
|-------------|-----------------|
| Production-grade and functional code | Fully compatible |
| CSS variables for consistency | Compatible — PCShop uses CSS custom properties exclusively |
| Accessibility mentioned in constraints | Compatible — WCAG 2.2 AA required |
| Match implementation complexity to vision | Compatible when constrained to approved spec |

### Conflicts requiring explicit override

| Skill instruction | PCShop requirement | Conflict severity |
|-------------------|--------------------|------------------|
| "Avoid Inter, Roboto, Arial" | Gaming + Professional use Inter; Premium uses DM Sans | **HIGH** — skill would reject approved fonts |
| "NEVER use purple gradients on white backgrounds" | Gaming CTA is `#7C3AED → #3B0764` gradient on dark bg | **MEDIUM** — gradient on dark bg (not white), but skill may still flag |
| "Choose a BOLD aesthetic direction" | Aesthetic is pre-approved; no new directions | **HIGH** — skill would attempt redesign |
| "Implement real working code" | PCShop tasks often need briefs, not code | **HIGH** — must be overridden via args |
| "Unexpected layouts, asymmetry, diagonal flow" | Page layouts are pre-approved | **HIGH** — skill would restructure approved layouts |
| "No design should be the same" | 3 themes are defined and fixed | **HIGH** — skill would vary designs |
| "Vary between light and dark themes" | Themes are fixed (Premium light, Gaming dark, Professional light) | **MEDIUM** — alignment happens to match, but for wrong reasons |
| Animations and micro-interactions | PCShop has specific motion tokens and `prefers-reduced-motion` | **MEDIUM** — skill may introduce animations outside approved token set |

### Risk summary

| Risk | Level | Mitigation |
|------|-------|-----------|
| Introducing unapproved fonts | HIGH | Always specify fonts explicitly in args |
| Introducing hardcoded colors | HIGH | Explicitly prohibit in args; require token usage |
| Creating new visual design | HIGH | Always specify "do NOT create new design" in args |
| Unnecessary animations | MEDIUM | Specify `prefers-reduced-motion` compliance and approved motion tokens in args |
| Restructuring approved layouts | HIGH | Always specify the specific output type (brief/tokens/implementation plan) in args |
| Generating React code when brief needed | HIGH | Explicitly prohibit code generation in args |

---

## Usage Examples for PCShop

### Safe usage pattern

Always invoke with explicit constraints:

```
skill: "frontend-design:frontend-design"
args: "PCShop [task]. CONSTRAINTS: spec-driven project with pre-approved designs.
       Do NOT generate new designs. Do NOT change approved fonts or colors.
       Use only tokens: [list relevant tokens]. Output: [specific deliverable only]."
```

### Appropriate use cases

The skill CAN add value at PCShop when constrained:

| Use case | Appropriate? | Required constraints |
|----------|-------------|----------------------|
| Implementation brief for a component | Yes, with constraints | No code, no new design, token list, brief output only |
| Token-to-implementation mapping | Yes, with constraints | No code, existing tokens only |
| State coverage checklist | Yes | No design changes |
| Accessibility review of a spec | Yes | No design changes |

### Inappropriate use cases

| Use case | Why inappropriate |
|----------|-----------------|
| Free-form UI generation | Would produce unapproved designs and fonts |
| Generating component JSX | Needs React Component Skill (Step 26) which follows PCShop conventions |
| Theme creation | Themes are pre-approved and must not be changed |
| Generating new page layouts | Layouts are pre-approved |

---

## Known Limitations

1. **No version pinning:** The plugin system shows `unknown` in the cache path. No mechanism to
   lock the skill to a specific version. Future updates may change skill instructions without warning.

2. **User scope, not project scope:** The skill is installed for the user, not the repository.
   Other team members must install it separately. It is not enforced by project configuration.

3. **Creative bias:** The skill's core mandate is creative, opinionated design generation. Using
   it for spec-driven work requires constant explicit constraint. Future custom skills (Steps 26–27)
   are better suited to spec-driven PCShop tasks.

4. **No PCShop-specific instructions baked in:** The skill has no knowledge of PCShop's token
   system, approved fonts, or design constraints. All constraints must be provided in every invocation.

---

## Update Strategy

1. Monitor the official Anthropic plugin changelog or the SKILL.md file for changes.
2. After plugin updates, re-run the smoke test (`structure/steps/phase02-ai_development_environment/result24.md §8`).
3. If the skill instructions change in ways that increase PCShop compatibility risk, update this
   documentation and the usage examples.
4. Do not pin plugin to a version — there is no version pinning mechanism available.

---

## See Also

- [skills/README.md](README.md) — skill architecture overview
- [skills/frontend-design-smoke-test.md](frontend-design-smoke-test.md) — controlled test results
- `structure/steps/phase02-ai_development_environment/result24.md` — Step 24 execution report