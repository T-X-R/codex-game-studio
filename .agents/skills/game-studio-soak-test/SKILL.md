---
name: game-studio-soak-test
description: Create a human-run extended-play soak protocol with timed observations for memory growth, stability, performance drift, fatigue and content exhaustion. Use before release or after a stability fix; generating the protocol does not execute or pass a soak.
---

# Prepare an extended-play soak

Usage: `$game-studio-soak-test [30m|1h|2h|4h] [memory|stability|balance|all]`.
Default 1h/all. This utility actually writes the observation protocol and analysis
forms; the human performs the play and observations. Do not launch an automated
soak, simulate elapsed human play, or substitute deterministic replay/screenshots
for fatigue and engagement observations. No director agents or gates apply.

Use at Polish before release checking, after fixing memory/stability problems, or
when extended play has not been formally tracked. Distinguish a short smoke check
and a feature playtest from sustained memory growth, frame-time drift, accumulated
state faults (inventory/score/AI), fun fatigue and eventual content exhaustion.

## 1. Set duration, focus and context

30m targets one mechanic/scene; 1h is standard; 2h is the recommended first full
Polish soak; 4h is the source requirement for long-session games such as RPGs/sims
when their actual session design warrants it. A five-minute game does not
universally need four hours. Use known session intent, explain a mismatch and ask
if consequential duration/scope is unclear. First soak should use all focus;
confirm an explicitly requested narrow first pass instead of silently broadening
or calling it full coverage. Memory/stability/balance focus supports regressions
of a specific fixed concern. Invalid arguments need correction, not silent defaults.

Read `node .game-studio/run.cjs config get --json` for automation/always-ask,
workflow, engine/name/version and performance budgets with provenance. For absent
or empty engine/budget keys use actual project docs/technical-preferences.md;
placeholders are unset. Record memory ceiling, target FPS and frame budget with
units/source, or “not set”. Do not invent 60 FPS or an engine. Missing engine
monitoring remains an explicit question/gap rather than a Godot default.

Read intended session length and core loop from relevant headings/ranges of
design/gdd/game-concept.md; at minimal use design/game-brief.md, taking session
length only when its Who it's for line actually supplies one. Inspect the latest
actual production/qa/playtests/ record and production/qa/qa-plan-*.md for known
findings/coverage; identify the chosen dates and any stale/missing context. Minimal
has no current sprint by design. Reuse observed prior issues without claiming a
new discovery, or manufacturing absent session intent/testing history.

## 2. Build the complete protocol

Read [observation rules](references/observations.md). Resolve and read the complete
installed template via `node .game-studio/run.cjs resource path studio/templates/soak-test-protocol.md --json`.
Generate production/qa/soak-test-[date]-[duration].md with the actual header,
pre-session setup, baseline, a real block for every chosen checkpoint, post-session
analysis, Issues Found table, unselected verdict options and tester/QA-review slots.
Do not leave the template's “repeat” instruction instead of actual checkpoint blocks.

| Duration | Checkpoints, minutes from the same fresh launch |
| --- | --- |
| 30m | 0, 10, 20, 30 |
| 1h | 0, 15, 30, 45, 60 |
| 2h | 0, 20, 40, 60, 80, 100, 120 |
| 4h | 0, 30, 60, 90, 120, 180, 240 |

Memory focus includes engine memory/object metrics and trend analysis; stability
includes crashes/hangs, FPS, audio, HUD and input; balance includes rewards,
difficulty, repetition, frustration/peak engagement and exhaustion; all includes
every group. Select applicable template sections rather than require balance
observations in a memory regression. Retain general fresh-launch/setup, free
observations, issue table and sign-off. Fields intentionally awaiting real human
measurements stay blank or NOT ASSESSED, never filled with invented readings.

Engine memory panel/counter names in the source are **NOT SOURCEABLE from retained
engine references**. Mark the chosen pointers that way and ask the tester to record
the tool/counter actually confirmed in their own editor at T+0. If separate matching-
version source is actually verified, cite that limited verification; do not silently
turn historical pointers into current facts. No measurement tool for an applicable
memory check means that check cannot be assessed, not zero growth.

## 3. Present and write within the agreed scope

Show duration, focus, context/budgets, checkpoint schedule, actual destination and
known limitations. Guided mode reuses the agreed protocol scope without per-file
questions. Collaborative mode asks remaining concrete permission: “May I write this
soak test protocol to `production/qa/soak-test-[date]-[duration].md`?” Reuse prior
approval and honor always-ask categories. Autonomous mode does not choose new
consequential scope or fabricate human observations. Decline leaves no new document.
Preserve an existing same-date/duration protocol, especially completed observations;
resolve whether this is a new run or an expressly requested revision before writing.

Write and read back the full document. Report **Protocol written** with its actual
path and unassessed execution. Do not issue a soak PASS/FAIL or gate verdict merely
because the document exists. Blank tester/QA-lead names are not actual approvals.

## 4. Hand off human execution

Tell the tester to open the saved file, perform pre-session setup from a fresh
launch, record each checkpoint while playing, then complete post-session analysis.
File observed Issues Found through $game-studio-bug-report into production/qa/bugs/;
a SOAK-### issue reference in the protocol is not an already filed BUG record.
After the session use $game-studio-bug-triage sprint where workflow has sprints,
or $game-studio-bug-triage full at minimal, for S1/S2 and other real issues. After
fixing a FAIL, rerun $game-studio-smoke-check and plan the relevant regression soak.
These are next actions, not hidden bug creation/test execution during protocol writing.
