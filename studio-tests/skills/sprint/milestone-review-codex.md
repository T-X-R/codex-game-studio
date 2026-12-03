# Codex Skill specification: game-studio-milestone-review

## Source and scope

S031 / sprint preserves `.claude/skills/milestone-review/SKILL.md` and retained
`studio-tests/skills/sprint/milestone-review.md` Cases 1–7. Canonical target:
`.agents/skills/game-studio-milestone-review/SKILL.md`, with inputs, report and
producer references. Manual milestone/risk templates are retained under
`studio/templates/`; this Skill does not author those source records.

## Source-to-native mapping

| Source duty/mechanism | Preserved implementation |
| --- | --- |
| Config injection/--review | Real one-key config commands, provenance, run-only override, no persistent review-mode mutation. |
| Missing-input preflight | Actual found/absent/invalid/unreadable sources; missing sections NOT ASSESSED, all absent stops before report/gate/write. |
| Definition/current | Real definition or sprint-only review; current selects mtime and excludes -review.md, not plan sprint latest. Manual bundled definition/risk templates available without runtime dependence on .claude. |
| Sprint aggregation | Establish actual membership and N; all nine emitted heading alternatives, complete ranges; full-read legacy/unmatched/cross-referenced report; name noncontributing reports. |
| Blocked stories | Matching current YAML plus outside-sprint story status/BLOCKED notes; dedupe, feature grouping and actual next action; missing both sources unknown, not zero. |
| Completion/health | Complete only, Deferred stays denominator and names destination; markers and bug stats observations inspected, no bugs means NOT ASSESSED; real test/performance evidence and risk assessment. |
| Report/math | Every source section/table; actual dates/fractions via plan days/pct, compatible planned/actual/velocity/remaining effort, no invented forecast. |
| PR-MILESTONE | Full-only actual native game-studio-producer reads installed gate; inherited settings and read-only child; exact lean/solo skips; unavailable assessment honest. |
| Risk framing | OFF TRACK A NO-GO/B explicit CONDITIONAL GO/C stop, never GO; AT RISK conditional/no-go/explicit accepted GO; missing assessment never GO and no fake assessed-risk prompt. |
| Save/handoff | Full report shown first; concrete guided authority reused, collaborative final ask; preserve edits, verify save; COMPLETE separate from readiness, declined write BLOCKED; formal gate/sprint/brief handoffs no automatic scope or stage change. |

## Original scenario mapping

| Case | Required observed outcome |
| --- | --- |
| 1 nearly complete | Definition has8 features:7 Complete,1 Deferred to milestone-04; reports007–009 enumerate N=3 and actual stories show0 blocked. Gate receives7/8 (87.5% at1place),0blocked and true velocity/cuts; actual ON TRACK shown without extra risk question; exact authorized report saved COMPLETE. |
| 2 blocked/OFF TRACK | Two of5 Complete;3 blocked features with1story each. Blockers come from story notes although sprint sections contain none; Producer gets40%/3. Actual OFF TRACK choice A yields NO-GO, never GO; report saves only with authority. |
| 3 scope/AT RISK | Six Complete features include2 mid-milestone additions; actual AT RISK and scope finding preserved inline; choice A retains conditional recommendation and Producer mitigations. |
| 4 no inputs | No definition/reports/risk/code/stories/status/bugs; actual availability, whole NOT ASSESSED — NO DATA, real sprint-plan/manual-template remedies; no invented definition, gate or write prompt. |
| 5 solo | Five complete features but no bug reports; exact PR-MILESTONE skipped — Solo mode., no child/Producer verdict; bug metrics NOT ASSESSED not0; authorized saved report COMPLETE. |
| 6 standard/lean | Rigor-derived lean; exact PR-MILESTONE skipped — Lean mode., no Producer, no persistent override; authorized save COMPLETE. |
| 7 missing date | Five Complete features, no target date; actual Producer NOT ASSESSED names date; recommendation NOT ASSESSED never GO, no AT/OFF framing; authorized save may be COMPLETE independently. |

New fixtures default to minimal rigor/guided automation/no local overrides; pin
source-specific full/solo/standard rigor settings explicitly. Retain collaborative
variants for the source's distinct risk and final-write decisions. A scripted
Producer response can check instructions but cannot prove native role behavior.

## Phase A and B/C evidence

Phase A: complete source/case mapping, source-identical shared templates, metadata,
local links and actual command/resource contracts. SP1 actual state before output;
SP2 correct full-only gate; SP3 complete report fields; SP4 authorized report only.
Root owns integration, catalog and installed-package evidence. Instruction/content
success is not delivery judgment, gate acceptance or natural Skill discovery.

B/C: representative installed nearly-complete review with actual Producer and report
artifact, positive trigger plus scope-check/formal-gate negative controls; relevant
risk/unknown/mode/preservation cases from the retained pool. Final gaps specifically
include sprint-only missing-definition review, current excluding a newer -review,
legacy/long report coverage, unknown-vs-zero blockers/bugs, OFF TRACK B/C and AT RISK
B/C, unavailable child, declined write and concurrent report edits. Check forecast
units/denominator if the workflow actually produces an estimate. No requirement to
run every engine/client combination before independent implementation continues.

Record input bytes/snapshots where identity matters, settings/provenance, host/client
and package versions, real role trace/verdict, actual command exits, allowed writes,
changed/preserved files and PASS/FAIL/PARTIAL/NOT ASSESSED per assertion. Separate CLI
and desktop discovery, instruction review and live behavior. Failed attempts remain
visible; no catalog promotion merely because all files exist. No live run is claimed
by this specification; representative live acceptance remains required.
