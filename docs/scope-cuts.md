# Brief cuts and polish

Development builds provide `cut read` and `cut apply`. They are not in the
published `v0.1.0-alpha.0` archive. The `game-studio-cut` Skill owns proposals,
evidence interpretation and the person's scope decisions; the CLI observes and
applies explicit document operations. Neither command removes gameplay code,
runs a game or decides that a cut improves it.

## Read the current brief

```sh
node .game-studio/run.cjs cut read --today 2026-12-03 --json
```

The command returns ordered `data.rows` arrays for brief paths, feature numbers
and built/not-yet marks, Keep/Avoid/Out of scope, dates, effective goal, matching
prototype, recorded failures/freshness, feel passes, polish and story references.
`--target YYYY-MM-DD` proposes a freeze at 70% of the calendar-day interval.
`qualityAssessed: false` explicitly excludes a gameplay or release verdict.
Missing `design/game-brief.md` returns `ASSESSMENT_INCOMPLETE`, exit 3.

Prototype copies are matched by exact contents first, then by title. A differing
copy is reported as `brief_differs` and is not an automatic write target. Reading
old checks never reruns them; stale non-deliberate failures stay visible. Project
smoke commands come from the canonical configured-command resolver, with source
and unavailable reason. Effective goal and warnings follow the configuration
policy, including the local-key allowlist; legacy local goal overrides are not
silently adopted.

## Preview and apply

Create a project-relative JSON transport file, for example `cut-request.json`:

```json
{
  "schemaVersion": 1,
  "briefs": ["design/game-brief.md"],
  "today": "2026-12-03",
  "operations": [
    {"op": "cut", "number": 2, "reason": "Keep the first release focused"},
    {"op": "polish", "row": "Improve jump feedback · from: playtest of 2026-12-03"}
  ]
}
```

```sh
node .game-studio/run.cjs cut apply --input cut-request.json --dry-run --json
node .game-studio/run.cjs cut apply --input cut-request.json --expect-plan <planHash> --json
```

Review every `preview` before/after and retain its `planHash`. Apply regenerates
the plan and refuses a changed hash with exit 4. It uses the existing journaled
transaction, lock, backups and per-file content checks. Dry runs do not create
transaction files. Actual writes are listed in `wrote`; no Git commit occurs.

The first brief must be `design/game-brief.md`. An optional second path must be
`prototypes/<name>/brief.md` with identical contents. Other destinations, symlinks,
invalid UTF-8, unknown JSON fields and overlapping output paths are rejected.
Requests cannot also be output files. `today` defaults to the local date; omitted
dates changing between preview and apply require a new preview.

| Operation | Fields and behavior |
| --- | --- |
| `cut` | `number`, `reason`: original feature number moves to Out of scope with date and built history |
| `mark` | `number`: mark built without changing the item's text |
| `back` | `item`, `state` (`built` or `not_yet`): exact cut item returns to the end of Features |
| `dates` | `target`, `freeze`, `what`: valid target after today and freeze before target |
| `polish` | `row`: add once, with ` · from: <source>` provenance |
| `tick` | `row`: complete an existing exact polish row |
| `drop` | `row`: remove an existing exact polish row |

Cut/mark numbers refer to the original list, not intermediate numbering. Remaining
story references are renumbered; cut stories become blocked unless Complete/Done.
Restoring an item retargets its story and changes Blocked to Ready, preserving
completed statuses. Only `production/epics/*/story-*.md` files are considered;
unrelated stories and gameplay files are left alone. A polish list belonging to
another game causes a conflict before any changes are applied.

The port deliberately fixes source bugs: commented story/polish examples are not
live records, inline backticks survive cut/restore, and marking an already-built
feature cannot change checkbox-like text in its body. Repeated restoration of the
same item is rejected. These are data-preservation fixes, not literal compatibility
claims. The source line-oriented document formats remain the supported contract;
this is not a general Markdown or YAML editor.
