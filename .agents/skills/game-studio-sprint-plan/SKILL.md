---
name: game-studio-sprint-plan
description: Draft a new sprint from real Ready stories and carryover, update an existing sprint without resetting progress, or report its status. Use for sprint planning, capacity and rescoping; includes full-mode Producer feasibility and all-mode QA-plan checks before authorized plan/status writes.
---

# Plan a sprint from actual work

Resolve `new`, `update` or `status` from the request. A clear request for a new
sprint means new; an ambiguous operation needs a choice. At minimal workflow a
sprint is optional—the brief's Build order is already a plan—but an explicit
sprint request remains supported. Never invent stories or silently upgrade rigor.

Read applicable AGENTS.md and use the pinned runtime from the game root:

```sh
node .game-studio/run.cjs config get modes.review_mode --json
node .game-studio/run.cjs config get modes.automation --json
node .game-studio/run.cjs config get modes.automation_always_ask --json
node .game-studio/run.cjs config get modes.story_granularity --json
node .game-studio/run.cjs config get modes.workflow --json
node .game-studio/run.cjs config get engine.name --json
```

Keep actual values/sources/warnings. An explicit `--review full|lean|solo` overrides
review mode for this run only; reject an unknown value rather than guessing.
Do not ask for review depth again or write project/local review settings or
`production/review-mode.txt`. Direct an explicitly requested persistent change to
project-settings; it is not a side effect of this workflow.

Read the references only as their phase applies:

1. Resolve the selected sprint using the identity rules in
   [context and story selection](references/context.md). For `status`, then read
   [status report](references/status.md), report facts and stop read-only. Do not
   apply new-work backlog eligibility, planning gates or write requirements to a
   status report; a completed sprint can still be reported.
2. For `new`/`update`, continue with that context reference's actual backlog,
   carryover, capacity, risks and applicable selection rules. New planning needs
   real eligible work; updates retain the selected sprint's existing work and do
   not require unrelated Ready backlog merely to revise it.
3. For `new`/`update`, read [plan and status draft](references/drafts.md), including
   the goal-prerequisite scan and complete Markdown/YAML pair. Present the complete
   draft before any gate or write. Hold drafts in context until decisions resolve.
4. Read [producer and QA checks](references/checks.md). PR-SPRINT is a real native
   Producer gate in full review mode; lean/solo skip it with a reason. The QA-plan
   check runs in **every** mode. Keep missing/unassessed review explicit.
5. Read [save and handoff](references/save-and-handoff.md). Only save the actual
   revised pair within concrete authorization; verify both before **COMPLETE**.
   Declined writes or unmet required decisions finish **BLOCKED**, not a saved plan.

Guided mode continues routine authorized planning work without per-file approval
loops. Collaborative mode previews the concrete pair and asks before writing.
QA disposition, acceptance of Producer concerns, changes to scope/timeline and
other always-ask decisions remain distinct from file-write authority. Reuse an
existing explicit decision; a QA choice alone does not authorize a plan write.
Autonomous mode cannot invent acceptance of an unresolved risk or scope decision.

Planning writes do not authorize story/GDD edits, implementation, checkpoint
appends, commits, publication or stage advancement. Preserve concurrent changes,
record partial failures and never label an absent gate/QA artifact as a pass.
