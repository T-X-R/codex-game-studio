---
name: game-studio-team-qa
description: Coordinate a game sprint or feature QA cycle with independent QA-lead strategy and sign-off, story test cases, real execution evidence, retained visual evidence and formal bug reports. Use for QA re-entry after implementation or a hotfix.
---

# Run a game QA cycle

Usage: `$game-studio-team-qa [sprint | sprint-NNN | feature: system-name] [--review full|lean|solo]`.
No argument infers actual active scope or asks for an epic; unlike other team Skills,
it does not simply exit with usage. This workflow completes a QA cycle, not game
implementation, bug fixing, story closure or publication.

Read [evidence and verdict contract](references/evidence-and-verdict.md) before
classification or execution. It supplies exact per-level requirements, the QA-plan
fields, retained-evidence rules and the independent sign-off template/precedence.

## Phase 0 — Settings and actual team

Read `node .game-studio/run.cjs config get --json` and
`node .game-studio/run.cjs config get gate_level --json` for effective review mode,
automation/always-ask, team size, qa.level, workflow, stage and evidence policy/sources.
`--review` overrides review mode only. No CD-, TD-, PR- or AD-PHASE-GATE is invoked;
QA lead is a pipeline owner, not an optional director gate removable by solo mode.

| Team size | Native roles and dispatch |
| --- | --- |
| individual | game-studio-qa-tester; game-studio-qa-lead only at this pipeline's phase decisions, including strategy and sign-off |
| small | game-studio-qa-lead plus one game-studio-qa-tester for the manual-case group |
| studio | Same QA lead, one QA tester per story in Phase 4, independent parallel case authoring |

Announce active set before any spawn, qualifying individual QA lead as “phase gates
only”, not excluded or impersonated by tester. A gate is an actual listed decision
point regardless of automation; do not spawn the lead at nongated steps or add it
to every tester action. Phases 2 and 6 have decisions and retain real lead review at
all team sizes/modes. Missing actual lead/tester is a dependency, not coordinator
self-signoff. Neither role can fix game bugs or grant release authority here.

Collaborative mode presents full analysis then concise phase choices. Guided advances
within existing scope after consequential choices, but cannot manufacture manual
results, screenshots, signatures or risk acceptance. Autonomous records actual
outcomes, never invented decisions. Reuse explicit plan/evidence/report write scope;
ordinary scoped writes need no repeated file prompts. Read-only requests prohibit
all artifact/backfill/checkpoint changes and must report that limitation.

## Phase 1 — Load scope, stage and known bugs

- Explicit sprint number: match production/sprints/sprint-*.md numerically, so 3,
  03 and 003 identify the same sprint; among duplicates use most recently modified
  and name the chosen path. `sprint` means actual active sprint, not a literal file.
- feature: gather actual story files for the named system/epic and its references.
- No argument: inspect both production/session-state/active.md and
  production/sprint-status.yaml when present. Infer only consistent active evidence;
  resolve conflict instead of choosing a convenient sprint. With no sprint (normal
  at minimal), ask which epic and use feature: <epic-slug>, never invent a sprint.
- Read project.stage from effective project context, with production/stage.txt fallback;
  unknown stage stays unknown. Preserve story count/IDs and referenced missing files.
  Empty scope cannot yield an approved cycle: report missing scope/stories, stop with
  process BLOCKED and QA NOT ASSESSED, with no empty sign-off pretending coverage.
- Inspect Severity/Status/System and story references in production/qa/bugs/*.md.
  A bug is open unless Closed or Verified Fixed; Fixed alone is still open for this
  sign-off. Include bugs in in-scope systems or naming in-scope stories, and list
  uncertain relevance rather than hide it. No files means “none on file”, not proof
  no defects exist. Carry ID/severity/status/system into both lead briefs.

Report scope, N stories, missing references, open bug count/S1/S2 counts (unknown
severities explicit), stage and readiness to begin strategy. Reuse already supplied
hotfix build/scope and actual test evidence; never reset the target to an unrelated
latest sprint just because it is easier to resolve.

## Phase 2 — Independent QA strategy

Delegate to actual QA lead with story facts/complete AC, effective requirements,
known open bugs and supporting raw evidence. It returns full strategy in its reply;
this read-only assignment grants no artifact/code writes. Ask it to classify stories,
identify automated/manual evidence and missing-AC/evidence blockers, estimate manual
session effort, and report Story | Type | Automated Required | Manual Required |
Blocker?, plus known open bugs.

The workflow-specific qa.level requirements in the reference are stricter than some
general role defaults; pass them explicitly, do not silently replace them with wider
Config/Data smoke or Integration alternatives. At minimal, waived automation still
needs actual AC execution and screenshots where required.

Before smoke assessment inspect the most recently modified actual
production/qa/smoke-*.md. Preserve its verdict/source/findings, without re-interviewing
the tester or inventing new results. Confirm target build/scope: a report for another
build is identified as stale/unapplicable, not promoted to current PASS.
- PASS: carry actual evidence.
- PASS WITH WARNINGS: retain warnings for sign-off.
- FAIL: show every failure prominently; **stop before Phase 3**, process BLOCKED,
  partial report. No plan/cases/execution/sign-off later in this failed cycle.
- UNKNOWN, no report: warn, recommend actual smoke-check for scope; planning/QA can
  continue cautiously, final approval precondition remains unmet.
- NOT ASSESSED: name exactly what did not run, recommend smoke re-entry, cautiously
  continue. It is not FAIL, UNKNOWN or PASS and cannot support approval.

Present strategy and choices: proceed; adjust proposed story types; skip blocked
stories while retaining them in original scope/report; fix failed smoke/re-run; cancel
and resolve. A smoke FAIL cannot be bypassed by choosing proceed. Source-explicit
UNKNOWN/NOT ASSESSED continuation is not satisfaction of the plan's normal entry
criteria. Any skipped/unexecuted story remains visible in final coverage.

## Phase 3 — QA plan

Coordinator drafts the complete plan from strategy using reference fields: scope,
classification, automation or minimal waivers, manual/out-of-scope work, normal entry
criteria and exit criteria. Save production/qa/qa-plan-<scope>-<date>.md only within
settled write scope; collaborative mode asks its named write question if not already
authorized. Do not claim unmet entry criteria met because cautious continuation was
allowed. Every change in tested scope is explicit, not dropping a blocked denominator.

## Phase 4 — Test cases

Assign actual QA tester detailed cases for all manual-required stories: Visual/Feel,
UI, Integration lacking automation, and every waived Logic/Integration/Config story
without a test at minimal. Standard/full missing automation remains a separate unmet
requirement even if manual cases are written. Passing automatic-only stories do not
need redundant manual execution unless their actual AC demands it.

At studio launch one tester per story before awaiting results; below studio one tester
covers the group. Pass complete relevant story/AC/GDD/plan content with provenance,
not redundant whole-file rereads. Name exact production/qa/test-cases/<story>-cases.md
per story, with disjoint write ownership and preservation of other workers' edits.
Every case has Preconditions, numbered Steps, Expected Result, measurable Pass Criteria,
Actual Result and Pass/Fail fields; last two remain blank until execution.

End writable assignments with path(s), at most five result bullets and each
BLOCKED/CONCERNS line; full analysis stays in the assigned artifact. Verify exact
artifact content/revision, not the reply alone. No child changes shared checkpoints,
policy, story status or commits. If host capacity limits parallel work, disclose
instead of claiming simultaneous spawns. Present cases in groups of 3–4, with actual
case-review choices approve execution / revise / skip as not ready. Guided mode may
reuse actual execution authorization, never fill observations for the tester.

## Phase 5 — Actual evidence collection

Verify automatic results for the identified build: actual runner, commands, test
counts/logs, failures/skips and relevant AC coverage. A file or exit zero alone is
not executed evidence. Where an authorized existing test run is needed, delegate it
to QA tester with actual engine/root/output scope and inspect raw results. Missing
runner/engine/zero tests stay NOT ASSESSED; no dependency/engine installation or bug
fix is implied. Do not substitute a manual walk for this workflow's standard/full
required automation.

Walk approved manual stories with the actual tester in groups of 3–4, using individual
story prompts: PASS, PASS WITH NOTES (capture notes), FAIL (capture failure), BLOCKED
(capture reason). **Wait for their answers.** Record only actual provided observations.
Unanswered/dismissed/timed-out stories remain unexecuted, not automatically BLOCKED or
passed. Actual automation can support its own checks, never pretend to be human play.

For every FAIL, obtain the failure description before QA tester writes a formal bug
under production/qa/bugs/BUG-NNNN.md. Use highest numeric ID plus one, padded at least
four digits, rechecking collisions and preserving others' reports. Preserve official
bug fields/Severity/Priority labels from the tester's native contract. Tester flags
suspected S1; obtain actual QA-lead severity ruling before recording it as confirmed,
without delaying display of the failure. Neither role fixes/quietly closes the bug.

For passing/notes Visual/Feel or UI, ask tester to retain screenshots of each touched
screen/effect under production/qa/evidence/<story>/, then verify files. Coordinator
writes production/qa/evidence/<story>-evidence.md from full shared template under the
settled group write scope, referencing actual images and keeping real sign-off rows.
Missing images stay missing; a narrative claiming a screenshot exists is not evidence.
Visual/Feel needs real lead sign-off; UI needs retained screenshots without importing
that separate lead requirement. See reference for all evidence fields and exact limits.

Summarize PASS, PASS WITH NOTES, FAIL with bug IDs, BLOCKED and separately unexecuted/
missing evidence counts. Keep original scope rows. Preserve human-reported PASS with
a separate missing artifact/signature gap rather than falsify their reported result.

## Phase 6 — Independent QA sign-off

Delegate to actual QA lead for a reply-only report: it writes no file. Pass raw
strategy/smoke source, every story/result and evidence gaps, existing/open/new bugs,
and the complete [sign-off rules](references/evidence-and-verdict.md) verbatim.
**Do not seed a verdict, prefill its verdict line, or tell it which fact decides.**
A strategy table listing bugs is context, not permission to coach the conclusion.

The lead applies the rules. Coordinator checks returned verdict against the same
rules; if inconsistent, show the discrepancy and seek correction/decision, never
silently replace the lead's answer. Preserve independent assessment and adverse
facts, not an artificial consensus. Missing lead review is a process dependency,
not a self-authored approval. Retain every story including missing/unexecuted/blocked.

Present actual report then save production/qa/qa-signoff-<scope>-<date>.md only within
settled authorization. Collaborative mode keeps named write review when not already
approved. Summary must state both process **COMPLETE** (cycle/reporting finished,
even if QA adverse) or **BLOCKED** (critical process dependency/failed smoke) and QA
**APPROVED / APPROVED WITH CONDITIONS / NOT APPROVED / NOT ASSESSED**. Reporting a
failed game truthfully can complete the cycle; COMPLETE never means the build passed.
Hotfix/release callers consume the QA verdict and conditions for the tested revision,
not the process word COMPLETE. This Skill does not advance/deploy the build.

## Recovery, record and handoff

Use shared recovery from
`node .game-studio/run.cjs resource path studio/docs/error-recovery-protocol.md --json`.
Observe named artifacts before completion, resume missing write once then BLOCKED,
surface actual errors immediately and retain partial outputs. Skip/retry/stop never
manufactures missing expert output. Source-specific unexecuted-story reporting can
finish a cycle with NOT ASSESSED; a missing required QA role still blocks its process.
Missing story/GDD scope returns to authoring, Proposed ADR blocks dependent game
implementation (not reading evidence), and conflicting requirements return to owners.

After a permitted final/report/block outcome, replace the old silent append with
scoped checkpoint summary: date, actual scope (or ad-hoc), process/QA verdict, actual
saved report path or “not written”, next action and remaining evidence. Read pinned
the resource using
`node .game-studio/run.cjs resource path studio/docs/recovery.md --json`, inspect
`checkpoint show --json`, prepare a unique project-relative draft preserving state,
then use `checkpoint save --input <draft> --expect-hash <observed-hash-or-missing> --dry-run`
and authorized save. Remove only the successful-save draft. Reconcile conflicts; no raw append,
no fake report link and no hidden write when read-only/declined. Checkpoint failure is
reported separately from actual QA results. The reference contains verdict-specific
next actions; never mark stories complete, close bugs, send reports or publish here.
