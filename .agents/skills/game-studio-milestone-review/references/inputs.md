# Inputs and calculations

Record FOUND / ABSENT for each actual definition, sprint report, story/status
source, code root, bug report, risk entry, test result and performance measurement.
Keep UNREADABLE / INVALID distinct. Empty/placeholder-only files do not supply a
usable denominator. Missing input is not zero work, zero risk or a clean result.

## Definition and sprint coverage

Read the matching definition in `production/milestones/`. For `current`, select
the most recently modified definition, excluding names ending `-review.md`.
Surface ambiguous/tied candidates rather than selecting by lexical sprint number.
Absent/empty definitions are normal: say so and review actual sprint reports alone.
Do not invent a definition. To show the manual authoring source, resolve:

```sh
node .game-studio/run.cjs resource path studio/templates/milestone-definition.md --json
```

Read the returned installed path when needed. The template is a starting structure,
not project evidence. `$game-studio-sprint-plan` produces sprint plans/reports;
this workflow writes only its review, not milestone definitions.

Determine which reports actually belong to the milestone from its definition,
period or explicit user scope. If membership is ambiguous, resolve that scope;
do not silently aggregate all historical sprints. Enumerate the reports and count
N before summarizing. Locate the complete sections headed **Sprint Goal, Capacity,
Tasks, Carryover, Risks, Progress, Burndown Assessment, Emerging Risks, Definition
of Done** in `production/sprints/sprint-*.md`. A short context search locates these
sections but does not replace reading their complete ranges. Full-read a particular
report when its sections refer elsewhere or no heading matches (legacy format).
Name any report that contributes nothing; never drop it from coverage silently.

## Actual blockers and feature status

Read relevant `production/sprint-status.yaml`: each matching `status: blocked`
story contributes its `blocker`. This current file is authoritative only for the
sprint/stories it actually describes. For stories outside that sprint, inspect
`production/epics/**/story-*.md` for `> **Status**: Blocked` and `BLOCKED:` notes,
reading the matching story context. Reconcile discrepancies and deduplicate by
story identity. Group blockers under the feature implemented by each epic.

A started feature with blocked stories goes in **Blocked**, with actual blocker,
story list and next-action owner, not only in Partially Complete. A feature counts
as Fully Complete only with Status **Complete**, supported by its acceptance/test
record. A Deferred feature remains in the denominator and names its destination
milestone. Do not count deferred, blocked or partial features as complete. Missing
story files and status YAML mean the blocked table/count is NOT ASSESSED, not zero;
actual scanned relevant stories with no blockers can establish zero.

## Health observations

```sh
node .game-studio/run.cjs check --kind markers --json
node .game-studio/run.cjs bug stats --json
```

Consume real envelopes, exit codes, scanned-file counts, missing paths and warnings.
Markers give TODO/FIXME/HACK counts and locations for inspection, including matches
in comments/strings; they are leads, not independently verified debt severity.
Missing/unavailable code roots do not establish zero debt. Count open bugs by
severity from actual records in `production/qa/bugs/`; no bug files means the bug
metrics are **NOT ASSESSED — NO DATA**, even if the scanner reports zero records.
Read relevant S1 details; retain unrated severity/unknown status and malformed-file
limitations instead of dropping them. Coverage and performance require actual
results against configured targets; story completion and marker counts cannot
supply them. Do not launch unrelated test suites to populate this review.

Read `production/risk-register/` when present. Its absence is normal; note it once
and still assess risks visible in delivery evidence. Manual risk entries use:

```sh
node .game-studio/run.cjs resource path studio/templates/risk-register-entry.md --json
```

Do not silently create risk entries as a side effect.

## Arithmetic with provenance

Use real dates and comparable units. For actual values, invoke these commands
with the observed arguments (the dates/numbers below illustrate syntax only):

```sh
node .game-studio/run.cjs plan days 2026-12-03 2026-12-20 --json
node .game-studio/run.cjs plan pct 7 8 --places 1 --json
```

Days remaining is target date minus actual current date, including negative overdue
days. Unknown target date means unknown days. Completion shows both fraction and
percent, with only Complete features in the numerator. Zero/unknown denominators
are NOT ASSESSED; retain null reasons, not 0%. Aggregate planned/completed tasks
across the enumerated reports using compatible definitions; distinguish per-sprint
commitments (carryover may appear twice) from unique milestone features. Do not
count the same story twice in a unique-story total. Compare velocity only across
compatible effort/count units and known periods. Forecast remaining days only
from actual remaining effort and comparable observed throughput, showing method,
assumptions and uncertainty. A completion count alone is not an effort forecast.

`plan sprint latest` selects the largest numeric sprint, not the most recently
modified milestone. `plan progress` reads current YAML only; neither substitutes
for this milestone's historical coverage or its `current` definition selection.
