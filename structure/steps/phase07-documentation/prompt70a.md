# Step 70a — Documentation Accuracy Review

**Profile: FAST — Documentation only**

Correct confirmed documentation inaccuracies before publishing the repository.

## Required corrections

1. Replace claims of two SQL queries with the measured six Prisma SQL query events for page limits 1, 12 and 50. Describe the dataset and measurement limitations.
2. Distinguish configured AI subagents from actual invocations. Remove unsupported invocation counts.
3. Correct the claim that every Phase 6 step used FULL validation.
4. Background subagent permission propagation was untested, not confirmed unsupported.
5. Correct frontend runtime version using the actual Dockerfile.
6. Describe Axios direct backend access instead of a Vite API proxy.
7. Distinguish implemented observability features from planned infrastructure. Verify actual Docker Compose services, Grafana provisioning and OTel Collector availability.
8. Reconcile TESTING.md file inventory and test counts with actual sources.
9. Review both Ukrainian educational guides against actual source code, startup sequence and database initialization commands.
10. Clearly label illustrative code examples.
11. Preserve the no-public-deployment restriction and unresolved security findings.

## Deliverables

Correct README.md, AI-ENGINEERING.md, ARCHITECTURE.md, TESTING.md and educational guides where necessary.

Create result70a.md listing factual corrections and evidence.

Update progress.md and CLAUDE.md.

Do not modify application source code, historical execution reports, dependencies or approved visual baselines.

No full regression required for documentation-only changes.

No commits or subsequent prompts.

Stop after documentation review.