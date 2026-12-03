---
name: game-studio-localize
description: Run a game's localization workflow for string scanning, extraction, validation and coverage, translator briefs, cultural review, voice-over, RTL, string freeze and evidence-based locale QA. Use a named localization subcommand.
---

# Localize a game

Usage: `$game-studio-localize [scan|extract|validate|status|brief|cultural-review|vo-pipeline|rtl-check|freeze|qa]`.
With no subcommand, output the ten modes and **FAIL — missing required subcommand**,
then stop without scans, questions, writes or agents. For an unknown mode return
usage rather than guessing a mutation; resolve missing locale/VO subtask when needed.

## Shared context and scope

Read `node .game-studio/run.cjs config get --json` for effective automation,
always-ask categories, workflow, engine and provenance. Guided mode continues within
approved goal/decisions/file scope; collaborative mode presents the draft/diff and
named target before a not-yet-authorized write. Autonomous records actual choices,
not invented approval. Freeze call/lift and consequential missing decisions still
need the actual owner's choice; reuse an explicit instruction that already makes it.
Read-only `scan`, `validate` and `status` never write files or ask to save a report.

Resolve code/asset context using
`node .game-studio/run.cjs config get engine_row --json`. Use returned roots,
resolution states/provenance and excluded_code_directories. A project-owned override
wins; invalid, ambiguous, wrong-case or unresolved roots never default to src.
When code search cannot run, report `NOT ASSESSED — code root unresolved` (or invalid
with actual reason), naming affected checks rather than zero hits. Honor exclusions
when code root is broad; do not count toolkit/framework sources as the game.

This workflow's English source is `assets/data/strings/strings-en.json`; other locale
tables sit alongside it. Default VO files are `assets/audio/vo/<locale>/`. Inspect
actual project layout; if engine/import data is stored elsewhere, resolve its explicit
mapping before reading/writing those outputs, retaining stable string keys and the
same source/translation contract. Do not silently create a second localization store.
No source table means `NOT ASSESSED — no string table found`, not a clean validation
or 100% source row. Extraction may propose creating a genuinely new source table in
scope; counts cannot pretend it already existed. This Skill does not translate or
modify delivered translation files: propose diffs for review only.

Read only the mode's detailed procedure:
- [Strings and freeze](references/strings-and-freeze.md): scan, extract, validate,
  status, freeze call/lift/check.
- [Production and review](references/production-and-review.md): brief, cultural-review,
  VO scan/script/validate/integrate, RTL, QA and sign-off.
- [Translator brief template](assets/translator-brief.md): full output contract for brief.

Every entry needs translator context: location/screen/scene, per-element character
limit, placeholder meanings and relevant gender/plural context. Missing limits or
history are named evidence gaps, not guessed compliance. Preserve actual table schema
and existing entries; no full-table replacement merely to append extraction results.

## Delegation and evidence

Only `cultural-review` and `qa` delegate, to actual available
`game-studio-localization-lead`. No director gate or gate-skip announcement is added.
Pass relevant source/locale/asset facts and unresolved evidence with provenance;
use actual author/reviewer identity. If that role is unavailable, name the dependency,
do not impersonate its assessment. Keep each assignment scoped; preserve other work,
no global config/checkpoint changes, commits, shipping or external messages.

For these review modes ask the role for structured findings/plan without unapproved
writes; the coordinator compiles the named report under the settled write scope.
If delegation fails or blocks, load the shared recovery procedure via
`node .game-studio/run.cjs resource path studio/docs/error-recovery-protocol.md --json`,
surface the missing check and retain partial results. A plan is not an executed
playthrough. Engine/device tests use actual capable owners and explicit scope;
this workflow cannot manufacture native-speaker, platform or producer sign-off.

## Completion and next steps

Extract is **COMPLETE** only once its authorized diff and applicable freeze record
are written. Read-only modes return observed findings/coverage or their named
NOT ASSESSED gaps. Review/report writes name exact targets and preserve existing
unrelated content; report presence alone never implies its checks passed.

The source workflow is scan → extract → freeze → brief → user-authorized translator
handoff → validate → cultural-review → RTL when relevant → dubbed VO when relevant
→ locale QA. Freeze before handing strings off; cultural review is the studio
requirement for commercial locales, not a blanket claim of legal compliance. Do not
send files/messages to translators without explicit authorization. After all shipped
translated locales have PASS/PASS WITH CONDITIONS QA, hand their report paths to
`$game-studio-gate-check release`; this utility does not advance the project or ship.
