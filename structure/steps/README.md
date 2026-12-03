# PCShop — Steps Directory

This directory contains AI execution records, prompt files, and result files organized by phase.

---

## Phase Directory Structure

Each phase has its own subdirectory under `structure/steps/`:

```
structure/steps/
├── README.md                               # This file
├── phase01-specification-ai-design/        # Phase 1: Specification and AI design
│   ├── prompt01.md … promptNN.md           # Prompt files
│   ├── result01.md … resultNN.md           # Execution result files
│   ├── promptNN_human_approval.md          # Human approval records
│   └── capture_screenshots.js             # Supporting scripts
└── phase02-ai_development_environment/     # Phase 2: AI development environment (future)
```

---

## Global Sequential Prompt Numbering

Prompts are numbered globally across all phases. The numbering is monotonically increasing and never reused:

- Prompts 01–22: Phase 1 (`phase01-specification-ai-design/`)
- Prompts 23–31: Phase 2 (`phase02-ai_development_environment/`)
- Prompts 31+: Phase 3 (`phase03-frontend-foundation/`) — note: prompt31 is shared (approval in phase02, task in phase03)

This ensures that any reference to `promptNN` or `resultNN` is globally unambiguous regardless of which phase directory it resides in.

---

## Prompt and Result File Pairing

Each prompt has a corresponding result file with the same number:

| File type | Pattern | Purpose |
|-----------|---------|---------|
| Prompt | `promptNN.md` | Task definition — input to the AI agent |
| Result | `resultNN.md` | Execution report — output from the AI agent |
| Human approval | `promptNN_human_approval.md` | Human review and approval decisions |

A prompt file defines what the AI should do. The result file records what was actually done, including deviations, findings, and decisions made during execution.

---

## Manual Execution Records

Some steps are executed or reviewed manually rather than by AI:

- Human approval records are stored as `promptNN_human_approval.md` alongside the corresponding prompt.
- Manual corrections to AI output are noted in the result file or in a separate approval record.
- If a human overrides an AI decision, that override is recorded in the approval file with the rationale.

---

## Human Approval Records

Human approval files record formal design or architectural decisions made by the project owner:

- Approval of visual baselines
- Approval of design decisions (D1–DN)
- Approval of architectural choices
- Rejections or partial approvals with conditions

The absence of an approval file does not mean a step is unapproved — approval may be recorded in the corresponding result file or in `structure/progress.md`.

---

## Preservation of Historical Execution Records

Historical prompt and result files must not be modified after the fact, even if they contain errors:

- Errors discovered in historical results are documented in later result files.
- Corrections are applied to the affected source documents (token files, design specs, etc.).
- The historical record reflects what was understood and decided at the time of execution.
- `result20.md` contains several incorrect contrast ratio estimates — these errors are documented in `result21.md` and corrected in `structure/design/tokens/contrast-validation.md` (v2.0).

---

## Rules for Future Phase Directories

When a new phase begins:

1. Create a new subdirectory: `structure/steps/phaseNN-{descriptive-name}/`
2. Update this README with the new phase entry.
3. Continue the global prompt numbering from the last prompt in the previous phase.
4. Save all new prompts, results, and approval records in the new phase directory.
5. Do not move existing files from earlier phase directories.
6. Update `structure/progress.md` with the new phase status.

---

## Phase Index

| Phase | Directory | Prompts | Status |
|-------|-----------|---------|--------|
| Phase 1: Specification and AI Design | `phase01-specification-ai-design/` | 01–22 | Closed 2026-12-02 |
| Phase 2: AI Development Environment | `phase02-ai_development_environment/` | 23–31 | Closed 2026-12-03 |
| Phase 3: Frontend Foundation | `phase03-frontend-foundation/` | 31+ | In progress |

---

## References

- `structure/plan_ai_workflow.md` — AI workflow plan covering all phases
- `structure/progress.md` — Global progress tracker
- `structure/plan.md` — High-level project plan