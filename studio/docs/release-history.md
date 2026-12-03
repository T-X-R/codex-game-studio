# Game release history and provenance

Shared contract for changelog and patch-note preparation. Apply it to the actual
requested release/sprint range, not unrelated project history. An initialized
repository or a successful git command does not prove the commits describe the game.

## Bound and identify the data

Confirm the game from the brief/design and actual code root. Read
`node .game-studio/run.cjs config get engine_row --json`; use the returned
`data.settings.engine_row.value.code_root` and its state/reason. Do not assume src
for Unity/Unreal/custom layouts or treat an unresolved root as proof of wrong history.
For a root of '.', exclude the runtime's excluded_code_directories from game-source
inspection. Source inspection corroborates identity; it does not create a changelog.

Use the supplied version/tag/range or sprint dates. Confirm actual git references
before reading them; do not interpret an arbitrary label as a shell expression.
For a tagged version, compare its preceding relevant release to that tag; for an
unreleased target use the previous release to HEAD. Identify the actual baseline
and range. Never silently use another release if the requested one is missing.
Without tags, bound the selected history to the latest 100 commits and disclose it;
if that cannot cover the intended release, ask for a start ref rather than widen
blindly. A bounded initial sample (30 for changelog, 20 for patch notes) may orient
the request, but cannot replace classification of the selected release range.

No repository/commits is a no-history condition, not evidence that history belongs
to another product. Changelog generation without an explicitly supplied change
list stops BLOCKED with 'No git history found', offering the correct history or a
change list. Patch notes may still use a trustworthy versioned changelog; without
that or usable history/change data, they stop BLOCKED with 'No changelog data found
for [version]'. Do not write empty invented release copy.

## Classify before using history

Classify every commit in the selected history separately:
- Game: belongs to this game's mechanics, content, balance, art/audio/UI or their
  fixes. Identified game-code refactors can belong to the internal changelog even
  when they have no player-facing effect.
- Framework/maintenance: toolkit/Skill/agent/Hook/CI infrastructure and its docs;
  exclude from game release copy. Mixed maintenance in a game repo does not make
  the whole repository invalid.
- Unclear origin: exclude as framework until evidence establishes game relevance.

Use only this game's commits and report the numerator and denominator. Inspect
changed files and relevant sprint/design context when the subject is unclear.
Do not confuse unknown product provenance with a known game commit whose change
category is vague: the latter can remain Miscellaneous internally. Game commits
naming a different product absent from the actual game context are a wrong-history
signal; stop and request the right range or explicit source.

If a nonempty selected range has zero Game commits, stop BLOCKED without creating
copy: 'The git history in this repo does not appear to belong to [game]: 0 of [N]
commits are Game commits. They describe [actual subject]. Point me at the correct
history or supply the change list directly.' Do not turn a session-Hook fix into
a claim that the game's save system was fixed. Missing evidence to resolve
identity is a blocker with its reason, not a fabricated positive classification.

A separately supplied change list is an explicit alternate source, not permission
to reinterpret unrelated commits. Name that provenance and disclose which entries
lack commit corroboration. Read only the requested version's changelog/context;
if changelog and history conflict, resolve the discrepancy rather than silently
combining different releases.

## Separate internal truth from player impact

Keep all identified game changes in the internal categories, including refactors
and ambiguous-category Miscellaneous entries. Player output includes only supported
player-visible content, behavior, balance, fixes or performance effects. Do not
translate pure cleanup into a claimed fix or improvement. A dependency upgrade is
not player news without an evidenced player effect. Use actual old/new values for
balance and supplied rationale; unknown values/reasons remain unknown.

Keep commits, task IDs, file paths, developer names and technical diagnostics in
internal working material, not player copy. Group related changes and reconcile
merges/reverts/fixups into the final actual change rather than listing every
commit literally. Report exclusions separately to the requester. Preserve known
issues and supported workarounds without inventing dates, fixes or metrics.
