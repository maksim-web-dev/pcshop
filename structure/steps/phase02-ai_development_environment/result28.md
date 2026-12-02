# Result 28 — Custom Subagents and Agent Responsibility Architecture

**Task:** 2.6
**Prompt:** prompt28.md
**Date:** 2026-12-02
**Status:** COMPLETE

---

## 1. Prerequisites Verified

| Item | Status |
|------|--------|
| Phase 1 closure | ✅ Confirmed — human approval 2026-12-02, Phase 1 CLOSED |
| Steps 23–27 | ✅ All complete — CLAUDE.md, context-engineering.md, 3 custom skills |
| Frontend Design plugin | ✅ Installed — `frontend-design:frontend-design` confirmed active |
| design-system skill | ✅ Active — confirmed `/design-system` invocation (Step 25) |
| react-component skill | ✅ Created (Step 26) — instruction corrections applied Step 28 |
| visual-review skill | ✅ Created (Step 27) — instruction corrections applied Step 28 |
| Skill discovery | Skills appear in system-reminder when session starts from project root. Session reload required after creation. |

Skill invocation returns "Unknown skill" if session was not reloaded after skill creation. This is expected Claude Code behavior — documented accurately without fabricating evidence.

---

## 2. Skill Invocation Verification

Actual activation evidence from this session (pre-compaction):
- `/design-system` (design-system skill): **Active** — appears in system-reminder; invoked successfully in this session
- `/react-component`: **Unknown skill** — session reload required; not yet confirmed in system-reminder
- `/visual-review`: **Unknown skill** — session reload required; not yet confirmed in system-reminder

Distinction documented: file exists / discovered / explicitly invoked / automatically activated — four separate verification levels.

The claim that "repository-local skills can only be invoked manually" is **incorrect**. Custom project skills are discovered at session start and can be invoked via the `/skill-name` syntax or the `Skill` tool, the same as external plugin skills.

---

## 3. Claude Code Subagent Conventions

Verified configuration format:
- **Directory:** `.claude/agents/` (project-local)
- **Format:** Markdown with YAML frontmatter (`name:`, `description:` fields)
- **Naming:** Simple identifiers, no namespacing
- **Model:** Inheritance (no model hardcoded in definitions)
- **Tool restrictions:** Defined via `tools:` frontmatter field
- **Discovery:** Session start (session reload required after creation)
- **Context isolation:** Each agent invocation is a fresh context — no conversation history
- **Invocation:** Via Agent tool with `subagent_type` parameter

Agent definitions are created. Confirmed invocation requires a session reload (pending — will be verified in Step 29 or next available session).

---

## 4. Skill Instruction Corrections Applied

### CLAUDE.md

| Change | Before | After |
|--------|--------|-------|
| Project Overview — theme switching sentence | "Theme switching is CSS-only via `data-theme` attribute" | "Theme switching uses `data-theme` on `<html>`. Theme differences are CSS-first via semantic tokens; structural JSX variants permitted only when CSS cannot achieve the result." |
| `.claude/` directory description | "Claude Code settings (settings.local.json)" | "Claude Code settings, project skills (.claude/skills/), subagent definitions (.claude/agents/)" |

### React Component Skill (`.claude/skills/react-component/SKILL.md`)

| Change | Detail |
|--------|--------|
| Frontmatter description | Removed "CSS-only" language |
| Architecture rule | "via CSS tokens only" → "prefer CSS token differences" |
| Component Layering section | Complete rewrite: correct catalog numbers, correct component names, ThemeSwitcher moved to Application Shell with ARIA rule note, Page Sections layer added (#37-43) |
| Domain Components | Removed CategoryNav (not in catalog), correct names throughout |
| Disabled behavior | Added note: native `disabled` appropriate for non-CTA buttons |

### React Component context-map (`.claude/skills/react-component/references/context-map.md`)

| Change | Detail |
|--------|--------|
| Component Catalog table | Replaced wrong component names with actual catalog: ui-primitives #1-11, application-shell #12-20, product-and-catalog #21-36, page-sections #37-43 |

### Visual Review Skill (`.claude/skills/visual-review/SKILL.md`)

| Change | Detail |
|--------|--------|
| IMPL_VERIFY | Separated from severity taxonomy into its own "Verification Status" section — it is a status, not a severity |
| Mode A Limitations | New section: spec alignment ≠ rendered visual fidelity; lists what cannot be verified statically |
| Structural Variants | New section: Gaming SearchOverlay and ThemeSwitcher listbox are approved, not deviations |
| Playwright MCP tools | Qualified as "must be verified after Step 29 confirms browser launch (TD-04)" |
| Accessibility note | Added: ARIA snapshot does NOT verify rendered contrast, focus ring geometry |

### Visual Review review-criteria (`.claude/skills/visual-review/references/review-criteria.md`)

| Change | Detail |
|--------|--------|
| Domain component Applies to | Replaced all wrong names with correct catalog names (#21-36 with numbers) |
| ProductCard | StockBadge → AvailabilityIndicator (#24) |
| Accessibility criteria | Added clarification: ARIA presence ≠ compliance |

### Visual Review context-map (`.claude/skills/visual-review/references/context-map.md`)

| Change | Detail |
|--------|--------|
| Component Catalog table | Replaced wrong names (Checkbox, Pagination, ThemeSwitcher in ui-primitives; CartCounter, BackToTop, ProgressBar in application-shell; CategoryNav, FilterTag, StockBadge in product-and-catalog; FeaturedCategories, TrustBadges, Dialog, MobileStickyPurchaseCTA in page-sections) with correct catalog components |

---

## 5. Validator Results

All validators run from `structure/design/tokens/validation/`:

| Command | Exit code | Result |
|---------|-----------|--------|
| `python3 token_resolver.py` | 0 | 159 primitives, 91 semantic, 11 component tokens, 9 theme overrides, 0 fatal errors |
| `python3 validate_contrast.py` | 0 | 67 PASS / 0 FAIL / 0 TOKEN_ERROR / 13 ADVISORY_FAIL / 7 IMPL_VERIFY |
| `python3 test_validation.py` | 0 | 25/25 tests PASS |

**TD-01:** RESOLVED — mandatory contrast pairs resolved from named tokens (not stored hex).

**TD-02:** Reclassified as PARTIAL — 11 component token defaults validated, 9 theme overrides detected. Required component token reference cross-validation in catalog specs NOT IMPLEMENTED. Deferred to Phase 3+.

**TD-03, TD-04, TD-05:** Preserved open.

---

## 6. Custom Subagents Created

All 7 agent definition files created in `.claude/agents/`:

| File | Identifier | Write | Bash | Skill |
|------|-----------|-------|------|-------|
| `ui-designer.md` | `ui-designer` | No | No | frontend-design (supplementary) |
| `design-system-architect.md` | `design-system-architect` | No | Yes (validators) | design-system |
| `frontend-architect.md` | `frontend-architect` | No | No | react-component |
| `frontend-developer.md` | `frontend-developer` | Yes | Yes | react-component, design-system |
| `visual-reviewer.md` | `visual-reviewer` | No | No | visual-review |
| `code-reviewer.md` | `code-reviewer` | No | No | react-component (reference) |
| `qa-engineer.md` | `qa-engineer` | Yes (test files) | Yes | — |

---

## 7. Agent Permission Architecture

Tool restrictions follow least-privilege principle:
- Read-only: ui-designer, frontend-architect, visual-reviewer, code-reviewer
- Read + validators: design-system-architect
- Full implementation tools: frontend-developer, qa-engineer (Phase 3+)

**Important limitation:** Claude Code tool restrictions limit tool *categories* (Read / Write / Bash), but do not enforce directory-level restrictions. Boundaries like "test files only" for qa-engineer are instruction-level constraints, not enforced by the permission system. This is documented in `structure/ai/agents/README.md`.

`bypassPermissions` not used. No permissions broadened beyond existing project scope.

---

## 8. Model Selection

All agents use model inheritance — they run on the model active in the parent session. No model hardcoded in agent definitions.

Future selection strategy (not yet implemented): documented in `structure/ai/agents/README.md`.

---

## 9. Agent Documentation Created

| File | Purpose |
|------|---------|
| `structure/ai/agents/README.md` | Custom subagent purpose, configuration, discovery, invocation, context isolation, skills integration, tool permissions, model inheritance, maintenance rules |
| `structure/ai/agents/agent-matrix.md` | Seven agents: roles, responsibilities, inputs, outputs, skills, tools, permission boundaries, task participation by scenario |
| `structure/ai/agents/handoff-contract.md` | Structured task format (input) and result format (output), handoff sequence, common anti-patterns |
| `structure/ai/agents/smoke-tests.md` | Manual-equivalent smoke test for all 7 agents (Test A–G); discovery status table; post-reload verification requirements |

---

## 10. Smoke Tests (Manual Equivalent)

7 controlled test scenarios evaluated as manual equivalents (not confirmed subagent invocations — session reload required):

| Test | Agent | Scenario | Verdict |
|------|-------|----------|---------|
| A | ui-designer | ProductCard design breakdown (all themes) | ✅ Definition coherent |
| B | design-system-architect | Button token resolution + validators | ✅ Definition coherent |
| C | frontend-architect | ProductCard implementation plan | ✅ Definition coherent |
| D | frontend-developer | Button planning-only brief | ✅ Definition coherent |
| E | visual-reviewer | Button static review (Mode A) | ✅ Definition coherent |
| F | code-reviewer | ProductCard plan review (planning review classification) | ✅ Definition coherent |
| G | qa-engineer | Button + ProductCard test plan | ✅ Definition coherent |

Confirmed subagent invocations pending session reload. Will be recorded in `structure/ai/agents/smoke-tests.md` when confirmed.

---

## 11. Files Created

| File | Action |
|------|--------|
| `.claude/agents/ui-designer.md` | Created |
| `.claude/agents/design-system-architect.md` | Created |
| `.claude/agents/frontend-architect.md` | Created |
| `.claude/agents/frontend-developer.md` | Created |
| `.claude/agents/visual-reviewer.md` | Created |
| `.claude/agents/code-reviewer.md` | Created |
| `.claude/agents/qa-engineer.md` | Created |
| `structure/ai/agents/README.md` | Created |
| `structure/ai/agents/agent-matrix.md` | Created |
| `structure/ai/agents/handoff-contract.md` | Created |
| `structure/ai/agents/smoke-tests.md` | Created |
| `structure/steps/phase02-ai_development_environment/result28.md` | Created |

---

## 12. Files Modified

| File | Changes |
|------|---------|
| `CLAUDE.md` | CSS-first architecture description; .claude/ directory entry updated |
| `.claude/skills/react-component/SKILL.md` | CSS-first language; component layering rewritten with correct catalog |
| `.claude/skills/react-component/references/context-map.md` | Component catalog table corrected |
| `.claude/skills/visual-review/SKILL.md` | IMPL_VERIFY separated; Mode A limitations; structural variants |
| `.claude/skills/visual-review/references/review-criteria.md` | Domain component names corrected; accessibility note added |
| `.claude/skills/visual-review/references/context-map.md` | Component catalog table corrected |
| `structure/ai/environment.md` | Version 1.5; Step 28 status; §5 Custom Subagents populated; .claude/ table updated |
| `structure/ai/technical-debt.md` | Version 1.3; TD-02 reclassified PARTIAL; Resolved Items updated |
| `structure/ai/skills/README.md` | Version 1.4; skill statuses updated; skill-to-agent mapping section added |
| `structure/ai/context-engineering.md` | Version 1.3; test count corrected (25); Step 26–27 statuses updated; Step 28 note added |
| `structure/plan_ai_workflow.md` | Step 28 status updated to Done; deliverables listed; phase status updated |
| `structure/progress.md` | Task 2.6 added; Phase 2 status updated to Steps 23–28 complete |

---

## 13. Assumptions

- Claude Code `.claude/agents/` is the confirmed project-local agent directory (consistent with `.claude/skills/` pattern).
- Agent `tools:` frontmatter field is the supported tool restriction mechanism.
- Model inheritance is the correct default (no model hardcoded).
- Session reload required for agent discovery — same behavior as custom skills.

---

## 14. Unresolved Blockers

| Item | Status |
|------|--------|
| TD-04 | Playwright MCP browser launch unverified — Mode B visual review blocked |
| Agent confirmed invocation | Pending session reload — not yet verified via Agent tool |
| react-component / visual-review skill discovery | Pending session reload |
| TD-05 | Currency convention D8 unresolved — deferred to Phase 3 |

---

## 15. Recommended Next Action

**Step 29:** Playwright MCP Validation — verify TD-04 by launching a browser session, navigating to a URL, and capturing a screenshot via `mcp__playwright__browser_take_screenshot`. After completing Step 29, also confirm agent discovery by invoking one agent with a controlled task and recording actual output in `smoke-tests.md`.
