---
name: game-studio-regression-suite
description: Maintain or audit a game's regression-test manifest by mapping existing tests to critical paths and fixed bugs, reporting coverage drift and gaps without running tests or writing new test code.
---

# Maintain the regression suite index

Usage: `$game-studio-regression-suite [update|audit|report]`.
Output is `tests/regression-suite.md`, a curated index of existing regression-relevant
tests, not a new runner or test category. This utility spawns no agents/director gates,
does not execute tests and does not claim a passing suite from filenames.

## 1. Policy and argument guards

Read `node .game-studio/run.cjs config get --json` for automation/always-ask,
workflow, qa.level, system overrides, engine and stage with provenance.
**qa.level minimal:** immediately report “Regression suite not generated at qa.level
minimal” and **NOT ASSESSED**, before scanning GDDs/tests/bugs/smoke in every mode.
This is different from workflow minimal's smoke-sourced audit below. At qa standard
suite generation is due at Polish entry; qa full at Production entry, with full-QA
phase gates requiring it. Timing is context, not permission to change stage or an
extra refusal of an explicitly requested audit at another stage.

- update: find completed current work/fixed bugs and append registered tests/gaps.
- audit: map critical paths to tests and refresh coverage across the selected scope.
- report: read-only status/drift, no write question or hidden state update.
- No argument: choose update only with a clearly active sprint plan/in-progress
  stories; otherwise ask Update / Audit / Read-only report. Do not invent a sprint.

Guided mode reuses approved manifest scope; collaborative mode shows proposed result
and asks the named write decision when not already authorized. Autonomous does not
invent removals, quarantine decisions or accepted risks. Read-only remains read-only.

## 2. Collect actual inventory and context

Read existing manifest if present: registered count, update date, stale/quarantined
rows. If absent, say “No regression suite found”; update/audit can propose creation,
report never promises a write. Resolve code/engine/test conventions with
`node .game-studio/run.cjs config get engine_row --json` and actual runner configuration.
Inventory real unit/integration/regression tests. Source defaults tests/unit/**/*_test.*,
tests/integration/**/*_test.* and tests/regression/**/* apply where that runner uses
them; Unity/Unreal and other engines use their actual compiled test roots and naming.
Do not misreport zero tests by searching only Godot-style names on another engine.
Unresolved root/runner scope is NOT ASSESSED, not zero inventory.

Note system/file/function identity; inspect contents only as needed to substantiate
coverage, including assertions and fixture setup for a claimed original bug trigger.
A noun in a filename is only a candidate match, not proof the test catches the fault.
Separate disabled/quarantined/stale tests from effective coverage and execution.

**audit:** use systems-index and actual per-system workflow overrides. Full maps
all GDD sections; standard maps AC/Edge Cases and Formulas when numeric rules exist,
plus relevant required sections. For in-scope MVP systems explicitly map AC, formulas
and edges; report scope/denominators rather than silently omit other indexed systems.
Read full required section ranges, not an arbitrary truncated excerpt. Minimal system
workflow skips its GDD mapping and uses actual critical paths exercised by the latest
production/qa/smoke-*.md report. No smoke source means **NOT ASSESSED — no smoke report
to take critical paths from**, with smoke-check next action; no synthetic GDD fallback.
Mixed system tiers retain explicit sources and missing portions.

**update:** skip full GDD audit; inspect current sprint completed stories. At workflow
minimal use completed in-scope epic/brief story work without inventing a sprint; use
actual history/manifest baseline to define newly completed work, or name uncertain
change interval. **report:** show observed manifest/inventory/bug/drift status without
pretending a fresh full critical-path audit ran. In these modes prior coverage is
labeled with its source/date, never asserted as newly measured current coverage.

All modes inspect production/qa/bugs/*.md for source Fixed/Closed bugs (also an actual
Verified Fixed state where the current bug workflow uses it). Capture ID/system/story,
severity and any regression mention. Fixed is eligible for regression mapping even
if not yet independently verified; this does not declare it closed for release.

## 3. Map critical paths and bug failures

For audit classify each actual GDD/smoke path:
- COVERED: substantive test/assertions target the criterion, with required cases.
- PARTIAL: real test but only some cases, such as happy path.
- MISSING: no demonstrated relevant test.
- EXEMPT: source Visual/Feel/UI subjective appearance criterion outside automatic
  regression scope; its required manual/screenshots are not waived. Objective logic
  in a mixed UI feature is not automatically exempt just because it has a screen.

Raise missing formulas/state-machine paths to HIGH PRIORITY with an actual runner-
compatible suggested test path. For every fixed bug inspect ID or failure-scenario
matches: HAS REGRESSION TEST only if the test would expose that failure; otherwise
MISSING REGRESSION TEST with proposed tests/unit/<system>/<bug>_regression_test.ext
or actual engine equivalent, and warning that the bug can silently recur. An existing
but irrelevant test does not count. This utility maps source intent, not executed pass.

No critical paths or no test files means **Coverage: NOT ASSESSED — reason**, not
0% or 100%; name missing side and actual authoring/test-setup action. For all-exempt
paths denominator is zero: coverage N/A with that reason, not 100%; retain the manual
coverage obligations. For real non-exempt denominators, report Covered/Total and
Partial separately without silently giving partial tests full credit. Do not invent
a current percentage in update/report that did not perform that mapping. Missing
inputs can coexist with specific known gaps; do not hide observed absent tests.

## 4. Detect coverage drift

Compare actual completed stories with tests; new systems and revised GDD requirements
against the manifest's recorded baseline; stale/quarantined/missing test references;
and age greater than two actual sprint intervals where sprint records support it.
Use trustworthy history or explicit modification hints, marking uncertainty rather
than treating filesystem age as proof a requirement changed. At minimal do not invent
a sprint duration: report completed-story/new-system drift and suspected staleness
with the available baseline. If change history is absent, that dimension is unassessed,
not “None detected”. A source diff alone cannot prove a semantic test covers it.

## 5. Report and scoped manifest update

Read [report and manifest contract](references/report-and-manifest.md). Present actual
counts, audit coverage table, fixed-bug coverage, drift and prioritized missing tests.
Keep unmapped/unknown portions explicit. Do not write new test code, invoke test runs,
change CI or automatically quarantine/disable tests under an index-maintenance task.

For update/audit show exact destination and proposed changes, reuse authorized scope
or ask once “May I write/update tests/regression-suite.md with the current regression
suite manifest?” Update uses targeted additions: preserve every existing entry,
quarantine row and note, deduplicate actual identical registrations. Audit can rewrite
coverage/organization but also preserves existing tests and quarantine history; an
absent/stale test remains labeled until explicit removal authorization, not silently
dropped by a regenerated file. Quarantine records an actual decision; it is not
physical deletion or proof CI stopped running it. Report mode writes nothing.

Verdict precedence: early qa-minimal or missing workflow-minimal smoke source →
**NOT ASSESSED**; an attempted coverage comparison that is unassessed for missing
critical paths/test inventory → **NOT ASSESSED**, even if an authorized manifest
was saved; otherwise declined update/audit write → **BLOCKED**; otherwise successful
update/audit save or completed read-only report → **COMPLETE**. A failed save is
not “updated”. Gaps are advisory findings, not an automatic veto of unrelated work;
at qa full retain the source requirement for the suite at phase gates without
pretending an index file alone passes those gates.

Next steps preserve actual scope: HIGH gaps → installed test-helpers or actual test
owner to scaffold meaningful tests; missing bug tests → a story to prevent recurrence;
drift → regression-suite audit at next work boundary; flaky tests → installed
flakiness workflow, never deletion. Say “next story/story boundary” at workflow
minimal and “next sprint/sprint boundary” otherwise. Verify a handoff Skill exists
before claiming it can run; no automatic scheduling, bug closure or publication.
