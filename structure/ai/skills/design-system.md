# PCShop — Custom Design System Skill

**Version:** 1.0 (2026-12-02)
**Step:** 25 — Custom Design System Skill
**Status:** Created — session reload required for discovery

---

## 1. Purpose

The Design System Skill is a PCShop-specific Claude Code skill that specializes in the approved
PCShop Design System. Unlike the external Frontend Design Skill (which is designed for free-form
creative generation), this skill enforces spec-driven decisions based on approved design artifacts.

**Primary use cases:**
- Preparing component implementation briefs
- Resolving semantic token values across themes
- Detecting specification conflicts
- Running and interpreting deterministic validation results
- Verifying accessibility requirements against approved specifications

---

## 2. Skill Location

**Type:** Custom project skill (repository-local)

```
.claude/skills/design-system/SKILL.md                       — Skill definition
.claude/skills/design-system/references/context-map.md      — Context selection matrix
.claude/skills/design-system/references/validation-workflow.md — Validation execution guide
```

This skill is version-controlled in the repository. It is available to any user with access to
this repository who starts a Claude Code session from the project root.

---

## 3. Skill Metadata

| Field | Value |
|-------|-------|
| Name | `design-system` |
| Session identifier | `design-system:design-system` |
| Scope | Project (`.claude/skills/`) |
| Discovery | Requires session started from project root (or session reload after creation) |
| External dependencies | None |
| Activation | Explicit via Skill tool or implicit when description matches |

**SKILL.md frontmatter:**
```yaml
name: design-system
description: PCShop Design System specialist. Use this skill when working with design tokens,
             component specifications, theme-specific visual decisions, contrast validation,
             or accessibility requirements for the PCShop project. Ensures spec-driven decisions
             and prevents unsupported visual choices.
```

---

## 4. Discovery and Activation

**Discovery:**
Claude Code scans `.claude/skills/` on session start. The skill appears in the session
system-reminder as `design-system:design-system`.

**Activation — explicit (recommended for PCShop):**
```
Skill tool: skill="design-system:design-system", args="<task description>"
```

**Activation — automatic:**
Claude may auto-invoke the skill when it recognizes a request matching the skill description
(component brief, token resolution, design compliance check). For PCShop, explicit invocation
is preferred to ensure the right context files are loaded.

**Manual action required:** Sessions started before the skill was created will not discover it
automatically. Reload or restart the session to pick up the new skill.

---

## 5. Supporting References

| File | Purpose |
|------|---------|
| `.claude/skills/design-system/references/context-map.md` | Which files to load per task type |
| `.claude/skills/design-system/references/validation-workflow.md` | How to run and interpret validation scripts |
| `structure/design/design-system.md` | Shared Design System specification (token architecture, component contracts) |
| `structure/design/tokens/semantic-tokens.md` | Canonical semantic token definitions |
| `structure/design/tokens/premium.md` | Premium theme token overrides |
| `structure/design/tokens/gaming.md` | Gaming theme token overrides |
| `structure/design/tokens/professional.md` | Professional theme token overrides |
| `structure/design/tokens/component-tokens.md` | Component-specific tokens (11 tokens) |
| `structure/design/tokens/validation/pairs.json` | 87 contrast pairs (65 mandatory with token refs) |

---

## 6. Context-Loading Strategy

The skill selects context based on task type (see `references/context-map.md`).

| Task | Minimum context |
|------|----------------|
| Single component brief | Component spec + `semantic-tokens.md` + 1–3 theme files |
| Token value question | `semantic-tokens.md` + affected theme file(s) |
| Cross-theme compliance | Component spec + `semantic-tokens.md` + all 3 theme files |
| Page compliance | Page spec + `approved-design-guidance` + `design-system.md` + theme files |

**Anti-pattern:** Loading all 9 approved-design-guidance files or all 5 catalog files for
a single-component task saturates the context window with irrelevant detail.

---

## 7. Validation Integration

The skill runs deterministic checks before reporting token or contrast status.

| Script | Purpose | Default behavior |
|--------|---------|-----------------|
| `token_resolver.py` | Resolves all tokens; validates pairs by name | Runs by default; fatal on STALE/MISSING |
| `validate_contrast.py` | WCAG luminance contrast | Runs by default; fatal on mandatory FAIL |
| `test_validation.py` | 19 automated regression tests | Run explicitly: `python3 test_validation.py` |

**Correct commands:**
```bash
cd structure/design/tokens/validation
python3 token_resolver.py           # exits 0 = no fatal errors
python3 validate_contrast.py        # exits 0 = no mandatory FAIL
python3 test_validation.py -v       # 19 tests
```

---

## 8. Instruction Precedence

| Priority | Source |
|----------|--------|
| 1 | Functional requirements + verified backend contracts |
| 2 | Human-approved decisions (D1–D7, visual baseline, Phase 1 approval) |
| 3 | `structure/design/design-system.md` |
| 4 | Canonical token specifications |
| 5 | Component specifications |
| 6 | Page specifications |
| 7 | Per-page approved design guidance |

The external Frontend Design Skill is **supplementary creative guidance only**. Project-approved
constraints govern all visual decisions. If requirements conflict, report the conflict — do not
silently resolve it.

---

## 9. Scope Constraints

**The skill does:**
- Select relevant design context for the task
- Identify canonical semantic token names
- Resolve effective token values per theme
- Detect specification conflicts and report them
- Run validation and report actual results
- Identify browser-dependent verification requirements

**The skill does not:**
- Redesign approved pages
- Invent new fonts or color values
- Introduce business functionality not in `structure/project.md`
- Duplicate React business logic across themes
- Begin React implementation automatically
- Claim WCAG compliance without browser-stage evidence

---

## 10. Usage Examples

**Example 1 — Component brief:**
```
Skill: design-system:design-system
Args: "Prepare a Button implementation brief for all three themes. Load ui-primitives.md §1,
       semantic-tokens.md, and all three theme token files. Resolve all token values.
       Run token_resolver.py and validate_contrast.py. Report actual results."
```

**Example 2 — Token question:**
```
Skill: design-system:design-system
Args: "What is the resolved value of --color-action-primary-bg in each theme?
       Load semantic-tokens.md and all three theme files."
```

**Example 3 — Conflict detection:**
```
Skill: design-system:design-system
Args: "Check for specification conflicts in the disabled button behavior between
       CLAUDE.md and ui-primitives.md §1. Report any inconsistencies."
```

---

## 11. Maintenance Rules

- Do not modify the external Anthropic Frontend Design Skill.
- Update SKILL.md when the Design System adds new components or token categories.
- Update `references/context-map.md` when new authoritative files are added.
- Update `references/validation-workflow.md` when new validation scripts are added.
- After any change to token files, re-run `token_resolver.py` and `validate_contrast.py`.
- After adding test cases to `test_validation.py`, update the test count in this file.

---

## 12. Known Limitations

| Limitation | Impact | Resolution |
|-----------|--------|-----------|
| Session reload required for skill discovery | Cannot invoke in sessions started before SKILL.md was created | Reload session; or invoke manually with Skill tool after session restart |
| Skill cannot observe its own invocation in this session | Activation evidence cannot be directly confirmed in this session | Evidence will be available in next session's system-reminder |
| 7 IMPL_VERIFY pairs require browser rendering | Cannot validate gradients, shadows, overlays | TD-03; deferred to Phase 3+ Playwright |
| Skill instructions consume context when invoked | ~2 KB added to context on invocation | Acceptable; use progressive disclosure for references |
| Component tokens not part of theme resolution | 11 component tokens in separate scope; not theme-resolved | Documented behavior; component tokens are non-semantic layout values |