# Task 2.3 — Custom Design System Skill and Deterministic Token Validation

Act as a senior AI engineering architect, Claude Code skill developer, Design System architect and Python tooling engineer.

## 1. Verify prerequisites

Read:

- CLAUDE.md
- .claude/settings.json
- structure/progress.md
- structure/plan_ai_workflow.md
- structure/ai/environment.md
- structure/ai/context-engineering.md
- structure/ai/technical-debt.md
- structure/ai/skills/README.md
- structure/ai/skills/frontend-design.md
- structure/ai/skills/frontend-design-smoke-test.md
- structure/steps/phase02-ai_development_environment/result23.md
- structure/steps/phase02-ai_development_environment/result24.md

Verify:

- Phase 1 is closed.
- Step 23 is completed.
- Step 24 is completed.
- The external Anthropic Frontend Design Skill is installed and its explicit activation was previously confirmed.
- TD-01 and TD-02 remain open.

Inspect actual repository files and configuration.

Do not fabricate installed tools or capabilities.

## 2. Correct Step 24 review findings

Update CLAUDE.md and relevant current documentation.

### Theme architecture

Replace absolute CSS-only restrictions with a CSS-first approach.

- Prefer semantic CSS tokens and responsive layouts.
- Allow justified structural presentation variants.
- Preserve shared component contracts, business logic and application state.
- Do not duplicate entire theme applications.
- Do not prohibit necessary Header search presentation differences.

### Disabled behavior

Resolve inconsistent requirements between CLAUDE.md and component specifications.

- Prefer native disabled semantics when appropriate.
- Use aria-disabled only where retaining focusability is intentional.
- aria-disabled alone does not prevent activation.
- Prevent pointer activation, keyboard activation and unintended form submission.
- Prevent duplicate submission during loading.
- Preserve accessible names and meaningful loading announcements.

Update affected current component specifications where necessary.

Do not implement React components.

### Execution records

Clarify that manual steps may have corresponding result files.

Preserve the existing global prompt numbering and phase directory structure.

### Validation commands

Correct the invalid contrast validation command in CLAUDE.md.

Replace fixed PASS-count targets with meaningful validation requirements:

- No unresolved mandatory failures.
- No missing required tokens.
- No unresolved token references.
- Browser-dependent checks remain explicitly pending.

Use actual supported command-line arguments.

### Git behavior

Do not require automatic commits after every task unless the project owner explicitly requests that behavior.

Preserve any verified existing project conventions.

### Plugin configuration

The submitted .claude/settings.json contains:

{
"enabledPlugins": {
"frontend-design@claude-plugins-official": true
}
}

Distinguish:

- Plugin installation scope.
- Physical plugin cache location.
- Project-level plugin enablement.
- User-level plugin configuration.

Do not infer installation scope solely from the cache path.

Correct current environment documentation based on actual evidence.

Do not rewrite historical result24.md.

## 3. Inspect Claude Code skill conventions

Use the actual installed Claude Code version and verified documentation.

Confirm the supported repository-local skill structure.

Create the custom project skill at:

.claude/skills/design-system/SKILL.md

Use the name design-system, consistent with result24.md.

Verify supported YAML frontmatter fields before using them.

Do not invent unsupported metadata fields.

Do not modify the external Anthropic Frontend Design Skill.

## 4. Define the Custom Design System Skill

The skill must specialize in PCShop's approved Design System.

Responsibilities:

- Select relevant design context.
- Identify approved semantic tokens.
- Resolve theme-specific token values.
- Verify component design requirements.
- Preserve cross-theme consistency.
- Detect specification conflicts.
- Prevent unsupported visual decisions.
- Execute deterministic validation where applicable.
- Report actual validation results and remaining limitations.

The skill must not:

- Redesign approved pages.
- Invent new fonts or colors.
- Introduce unsupported business functionality.
- Duplicate React business logic across themes.
- Modify approved design decisions without authorization.
- Automatically begin frontend implementation.
- Claim accessibility compliance without evidence.

Keep SKILL.md concise and actionable.

Use progressive disclosure for supporting references.

Do not copy the entire project documentation into SKILL.md.

## 5. Create supporting skill references

Create:

.claude/skills/design-system/references/context-map.md

.claude/skills/design-system/references/validation-workflow.md

### Context map

Describe which authoritative files to load for:

- Single component analysis.
- Theme-specific token selection.
- Cross-theme component analysis.
- Design token changes.
- Responsive design questions.
- Page-level design compliance.
- Accessibility requirements.
- Design specification conflicts.

Reference the existing project documentation.

Do not duplicate full token tables or component specifications.

### Validation workflow

Document:

- When token resolution is required.
- When contrast validation is required.
- How to execute validation scripts.
- How to interpret exit codes.
- Mandatory versus advisory checks.
- Historical reference checks.
- Browser-dependent verification.
- How to report failures.

Reference the actual existing validation directory.

Do not create duplicate copies of validation scripts under the skill directory.

## 6. Define instruction precedence

The Custom Design System Skill must respect:

- Functional requirements.
- Verified backend contracts.
- Human-approved design decisions.
- Shared Design System.
- Canonical token specifications.
- Component specifications.
- Page specifications.
- Generated Stitch references.

Treat external Frontend Design Skill instructions as supplementary creative guidance.

Project-specific approved constraints must govern visual decisions.

If requirements conflict, report the conflict explicitly.

Do not silently invent a resolution.

## 7. Resolve TD-01 — Exact token reference validation

Inspect:

structure/design/tokens/validation/token_resolver.py

structure/design/tokens/validation/validate_contrast.py

structure/design/tokens/validation/pairs.json

Inspect actual primitive, semantic and theme token declarations.

Improve the existing validation architecture.

Requirements:

- Current contrast validation rules reference exact semantic token names.
- Resolve foreground and background values from authoritative token declarations.
- Resolve primitive references.
- Resolve effective theme values.
- Detect missing token references.
- Detect circular references.
- Detect invalid color values.
- Detect duplicate declarations in the same scope.
- Support explicit inheritance.
- Preserve responsive overrides where applicable.
- Do not rely on checking whether a HEX value exists anywhere in a theme.
- Mandatory synchronization and reference checks run by default.
- Return non-zero exit status for unresolved mandatory failures.

Use Python standard library only.

Do not introduce an independently maintained duplicate token registry.

Historical comparison values may remain literal HEX values only when explicitly identified as historical references.

Historical examples must not substitute for current mandatory token checks.

Preserve all existing relevant validation coverage.

## 8. Resolve TD-02 — Component token validation

Inspect:

structure/design/tokens/component-tokens.md

Inspect actual component specifications and their token references.

Identify:

- Required component tokens.
- Optional defined component tokens.
- Explicitly rejected token proposals.
- Shared default values.
- Theme-specific overrides.
- Responsive overrides.
- Valid token types and units.

Resolve the previous issue where the token resolver reported zero component tokens.

Account for actual Markdown tables and inline CSS declarations.

Do not count rejected token proposals as active component tokens.

Do not assume the previous reported count of ten is necessarily complete.

If the canonical token declaration format requires normalization, update the specification carefully while preserving approved values.

Validate:

- Unique active token names.
- Effective values across all required themes.
- Valid references from component specifications.
- Valid responsive override behavior.
- Missing and undefined component token references.

Report the exact discovered component token count and explain any differences from earlier documentation.

Do not introduce new visual token values without approval.

## 9. Improve validation test coverage

Create deterministic automated tests for the validation tools.

Use Python unittest and temporary fixtures.

Include at least:

1. Valid semantic token resolution.
2. Primitive token alias resolution.
3. Theme-specific token override.
4. Missing token reference.
5. Circular token reference.
6. Duplicate declaration.
7. Invalid HEX value.
8. Missing required semantic token.
9. Component token resolution.
10. Component token override.
11. Exact contrast calculation.
12. Threshold evaluation before rounding.
13. Mandatory contrast failure.
14. Historical comparison handling.
15. Browser-dependent verification handling.
16. Detection of a changed token value without modifying its validation rule.

Add a regression test demonstrating:

- The original token pair passes.
- A temporary fixture changes the foreground or background token to a failing value.
- The same validation rule detects the failure automatically.
- The validator returns a non-zero exit status.

Do not mutate approved production token specifications for the regression test.

Use temporary fixtures.

Keep tests under the existing token validation directory.

## 10. Execute deterministic validation

Run:

- Token resolver.
- Contrast validator.
- Automated validation tests.

Use actual supported commands.

Save reproducible execution outputs.

Report:

- Primitive token count.
- Required semantic token count.
- Effective semantic token count per theme.
- Active component token count.
- Validation pair count.
- PASS count.
- Mandatory FAIL count.
- Advisory failure count.
- IMPL_VERIFY count.
- Automated test count.
- Actual exit codes.

Do not force results to match historical counts.

Do not hide newly discovered failures.

If unresolved mandatory failures remain, document the blocker.

Preserve all seven previously registered browser-dependent checks.

Do not mark TD-03 as resolved.

## 11. Perform controlled Custom Skill smoke test

Verify that the new repository-local design-system skill is discovered.

Use the actual supported invocation mechanism.

If a session reload or restart is required, document the required manual action.

Do not assume the new skill is immediately available in the current session.

Test scenario:

Prepare a PCShop Button implementation brief across all three themes using the Custom Design System Skill.

The brief must:

- Reference the existing Button specification.
- Use canonical semantic token names.
- Resolve actual token values.
- Cover primary, secondary and ghost variants.
- Cover relevant interaction states.
- Respect corrected disabled and loading requirements.
- Preserve the Gaming gradient.
- Preserve all approved typography.
- Include responsive and accessibility requirements.
- Execute the appropriate deterministic validation tools.
- Report actual validation results.
- Identify browser-dependent verification requirements.

Do not generate React source code.

Do not modify design artifacts.

Save the actual invocation input, activation evidence and output.

Do not claim successful activation if it cannot be directly observed.

## 12. Compare external and custom skills

Compare the Step 24 external Frontend Design Skill smoke test with the Step 25 Custom Design System Skill smoke test.

Evaluate:

- Project-specific knowledge.
- Context selection.
- Approved token usage.
- Constraint adherence.
- Unsupported feature avoidance.
- Accessibility requirement adherence.
- Deterministic validation.
- Reproducibility.
- Required manual instruction overhead.
- Maintainability.

Do not invent token consumption, execution duration or performance measurements.

Distinguish actual observed results from expected advantages.

Explain when each skill should be used in the future PCShop workflow.

Do not claim that a single smoke test proves general reliability.

## 13. Create skill documentation

Create:

structure/ai/skills/design-system.md

structure/ai/skills/design-system-smoke-test.md

The design-system documentation must include:

- Purpose.
- Actual skill location.
- Skill metadata.
- Discovery and activation mechanism.
- Supporting references.
- Context-loading strategy.
- Validation integration.
- Scope constraints.
- Usage examples.
- Maintenance rules.
- Known limitations.

The smoke-test document must include actual input, output, activation evidence, validation commands and evaluation.

Update structure/ai/skills/README.md.

Distinguish external and repository-local skills.

## 14. Update technical debt

Update structure/ai/technical-debt.md.

For TD-01 and TD-02:

- Record actual changes.
- Reference modified scripts and tests.
- Record executed validation results.
- Mark resolved only if acceptance criteria are met.
- Otherwise preserve open status and describe remaining issues.

Preserve:

- TD-03: Browser-dependent verification.
- TD-04: Playwright MCP smoke test.
- TD-05: Currency convention.

Do not claim unrelated technical debt has been resolved.

## 15. Update project documentation

Update:

- CLAUDE.md
- structure/ai/environment.md
- structure/ai/context-engineering.md
- structure/ai/skills/README.md
- structure/plan_ai_workflow.md
- structure/progress.md
- Relevant token documentation.
- Relevant component specifications.

Record:

- Actual Custom Design System Skill creation status.
- Actual skill discovery and activation status.
- Deterministic validation improvements.
- Actual TD-01 and TD-02 status.
- Step 25 completion status.
- Step 26 — Custom React Component Skill pending.

Preserve historical execution records.

## 16. Constraints

- Create only the Custom Design System Skill.
- Do not create the React Component Skill yet.
- Do not create the Visual Review Skill yet.
- Do not create subagents yet.
- Do not initialize frontend dependencies.
- Do not implement React application code.
- Do not modify backend source code or API contracts.
- Do not modify original Stitch artifacts.
- Do not modify the original Anthropic Frontend Design Skill.
- Do not duplicate authoritative design specifications.
- Do not invent validation results.
- Do not fabricate skill activation evidence.
- Do not claim verified WCAG compliance.
- Preserve historical prompt and result files.
- Write documentation and skill instructions in English.

## 17. Save execution report

Write the complete report to:

structure/steps/phase02-ai_development_environment/result25.md

Include:

1. Task objective.
2. Verified prerequisites.
3. Step 24 review corrections.
4. Custom skill structure.
5. Skill metadata and instructions summary.
6. Context-loading strategy.
7. TD-01 resolution.
8. TD-02 resolution.
9. Automated validation tests.
10. Actual validation commands and results.
11. Exact token inventory.
12. Actual skill discovery status.
13. Smoke test input and output.
14. Skill activation evidence.
15. External versus custom skill comparison.
16. Created and modified files.
17. Remaining limitations.
18. Readiness for Step 26.
19. Task completion status.

Stop after completing Step 25.

Do not proceed to Custom React Component Skill creation automatically.