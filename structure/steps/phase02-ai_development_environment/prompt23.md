# Task 2.1 — CLAUDE.md and Context Engineering

Act as a senior AI engineering architect and software architect specializing in Claude Code, context engineering and specification-driven development.

## 1. Verify Phase 1 closure

Read:

- structure/progress.md
- structure/steps/phase01-specification-ai-design/prompt22_human_approval.md
- structure/steps/phase01-specification-ai-design/result22.md
- structure/design/design-baseline.md
- structure/design/final-design-review.md

Verify that explicit project owner approval has been recorded.

If Phase 1 approval is missing, stop and report the blocker.

Preserve acknowledged implementation-stage risks and technical debt.

## 2. Inspect the actual repository

Inspect:

- Repository root.
- Existing backend source code.
- Existing frontend files, if any.
- Package manifests.
- Docker configuration.
- Makefile.
- Existing test infrastructure.
- Git configuration.
- Existing CLAUDE.md, if present.
- Existing .claude directory, if present.
- Existing .mcp.json configuration.
- structure/ directory.

Distinguish implemented functionality from planned functionality.

Do not invent repository files, commands, dependencies or framework versions.

## 3. Read authoritative project context

Read:

- structure/project.md
- structure/plan.md
- structure/plan_backend.md
- structure/plan_frontend.md
- structure/plan_design.md
- structure/plan_ai_workflow.md
- structure/plan_frontend_testing.md
- structure/steps/README.md
- structure/design/design-system.md
- structure/design/design-baseline.md
- structure/design/tokens/README.md
- structure/design/components/README.md

Use other documentation only when necessary.

## 4. Create root CLAUDE.md

Create CLAUDE.md in the actual repository root.

If the file already exists, inspect and extend it without losing valid existing instructions.

Keep it concise, actionable and maintainable.

Target approximately 100–180 lines. Treat this as guidance, not a mandatory line count.

Include the following sections.

### Project overview

- PCShop purpose.
- Backend and frontend architecture.
- Actual technology stack.
- Current project phase.
- One application with three visual themes.
- Current implementation status.

### Repository navigation

Explain the purpose of:

- Backend directory.
- Frontend directory.
- structure/ directory.
- Design documentation.
- Token specifications.
- Component catalog.
- Execution records.
- Test infrastructure.

Use actual repository paths.

### Source-of-truth rules

Distinguish:

- Functional requirements.
- Verified backend contracts.
- Human-approved design decisions.
- Shared Design System.
- Theme token specifications.
- Component specifications.
- Page specifications.
- Generated Stitch references.

Report conflicts rather than silently inventing resolutions.

Do not treat generated Stitch HTML as production source code.

### Core architectural rules

- One application, not three independent theme applications.
- Shared business logic across themes.
- Shared application state.
- Theme switching must not reset user state.
- Theme switching must not trigger unnecessary API requests.
- Use authoritative backend data.
- Prefer reusable components.
- Prefer semantic tokens over hardcoded visual values.
- Avoid unsupported business functionality.
- Preserve established API contracts.

### Development rules

Document the actual project conventions for:

- TypeScript.
- React.
- Component organization.
- State management.
- API integration.
- Styling.
- Testing.
- Error handling.
- Accessibility.
- Responsive design.

Distinguish approved future conventions from implemented configuration.

Do not duplicate all detailed rules from the existing specifications.

### Context-loading rules

Require task-specific context loading.

For example:

- Backend task: relevant backend specification, source files and tests.
- UI component task: component specification, relevant tokens and required page context.
- Page implementation: page specification, component inventory and corresponding baseline guidance.
- Visual review: relevant screenshots, design guidance and visual testing requirements.
- Theme task: Design System and token specifications.
- AI workflow task: plan_ai_workflow.md and relevant AI environment documentation.

Do not require reading every project document for every task.

### Validation rules

- Run appropriate available validation commands.
- Report actual commands and results.
- Never claim tests passed without execution.
- Distinguish static analysis from runtime verification.
- Preserve deterministic validator limitations.
- Do not claim full WCAG compliance without appropriate evidence.

### AI execution records

Document:

- Global prompt numbering.
- Phase-based execution record directories.
- Prompt/result pairing.
- Manual execution records.
- Human approval records.
- Historical artifact preservation.
- Required reporting of blockers, assumptions and test results.

### Scope and approval boundaries

- Do not modify unrelated files.
- Do not introduce new business functionality without approval.
- Do not install dependencies outside the requested task.
- Do not overwrite original Stitch exports.
- Do not rewrite historical execution records.
- Do not fabricate human approval.
- Do not begin later phases automatically.

## 5. Define context-loading strategy

Create:

structure/ai/context-engineering.md

Document:

- Purpose of CLAUDE.md.
- Persistent context versus task-specific context.
- Minimal context-loading principles.
- Progressive disclosure of project knowledge.
- Relevant context selection.
- Avoiding duplicated instructions.
- Avoiding outdated instructions.
- Source-of-truth conflict resolution.
- Context selection for future skills.
- Context selection for future subagents.
- Context selection for MCP-assisted tasks.

Include a task-to-context matrix.

For each task category specify:

- Required context.
- Optional context.
- Relevant source files.
- Relevant design artifacts.
- Expected validation.
- Context that should not be loaded by default.

Include at least these task categories:

1. Backend development.
2. Frontend foundation.
3. React component implementation.
4. Page implementation.
5. Theme token changes.
6. Visual review.
7. Accessibility review.
8. Responsive review.
9. Test implementation.
10. AI skill creation.
11. Subagent creation.
12. Multi-agent orchestration.

Keep the strategy practical and specific to PCShop.

## 6. Prepare AI environment inventory

Create:

structure/ai/environment.md

Record the actual status of:

- Claude Code environment.
- Root CLAUDE.md.
- .claude directory.
- Installed or available skills.
- Custom skills.
- Custom subagents.
- MCP configuration.
- Playwright MCP.
- Existing deterministic validation tools.

Do not fabricate installed skills or tools.

Do not claim successful MCP browser execution without an actual tool call.

If available, record the Claude Code version using an appropriate local command.

If it cannot be inspected, mark it as unverified.

## 7. Record technical debt

Create or update:

structure/ai/technical-debt.md

Include:

### TD-01 — Exact token reference validation

Current contrast pairs contain hardcoded HEX values.

The existing stale-pair validation checks whether a value exists among resolved tokens, but does not guarantee that it belongs to the intended token.

Future improvement:

- Use exact foreground and background token identifiers.
- Resolve actual effective theme values.
- Distinguish historical comparisons from current validation.
- Ensure mandatory checks run by default.
- Fail on stale or missing token references.

Schedule for Step 25 — Custom Design System Skill.

### TD-02 — Component token validation

The resolver reports zero component tokens despite documented component token definitions.

Future improvement:

- Resolve actual component token declarations.
- Validate theme and responsive overrides.
- Validate all referenced component tokens.
- Report exact token inventory.

Schedule for Step 25.

### TD-03 — Browser-dependent design checks

Preserve the seven registered IMPL_VERIFY checks.

Do not mark them as passed.

### TD-04 — Playwright MCP

Configured but actual browser launch remains unverified.

Schedule for Step 29.

### TD-05 — Currency convention

D8 remains unresolved.

Confirm through actual backend or business requirements before implementing currency formatting.

Record severity, dependencies, proposed resolution and target phase for every item.

Do not fix these items during this task unless necessary for authoring accurate documentation.

## 8. Validate CLAUDE.md

Review the created CLAUDE.md for:

- Accuracy.
- Conciseness.
- Valid repository paths.
- Consistency with approved specifications.
- Actual versus planned functionality.
- Task-specific context selection.
- Unnecessary duplication.
- Contradictory instructions.
- Scope boundaries.
- Maintainability.

Verify referenced paths exist.

Do not invent a token count for CLAUDE.md.

If an actual tokenizer is available, an optional measured token count may be reported.

Otherwise report line count and file size only.

## 9. Update project documentation

Update:

- structure/plan_ai_workflow.md
- structure/progress.md

Record:

- Actual Phase 1 closure status.
- Phase 2 started.
- Step 23 completed.
- CLAUDE.md created or updated.
- Context Engineering strategy documented.
- AI environment inventory documented.
- Technical debt recorded.
- Step 24 — Anthropic Frontend Design Skill pending.

Preserve existing execution records.

## 10. Constraints

- Create real Claude Code project context configuration.
- Do not implement React frontend functionality.
- Do not modify backend code or API contracts.
- Do not install external skills yet.
- Do not create custom skills yet.
- Do not create custom subagents yet.
- Do not modify MCP configuration without a demonstrated need.
- Do not install dependencies.
- Do not overwrite historical prompt or result files.
- Do not fabricate validation or execution results.
- Write documentation and configuration instructions in English.

## 11. Save execution report

Write the complete report to:

structure/steps/phase02-ai_development_environment/result23.md

Include:

1. Task objective.
2. Verified human approval status.
3. Actual repository inventory.
4. CLAUDE.md structure and content summary.
5. CLAUDE.md line count and file size.
6. Context-loading strategy.
7. AI environment inventory.
8. Technical debt.
9. Executed validation commands.
10. Actual validation results.
11. Created and modified files.
12. Architectural decisions.
13. Remaining limitations.
14. Readiness for Step 24.
15. Task completion status.

Stop after completing Step 23.

Do not install the Anthropic Frontend Design Skill or proceed to Step 24 automatically.