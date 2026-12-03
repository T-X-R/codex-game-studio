# Context and story selection

## Sprint identity and optional context

Enumerate actual direct sprint-N.md plans once; exclude retrospective/review files.
For **new**, use the largest numeric sprint as the previous plan and allocate one
higher, three-digit minimum padding, starting at 001. The existing helper observes
that numeric selection:

```sh
node .game-studio/run.cjs plan sprint latest --json
```

Its no-match exit 3 means no numbered plan only when that is the actual observation;
unreadable input or duplicate numeric aliases is not a safe empty directory.
`latest` means greatest number, **never modification time**. Recheck the proposed
new destination before writing: another run can claim it meanwhile.

For **update/status**, honor the explicitly named existing sprint. Otherwise use
an unambiguous current sprint from the requested context or most recently modified
plan, and state the selection. A tie, conflicting current identifier or ambiguous
numeric aliases needs resolution; do not silently use the largest number as a
substitute for recency. `plan sprint <number>` can resolve the chosen number.
Never change the standalone sprint-status Skill's separate selection contract.

Read the actual current milestone under `production/milestones/` if there is one.
If absent, say “no milestone defined — planning against the story backlog alone”
and continue. Do not infer a milestone from sprint files or create one here.
Multiple possible current milestones need a choice only if their constraints
would change this plan. Read any `production/risk-register/` entries; if absent,
say “no risk register — risks assessed from the sprint contents only.” Neither
optional directory's absence blocks planning or excuses omitting risk analysis.

Read the previous plan for recorded velocity, actual outcomes and carryover. A
status label without duration/capacity is not measured team velocity. Name missing
calibration instead of inventing it. Resolve actual sprint dates and team capacity
from settled context/constraints; unknown inputs stay unknown or need a focused
question, never fictional workdays or a default team capacity presented as agreed.

## Existing backlog and carryover

Enumerate `production/epics/**/story-*.md`; use a targeted title/status search
initially (the canonical status line is `> **Status**: ...`), not full reads of
every backlog file. Stories have real paths such as
`production/epics/<epic>/story-NNN-<slug>.md`. No matching files means:
**BLOCKED — No stories found under production/epics/**. Recommend create-stories,
and create-epics first at standard/full, subject to installed availability. Do
not draft work items, spawn PR-SPRINT or write anything on this branch.

New work comes only from stories marked **Ready**, including additions during an
update. For a new sprint, every not-Complete story of the previous sprint goes in
Carryover with a Reason and New Estimate:
use its current `production/sprint-status.yaml` status when that YAML actually
identifies the previous sprint and story, else the story file's Status line.
Do not borrow the status of another sprint or treat a missing story as Complete.
Read the selected story's estimates, dependencies and acceptance criteria once
needed for a credible draft and the goal scan. Preserve the actual path/ID.

Carryover appears only in that table—not again in Must/Should/Nice even if its
story file still says Ready. Preserve its previous priority and current status.
Include it once in the proposed YAML and gate context. Missing/unknown statuses,
reasons, estimates or paths remain visible; do not reset ongoing work to Ready.
For **new** planning, if files exist but there are neither Ready candidates nor
unfinished carryover, report BLOCKED with the actual eligibility reason rather
than inventing a sprint. This eligibility rule does not block `status` or an
`update` of existing selected work: completed stories still support a status
report, and existing work can be revised without an unrelated Ready backlog.

Use effective story granularity, scaled by available capacity and recorded
velocity: coarse 2–4, balanced 6–10, fine 15–25. A smaller Ready backlog is planned
whole, not padded with invented stories. Preserve carryover, account for its load
and name any range overrun. These are allocation ranges, not proof of capacity.
Unmet dependencies and overload remain visible for the Producer/owner decision;
do not secretly reduce source requirements to make the count fit.

At standard/full, read relevant feature GDD sections; at minimal use
`design/game-brief.md` and do not call absent per-system GDDs missing work.

## Update boundaries

Show the selected plan's current story list with the matching YAML statuses.
Use already specified changes; otherwise ask what to add/remove/reprioritize/
re-estimate. Only backlog/ready-for-dev stories can be removed or reprioritized
freely within agreed scope. Preserve in-progress/done statuses; other underway
or blocked/review work is not silently dropped or reset. Consequential scope or
timeline decisions need the owner. Re-present the full revised plan, recheck goal
prerequisites if goal or Must Have changed, and apply the same gate/QA/write order.
