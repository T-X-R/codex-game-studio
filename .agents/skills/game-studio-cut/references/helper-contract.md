# Portable cut rows and transactional writes

The installed helper replaces the source shell scripts. Use command help/schema
if the installed version differs; never invent an option or call a removed script.
The coordinator chooses scope; the helper parses/applies it and reports
`qualityAssessed: false`, which is not a creative/QA verdict.

## Read rows

`cut read --project <root> [--today <ISO-date>] [--target <ISO-date>] --json` returns
`data.rows`, an array of string arrays corresponding to the source TSV rows.
Read actual config sources/warnings from the envelope/data rather than claiming a
second independent precedence model.

| Row | Meaning and use |
| --- | --- |
| brief path | Canonical brief first, then optional identical prototype folder copy, max 2 |
| title text | Actual working title |
| brief_differs path | Same game's other copy differs; preserve it and write canonical only |
| feature number built-or-not_yet item | Original Features identity, marks and item text |
| keep / avoid / out text | Actual scope constraints; Keep never auto-proposed for cutting |
| cut text | Existing cut item in Out of scope |
| goal value set source / goal - unset | Effective goal and source; invalid values resolve unset with a warning, requiring labeled inference |
| dates asked / not_asked / guess | Selling date applicability, subject to actual inferred goal |
| recorded target freeze what / recorded unreadable line | Existing date decisions or unreadable line |
| passed freeze-or-target date | Already-past date, not an enforcement trigger |
| proposed freeze date days / target_past date | Helper's 70% freeze proposal or invalid/nonfuture target |
| game one-shot folder / game project . | Selected game, never silently another prototype |
| record path time fresh-or-stale [newer-game-file] / record none | Original build record provenance; stale kept, not rewritten by cut |
| open check reason | Actual failed original check not marked deliberate |
| smoke command / smoke none reason | Exact project smoke command to execute once or disclose absent |
| feel path passes / feel none | Actual feedback log, read relevant last checklist |
| polish path open-count ticked-count / none / other_game title | Own-game list or protected other-game list |
| polish_row open-or-ticked text | Exact existing row identity to preserve/tick/drop |
| story number-or-cut status path | Traced story; cut/mark/renumber/back affects only traced records |
| stories_other count | Unrelated trace targets explicitly left untouched |

Unknown/unreadable rows are surfaced, not interpreted as empty evidence. Native
missing brief returns `ASSESSMENT_INCOMPLETE`, exit 3, and no `data.rows`; recognize
the explicit missing-brief diagnostic and hand off without writes/questions. The
source `brief none` row is not emitted by this API. Other transport/assessment
errors must not be mislabeled as missing brief.

## Request and two-step application

Use a fresh project-relative JSON transport file after the person has selected
material changes. For autonomous polish-only maintenance, name its scope and keep
operations polish/tick/drop only. Never stage this temporary input in Git.

```json
{
  "schemaVersion": 1,
  "briefs": ["design/game-brief.md"],
  "operations": [
    {"op": "cut", "number": 4, "reason": "No boss fights in the agreed scope"},
    {"op": "polish", "row": "Improve the recorded readable failure · from: readable check of 2026-12-03"}
  ]
}
```

The example does not authorize those edits. Substitute actual original numbers,
reasons and sources. `briefs` must start with `design/game-brief.md` and may add
exactly one identical `prototypes/<name>/brief.md` returned by read. Other paths, reversed ordering or an
arbitrary second Markdown file are rejected; never use dates as a way to mutate
unrelated files. Optional `today` is an actual ISO date override. Every operation
has exactly its own fields:

| op | Additional fields | Effect |
| --- | --- | --- |
| cut | number, reason | Move selected original feature to Out of scope; update traced stories and later numbers |
| mark | number | Mark original feature built based on actual completed story |
| back | item, state (built or not_yet) | Move exact cut item to end of Features and update traced stories |
| dates | target, freeze, what | Record chosen ISO dates/purpose |
| polish | row | Add sourced row if not already present, preserve ticks |
| tick | row | Tick exact existing row whose source now passes |
| drop | row | Remove exact row tied solely to a selected cut |

Do not cut and mark the same item; all numbers refer to the read snapshot, not
sequentially renumbered guesses. Preserve text as JSON values, not shell fragments.
No duplicate/nonexistent features or unsupported extra fields. Only choose paths
within the identified game; a helper guard is not a substitute for user scope.

```sh
node .game-studio/run.cjs cut apply --input cut-request.json --dry-run --json
node .game-studio/run.cjs cut apply --input cut-request.json --expect-plan <returned-planHash> --json
```

The preview returns changes/rows/planHash. It writes no material target file. Compare
all paths/effects with the screen and approved choice; do not treat a preview's planned
`wrote` rows as actual writes. Apply checks the same plan against current inputs and
transactionally writes selected files. Preview/apply failure or plan mismatch is not
partial approval: inspect the actual error, reread inputs, regenerate a preview and
resolve changed decisions. `bad` or other_game means do not claim writes or bypass
validation; never partially apply another file while a request failed validation.
If own-game polish operations are excluded because the list belongs to another game,
make that exclusion visible; a separately approved brief-only request can still proceed.

## Exact document/story effects

Cut moves the feature to the end of Out of scope:
`- [-] <item> · cut: <reason> (<date>)`, plus ` · was built` when it was built.
Traced Requirement becomes `Brief Out of scope: <item>`; noncompleted story Status
becomes `Blocked — BLOCKED: cut by game-studio-cut <date>: <reason>`. Existing source
`cut by /cut` status values remain readable compatibility text, not executable
commands. A Complete/Done story retains its status (`story moved`). Later feature
Requirement numbers are renumbered; their source files remain intact. Story content
outside the actual trace/status updates is unchanged, and no story is deleted.

Back appends a feature with [x] if still built, [ ] if not_yet. Its Requirement points
to the new last feature number; only the cut-blocked status returns to Ready, never
reset a completed story. A document mark alone cannot add/remove actual gameplay.
Dates line: `**Dates:** target <ISO> (<what>) · freeze <ISO>`.
The own-game polish list is `design/polish-list.md`; existing person's rows/ticks
survive except explicitly selected exact ticks/drops. No other-game rewrite.

## One scoped commit

Inspect actual Git status/diff before writing and again before commit. Material
wrote paths from successful apply are the allowed path set, design first. Source
commit shape, with each actual path passed separately and shell-safe:

```text
git add -- <material wrote paths, design first>
git commit -m "docs: cut <items> · dates · polish list (<n> rows)" -m "Brief: design/game-brief.md" -- <same material paths>
```

Omit `cut <items> · ` when no cut, `dates · ` when Dates did not change; count actual
polish rows and omit unsupported claims when the other-game list was untouched.
For back use `docs: bring back <item>`. Check commit contents include only authorized
changes; existing unrelated staged files must remain staged/uncommitted. Same-file
pre-existing edits require a scoped decision, never overwrite/reset them to force a
clean commit. No changes means no empty commit. Source check artifacts, transport
JSON and separate goal-setting effects are excluded from this transaction's commit.
No Git or failed commit is explicitly reported without rolling back good user choices.

## Intentional source bug corrections

The portable helper ignores HTML-commented story Status/Requirement examples and
polish examples; they are not live records and their bytes stay unchanged. Restoring
an item uses its full name, including inline backticks, instead of truncating at
the first backtick. Marking an already-built feature is a no-op and does not edit
checkbox-like text inside its description. Preserve these fixes rather than changing
the data to reproduce the old script bugs. Root's focused tests cover them; they
are excluded from literal source-parity fixtures.
