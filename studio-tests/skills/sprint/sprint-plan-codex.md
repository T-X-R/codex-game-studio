# Codex Skill specification: game-studio-sprint-plan

## Source and scope

S056 / sprint preserves `.claude/skills/sprint-plan/SKILL.md` and
`studio-tests/skills/sprint/sprint-plan.md` Cases 1–7. Target is
`.agents/skills/game-studio-sprint-plan/SKILL.md` with references context, drafts,
checks, save-and-handoff and status. Full new/update/status behavior is retained;
source cases cover new only, so update/status are explicit later coverage gaps.

## Source-to-native mechanisms

| Source duty/mechanism | Implementation and evidence boundary |
| --- | --- |
| Injected config and --review | Actual pinned one-key config commands with provenance; run-only full/lean/solo override, no review-depth question/settings mutation. |
| Existing sprint listing/new ID | Direct real numbered files; plan sprint latest means numeric highest and new +1/001, ambiguity/missing/read errors explicit; destination rechecked before write. |
| Most recent update/status | Explicit/current target or actual most recently modified existing plan; no substitution of numeric latest for mtime, no change to standalone sprint-status behavior. Update preserves that actual filename/padding; only new allocates a padded filename. |
| Optional milestone/risk directories | Real files or stated absence; neither absent directory blocks or invents context. |
| Ready backlog/carryover | Real epic story paths, initial title/status search, selected details; unfinished previous sprint only in Carryover, source YAML/story status precedence and retained priority/current status. |
| Coarse/balanced/fine allocation | 2–4 / 6–10 / 15–25 scaled by actual capacity/velocity, smaller Ready backlog whole, no padding/invented story. |
| Goal prerequisite scan | Actual scene/start setting and named unstated dependencies; exists/built-by/missing, risks and three owner remedies; reports without blocking, question inflation, hidden setup or widened stories. |
| Draft pair/capacity/DoD | Complete Markdown and YAML, 20% buffer, real path/ID, status mapping, deferred work visible, unknown estimates not fabricated zero. DoD remains future criteria, not actual QA/test/code acceptance. |
| PR-SPRINT | Native game-studio-producer reads bundled gate path; full only, read-only context; inherited host settings, actual gate vocabulary/assessment, no impersonation. |
| QA plan all modes | Actual sprint association, absent-plan timing choice and warning; no claim file existence means QA approval, no missing-Skill waiver. |
| Explicit paired write ask | Final pair and gate/QA state concrete before writing; collaborative separate QA and write decisions; guided concrete prior authority reused, QA assent alone insufficient. |
| Current status preservation | Update reread, retained in-progress/done and unrelated metadata; no stale overwrite or unsupported paired-file atomicity claim. |
| Status-only report | Existing selected plan/actual YAML observations, unknown metrics labeled, complete task tables and risks; no new-work eligibility gate, planning gate, mutation or inferred cuts. All-complete remains reportable; updates of retained work need no unrelated Ready backlog. |
| Slash next steps | Verified installed QA/readiness/dev/status/scope workflows or honest missing capability; no hidden implementation/commit/publication/checkpoint. |

## Original scenario mapping

| Case | Required observed outcome |
| --- | --- |
| 1 Ready backlog/new003 | Highest002 → new003, milestone/previous sprint read; all five Ready stories retained below balanced range; draft before actual full Producer REALISTIC; matching QA plan recorded; authorized exact Markdown/YAML pair saved, COMPLETE. |
| 2 no stories | Effective review mode used without asking/persisting it; real empty story glob yields BLOCKED and create-stories/create-epics guidance; no invented draft, Producer or writes. |
| 3 CONCERNS overload | 8 real Ready/16-day stories and10-day capacity visible; actual Producer concerns presented; owner proceed/adjust/extend choice precedes writing; revised selection/YAML match; COMPLETE only saved revision. |
| 4 lean/missingQA | Rigor-derived lean and exact skipped reason, no Producer; QA choice still required; choosing QA-before-implementation does not itself authorize file writes; concrete pair authority required; no policy pinning. |
| 5 unfinished previous sprint | New003 from002; two unfinished stories retained in Carryover with reason/new estimate, not duplicated among five new Ready stories; Producer sees carryover; YAML keeps previous priority and in-progress/ready-for-dev statuses. |
| 6 UNREALISTIC | Nine-story proposal shown; actual four deferrals kept as Should/Nice, not dropped; original draft not written; revision shown and QA checked; final YAML backlog priorities correct. Do not falsely relabel original gate as REALISTIC. |
| 7 NOT ASSESSED estimates | Missing estimates named, no optimistic gate substitute or CONCERNS choice; supply/retry or actual owner decision to proceed; plan header and write preview retain NOT ASSESSED reason, QA still checked; final COMPLETE means files saved only. |

Default new fixtures are guided/minimal/no local override; pin full/standard
workflow, granularity and review where the case depends on them. Keep original
explicit collaborative variants to verify the intended distinct decisions.

## Explicit ambiguities resolved

Source insists on another write ask even if already authorized. Native policy
instead reuses concrete permission, while preserving the actual boundary: a QA
choice is not automatically write authority. Scope/timeline/risk decisions still
need the owner and completed review/QA preview must precede persistence.

Source QA text both recommends before implementation and offers defer-until-before-
last-story. Preserve these as named alternatives with the actual chosen warning,
not as simultaneous fulfilled prerequisites. Planning never marks QA complete.

Unknown estimates remain null/unassessed instead of writing template zero as a
real commitment. update/status “most recent” is not numeric latest; explicit
current identity/ties/mismatched YAML are surfaced. Source gate NOT ASSESSED can
proceed only with the actual owner choice, not an unavailable role treated as pass.

## Phase A and B/C evidence

A: full source/case mapping, references, metadata and actual command/resource
validation. SP1 real sprint/milestone/backlog inputs; SP2 full-only native gate;
SP3 complete plan/YAML/status structures; SP4 authorized paired output and preserved
existing records. Root owns catalog/integration/package. Instruction inspection is
not native gate behavior, installed discovery or domain acceptance.

B/C representative installed new sprint with real Producer gate, actual Ready
backlog/carryover and authorized saved pair. Include lean/missing-QA choice control
and one actual failed/unassessed gate boundary. Record host/client/OS/Node/archive,
settings/provenance, exact input paths, allowed effects, actual role/gate content
and returns, observed plan/YAML values and unchanged story/settings files.

Relevant remaining gaps: update without resetting in-progress/done and without
unrelated Ready backlog; preserve an existing sprint-7.md on update without creating
sprint-007.md; status-only for an all-Complete sprint, matching/mismatched YAML and
unknown percentages; new planning with no Ready stories despite nonempty files; no milestone/risk register; coarse/fine and run-only override;
missing goal scene/start setting or a Ready builder outside capacity, without
story injection; logic-only goal; unavailable Producer/QA Skill; source null-
estimate decision; decline, destination collision or concurrent YAML modification;
partial paired write failure; negative triggers and desktop/CLI discovery.
Existing plan-math tests cover arithmetic observations but not this workflow's
capacity, authority or quality judgments. Native game execution is not required
merely to observe file/start-setting presence; do not call that a playable proof.
No exhaustive original-case/engine cross-product before independent development.

## Current disposition

Full private implementation candidate; focused content review only. Representative
native gate/choice/preservation behavior and all relevant acceptance claims remain
B/C work. No source case or domain feature is waived and no catalog promotion is
implied by these files.
