# Analysis and complete retrospective

Compare each actual task with the original plan: completed as planned, completed
with modifications, carried over, added mid-sprint, removed/descoped. Cite evidence
and deduplicate identity. An unfinished/missing task is not necessarily an approved
removal. Every relevant YAML story with `status: blocked` must appear in Blockers
Encountered with its actual `blocker`, and must have an action for next iteration.
Do not invent blocker duration, resolution, causes or owner commitments.

Compute completion from actual planned/done comparable tasks. For observed values,
invoke the math helpers (these are syntax examples, not project evidence):

```sh
node .game-studio/run.cjs plan pct 4 6 --places 1 --json
node .game-studio/run.cjs plan days 2026-11-23 2026-12-03 --json
```

Show fractions, units, periods and denominator; null/zero-denominator means NOT
ASSESSED. Compute signed deltas from actual values. Estimation accuracy is the
fraction of tasks with comparable actual and estimated effort within ±20% of their
positive estimate; identify eligible/excluded tasks, include both boundary values,
and never infer actual effort from calendar duration alone. Zero/missing estimates
cannot silently inflate accuracy. Compare velocity only across compatible units,
capacity and periods; explain differences, not just a direction label. `plan progress`
reads only current YAML and cannot supply historical periods; `plan sprint latest`
selects largest number, not the target or newest-by-mtime report.

Use the full report structure below. Replace an unassessable field/section with
**NOT ASSESSED — NO DATA** and its missing source, never an unfilled placeholder.
Preserve reported failures alongside missing observations.

## Retrospective: [Sprint N / Milestone Name]
Period: actual start–end (or unknown). Generated: actual date.
Include input/source coverage and discrepancies.

### Metrics
Metric | Planned | Actual | Delta, for **Tasks, Completion Rate, Story Points /
Effort Days, Bugs Found, Bugs Fixed, Unplanned Tasks Added, Commits**. Keep delivery
and effort distinct. Closed-story fallback lacks planned baselines; do not invent
planned values or a completion rate against an imaginary sprint.

### Velocity Trend
Sprint | Planned | Completed | Rate. Show actual prior/current rows only.
Trend: Increasing / Stable / Decreasing with comparable evidence and explanation,
or NOT ASSESSED — NO DATA. With no earlier sprint keep only the current row.

### What Went Well
Specific observations, data/examples and contributions or decisions that helped.

### What Went Poorly
Specific issues, measurable impact and systemic causes; avoid personal blame or
vague claims. Distinguish observed causes from hypotheses needing confirmation.

### Blockers Encountered
Blocker | Duration | Resolution | Prevention. Trace every blocked story to an
entry and action; preserve unknown duration and unresolved state honestly.

### Estimation Accuracy
Task | Estimated | Actual | Variance | Likely Cause. Include significant over/under
estimates, overall fraction/percentage within ±20%, estimation patterns and a
concrete proposed adjustment. Missing actual effort leaves this unassessed.

### Carryover Analysis
Task | Original Sprint | Times Carried | Reason | Action (Complete / Descope /
Redesign). Verify the historical count; proposing descope does not apply it.

### Technical Debt Status
Current TODO / FIXME / HACK counts, previous counts, comparable scan scope,
Growing / Stable / Shrinking trend or NOT ASSESSED, and specific areas of concern.

### Previous Action Items Follow-Up
Action Item (source sprint) | Status (Done / In Progress / Not Started) | Notes.
Check completion evidence; unchecked prior actions cannot become Done without it.
Keep this separate from new actions. Without prior actions, write one
NOT ASSESSED — NO DATA line naming the absent retrospective instead of a table.

### Action Items for Next Iteration
# | Action | Owner | Priority | Deadline. Aim for 3–5 specific measurable actions,
with real owners/deadlines or explicitly unresolved assignments. Every blocked story
must be addressed: group related blockers only with traceable coverage and common
ownership, or explain why more than five actions are necessary. Never omit a blocker
to meet the guideline. Repeated unresolved prior actions inform process changes.

### Process Improvements
2–3 concrete changes with expected benefit, prioritizing recurring systemic issues.

### Summary
2–3 sentences assessing the iteration and naming the single most important change.
For a milestone, also assess actual milestone-goal achievement and implications for
the project timeline, with missing criteria/dates left unassessed.
