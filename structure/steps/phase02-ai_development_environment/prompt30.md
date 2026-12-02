# Task 2.8 — Multi-Agent Workflow and Phase 2 Closure

Act as a senior AI engineering architect specializing in Claude Code orchestration, subagents, skills, context engineering and specification-driven development.

## 1. Verify prerequisites

Read:

- CLAUDE.md
- .mcp.json
- .claude/settings.json
- structure/progress.md
- structure/plan_ai_workflow.md
- structure/plan_frontend.md
- structure/plan_frontend_testing.md
- structure/ai/environment.md
- structure/ai/technical-debt.md
- structure/ai/context-engineering.md
- structure/ai/agents/agent-matrix.md
- structure/ai/agents/handoff-contract.md
- structure/ai/agents/smoke-tests.md
- structure/ai/mcp/smoke-test/results.md
- structure/ai/mcp/smoke-test/tool-evidence.md
- structure/steps/phase02-ai_development_environment/result29.md

Inspect all seven agent definitions and three repository-local skills.

Verify actual Phase 1 closure and Step 29 completion status.

Independent review confirmed:

- All seven agent files contain explicit tools allowlists.
- All five MCP smoke-test PNG files exist and have the expected dimensions.
- The token resolver and contrast validator exit successfully.
- All 25 Python automated tests pass.
- Main-session browser execution is documented as successful.
- Seven subagent invocations are documented.
- Design System Architect Bash execution and Visual Reviewer MCP execution remain blocked.

Distinguish reported runtime evidence from independently inspected configuration and artifacts.

## 2. Investigate TD-04b

Investigate the actual permission failures affecting:

- design-system-architect Bash execution.
- visual-reviewer Playwright MCP execution.

Do not assume the root cause described in result29.md is conclusively established.

Inspect the installed Claude Code version and supported permission mechanisms.

Consult official Claude Code documentation.

Check:

- Foreground versus background subagent execution.
- Effective permission mode.
- Project and user permission settings.
- Agent tool restrictions.
- MCP tool availability.
- Applicable permission prompts.
- Session restart requirements.

Inspect local settings without exposing private configuration or credentials.

First attempt controlled foreground subagent execution with normal permission approval.

For Design System Architect, run only the existing trusted token validators.

For Visual Reviewer, navigate only to the isolated local smoke-test fixture.

If explicit permission configuration is necessary:

- Propose the minimum required permission changes.
- Explain the security implications.
- Obtain project owner approval where necessary.
- Preserve unrelated permissions.
- Do not introduce wildcard Bash approval.
- Do not approve all MCP tools indiscriminately.
- Do not use bypassPermissions.

Retest the affected capabilities.

Record actual permission errors and actual successful calls.

Mark TD-04b resolved only if the required direct tool execution is confirmed.

Otherwise preserve its open status.

Do not block the entire workflow if the documented fallback remains available.

## 3. Define fallback execution architecture

The main Claude Code session acts as the orchestrator.

When a specialized subagent cannot execute a required tool:

- The subagent identifies the required operation.
- The orchestrator evaluates whether the operation is within authorized scope.
- The orchestrator executes the approved operation using its available tools.
- The orchestrator passes the actual result to the subagent.
- The subagent analyzes the supplied evidence.

Examples:

- Design System Architect requests deterministic validation.
- Main session runs the validators and returns their actual output.
- Visual Reviewer requests browser evidence.
- Main session captures screenshots and snapshots.
- Visual Reviewer analyzes the supplied artifacts.

Clearly distinguish:

- Direct subagent tool execution.
- Orchestrator-mediated execution.
- Static analysis.
- Browser verification.

Do not fabricate tool execution provenance.

## 4. Resolve remaining runtime documentation inconsistencies

Review current documentation and correct:

- Skill file existence versus actual skill invocation.
- Skill instructions being read versus explicit or automatic activation.
- Subagent completion versus successful completion of all requested operations.
- Configured headless mode versus observed runtime launch mode.
- Viewport dimensions versus CSS breakpoints.
- Browser-dependent verification status.
- WCAG 2.4.11 Focus Not Obscured (Minimum) versus 2.4.13 Focus Appearance.

Verify actual fixture server binding and cleanup.

If the previous smoke-test server remains running, stop only that specific server after obtaining appropriate authorization.

Do not terminate unrelated processes.

For future smoke tests, bind temporary servers to 127.0.0.1.

Preserve historical execution reports.

## 5. Create the orchestration skill

Create:

.claude/skills/implement-page/SKILL.md

Use the name:

implement-page

Verify supported Claude Code skill metadata.

This skill coordinates specification-driven implementation of PCShop frontend pages and their required components.

The main Claude Code agent remains the orchestrator.

Do not create an eighth custom subagent.

The skill must support:

- Planning-only tasks.
- Small component tasks.
- Domain component tasks.
- Full page implementation tasks.
- Visual correction tasks.
- Regression validation tasks.

Application source changes require explicit authorization.

During Step 30, only planning and controlled workflow verification are authorized.

Use explicit invocation for this orchestration workflow where supported.

Do not automatically start a full multi-agent workflow merely because a page name is mentioned.

## 6. Define supporting references

Create:

.claude/skills/implement-page/references/routing.md

.claude/skills/implement-page/references/execution-workflow.md

.claude/skills/implement-page/references/quality-gates.md

.claude/skills/implement-page/references/handoff-examples.md

Keep SKILL.md concise.

Use progressive disclosure.

Reference existing project specifications instead of duplicating them.

### routing.md

Define task classification and agent selection.

### execution-workflow.md

Define sequencing, delegation, evidence collection, correction loops and fallback execution.

### quality-gates.md

Define acceptance conditions, blocking findings, test requirements and human approval boundaries.

### handoff-examples.md

Provide concrete examples of structured input and output contracts between agents.

Use existing handoff-contract.md as the authoritative format.

## 7. Define workflow routing

### Small UI component

Examples: Button, Badge, Spinner.

Default route:

- Load component specification.
- Apply Design System requirements.
- Delegate authorized implementation to Frontend Developer.
- Run appropriate validation.
- Delegate Code Reviewer when useful.
- Add Visual Reviewer or QA Engineer only when justified.

### Domain component

Example: ProductCard.

Default route:

- Frontend Architect.
- Design System Architect where necessary.
- Frontend Developer.
- Code Reviewer.
- Visual Reviewer when browser evidence is available.
- QA Engineer.

### Full page

Examples: HomePage, CatalogPage, ProductPage, NotFoundPage.

Default route:

- UI Designer when design breakdown is required.
- Design System Architect.
- Frontend Architect.
- Scope and approval check.
- Frontend Developer.
- Code Reviewer.
- Visual Reviewer.
- Correction loop.
- QA Engineer.
- Final report.

### Visual correction

Default route:

- Visual Reviewer.
- Frontend Developer for an authorized correction.
- Repeat relevant review and validation.

### Regression validation

Default route:

- QA Engineer.
- Relevant reviewer when failures require architectural or visual analysis.
- Developer only when correction is authorized.

Do not require all seven agents for every task.

Explain agent selection in each workflow report.

## 8. Define orchestration execution model

Define the following stages:

1. Task intake.
2. Scope classification.
3. Context selection.
4. Agent selection.
5. Dependency analysis.
6. Planning and design breakdown.
7. Authorization check.
8. Implementation, if authorized.
9. Deterministic validation.
10. Code review.
11. Visual review, when applicable.
12. Correction loop.
13. QA validation.
14. Final report.

The orchestrator must:

- Maintain task identity.
- Maintain the authorized scope.
- Track agent dependencies.
- Pass structured handoffs.
- Preserve authoritative source references.
- Collect actual execution evidence.
- Detect conflicting agent recommendations.
- Avoid redundant context loading.
- Avoid unnecessary delegation.
- Prevent parallel edits to the same files.

Independent read-only review tasks may run in parallel when supported.

Do not claim parallel execution unless actual calls demonstrate it.

Do not introduce experimental Agent Teams or an external orchestration framework.

## 9. Define quality gates

### Planning gate

- Scope is understood.
- Required specifications exist.
- API capabilities are verified.
- Dependencies are identified.
- Unsupported functionality is excluded.
- Unresolved decisions are visible.

### Implementation gate

- Required authorization exists.
- Approved architecture is preserved.
- Shared theme behavior is preserved.
- Semantic tokens are used.
- Relevant tests are included.

### Validation gate

- Mandatory deterministic checks pass.
- Actual commands and exit codes are reported.
- Missing infrastructure is recorded as NOT_TESTED or BLOCKED.

### Review gate

- Critical and major confirmed findings are addressed or explicitly accepted by the project owner.
- Remaining advisory findings are documented.
- Static and browser verification are distinguished.

### Final gate

- All authorized deliverables are present.
- Required evidence is available.
- Remaining limitations are documented.
- No unrelated changes were introduced.

Human approval is required for:

- Changes to approved design decisions.
- New business functionality.
- New dependencies outside the authorized task.
- Backend contract changes.
- Permission expansion.
- Transition to the next project phase.

Do not require repeated human approval for routine corrections already covered by the authorized task.

## 10. Define bounded correction loops

For confirmed review failures:

- Collect findings.
- Identify affected files or planning artifacts.
- Remove duplicate findings.
- Prioritize critical and major issues.
- Delegate a scoped correction.
- Repeat affected tests and reviews.

Use a default maximum of two correction iterations per task.

If unresolved mandatory failures remain after the allowed iterations:

- Stop further automatic corrections.
- Report the remaining issues.
- Request a project owner decision.

Do not silently change specifications to make a review pass.

Do not introduce unbounded agent loops.

## 11. Define state and handoff tracking

Use lightweight structured Markdown records.

Do not introduce a database or orchestration service.

Each workflow execution record must contain:

- Task ID.
- Workflow type.
- Requested objective.
- Authorized scope.
- Selected agents.
- Agent execution order.
- Actual delegation evidence.
- Inputs and outputs.
- Validation evidence.
- Review findings.
- Correction iterations.
- Human decisions, if any.
- Completion status.
- Remaining blockers.

Use the existing phase-based execution record convention.

Do not overwrite historical results.

## 12. Perform controlled workflow smoke test A

Task ID: WORKFLOW-SMOKE-A

Scenario: Button implementation planning.

Execute actual subagent delegation where available.

Use the small-component workflow.

Produce:

- Relevant component contract.
- Design token mapping.
- Shared interaction behavior.
- Proposed file list.
- Accessibility requirements.
- Unit test plan.
- Review findings.
- Final corrected implementation brief.

Run the deterministic validators.

Use the documented fallback if direct subagent Bash access remains blocked.

Do not implement React source files.

Record which agents were selected and why other agents were omitted.

## 13. Perform controlled workflow smoke test B

Task ID: WORKFLOW-SMOKE-B

Scenario: CatalogPage implementation planning across all three themes.

Use the full-page workflow in planning-only mode.

Delegate relevant tasks to:

- UI Designer.
- Design System Architect.
- Frontend Architect.
- Frontend Developer in planning-only mode.
- Code Reviewer.
- Visual Reviewer in static mode.
- QA Engineer in planning-only mode.

Produce structured handoffs between agents.

The implementation plan must cover:

- Shared catalog components.
- Backend-supported filters.
- Raw API values versus display labels.
- Search and sorting.
- Pagination.
- Responsive FilterPanel and FilterDrawer behavior.
- ProductGrid context-dependent layout.
- Loading, empty and error states.
- Shared state across theme switching.
- Required tests.

Do not introduce unsupported filters, discounts, reviews or ratings.

Do not implement application code.

Do not fabricate actual frontend browser results.

## 14. Verify the correction loop

Use actual evidence-based findings from smoke test A or B.

Delegate a correction of the planning artifact.

Repeat the relevant review.

Record:

- Original finding.
- Severity.
- Evidence.
- Corrected artifact.
- Reviewing agent.
- Re-review result.

If no actual findings exist, use a clearly labeled temporary negative test fixture to test the correction workflow.

Do not insert artificial errors into approved project specifications.

Do not claim a correction loop was demonstrated unless the relevant delegation and re-review actually occurred.

## 15. Perform controlled browser handoff smoke test

Use the existing isolated HTML fixture:

structure/ai/mcp/smoke-test/index.html

Start a temporary HTTP server bound to 127.0.0.1 on an available port.

Verify one browser evidence workflow:

- Visual Reviewer directly uses Playwright MCP, if verified and authorized.

Or:

- Main Claude Code session uses Playwright MCP and passes actual screenshots and snapshot evidence to Visual Reviewer.

Request a structured review of the fixture.

Verify:

- Actual browser navigation.
- Actual screenshot.
- Actual observed state.
- Relevant artifact paths.
- Visual Reviewer analysis of the supplied evidence.

Do not treat the fixture as production frontend.

Record the actual execution route.

Close the smoke-test browser and stop the temporary server.

## 16. Verify orchestration skill activation

Verify discovery and explicit invocation of implement-page.

Use the actual supported invocation mechanism.

Distinguish:

- Skill configuration exists.
- Skill discovered.
- Skill invoked.
- Subagents actually delegated.
- Handoff completed.
- Correction loop executed.
- Workflow completed.

If session reload is necessary, document exact manual steps.

Do not count a manual equivalent workflow as confirmed skill activation.

Do not fabricate execution evidence.

## 17. Execute deterministic validation

Run from structure/design/tokens/validation/:

- python token_resolver.py
- python validate_contrast.py
- python test_validation.py -q

Use the actual Python executable.

Record outputs and exit codes.

Do not redesign validators during this task.

Preserve actual TD-02 and TD-03 status.

## 18. Create workflow documentation

Create:

structure/ai/workflows/README.md

structure/ai/workflows/orchestration.md

structure/ai/workflows/task-routing.md

structure/ai/workflows/quality-gates.md

structure/ai/workflows/smoke-tests.md

Include:

- Workflow architecture.
- Agent selection rules.
- Execution sequence.
- Skill integration.
- Tool permission boundaries.
- Direct and mediated tool execution.
- Parallel review strategy.
- Correction loop limits.
- Human approval boundaries.
- Actual smoke-test evidence.
- Known limitations.

Reference actual configuration files.

Avoid duplicating full skill and agent definitions.

## 19. Prepare Phase 2 closure report

Create:

structure/ai/phase02-summary.md

Include:

- Phase objectives.
- CLAUDE.md and context engineering.
- External Frontend Design plugin.
- Three specialized custom skills.
- implement-page orchestration skill.
- Seven custom subagents.
- Playwright MCP integration.
- Deterministic validation tools.
- Actual skill activation evidence.
- Actual agent invocation evidence.
- Actual workflow execution evidence.
- Permission architecture.
- Remaining technical debt.
- Readiness for frontend implementation.

Distinguish implemented AI tooling from planned frontend functionality.

Do not invent productivity gains, token savings or performance measurements.

## 20. Prepare Phase 3 transition

Review the approved frontend implementation plan.

Identify the first frontend foundation task.

Ensure that planned dependencies and implementation order remain consistent with:

- React 18.
- Strict TypeScript.
- Vite.
- TailwindCSS 3.4.x.
- Zustand.
- TanStack Query.
- Axios.
- Vitest.
- React Testing Library.
- Playwright.

Identify decisions required before implementation.

Keep currency convention D8 unresolved unless actual project owner confirmation exists.

Do not install application dependencies during Step 30.

Do not initialize the frontend.

Do not create production React components.

## 21. Update project documentation

Update:

- CLAUDE.md
- structure/ai/environment.md
- structure/ai/context-engineering.md
- structure/ai/technical-debt.md
- structure/ai/skills/README.md
- structure/ai/agents/README.md
- structure/plan_ai_workflow.md
- structure/progress.md

Record:

- Actual implement-page skill status.
- Actual multi-agent workflow status.
- Actual orchestration smoke-test results.
- TD-04b resolution or fallback status.
- Remaining technical debt.
- Phase 2 readiness.
- Phase 3 awaiting explicit authorization.

Keep the root CLAUDE.md concise.

Do not mark Phase 2 fully closed if mandatory acceptance criteria remain unresolved.

If remaining limitations have a workable fallback, prepare a closure recommendation for the project owner.

## 22. Prepare final Phase 2 approval checklist

Create:

structure/steps/phase02-ai_development_environment/prompt30_human_approval.md

Clearly mark it as a proposed approval awaiting project owner confirmation.

Include:

- AI environment configuration.
- Skills.
- Subagents.
- MCP.
- Workflow orchestration.
- Validation tools.
- Remaining known limitations.
- Authorization to begin Phase 3.

Do not fabricate approval.

## 23. Constraints

- Create one orchestration skill only.
- Do not create additional custom subagents.
- Do not enable experimental Agent Teams.
- Do not install external orchestration frameworks.
- Do not initialize frontend dependencies.
- Do not implement production React code.
- Do not modify backend code or API contracts.
- Do not modify approved design values.
- Do not broaden permissions without authorization.
- Do not use bypassPermissions.
- Do not fabricate agent, skill or MCP invocation evidence.
- Do not claim frontend tests or visual regression tests were executed before frontend infrastructure exists.
- Do not claim full WCAG compliance.
- Preserve historical execution records.
- Write documentation and configuration instructions in English.

## 24. Save execution report

Write:

structure/steps/phase02-ai_development_environment/result30.md

Include:

1. Task objective.
2. Verified prerequisites.
3. TD-04b investigation and actual results.
4. Permission configuration changes, if authorized.
5. Fallback execution architecture.
6. Orchestration skill structure and metadata.
7. Actual skill activation status.
8. Task routing strategy.
9. Agent handoff architecture.
10. Quality gates.
11. Correction loop policy.
12. Smoke test A actual results.
13. Smoke test B actual results.
14. Correction loop evidence.
15. Browser handoff evidence.
16. Deterministic validation results.
17. Created and modified files.
18. Remaining blockers and technical debt.
19. Phase 2 completion assessment.
20. Phase 3 readiness.

Stop after completing Step 30.

Do not begin frontend implementation automatically.