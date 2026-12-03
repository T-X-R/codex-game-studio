# Registry, scope and targeted comparisons

## Registry baseline

Read `design/registry/entities.yaml` and build four maps from actual entries:

| Kind | Facts to retain |
| --- | --- |
| entities | name, source, all attributes, referenced_by |
| items | name, source, value_gold/sell price, weight, stack rules, category and existing attributes |
| formulas | name, source, variables, output_range |
| constants | name, source, value, unit |

Retain status and history as well; commented examples are not entries. The
portable helper can provide complete parsed entries and diagnostic locations:

```sh
node .game-studio/run.cjs resource path studio/scripts/registry.mjs --json
node <returned-registry-script-path> --project <game-root> list entities
```

Use the actual returned path and quote real paths with spaces. The registry name
`entities` selects the file containing **all four** lists. Read `registries[].state`,
`entries` (section/key/name/fields/raw source/line/fieldLines/refs), diagnostics and
missing states. Missing/layout failures must not become fabricated empty maps.
No nonexistent `registry` CLI command or retained shell helper is required.

Report “Registry loaded: N entities, N items, N formulas, N constants” and the
actual mode. A missing or empty registry yields **NOT ASSESSED — entity registry
empty**: explain that normal system authoring records shared facts and there is
nothing to compare yet. Stop with no writes. An unknown `entity:`/`item:` name
similarly yields **NOT ASSESSED**, with closest actual names, before any GDD scan.
Never auto-add the unknown requested name just to make the check proceed.

## GDD set and tiers

Enumerate only direct system `design/gdd/*.md` files. Exclude game-concept,
systems-index, game-pillars, gameplay-tags, entity-registry, fixture-swap-ledger,
sound-bible and `gdd-cross-review-*.md`; the YAML registry is outside this set.

For `since-last-review`, run `node .game-studio/run.cjs review scope --json`.
Use `changed` only; **do not expand its dependency rows** for this registry scan.
No prior report (`fullReviewRequired`) means all current system GDDs, explicitly
reported as the fallback. Preserve `basis`, actual baseline and warnings; mtime
is lower-confidence file-time scope, not verified Git history. `changed:null` or
failed/unavailable observation is NOT ASSESSED, never “none changed.” A valid
empty selection also stops with **NOT ASSESSED — no GDDs in scope**, naming the
filter. Show the selected filenames before searching.

For each standard-tier GDD, locate its second-level headings with line numbers
once. Map each name hit to its nearest heading, accepting numbered sections and
Detailed Design/Rules aliases. Compare hits only under Overview, Detailed Rules
or Detailed Design, Formulas, Edge Cases, Dependencies and Acceptance Criteria.
`workflow_overrides.tuning_knobs: true` also includes Tuning Knobs; it only adds
that section. A full system override compares every section even when the
project is standard; a standard override narrows a full project.

Any stated value outside a standard GDD's included sections raises no finding
and is not added to the conflict log. List name, GDD and section under **Not
checked at this tier**, including Player Fantasy, unrequired Tuning Knobs and
other sections. Do not silently count these values as verified.

## Search before deep reading

For each selected registered name, use a literal-name search over the explicit
in-scope file list, with line numbers and three lines of context (for example
`rg -n -F -C 3 -- '<actual name>' <actual files>`). Escape/quote arguments through
the tool's structured input or normal shell quoting; a name is data, not a regex
or command. Search errors/unreadable files are unavailable evidence, not no hits.
Do not begin with full GDD reads. Context is a locator; confirm which entity and
attribute the words actually describe rather than taking any nearby number.

- Entities: compare numeric counts/costs/durations/ranges/rates, categories/types/
  tiers, derived totals/outputs and every registered game-specific attribute.
- Items: compare sell/gold value, weight, stackability and category.
- Formulas: compare variable identities, output range and caps.
- Constants: compare stated numeric value and unit.

A registry value and different stated value is a potential conflict. A mention
with no comparable attribute is UNVERIFIABLE, not an agreement. Track comparable
values, checked entries and unmatched/unverifiable names separately. During these
scans, retain new named cross-system facts actually encountered for a possible
registration proposal; this is not an exhaustive audit of unregistered facts.
Only facts seen in more than one GDD are eligible for new registry entries.

## Investigate conflicts and history

Only potential conflicts receive a complete targeted section read, using actual
heading bounds or wider context when needed. Use the registry `source:` as the
authoritative owner, not whichever GDD was opened first. Compare relevant
read-only Git history for the source GDD and entry (`added`/`revised` plus actual
changes) before calling the registry stale. Missing history is a named limit;
newer timestamps alone do not prove an intentional design change.

Classify:

- **CONFLICT**: same named fact has different values across GDDs. Quote both
  claims and the registry/source owner; propose correcting the non-source GDD.
  Conflicts must be resolved before architecture, but this scan does not edit it.
- **STALE REGISTRY**: the source GDD changed after the registry value, supported
  by actual context/history. Other GDDs may already be right; propose updating
  the registry then checking referenced_by documents.
- **UNVERIFIABLE**: mentioned without a comparable attribute, or relevant evidence
  is missing. It is informational/unknown, not a numeric conflict or clean proof.

An intentional design revision needs an explicit owner decision: update source
GDD, registry and referencing GDDs coherently within authorized scope. Neither a
registry entry nor this analysis grants permission to make that decision.
