---
name: game-studio-qa-plan
description: Build a story-based QA plan for a sprint, feature, epic or specific story, mapping acceptance criteria to automated, manual, screenshot, smoke and playtest work, with optional scoped story backfill.
---

# Plan game QA

Usage: `$game-studio-qa-plan [sprint | feature: system-name | story: path]`.
This planning utility spawns no agents or director gates and does not execute tests.
Prefer planning before implementation; an already-built feature can still receive
an honestly labeled retrospective coverage plan rather than being refused.

## 1. Resolve scope and policy

Read `node .game-studio/run.cjs config get --json` for automation/always-ask,
workflow, qa.level, system overrides, engine and sources. Resolve each referenced
system's workflow through effective system overrides; workflow controls which design
sections supply requirements, qa.level separately controls required testing depth.
- qa minimal: minimal manual/smoke plan; no automated-required section/test-file DoD.
- qa standard: full plan per story type.
- qa full: additionally state per-system coverage targets based on supplied project
  requirements; missing numeric targets remain proposals/open inputs, not invented commitments.
Every QA level retains UI/Visual screenshots and applicable Visual/Feel lead sign-off.

Scope:
- sprint: latest actual sprint plan under production/sprints; if sprint-status.yaml
  exists, its current sprint story list is primary and the plan supplies metadata.
- feature: match production/epics/*/story-*.md paths/titles to requested system and
  inspect that epic's EPIC.md. Identify ambiguity, do not sweep unrelated systems.
- story: validate exact requested path and load that story.
- No argument: ask scope once — current sprint, named feature, named story or full
  epic. Resolve the actual system/path/epic from the choice rather than invent one.

Establish readable in-scope count N and separately list referenced missing paths as
MISSING; keep missing-criteria stories in N. A missing story among others does not
abort planning. If N=0, stop before plan generation or write questions with
**NOT ASSESSED — no stories in scope**, naming searched paths. No sprint plan at
standard/full routes to installed sprint-plan new; minimal has no sprints by design,
so offer feature/story scope. Empty sprint references route to story creation;
empty feature/story scope names its unmatched glob/path. No false completed empty plan.
Report actual count/scope and missing references before analysis.

## 2. Read requirements efficiently and completely

Use scoped heading/header searches, then read full relevant section ranges — fixed
15-line excerpts are discovery aids, not permission to truncate a long AC list.
Collect title/ID, authoritative declared Type, all acceptance criteria, context
GDD/ADR links/dependencies and estimate. Read implementation files/engine notes only
when a story's test plan depends on them. If AC search finds none, full-read that
story and record missing testable criteria as a QA finding; never silently drop it.

Read supporting context once: systems-index priorities/approval, each unique referenced
GDD and any existing docs/architecture/control-manifest.md forbidden patterns.
Per-system workflow mining: full all eight core GDD sections; standard AC and Edge
Cases plus Formulas for numeric rules and other relevant required sections; minimal
AC only. Use sections, not wholesale GDD dumps. If Edge Cases is absent/not expected,
state “No Edge Cases section found — edge case coverage inferred from AC only”.
No linked GDD is a named gap, not a reason to omit the story; derive only from its AC.
Missing formulas are flagged, never invented.

## 3. Classify and show allocation

A declared Type is authoritative: preserve it, no silent reclassification. Unknown
or unplannable declared values remain visible gaps. Only missing Type is inferred
and flagged for declaration before implementation:
- Logic: calculations, thresholds, state/AI decisions, validation, stacking/economy.
- Integration: interactions/signals, save/load, networking or persistence boundaries.
- Visual/Feel: animation/VFX/shader/response/timing/shake/audio-sync quality.
- UI: screens, menus/HUD, controls/dialogue/inventory/tooltips.
- Config/Data: tuning/data/config without new code logic.
For mixed inferred stories use highest-risk primary and record secondary; ambiguous
Logic/Integration is Integration with both unit/integration coverage. Do not override
an existing Type under that inference rule. Show classification table before planning.

## 4. Produce the complete plan

Read [plan contract](references/plan-contract.md) and fill all applicable fields from
actual story/AC/formula text. No placeholder test entries. Resolve actual engine/test
roots with `node .game-studio/run.cjs config get engine_row --json`; use supported
runner conventions rather than assume tests/unit compiles on every engine. Unresolved
engine/root leaves proposed paths explicitly unresolved, not fabricated executable
coverage. The plan remains a plan, not a test result or approval to close stories.

## 5. Save, optional backfill and recovery record

Show the complete plan or faithful summary for a very long plan. In collaborative
mode ask once, after scope resolution/analysis, for the two independently selectable
outputs: write production/qa/qa-plan-<scope-slug>-<date>.md; also backfill the listed
story files' QA Test Cases sections. Clearly name both scopes. Guided mode reuses
an already authorized plan write, but optional story backfill is not implied by a
request for a plan. No unnecessary questions during classification; uncertainty is
reported in the plan rather than silently turned into binding new criteria.

Write the full untruncated authorized plan. Backfill only selected scope: Logic/
Integration case specifications; Visual/Feel/UI manual steps. Replace only QA Test
Cases content, creating that section before Test Evidence if absent (append in a
sensible final position if Test Evidence is also absent). Preserve all unrelated
story content/types/criteria/status. Config/Data backfill is not silently added beyond
the original selected scope. At qa minimal backfill the applicable manual/smoke
steps, never reintroduce waived mandatory test requirements.

Guided authorization covers ordinary scoped writes, not inventing decisions or
editing every story. Read-only/declined writes stay unwritten. Preserve concurrent
edits and inspect current sections before replacement. Do not send the plan to others,
change story status or execute smoke as a side effect of planning.

After actual writes, record plan path/scope/date and next action through the authorized
checkpoint workflow: read the resource from
`node .game-studio/run.cjs resource path studio/docs/recovery.md --json`, inspect
`checkpoint show --json`, prepare a unique project-relative draft preserving surrounding
state, then `checkpoint save --input <draft> --expect-hash <observed-hash-or-missing> --dry-run` and the authorized save. Remove only your successful-save draft. Re-read/
reconcile conflicts; never silently raw-append or overwrite session state. Declined
or read-only output means no hidden checkpoint write; report intent/availability instead.
Checkpoint failures do not erase a saved plan or become false completion records.

**COMPLETE — QA plan written** or **COMPLETE — QA plan shown, not written** reflects
actual result; empty scope remains NOT ASSESSED. A failed requested save is reported
as an actual failure, never “written”. Recommend sharing before implementation (no
automatic send), actual Logic/Integration tests when required, then installed
`$game-studio-smoke-check sprint` only after implementation and `$game-studio-story-done`
for evidence-based closure. Minimal QA recommendations respect waived tests and
feature scope. No independent QA or director approval is implied.
