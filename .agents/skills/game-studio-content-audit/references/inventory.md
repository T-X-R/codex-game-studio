# Planned content inventory

Read `design/gdd/systems-index.md` by complete relevant heading ranges for actual
systems, categories, MVP/Vertical Slice tags, priority and dependencies/blockers.
Missing/unusable required index is NOT ASSESSED — NO DATA; name map-systems as its
producer. Unknown single-system names need the actual target, not an invented row.
Record available GDDs, registry, implementation roots and prior evidence explicitly.

## Registry first, with section/source identity

If `design/registry/entities.yaml` exists, inspect it before full-reading source GDDs.
The portable parser is available through the actual bundled resource:

```sh
node .game-studio/run.cjs resource path studio/scripts/registry.mjs --json
node <returned-registry-script-path> --project <game-root> list entities
```

`entities` names the registry containing four sections. Use real parsed section,
name, source and location fields and diagnostics; keep only **entities** and **items**
as planned named content. Formulas/constants are not extra content pieces. Comments
and empty stub entries are not names. Missing/empty named-content sections fall
back to GDD scanning. Malformed/unreadable registry is a named limitation, never a
fabricated zero; use actual GDD evidence for independently recoverable counts.
Group names by their actual source GDD/system and content type, deduplicating the
same named requirement repeated across docs. Unresolved source ownership is a gap.

Registry names can avoid full-reading already covered GDD content, but cannot
prove coverage of other count categories or a standard-tier section. Confirm their
source section from the GDD when needed. At standard, include only counts from
required sections: Overview, Detailed Design/Rules (aliases), Edge Cases,
Dependencies, Acceptance Criteria, plus Formulas when the system defines numeric
rules. Player Fantasy/Tuning Knobs counts are excluded unless an actual applicable
stricter project requirement makes them required; resolve relevant effective
workflow_overrides values, never assume. Record each excluded count/source section
under **Not audited at this tier**. Do not let registry extraction bypass tier scope.

## Two independent pre-scans for a full audit

First enumerate direct `design/gdd/*.md` and record N, including support documents
such as systems-index in this denominator. It was already read; do not count it as
a new content system. Then perform two separate read-only searches:

1. Summary presence: `^## Summary` → actual files with matches.
2. Content-count language:
   `[0-9]+[[:space:]]+(enemies|enemy types|levels|areas|maps|stages|items|weapons|equipment|abilities|skills|spells|cutscenes|conversations|dialogue scenes|bosses|quests)|(enemy|item|weapon|ability|level) types:`
   → actual files with matches. Keep this separate from Summary; a union would
   match all compliant GDDs and would not narrow the read.

Read complete in-scope GDDs matched by count language unless their relevant content
is already fully covered by registry entries. **Fail open on a missing Summary**:
full-read every unmatched in-scope GDD regardless of scan2 or registry narrowing.
A zero Summary match means legacy docs, not no content. Single-system mode skips
pre-scans and full-reads that system's GDD. Read long documents in heading-bounded
ranges; a fixed short search context is not the complete relevant section.

A Summary-bearing pure-mechanics GDD with no count/list evidence may be labeled
**No auditable content counts** without a full read. The digit pre-scan is not a
semantic proof that no named list exists: inspect relevant Summary/heading/list
leads and registry coverage, and full-read when an explicit list, mission/objective
or qualitative-content lead is indicated. Preserve narrowing for actual mechanics-
only docs, without silently dropping the source's named-list content contract.

Extract explicit counts or named lists for enemies/characters/bosses, levels/areas/
maps/stages, items/weapons/equipment/loot, abilities/skills/spells, dialogue/scenes/
conversations/cutscenes, quests/missions/objectives and other explicit content lists.
Attach GDD and actual `##` section to each. A qualitative “handful of side quests”
is **Unspecified**, not an estimated number; flag the design gap. Reconcile numeric
claims against named lists; a mismatch is a discrepancy to clarify, not two totals.
Do not double-count a named set once from registry and again from GDD text.

Build **System | Content Type | Specified Count/List | Source GDD** with names/counts,
source sections, scope exclusions and uncertainties. No registry content and no
GDD count/list means NOT ASSESSED, no computed percentage, and design-system remedy.
