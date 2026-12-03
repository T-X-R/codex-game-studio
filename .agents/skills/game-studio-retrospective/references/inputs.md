# Input selection and history

## Existing report first

Before loading sprint data, enumerate matching reports:
- Sprint: `production/retrospectives/retro-<sprint-slug>-*.md`, also
  `production/sprints/sprint-<N>-retrospective.md`.
- Milestone: `production/retrospectives/retro-<milestone-name>-*.md`.

Match actual numeric/padded sprint identity (sprint-5 and sprint-005), not unrelated
prefixes such as sprint-50. Distinguish archived historical files from the current
report. If multiple current matches exist, resolve which report is being revised.
Offer **A Update existing** (read it, carry forward content and revise with new
evidence) or **B Start fresh** (blank draft, archive the selected original at save).
Reuse an explicit applicable choice; never silently overwrite history. Record the
selected path and original contents for preservation. Do not rename now.

## Plan, status and missing-input choices

Read the named plan in `production/sprints/` or definition in
`production/milestones/`; establish its actual period, tasks, effort, owners and
goals. Read `production/sprint-status.yaml` alongside it. Matching YAML is primary
for actual story completion, completed dates and blockers. Report differences
between plan and YAML, including stories present in only one. Read actual records,
not assumptions from plan checkboxes. Markdown scanning is the fallback only when
YAML is absent. An existing but malformed/unreadable/mismatched current YAML is not
absence: surface the limitation, request matching historical evidence/manual data,
and do not apply another sprint's status to this target. A milestone may use only
that YAML's matching subset alongside actual historical records, with gaps named.

List inputs as FOUND / ABSENT, distinguishing INVALID / UNREADABLE and empty data.
If the target plan is missing or empty, say: "No sprint data found for <target>.
Use $game-studio-sprint-plan new to create a sprint (sprint-status only reads one),
or provide tasks, dates and outcomes manually." A milestone definition can be
provided manually; do not imply sprint-plan creates one. Then offer:

- **A Provide data manually:** collect actual tasks, dates and outcomes; identify
  the user's supplied data as the source of truth, without inventing missing fields.
- **B Stop:** return BLOCKED — no sprint data available; no report or write.
- **C Look back over the closed stories**, only at minimal workflow: inspect
  `production/epics/*/story-*.md` and include only Status **Complete**. In Progress
  is not completed work. Planned-vs-actual, velocity, carryover and estimation
  accuracy needing absent sprint data remain NOT ASSESSED — NO DATA.

An initial absence does not suppress these explicitly supported fallback choices.
Do not render a filled report until the selected fallback provides usable evidence.
If it does not, return NOT ASSESSED — NO DATA with the missing inputs and remedy.
At `qa.level: minimal`, waived tests are not missing-test findings. A Visual/Feel
or UI story without its retained screenshot still is a finding. Inspect retained
results; this retrospective does not rerun implementation tests by default.

## History and observations

Use native read-only Git commands through an available process tool, without Bash
redirection or `||` fallback syntax. With a known period, pass its actual start/end
as literal `git log` arguments and record the bounds/timezone used. Inspect exit
status. Without known dates, `git log --oneline --since="4 weeks ago"` is a labeled
context sample; when unavailable, try `git log --oneline -20` only as an explicitly
limited fallback. Missing Git/history is unknown, not zero commits. A bounded
sample is not a full sprint commit count; commits are leads, not proof of delivery.

```sh
node .game-studio/run.cjs check --kind markers --json
node .game-studio/run.cjs bug stats --json
```

Read real envelopes/exits, scan scopes, missing paths and warnings. Inspect relevant
TODO/FIXME/HACK locations; textual matches may occur in strings/comments. Compare
counts only with a compatible previous scan. No prior count means unknown trend,
not shrinking debt. Bug stats locates records/current status; **bugs found/fixed
within the retrospective period require dated records/history**, not the aggregate
current open/closed count. Missing bug data is not proof of zero bugs.

Read prior sprint plans and retrospectives under `production/retrospectives/`, plus
relevant alternate-location history. Follow their action items and recurring issues,
checking current evidence before claiming Done. The target's old report is useful
for revisions but not an additional earlier sprint for velocity. No earlier
sprint/retrospective means only a current-sprint row in Velocity Trend and
NOT ASSESSED — NO DATA; Previous Action Items Follow-Up becomes that single line
with its missing source, not an empty table or invented earlier items.
