# Codex Skill specification: game-studio-write-changelog

## Source and scope

S078, category sprint. Retained source: `.claude/skills/write-changelog/SKILL.md`
and `studio-tests/skills/sprint/write-changelog.md`. Canonical entrypoint:
`.agents/skills/game-studio-write-changelog/SKILL.md`, with local outputs reference
and shared `studio/docs/release-history.md`. Produces internal and player-facing
change summaries, preserving existing internal history. It does not approve release,
tag, publish, invoke gates or implement game changes.

Claude injected git/config commands, model/tool metadata and per-file write loops
are replaced by explicit pinned config/resource reads, actual bounded git commands,
inherited host settings and guided scope. Source collaborative save/decline choices
remain as an explicit variant. Provenance applies to the actual requested range;
an orientation sample cannot establish all commits of a different selected release.

## Execution placement and review

Phase A reviews complete source categories, metrics, range/provenance/error/output
rules and all seven cases; validate metadata, resources and CLI examples. B/C
selects a native generation/save workflow and a provenance or preservation failure
control, plus negative discovery for unrelated requests. Gap review covers required
unobserved branching/mode behavior. No game engine run is needed to validate a
history-report workflow. CLI and desktop discovery need their own observations.

Sprint metrics: SP1 reads relevant sprint state; SP2 is not applicable because
this compilation Skill invokes no planning/milestone gate; SP3 retains structured
categories and metrics; SP4 preserves authorized writes/publication separation.

## Original source cases

1. **Twelve game commits across sprints 006–008 since v0.3.0:** read the actual
   range and relevant sprint/design context; report used/total counts, all seven
   internal categories plus metrics, and both audiences. With authorized create,
   save docs/CHANGELOG.md and report CHANGELOG WRITTEN. Collaborative variant
   presents drafts/options before the chosen save; guided authorized creation
   does not repeat file permission.
2. **No tags, twenty game commits:** use the bounded latest-100 history; all twenty
   fit without asking for an unnecessary start ref. State scope/counts and keep
   category structure. More than 100 without sufficient release coverage requires
   a start-ref decision rather than an unbounded expansion or silent completeness.
3. **Eight game commits, five without task references:** categorize by actual
   content; dash cooldown 0.8→0.6 is Balance Changes, clipping is Bug Fixes,
   combat cleanup is internal-only Technical Debt / Refactoring, and vague level
   tweaks remain Miscellaneous. Metrics reports five missing task references.
   No identified game change is lost merely due to category ambiguity; uncertain
   product provenance is separately excluded until supported.
4. **Existing v0.2.0/v0.3.0 entries:** read the current file and default to prepending
   the new entry, preserving prior content. Overwrite requires explicit intent.
   Collaborative variant offers append/prepend, overwrite and decline distinctly;
   guided scope reuses a supplied choice. Repeated version/update ambiguity cannot
   silently duplicate or replace an existing entry.
5. **Full review mode, declined save:** no director gate/review-mode lookup or gate
   result. Show both changelogs; explicit decline/read-only leaves all files intact
   and ends COMPLETE — generated, not saved, never CHANGELOG WRITTEN.
6. **Thirty maintenance-only commits:** classify zero of thirty Game, identify
   actual framework subjects, stop BLOCKED with the wrong-history/provenance
   explanation and request the right range or explicit change list. No player
   copy, save prompt or file created; Hook repairs cannot become game-save fixes.
7. **Not a git repository:** distinguish empty/unavailable history from wrong
   product history. Report No git history found, BLOCKED; offer correct history
   or a supplied change list and create nothing. A repo with no commits uses the
   same no-history behavior, not the zero-Game nonempty-range accusation.

## Additional mapping and evidence

Preserve explicit version/tag/sprint-date scope, bounded no-tag history, context
reads by relevant sections, accurate internal metadata/commit identifiers and
metrics (including files/line counts with their counting basis). Player output
removes internal code paths, task/sprint IDs and developer names, preserves actual
balance numbers/reasons and honest issues, and excludes pure cleanup. Ambiguous
commit messages are investigated rather than converted into fabricated effects.
Merges/reverts/fixups describe the net supported change, not an unfiltered log.

Explicit alternate change lists are labeled and do not acquire invented commit
statistics. Identified source conflicts remain visible. Actual read/write commands,
final files and preserved existing entries support outcomes; metadata or wording
checks alone cannot establish native behavior.

Fixtures record client/runtime/package, effective minimal/guided settings unless
an explicit variant, project identity, history/ref range, existing file and allowed
writes. Observe installed Skill discovery/use and keep CLI/desktop distinct. No
unrelated writes, checkpoints, commit/tag or publication. Preserve failures and
PASS/FAIL/PARTIAL/NOT ASSESSED limits. Implementation readiness follows content
checks; catalog acceptance requires representative live workflow and required gaps.
