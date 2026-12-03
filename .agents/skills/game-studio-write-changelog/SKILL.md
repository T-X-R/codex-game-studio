---
name: game-studio-write-changelog
description: Compile internal and player-facing game changelogs from a release or sprint's verified history, preserving existing changelog entries. Use for change summaries, not release approval or publishing.
---

# Write a game changelog

From the game root, read `node .game-studio/run.cjs config get modes.automation --json`
and its provenance/warnings. Do not resolve review mode or invoke director gates.
Confirm the requested version, sprint or range from the request/context. With no
argument, use changes since the actual previous release and identify that scope;
do not invent a new release version. Read the shared provenance contract using
`node .game-studio/run.cjs resource path studio/docs/release-history.md --json`
and follow it before treating any history as game changes. Missing runtime/resource
is an explicit dependency gap, not permission to fabricate a result.

## Gather the requested changes

Inspect actual git availability, tags and the bounded release/sprint range. No
history is BLOCKED unless the user supplies an explicit change list; an unrelated
nonempty range with zero game commits is a different BLOCKED outcome. State how
many of how many commits are used. No tags means a maximum initial range of 100
commits, with a start-ref question if it does not cover the intended work.

Read relevant production/sprints/ plans/reports for stories and context and the
needed sections of design/gdd/ for implemented features. Find headings before
reading large documents. Cross-check unclear subjects against changed files;
planning documents alone do not prove a feature shipped. Use only this game's
changes; do not convert framework maintenance into game release copy.

## Compile both audiences

Follow [categories and outputs](references/outputs.md). Produce the internal
changelog and player-facing summary, preserving the distinct category sets and
metrics. Count commits lacking task/story references, even when they can be
categorized. Do not drop a known game change merely because its message is vague;
use Miscellaneous internally if needed. Pure refactors remain internal.

Present both drafts and the provenance/counting limits before any new decision
about saving. The player version contains no code paths, internal tickets/sprint
numbers or developer names, and no fabricated gameplay effect or performance gain.

## Save within the agreed scope

Default destination is docs/CHANGELOG.md for the internal changelog. Check the
existing file first. In guided mode, a request authorizing this write proceeds
without repeated per-file confirmation; default to prepending the new entry so
older entries remain intact. Replacing the whole file requires explicit intent.
If destination/save intent is unresolved, offer prepend (recommended when existing),
replace or show only; collaborative mode follows its selected draft-review cadence.
Read-only or declined writes change nothing. Do not duplicate an existing version
entry or overwrite its content silently: identify whether the request updates that
entry or creates a new version and preserve unrelated history.

After writing, verify the new entry and preserved older content. Report **CHANGELOG
WRITTEN** with the path. If generated but not saved, report **COMPLETE — generated,
not saved**. For missing/wrong source data report **BLOCKED** without generated
copy or a save prompt. Do not commit, tag, publish or advance project stage here.

Offer styled patch notes through the installed game-studio-patch-notes and a
release-readiness checklist before publication. Verify a recommended Skill is
available; if missing, name the needed capability instead of pretending it ran.
