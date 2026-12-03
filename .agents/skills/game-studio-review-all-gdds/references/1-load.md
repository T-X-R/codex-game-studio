# Load and select the scope

## Manifest before full content

Enumerate direct regular `design/gdd/*.md` system documents. Exclude game-concept,
systems-index, game-pillars, gameplay-tags, entity-registry, fixture-swap-ledger,
sound-bible and every `gdd-cross-review-*.md`. Count the present system files M,
including empty ones; governance docs and nested review logs are not systems.

Locate each `## Summary` and its complete section, initially using a short context
scan. Show “Found M system GDDs” and a filename/summary manifest. A missing Summary
is a legacy/unstructured document, not an excluded one; zero matches mean no
summaries yet. Establish actual readable/empty/missing states separately.

For `since-last-review`, use the installed observation command, not ad hoc Git
archaeology:

```sh
node .game-studio/run.cjs review scope --json
```

Read `data.systemGdds`, `priorReview`, `fullReviewRequired`, `basis`, `changed`,
`dependencies`, warnings and errors. No prior review means full review, with all
system GDDs; the helper intentionally does not extract dependency rows there.
Otherwise select changed GDDs **plus the first-level declared dependency targets**
(`dependencies[].target`, relative to design/gdd). Deduplicate; do not perform a
second recursive expansion. Validate targets against the actual system manifest
and index; missing declarations remain findings, never fictional files to read.
An unchanged undeclared system is out of scope and must not be loaded or counted
as reviewed. Show the selected list and exclusions before section reads.

A mtime fallback is lower-confidence scope: retain its warning/provenance in the
report and never call it a verified Git diff. `changed:null`, unavailable CLI or
failed observations leave incremental scope NOT ASSESSED; do not replace failure
with an empty successful set. A valid empty changed set means no GDDs in this
incremental scope, so stop with NOT ASSESSED, no review or clean-pass claim.

If fewer than two system files exist, stop before delegation and report:
“Cross-GDD review requires at least 2 system GDDs. Write more GDDs first.”
Do not offer a cross-review report for this precondition stop. Two existing files
with one unreadable/placeholder-only are different: produce the partial report
and its NOT ASSESSED coverage, not a claim that only one file exists.

## Registry baseline

Before full section reads, read `design/registry/entities.yaml` once if present,
retaining its actual complete entity/item/formula/constant entries, authoritative
sources and references. A populated valid registry provides the first conflict
baseline: search registered names before deeper inspection. Missing/empty registry
is not fatal to this holistic review: state that consistency relies on GDD
content, and suggest normal system-authoring registration plus a later registry
consistency check. Malformed/unreadable registry is a named missing observation;
never substitute commented examples or guessed empty facts.

## Read the required context completely

Read the concept/core loop/MVP in `design/gdd/game-concept.md` (or the minimal
project's `design/game-brief.md`), `game-pillars.md` if present, and the systems
index with authoritative system/dependency/status rows. Missing pillars leave
pillar alignment unassessed when the holism pass applies; do not invent them.

For each selected system, find headings with line numbers and read complete
ranges for Dependencies, Detailed Rules **or** Detailed Design, Formulas,
Tuning Knobs, Acceptance Criteria and Player Fantasy, plus progression/reward
content needed by holism. Also read Cross-References for check 2c. Accept numbered
headings. A fixed context window is a locator, never proof the section ended.

Escalate one document to a complete heading-ranged read when a section points to
material outside itself or the document matches no expected sections. Do not
read only the first 40 lines or silently drop unstructured GDDs. Overview/Edge
Cases need not be copied into both reviewer prompts, but account for their tier
requirements and read them when they constrain a checked relationship.

For required/advisory section observations, use
`node .game-studio/run.cjs check <gdd-path> --kind gdd --json` when useful. It reports
presence/placeholders, not design quality or tier approval. Record all eight core
sections at full and the actual required/advisory set below full; no additional
agent is needed for this structural observation. Missing/unavailable observations
remain explicit. Preserve supplied source constraints rather than inventing rules.

Finish loading with “Loaded N system GDDs covering K systems”, pillars and
anti-pillars, plus each unavailable/empty selected GDD. The report denominator
remains M present; incremental exclusions are listed separately from inputs that
were selected but could not be read.
