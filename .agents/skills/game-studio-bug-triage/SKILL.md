---
name: game-studio-bug-triage
description: Prioritize a game's open bug backlog against sprint capacity or full scope, flag systemic/regression trends, or provide read-only trend analysis. Use for bug disposition and planning reports, not fixing code, closing bugs or certifying build quality.
---

# Triage the game bug backlog

Use at sprint start, after QA or when the open backlog grows (the source suggests
10+ as a useful trigger, not an automatic background task). Read effective automation
and workflow with `node .game-studio/run.cjs config get --json`. Resolve/read
studio/docs/bug-lifecycle.md through `resource path` for shared S1–S4/P1–P4,
status and attribution rules. No agents/director gates are part of this utility.

## 1. Choose mode and find records

- sprint: prioritize against current scope/capacity; assign feasible fixes in the
  report and defer/flag overflow.
- full: all open bugs; P1 current sprint, P2 next-sprint estimate, P3/P4 backlog,
  subject to actual sprint existence/capacity and approved dispositions.
- trend: header/metadata-only analysis, no reclassification, assignment, status
  changes or file writes. Return the read-only report in conversation.
- No argument: sprint when a current sprint file exists, otherwise full.

Discover in this precedence order, using a fallback only if the previous source
format is absent: production/qa/bugs/*.md, production/qa/bugs.md, then Bugs Found
tables in production/qa/qa-plan-*.md. Do not double-count copies across formats.
If no source exists, state the searched paths and possible alternate tracking,
stop with **COMPLETE — no bug files; nothing to triage**, and write no report.
This is not evidence the game has no defects. Access errors/malformed records
remain named assessment gaps, not a clean no-files result.

For primary BUG files, `node .game-studio/run.cjs bug stats --json` can supply
header observations and original statuses; inspect missingPaths/unrated data.
It does not parse consolidated logs or QA-plan tables. Read those actual fallback
records as needed. Closed and Verified Fixed are not open; pending verification
and Cannot Verify remain open. Do not silently discard unknown statuses/severities.

## 2. Load only the context needed

Read the newest modified production/sprints/ file for sprint identity, stories,
capacity and actual period; flag ambiguous/stale sprint context. In minimal workflow
with no sprint, state that sprints are absent by design, read the brief's build
order and put named P1 fixes before the next story. Do not assign fake Sprint values
or overflow without a sprint. Otherwise no sprint means backlog-only and a clear
"No sprint plan found — assigning to backlog only" note.

Read relevant project docs/coding-standards.md severity/priority guidance when it
exists, preserving shared S/P identity and flagging conflicts. Sprint/full modes
read needed bug bodies for impact/priority re-evaluation. Trend consumes header
fields only: ID/title, bold Severity/Priority/Status/System/Category/Reported and
available Sprint/Story/Closed metadata. It may use targeted story-status lookups;
do not load every bug/story body. Header-only CLI observations are acceptable;
missing timeline/link facts stay unknown rather than inferred from whole-file guesses.

## 3. Classify and propose assignments

In sprint/full, recommend severity from impact and priority from urgency separately;
show changes/rationale, not automatic mandates. Report grouped by priority.
P1/P2 sprint-mode fixes need relevant story/epic and remaining capacity. At capacity,
flag `Priority overflow — consider pulling from sprint` for owner decision; never
silently displace a story. Unknown capacity is unknown, not spare capacity.
Full-mode P1/P2 plans also cannot bypass a known capacity limit or invent dates.

P4/Won't Fix requires actual user acceptance: present candidates and ask "Are these
acceptable as Won't Fix?" Reuse an existing explicit decision; otherwise keep
P4 candidate, including in autonomous mode. Report planning assignments, not edits
to original bug status, sprint/story files or closures. Such further changes need
their own explicit scope and lifecycle checks.

Flag all three source patterns where evidence supports them: 3+ bugs in one system
in the same sprint; 2+ S1/S2 bugs in one story; a bug against a Complete story needing
reopen/re-review consideration. Record the latter as a regression indicator, not
proof a story was actually reopened or knowledge of an unavailable historical date.
Trend mode preserves existing classifications and only reports supported patterns.

## 4. Analyze trends and produce the report

Read [report and metrics](references/report.md). Include open/opened/closed/net
volume, system hot spots and S1/S2 ratio, age beyond two sprints, unassigned S1/S2
and completed-story regression indicators. Use actual sprint periods and closure
records; do not turn helper ageDays into a fixed two-sprint duration or infer closed-
this-sprint from a current closed status. Unknown counts are unknown, not zero.

Retain the source report fields/tables, systemic findings and recommended actions.
In trend, present existing priority distribution without assignment or P4 acceptance
prompts. Trend findings are informational, not a gate blocking other work.

## 5. Save and hand off

Present the report, resolving proposed risk dispositions separately from save scope.
For sprint/full, write production/qa/bug-triage-[date].md when already authorized;
guided scope avoids per-file questions, collaborative cadence retains draft review.
Otherwise ask about the concrete file. Preserve unrelated existing reports/content
and verify the actual save. **COMPLETE — triage report written** requires that save;
decline means **BLOCKED — user declined write**, no file/directory. Read-only trend
ends **COMPLETE — trend analysis presented; no files changed**, not "written".

Unassigned S1 needs assignment before sprint health can be affirmed; suggest the
installed game-studio-sprint-status for capacity, or next-fix ordering at minimal.
Regressions suggest reopening affected stories through the actual tracking owner
and game-studio-smoke-check after fixes. No P1 means only no P1 in this assessed
backlog, a useful planning signal for QA handoff; it does not prove a healthy build
or passing tests. Recommend available workflows only and name gaps. Never close,
mark Won't Fix, rewrite sprint scope or fix code as a hidden side effect of triage.
