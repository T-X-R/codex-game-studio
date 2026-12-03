---
name: game-studio-milestone-review
description: Review a game's milestone completeness, quality, blockers, risks, velocity and scope before a deadline or checkpoint, with a full-mode Producer assessment and an evidence-based Go/No-Go recommendation. Use for milestone progress review; formal phase gates belong to gate-check.
---

# Review a milestone against its actual delivery evidence

Resolve a named milestone or `current`; do not substitute an unrelated milestone.
Read applicable AGENTS.md and resolve the installed runtime's effective settings:

```sh
node .game-studio/run.cjs config get modes.review_mode --json
node .game-studio/run.cjs config get modes.automation --json
node .game-studio/run.cjs config get modes.automation_always_ask --json
node .game-studio/run.cjs config get modes.workflow --json
```

Retain values, sources and warnings. `--review full|lean|solo` overrides review mode
for this run only. Reject unknown values; do not mutate project/local settings or
ask for review depth again. Settings resolution is not delivery evidence.

1. Read [inputs and calculations](references/inputs.md). Establish actual input
   availability before compiling a report. A missing definition is normal; sprint
   reports can still support a review. If every substantive input is absent, stop
   **NOT ASSESSED — NO DATA** without a report, gate or write, naming the missing
   sources and their actual producer/template. Missing section evidence remains
   **NOT ASSESSED — NO DATA**; unreadable or invalid inputs retain their reason.
2. Build the full report from [report fields](references/report.md), preserving
   source paths, denominators, deferred features, blocked stories and unknowns.
   Hold the Go/No-Go recommendation until the next step resolves.
3. Read [Producer and recommendation](references/producer.md). Full mode invokes
   the actual native Producer; lean/solo record the exact skip reason. Unavailable
   review is NOT ASSESSED, never a substitute approval. Preserve the consequential
   OFF TRACK / AT RISK choice and never manufacture acceptance of risk.
4. Present the complete report and save only within concrete authorization to
   `production/milestones/<milestone-name>-review.md`. If no definition exists,
   agree a meaningful review name from the actual sprint scope before writing.
   Guided mode reuses authorization for this report and routine directory creation;
   collaborative mode asks before writing, naming the path. Always-ask categories
   and an explicit read-only request prevail. Risk acceptance is not file-write
   authority. Show the actual target/content before a needed final confirmation.
5. Recheck an existing target before updating; preserve unrelated or concurrent
   edits and do not silently overwrite an earlier review with a different scope.
   Verify the saved report. Return **COMPLETE — milestone review saved**, its path
   and the separate Go/No-Go recommendation. A declined write or stop is **BLOCKED**;
   a read-only request returns findings without claiming a saved report.

At a development-phase boundary, offer `$game-studio-gate-check` for the separate
formal gate. Recommend `$game-studio-sprint-plan` to adjust the next sprint, or the
brief's Build order at minimal workflow. Check installed availability and name a
missing workflow honestly. These are handoffs, not permission to run another gate,
change scope, edit stories/settings, advance a stage, append checkpoints or commit.
