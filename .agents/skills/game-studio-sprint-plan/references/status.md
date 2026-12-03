# Read-only sprint-plan status mode

Read the selected real plan and its matching current YAML; retain actual story
paths and statuses. Missing/unreadable plan or ambiguous identity is BLOCKED with
the remedy, not an invented current sprint. Use story-file status only where the
matching machine record is absent, and label the fallback. Do not reset or write
status values, run PR-SPRINT, ask QA-timing/write questions or create artifacts.

When YAML refers to this selected sprint, use the existing observations:

```sh
node .game-studio/run.cjs plan progress --json
```

This helper reads the current `production/sprint-status.yaml`, not an arbitrary
sprint file. Do not use its percentages for a different historical/selected sprint.
Its line parser is not a YAML validator or delivery verdict. Unknown dates/counts
stay unassessed; arithmetic bands do not prove readiness or successful tests.
For other actual comparable counts/dates, plan pct/days can provide arithmetic
without inventing missing values. Do not derive velocity or % done from file size.

Present:

- `Sprint N Status — Date`, selected plan/YAML and data limitations.
- **Progress: X/Y tasks complete (Z%)**, based on recorded completion. Empty or
  unknown denominator gives unassessed percentage, not a healthy 0%/100%.
- **Completed**: Task | Completed By | Notes.
- **In Progress**: Task | Owner | % Done | Blockers. Unknown progress remains
  unknown; do not manufacture percentages from a status label.
- **Not Started**: Task | Owner | At Risk? | Notes.
- **Blocked**: Task | Blocker | Owner of Blocker | ETA, preserving unknowns.
- **Burndown Assessment**: On track / Behind / Ahead only when dates and progress
  support it, with evidence. If behind, name already agreed cuts/deferrals or
  proposed alternatives as proposals; do not imply the owner accepted a cut.
- **Emerging Risks**: actual new risks and missing prerequisites.

Reconcile every selected task exactly once, naming review/other/unknown statuses
rather than silently dropping them into complete. Close **COMPLETE — status report
generated** for an actual report, with its missing metrics explicit. Recorded
completion is not independent execution/QA acceptance. No plan or status file was
changed and no gate approval is implied.
