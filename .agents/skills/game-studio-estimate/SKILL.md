---
name: game-studio-estimate
description: Estimate one game development task from affected code, design requirements, dependencies, past velocity and risks, with optimistic/expected/pessimistic days and explicit confidence. Use for effort or budget questions about a concrete task; not sprint generation, implementation or a multi-story plan.
---

# Estimate one task

Return an advisory estimate in conversation. This workflow is read-only: no
reports, code, story estimates, planning records or checkpoints are written;
no agents or director gates run, including in full review mode. Recommendations
are not permission to implement, schedule work or accept risk.

## Establish the task and evidence

Use the actual supplied description and settled context. If it names no concrete
change (for example “make combat feel better”), ask for the missing scope before
producing figures, a Complexity Assessment or COMPLETE. Do not estimate an
unmade product decision by inventing requirements.

Read applicable AGENTS.md for stack, standards, architecture and estimation
conventions. Read relevant GDD sections in complete heading-bounded ranges;
minimal projects can use `design/game-brief.md` rather than treating absent
formal GDDs as missing work. Inspect actual project settings/technical preferences
when needed to locate the configured code/test roots; do not assume every engine
uses src or import an unrelated code tree.

Identify the actual files/modules likely to change, their integration points and
existing tests. For each affected text file measure:

- Nonblank lines: a count search for `[^[:space:]]`.
- Branch lines: a count search for
  `(^|[^A-Za-z0-9_])(if|elif|for|foreach|while|match|switch|case|catch)([^A-Za-z0-9_]|$)|&&|[|][|]`.
  This counts matching **lines**, including comments/strings and at most once per
  line. Call it a branching proxy, never measured cyclomatic complexity.
- Dependencies in both directions: GDScript preload/load, C# using, C++ include,
  or the actual language's imports/references; distinguish declared references
  from confirmed runtime coupling.

Use the host's read-only count/search capability or `rg -c` with literal safely
quoted pattern/path arguments. Zero matches in a readable text file are zero;
missing/binary/unreadable files are unmeasured and named under Notes and
Assumptions, not silently omitted from totals. Do not run the game, tests, builds
or install tools merely to estimate it. Existing test files/results are evidence
with their actual limits, not proof of execution in this run.

Read `production/sprints/` for comparable completed tasks and **recorded** velocity.
A completed status without actual duration is not a measured velocity. No usable
history is a risk, not a blocker: state “No sprint history found; this estimate
is not calibrated to the team's velocity” (or identify missing duration data).
Never silently pad figures to disguise missing calibration.

## Judge complexity, scope and uncertainty

Explain which observed factors drive this task:

- Size/branching, dependency count/coupling, core/engine versus leaf/feature code,
  and existing versus new patterns.
- Systems touched, new versus modified code, needed tests, data migrations and
  configuration changes.
- New technology/libraries, ambiguous requirements, unfinished dependencies,
  cross-system integration and performance sensitivity.

An undecided approach or core TBD requirements always makes confidence **Low**.
Otherwise use High/Medium/Low with task-specific reasons; do not derive confidence
solely from file counts or imply historical accuracy that was not measured.
Separate effort assumptions from calendar waiting/blocked time and name any
risk allowance. No authoritative estimate can be inferred from a line-count ratio.

## Report and recommend

Read [estimate report](references/report.md) and supply every table and section.
Give optimistic, expected and pessimistic **days**, rounded to half-day increments;
recommended budget equals expected. Break down research/spike, implementation,
testing/validation and other needed work with a total matching expected. Reconcile
arithmetic rather than silently increasing the budget. Avoid hour-level precision
for multi-day work; make day/capacity assumptions explicit if they affect the range.

Close with recommended budget, confidence and the single largest risk, then
**Verdict: COMPLETE — estimate generated.** This means the estimate was produced,
not that its accuracy, design or implementation is approved.

- Low confidence: recommend a time-boxed discovery spike before commitment.
  `game-studio-prototype` applies when a Web gameplay spike can answer the actual
  question; do not silently convert a native/network investigation into Web.
  Otherwise describe the appropriate bounded investigation and missing capability.
- Expected effort over 10 days: recommend breaking it into smaller stories with
  `game-studio-create-stories`, without creating them here.
- Scheduling: recommend `game-studio-sprint-plan update` when a sprint plan exists.
  With no sprint on a minimal project, propose the brief's Build order instead.

Verify actual installed names before giving a runnable Skill invocation. Missing
workflows are named as dependencies; no guessed tool or automatic follow-on run.
