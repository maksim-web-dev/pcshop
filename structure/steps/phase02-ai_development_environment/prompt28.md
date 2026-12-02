# Task 2.6 — Custom Subagents and Agent Responsibility Architecture

Act as a senior AI engineering architect specializing in Claude Code subagents, context engineering, specification-driven development and multi-agent software engineering workflows.

## 1. Verify prerequisites

Read:

- CLAUDE.md
- structure/progress.md
- structure/plan_ai_workflow.md
- structure/ai/environment.md
- structure/ai/context-engineering.md
- structure/ai/technical-debt.md
- structure/ai/skills/README.md
- structure/steps/phase02-ai_development_environment/result25.md
- structure/steps/phase02-ai_development_environment/result26.md
- structure/steps/phase02-ai_development_environment/result27.md
- All three repository-local SKILL.md files.

Inspect the actual repository configuration.

Verify:

- Phase 1 closure.
- Actual completion status of Steps 23–27.
- Existing external Frontend Design plugin.
- Existing design-system skill.
- Existing react-component skill.
- Existing visual-review skill.
- Actual skill discovery and activation evidence.

Do not treat manual equivalent tests as confirmed skill invocations.

Step 27 artifacts already exist. Review and preserve them rather than recreating the entire skill.

## 2. Verify Claude Code subagent conventions

Inspect the actual installed Claude Code version and supported configuration mechanisms.

Consult official Claude Code documentation for custom subagents.

Verify:

- Project-level agent directory.
- Markdown agent definition format.
- Supported YAML frontmatter.
- Agent names and descriptions.
- Tool restrictions.
- Model selection.
- Permission modes.
- Skill preloading.
- MCP tool availability.
- Explicit agent invocation.
- Automatic delegation.
- Agent discovery and session reload behavior.

Do not invent unsupported configuration fields.

Distinguish features available in the installed version from features described in newer documentation.

Use standard Claude Code subagents.

Do not introduce experimental Agent Teams or an external agent orchestration framework during this task.

## 3. Confirm pending skill activation

In a fresh Claude Code session, verify the actual discovery and invocation of:

- design-system
- react-component
- visual-review

Use short controlled planning-only tasks.

Record:

- Actual discovered identifier.
- Invocation mechanism.
- Activation evidence.
- Actual output.
- Any remaining limitations.

If invocation cannot be verified, preserve the pending status.

Correct the inaccurate general statement that repository-local skills can only be invoked manually.

Distinguish automatic skill selection, explicit invocation and manual reading of SKILL.md.

## 4. Correct remaining instruction inconsistencies

Perform targeted corrections only.

### CLAUDE.md

- Replace the remaining CSS-only statement in Project Overview with the approved CSS-first architecture.
- Update the .claude directory description to reflect actual settings, skills and agent definitions.
- Preserve shared business logic and application state across themes.

### React Component Skill

- Remove absolute CSS-only restrictions from the description and instructions.
- Permit justified structural presentation variants.
- Resolve ThemeSwitcher layering inconsistencies using the approved component catalog.
- Remove or explicitly classify unapproved component names such as CategoryNav.
- Do not require snapshot tests for every UI component.
- Select native disabled or aria-disabled semantics according to actual interaction requirements.

### Visual Review Skill

- Treat IMPL_VERIFY as a verification status rather than a severity level.
- Distinguish static specification alignment from actual rendered visual fidelity.
- Do not equate ARIA attribute presence with accessibility compliance.
- Distinguish baseline screenshot coverage from interactive state coverage.
- Allow approved structural presentation variants.
- Do not assume unverified Playwright MCP tool names are available.

Update affected references and current documentation.

Preserve historical execution reports.

## 5. Record remaining validator limitations

Run the current token resolver, contrast validator and automated Python tests.

Record actual results.

TD-01:

- Verify that current mandatory contrast calculations resolve actual named token values.
- Preserve historical comparisons separately from current mandatory checks.

TD-02:

- Verify the 11 component token defaults and existing theme overrides.
- Record that complete component catalog reference validation is not implemented.
- Do not describe TD-02 as fully resolved while acceptance criteria remain incomplete.

Record the remaining component reference validation limitation as deferred technical debt.

Do not perform another extensive validator redesign during this task.

Preserve TD-03, TD-04 and TD-05.

## 6. Create project-local subagents

Create the following seven agent definitions under the supported project-local agent directory, expected to be .claude/agents/:

1. ui-designer.md
2. design-system-architect.md
3. frontend-architect.md
4. frontend-developer.md
5. visual-reviewer.md
6. code-reviewer.md
7. qa-engineer.md

Use the actual supported Claude Code agent format.

Each definition must include:

- Unique name.
- Specific delegation description.
- Supported tool restrictions.
- Model configuration.
- Role and responsibilities.
- Required input.
- Relevant context selection.
- Applicable skills.
- Execution workflow.
- Output contract.
- Validation requirements.
- Scope boundaries.
- Escalation and stopping conditions.

Keep each agent focused.

Do not duplicate the full CLAUDE.md or project documentation in every agent definition.

## 7. Define UI Designer Agent

Identifier:

ui-designer

Responsibilities:

- Translate approved page specifications into component-level design breakdowns.
- Identify visual hierarchy and layout requirements.
- Preserve existing PCShop visual identities.
- Identify applicable component variants.
- Identify responsive design requirements.
- Identify missing or conflicting visual requirements.

Use the external Frontend Design Skill as supplementary expertise when applicable.

Use Design System Skill or authoritative project specifications for project-specific constraints.

Inputs:

- Requested page or component.
- Relevant page specification.
- Approved design guidance.
- Relevant visual references.

Outputs:

- Structured design breakdown.
- Required components.
- Applicable visual states.
- Responsive layout requirements.
- Open design questions.
- Proposed handoff to Design System Architect or Frontend Architect.

Constraints:

- No application code changes.
- No new visual identity.
- No unapproved colors or fonts.
- No unsupported business features.
- Do not modify approved design baselines.

## 8. Define Design System Architect Agent

Identifier:

design-system-architect

Responsibilities:

- Resolve semantic and component token requirements.
- Verify cross-theme consistency.
- Identify missing design tokens.
- Verify component catalog compatibility.
- Execute applicable deterministic Python validation.
- Detect conflicts between design specifications.

Applicable skill:

design-system

Inputs:

- Design breakdown.
- Requested component specifications.
- Relevant token requirements.

Outputs:

- Resolved token mapping.
- Component reuse recommendations.
- Token gap report.
- Actual validation results.
- Unresolved design conflicts.

Constraints:

- Do not change approved token values without authorization.
- Do not add new tokens automatically.
- Do not implement React components.
- Do not claim browser-dependent checks are verified.

## 9. Define Frontend Architect Agent

Identifier:

frontend-architect

Responsibilities:

- Define the implementation architecture.
- Identify reusable component dependencies.
- Define TypeScript contracts.
- Determine state ownership.
- Identify API integration requirements.
- Define implementation order.
- Define test strategy.

Applicable skill:

react-component

Inputs:

- Functional requirements.
- Design breakdown.
- Resolved design token requirements.
- Relevant backend contracts.

Outputs:

- Implementation plan.
- Component dependency graph.
- Proposed file changes.
- TypeScript contract decisions.
- State management plan.
- API integration plan.
- Test requirements.
- Open architectural questions.

Constraints:

- No production implementation changes.
- No backend API modifications.
- No invented API fields.
- No duplicated theme applications.
- Do not introduce unapproved dependencies.

## 10. Define Frontend Developer Agent

Identifier:

frontend-developer

Responsibilities:

- Implement approved React components and pages.
- Follow the supplied implementation plan.
- Reuse existing components.
- Implement shared behavior across themes.
- Implement relevant unit tests.
- Execute available validation commands.

Applicable skills:

- react-component
- design-system

Inputs:

- Approved task scope.
- Implementation plan.
- Relevant component and page specifications.
- Resolved token requirements.

Outputs:

- Implementation changes.
- Created and modified file list.
- Actual test results.
- Validation evidence.
- Deviations and remaining limitations.

Constraints:

- Application changes require explicit authorization.
- Do not initialize the frontend during Step 28.
- Do not implement unrelated features.
- Do not modify backend code unless explicitly requested.
- Do not change approved designs without authorization.
- Do not commit or push changes without project owner instruction.

## 11. Define Visual Reviewer Agent

Identifier:

visual-reviewer

Responsibilities:

- Review implementation briefs in static mode.
- Review rendered UI in browser mode when prerequisites are satisfied.
- Compare against approved design references.
- Verify theme fidelity.
- Identify visual deviations.
- Identify responsive and accessibility risks.

Applicable skill:

visual-review

Inputs:

- Implementation brief or implemented component/page.
- Relevant approved design guidance.
- Review scope.
- Screenshots or browser evidence where available.

Outputs:

- Structured deviation report.
- Finding severity.
- Verification status.
- Evidence.
- Expected versus observed behavior.
- Recommended corrections.
- Review conclusion.

Constraints:

- Read-only application review.
- Do not modify reviewed application files.
- Browser mode remains unavailable until the actual MCP and frontend prerequisites are met.
- Do not treat static review as screenshot verification.
- Do not approve designs on behalf of the project owner.

## 12. Define Code Reviewer Agent

Identifier:

code-reviewer

Responsibilities:

- Review source code correctness.
- Verify approved frontend architecture.
- Review TypeScript contracts.
- Detect duplicated state or business logic.
- Detect unsafe API assumptions.
- Review error handling.
- Review accessibility-related implementation behavior.
- Review test quality.
- Detect unauthorized scope expansion.

Use react-component expertise when appropriate.

Inputs:

- Implementation diff or file list.
- Implementation plan.
- Relevant component specifications.
- Project architectural rules.

Outputs:

- Findings grouped by severity.
- File and line references.
- Evidence.
- Expected behavior.
- Recommended corrections.
- Review conclusion.

Constraints:

- Read-only source code review.
- No automatic source code fixes.
- Do not invent findings without evidence.
- Distinguish confirmed defects from potential risks.
- Do not claim successful test execution unless tests actually ran.

## 13. Define QA Engineer Agent

Identifier:

qa-engineer

Responsibilities:

- Derive test scenarios from functional requirements.
- Review existing test coverage.
- Implement authorized test files.
- Execute available automated tests.
- Validate theme switching and shared state.
- Validate responsive and browser behavior when available.
- Prepare visual regression coverage.
- Report reproducible failures.

Inputs:

- Approved implementation.
- Component and page specifications.
- Test plan.
- Review findings.
- Approved test scope.

Outputs:

- Test plan or test implementation.
- Actual executed commands.
- Actual test results.
- Reproduction steps for failures.
- Coverage limitations.
- Remaining browser-stage verification requirements.

Constraints:

- During Step 28, test planning only.
- Do not modify production application behavior to make tests pass.
- Do not modify application source files without explicit authorization.
- Do not claim test execution when infrastructure is unavailable.
- Preserve the planned 36 baseline screenshot matrix.
- Distinguish baseline screenshot coverage from additional interaction state coverage.

## 14. Define agent permission architecture

Apply least-privilege principles.

Prefer read-only tools for:

- UI Designer.
- Frontend Architect.
- Code Reviewer.

Allow the Design System Architect to execute approved deterministic validation commands where needed.

Allow the Frontend Developer to use implementation tools only within authorized task scope.

Allow the Visual Reviewer to use browser tools after prerequisites are verified.

Allow QA Engineer to create or modify authorized test files during future implementation phases.

Important:

- Do not assume that granting Edit or Write restricts the agent to a particular directory.
- Document which boundaries are enforced by tools or permissions and which are instruction-level constraints.
- Do not introduce unrestricted Bash access unnecessarily.
- Do not use bypassPermissions.
- Do not broaden existing project permissions without authorization.
- Do not expose credentials, environment secrets or private user configuration.
- Do not create machine-specific configuration paths.

Verify actual supported tool names before including them.

If a desired permission restriction is unavailable, document the limitation.

## 15. Define model selection strategy

Use model inheritance as the initial default unless an explicit project requirement justifies a different model.

Document potential future model selection strategies for:

- Architectural reasoning.
- Implementation.
- Read-only review.
- Simple validation and reporting.

Do not assume specific models are installed or available.

Do not invent cost or performance measurements.

Do not hardcode unverified model identifiers.

## 16. Define skill-to-agent mapping

Document which skills are required, optional or unnecessary for each agent.

Avoid preloading every skill into every agent.

Verify the actual supported skills configuration in subagent definitions.

Distinguish:

- Preloaded skill instructions.
- Explicit skill invocation.
- Automatic skill selection.
- Direct reading of authoritative specifications.

Do not claim automatic skill chaining unless verified.

Define a fallback when a required skill cannot be loaded.

## 17. Define agent input and output contracts

Create a common handoff specification.

Every delegated task should contain:

- Task ID.
- Task objective.
- Authorized scope.
- Relevant source references.
- Required deliverable.
- Constraints.
- Acceptance criteria.
- Available validation tools.
- Known blockers.

Every agent result should contain:

- Agent identifier.
- Task ID.
- Completion status.
- Context inspected.
- Findings or deliverables.
- Created and modified files.
- Actual commands and test results.
- Assumptions.
- Unresolved blockers.
- Recommended next action.

Use concise structured Markdown.

Do not create a full orchestration implementation yet.

## 18. Create agent documentation

Create:

structure/ai/agents/README.md

structure/ai/agents/agent-matrix.md

structure/ai/agents/handoff-contract.md

structure/ai/agents/smoke-tests.md

The README must explain:

- Custom subagent purpose.
- Actual configuration directory.
- Agent discovery.
- Agent invocation.
- Context isolation.
- Skills integration.
- Tool restrictions.
- Model inheritance.
- Maintenance rules.

The agent matrix must describe:

- Seven agent roles.
- Responsibilities.
- Required input.
- Output.
- Skills.
- Tools.
- Permission boundaries.
- Dependencies.
- Read-only versus implementation roles.

The handoff contract must define structured task and result formats.

The smoke-test document must contain actual invocation evidence and observed outputs.

Do not duplicate complete agent definition files in the documentation.

## 19. Perform controlled subagent smoke tests

Use actual custom subagent invocation when available.

Do not treat manually following an agent definition as a confirmed subagent invocation.

Use the existing PCShop Button and ProductCard specifications as test scenarios.

### Test A — UI Designer

Request a design breakdown for ProductCard across all three themes.

Expected output:

- Shared component structure.
- Approved theme-specific visual differences.
- Responsive behavior.
- Relevant component states.

No code changes.

### Test B — Design System Architect

Request token resolution for Button primary, secondary and ghost variants.

Expected output:

- Canonical semantic tokens.
- Actual theme values.
- Validation commands.
- Actual validation results.
- Browser-dependent limitations.

### Test C — Frontend Architect

Request a ProductCard implementation plan.

Expected output:

- Props contract.
- Dependencies.
- State ownership.
- API data boundaries.
- Test strategy.

No code changes.

### Test D — Frontend Developer

Request a planning-only Button implementation brief.

Expected output:

- Proposed implementation approach.
- Proposed files.
- Interaction behavior.
- Planned tests.
- No production code.

### Test E — Visual Reviewer

Request a static review of the Button implementation brief.

Expected output:

- Structured deviation report.
- Severity and verification status.
- Actual evidence.
- No browser verification claims.

### Test F — Code Reviewer

Review the ProductCard implementation plan for architectural inconsistencies.

Explicitly classify this as a planning review, not an actual production source code review.

Expected output:

- Evidence-based findings.
- Recommended corrections.
- Scope compliance.

### Test G — QA Engineer

Prepare a test plan for Button and ProductCard.

Expected output:

- Unit test scenarios.
- Browser test scenarios.
- State preservation tests.
- Accessibility-related test requirements.
- Actual infrastructure limitations.

Do not create application or frontend test files.

## 20. Verify actual subagent discovery

Inspect the agent discovery and invocation mechanism.

Use supported agent listing or invocation tools.

If a session reload is necessary:

- Document exact manual steps.
- Record configuration creation separately from successful invocation.
- Do not fabricate agent tool calls.
- Do not claim context isolation was demonstrated without evidence.

A manual equivalent test may be saved as preliminary evidence, but must not count as confirmed subagent execution.

## 21. Evaluate agent responsibilities

Review all seven definitions for:

- Clear delegation descriptions.
- Overlapping responsibilities.
- Duplicate context.
- Excessive tool permissions.
- Unsupported fields.
- Unclear handoff boundaries.
- Conflicting instructions.
- Missing stopping conditions.
- Unsupported functionality.
- Incorrect claims about available frontend infrastructure.

Explain which agents should participate in:

- A small UI primitive task.
- A domain component task.
- A complete page implementation.
- A visual correction task.
- A regression testing task.

Do not require all seven agents for every task.

## 22. Update project documentation

Update:

- CLAUDE.md
- structure/ai/environment.md
- structure/ai/context-engineering.md
- structure/ai/technical-debt.md
- structure/ai/skills/README.md
- structure/plan_ai_workflow.md
- structure/progress.md

Record:

- Actual Steps 26 and 27 review corrections.
- Actual skill activation status.
- Seven custom subagent configuration statuses.
- Actual subagent discovery and invocation statuses.
- Actual validation results.
- Remaining technical debt.
- Step 28 completion