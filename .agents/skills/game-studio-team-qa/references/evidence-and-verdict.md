# QA evidence, plan and independent sign-off contract

## Explicit workflow requirements

qa.level is distinct from workflow, team size, review mode and per-type gate policy.
Retain this workflow's specific source requirement: at **standard/full**, Logic,
Integration and Config/Data require executed passing automated test evidence. A
broader general QA-role default (Integration playtest alternative or Config/Data
smoke only) does not erase this workflow's chosen requirement. Integration manual
cases may still run when automation is missing, but cannot clear that gap here.
At **minimal**, those tests are WAIVED, not missing and not passed; an actual
acceptance-criteria walkthrough supplies executed evidence when no test exists.
Actual failing available tests remain observed failures even when automation is waived.

Visual/Feel and UI retained screenshots remain required at every QA level. Visual/Feel
also needs real named lead approval for its visual evidence; UI does not inherit
that requirement. Resolve and show explicit per-type strict/advisory policy for
closure separately; never confuse an advisory evidence finding with a screenshot
that actually exists or automatically erase the manual result. Missing required
cycle evidence/signature remains unassessed for this workflow. Do not create a new
mandatory playtest/lead approval for Logic, Config/Data or ordinary UI.

## QA plan fields

Coordinator's production/qa/qa-plan-<scope>-<date>.md contains:
- Scope: sprint/feature, actual story count and dates.
- Story Classification Table from actual QA-lead strategy, with declared/inferred
  types and unresolved type decisions explicit.
- Automated Test Requirements: actual engine/runner paths and evidence for required
  stories; minimal instead lists waived stories under Manual QA Scope.
- Manual QA Scope: exact walkthrough and AC validation for each story.
- Out of Scope: actual exclusions/reasons, without deleting original skipped rows
  from final evidence assessment.
- Entry Criteria: normal smoke PASS/PASS WITH WARNINGS report exists; stable build
  without launch crashes; sprint Must Have stories are in-progress/review/done in
  actual sprint-status.yaml, or at feature scope each story is In Progress/In Review/
  Complete in its own file. Add only actual sprint-specific criteria. Source allows
  UNKNOWN/NOT ASSESSED smoke to continue cautiously, but these criteria remain unmet.
- Exit Criteria: all stories have explicit outcomes with bugs filed for failures;
  unexecuted/blocked work is a named incomplete-coverage outcome, never a passing story.

A plan is not a completed test. Unknown engine means proposed path unresolved, not
an assumed src/tests convention. Complete AC lists remain intact, not truncated excerpts.

## Retained visual evidence

Resolve the full template with
`node .game-studio/run.cjs resource path studio/templates/test-evidence.md --json`.
Keep story path/type/date/tester/build, exact tested AC and per-criterion results,
screenshot/video references with actual files/timestamps, test conditions/hardware/
framerate/setup, observations and full Sign-Off table. Never invent measurements,
tester identity or signed approvals to fill a template. Partial checks are NOT
ASSESSED, not forced into PASS/FAIL.

Images live under production/qa/evidence/<story>/ or the actual allowed adjacent
evidence directory and are checked on disk for this build. A screenshot can show
visual output but not prove human feel, complete interaction, persistence or network
behavior. Keep the user's observations and actual scope distinct. No image → name
missing retained evidence; do not write a document implying capture occurred.

Lead table remains unchecked until actual sign-off for the identified evidence.
Solo user may deliberately sign as lead. UI doesn't require that row for closure;
Visual/Feel does. Optional extra rows are added only for intended reviewers because
downstream consumers treat them as required. Deferred signatures retain reason and
unresolved status; never claim they are completed approval.

## Independent lead input and report

Supply lead strategy, source smoke verdict/findings/build, every story/result,
automated/manual artifacts, required screenshot/signature gaps, new and pre-existing
open bugs with actual severity/status, and all rules below. No chosen verdict or
hint about the deciding item. Lead returns the report text, no file write.

```markdown
## QA Sign-Off Report: <Sprint/Feature>
**Date**: <date>

### Test Coverage Summary
| Story | Type | Auto Test | Manual QA | Result |
| --- | --- | --- | --- | --- |
| <actual story> | <type> | <PASS/FAIL/WAIVED/NOT ASSESSED> | <actual walk/status> | <actual result and evidence gap> |

### Bugs Found
| ID | Story/System | Severity | Status |
| --- | --- | --- | --- |
| <existing or new open bug> | <scope> | <actual rating or pending> | <actual status> |

### Verdict: <NOT ASSESSED / APPROVED / APPROVED WITH CONDITIONS / NOT APPROVED>
**Conditions**: <actual unresolved conditions and owners>
### Next Step
<matching action>
```

Every story remains in coverage, including BLOCKED, skipped, missing and unexecuted,
with reason. Bugs Found includes old open bugs in scope, not only bugs filed today.
A Fixed bug remains open here until Closed/Verified Fixed. Unknown severity is not
silently downgraded to low risk; resolve required lead triage or retain uncertainty.

## Verdict rules — pass verbatim to the lead

1. Check **NOT APPROVED first**: any actual open S1/S2 bug in scope, whether pre-existing
   or newly filed, or any story FAIL without a documented workaround makes NOT
   APPROVED regardless of other unexecuted stories. Known failure outranks unknown.
2. Otherwise approval requires executed evidence for every story in original scope,
   with all applicable required artifacts/signatures. At standard/full absent/unrun
   required automation is missing; at minimal WAIVED automation is supplied by an
   actual AC walk instead. BLOCKED, unanswered, skipped or unevidenced stories mean
   **NOT ASSESSED — NO EVIDENCE**, naming each. UNKNOWN/NOT ASSESSED smoke also means
   NOT ASSESSED. A real smoke FAIL stops this pipeline in Phase 2; do not manufacture
   a Phase 6 report to bypass it.
3. With that evidence precondition met and no open S1/S2, use **APPROVED WITH
   CONDITIONS** for actual S3/S4 issues or documented PASS WITH NOTES items, retaining
   conditions before advancement. A failed criterion with a documented workaround
   remains a condition needing actual authorized acceptance; it is never silently PASS.
4. Only when all required evidence is present, stories pass, and no unresolved
   conditions remain use **APPROVED**. The source's overlapping PASS WITH NOTES
   wording is resolved by retaining its explicit condition branch rather than
   dropping documented minor issues into an unconditional approval.

QA lead judges evidence independently. If coordinator's rules check disagrees, show
both and request correction/actual decision; do not substitute a preferred verdict,
waive failed requirements or coach the lead. A release owner may make a separate
risk decision, which does not retroactively change the QA evidence or this verdict.

## Next action by actual verdict

- NOT ASSESSED: name missing automatic evidence (standard/full), waived AC walks
  (minimal), manual cases/screens/signatures or smoke; obtain them, rerun team-qa,
  and do not advance based on this verdict.
- APPROVED: recommend game-studio-gate-check to validate advancement, not automatic
  stage update or shipping.
- APPROVED WITH CONDITIONS: resolve conditions before advancement; actual S3/S4
  deferral follows owner decision and remains explicit.
- NOT APPROVED: resolve actual S1/S2 and failed criteria, rerun team-qa or appropriately
  targeted manual QA for the fix; no substitution of a previous-build approval.

Process COMPLETE means cycle/reporting finished, not QA approval. Process BLOCKED
means failed smoke or missing critical workflow capability stopped completion; it
is separate from the QA assessment of actual game results. A scoped hotfix caller
must inspect assessment, build identity and conditions, not just process COMPLETE.
