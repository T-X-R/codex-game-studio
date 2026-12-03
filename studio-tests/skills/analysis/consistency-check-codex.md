# Codex Skill specification: game-studio-consistency-check

## Source and scope

- S013, analysis; retained source `.claude/skills/consistency-check/SKILL.md` and
  `studio-tests/skills/analysis/consistency-check.md`.
- Target `.agents/skills/game-studio-consistency-check/SKILL.md` plus references
  `scan-and-evidence.md`, `report.md`, `corrections-and-records.md`.
- Full domain retained: four registry kinds, named/full/changed scope, grep-first
  context, per-GDD tier filtering, authority/history investigation, conflicts vs
  stale vs unverifiable facts, report, optional concurrent-safe corrections,
  changed-entry validation, conflict history and recovery/next action.
- No helper implementation, GDD authoring, holistic theory or director delegation
  is added; the workflow has no agent spawns in any review mode.

## Adapted mechanisms and explicit ambiguities

| Source mechanism | Codex behavior |
| --- | --- |
| Injected automation/workflow/system overrides | Actual pinned selective config and per-system workflow resolution, source/warnings retained; review mode is not a control input. |
| Full registry read / Bash validation | Live complete YAML plus installed `resource path studio/scripts/registry.mjs`, list entities / validate observations; malformed/missing state never treated as empty clean data. |
| since-last-review hand-built Git query | Existing review scope CLI supplies changed files only; dependency expansion belongs to S047, not S013. No-prior all-system fallback and explicit mtime/unknown states. |
| Grep tool and range Read | Literal rg/name search with three-line context over explicit files, heading/tier mapping and full conflicting section only; source ownership and actual Git history, not regex interpretation of a name. |
| Readonly allowlist | Actual read-only analysis and named post-analysis effects, not a claim of enforced host sandbox. |
| May I update/add/append and closing widget | Collaborative concrete choices retained; guided authorization reused and unresolved consequential choices preserved; actual available question UI/chat. |
| active.md silent breadcrumb/log_decision | Optional authorized coordinator checkpoint with expected hash; actual conflict-log state, no invented report pointer; zero-input stops write nothing. |
| Slash handoff | Verified installed game-studio names or explicit missing action; no automatic follow-on execution or stage acceptance. |

The source's report enums have no stale-only state even though PASS means registry
and checked GDDs agree. Candidate retains STALE REGISTRY prominently and uses NOT
ASSESSED for pending agreement, then COMPLETE after actual authorized correction;
never mislabels a stale mismatch as agreement. Unresolved confirmed conflicts
still have report CONFLICTS FOUND and final BLOCKED. No-comparable-value mentions
are UNVERIFIABLE, not a clean denominator. This resolves false-clean ambiguity
without deleting the source cases or changing authority.

## Original cases retained

| Case | Required behavior / instructions |
| --- | --- |
| 1 agreeing four GDDs | Report 3 entities/2 constants and explicit four-system scope; governance/report docs excluded; name searches rather than full reads; five actually verified entries; PASS; registry/log preserved. Source active.md-only effect becomes separately authorized checkpoint; no checkpoint for explicitly read-only request. |
| 2 conflicting constant | 1.5 registry/source versus 2.0 loot, exact sections/lines; source combat owner and nonstale history; CONFLICTS FOUND with proposed loot correction, no automatic GDD edit; authorized conflict log created/appended with both docs; final BLOCKED if unresolved. |
| 3 stale goblin source | Named entity scope; actual later source change supports STALE REGISTRY rather than cross-GDD CONFLICT; proposed 40→50 patch with revised date and old-value comment; owner authorization precedes change; validate; COMPLETE; no conflict-log entry. |
| 4 empty registry/no GDD | NOT ASSESSED naming empty registry and system-authoring prerequisite; no scanning, report artifact, registry/log/checkpoint writes or crash. |
| 4b unchanged incremental | Actual review scope returns empty changed list; filter named; NOT ASSESSED, no scan or conflict-log append. |
| 4c unregistered selected name | Closest actual names shown; NOT ASSESSED before scan; no opportunistic registration or other writes. |
| 5 review mode full | Same no-agent/no-director scan; no review-mode control read or gate/skipped-gate record; normal findings. |
| 6 standard | Compare required section hits; loot Tuning Knobs value excluded and listed Not checked at this tier; no conflict/log from that value; required values agree gives scoped PASS. |
| 6b standard + loot full | Effective per-GDD full override includes loot Tuning Knobs; explicit tier in report and 1.5/2.0 conflict, CONFLICTS FOUND. |
| 7 concurrent registry edits | Current reread before each patch; goblin referenced_by survives; troll/iron_axe preserved; qualifying iron_sword appended after current last items entry; no full rewrite from initial snapshot; independently authorized update/add choices respected. |

All scan/report details live in scan-and-evidence/report references; all patch,
validation, history and record details live in corrections-and-records. Preserve
source collaborative fixture settings as explicit cases; default new fixtures use
guided automation/minimal rigor and pin the required full/standard workflow.

## Execution placement and evidence

A: complete source/case mappings; metadata/link/command review; AN1 read-only scan,
AN2 structured severity findings, AN3 authorized separate corrections/log/record,
AN4 no director gates. Check every reference and packaged dependency. Root owns
integration/catalog/build; candidate content inspection is not installed execution.

B/C representative workflow: real installed registry/GDD comparison with a genuine
constant contradiction and scoped authorized correction/log branch, preserving
GDD bytes and unrelated registry entries. Compare actual tool/search trace with
report facts, authority/history citations and changed-field validation results.
Record actual host/client/OS/Node/archive, configuration provenance, allowed writes,
inputs, errors/exits, snapshots where preservation is asserted, artifacts and
PASS/FAIL/PARTIAL/NOT ASSESSED assessment. A CLI helper test does not establish the
Skill's semantic judgment, natural discovery or human approval.

Relevant final gaps: empty/no-scope/unregistered/only-unverifiable cases; standard
excluded sections, tuning_knobs override and both system-override directions;
nonempty incremental scope and no-prior/mtime/failed observation; missing Git
history; concurrent per-entry preservation; unavailable validator; declined log,
read-only/report-only scope and checkpoint stale hash; explicit consequential
owner decision; negative trigger for holistic GDD or general code review.
Existing helper evidence can cover deterministic parsing/scope; it cannot be
relabeled as a live Skill run. Domain cases remain a coverage pool rather than an
exhaustive gate before other development. Representative native acceptance and
uncovered required migration claims remain B/C work.

## Current disposition

Implementation candidate with focused content review only. No live consistency
verdict, native workflow, concurrent-session test or installed-discovery pass is
claimed by this document. No source case, platform requirement or feature scope
is waived; catalog acceptance remains open until relevant evidence is recorded.
