# Bug statistics

`game-studio bug stats` reads bug records and returns observations. It does not
triage bugs, change files or decide whether a release can proceed.

```sh
game-studio bug stats --project ./my-game --json
game-studio bug stats production/qa --project ./my-game --today 2026-12-03 --json
```

With no paths it reads one level of `production/qa/bugs`. Explicit project-contained
paths recurse; overlapping relative/absolute paths are deduplicated. The retained
filename rule accepts case-insensitive `BUG-<digit>*.md` and excludes triage reports.
An empty matching file is an open, unrated record. Escaping or symlink paths are
refused; unreadable files fail rather than becoming a zero-bug result.

The first ID, Title, Severity, Priority, Status, Reported and System fields win.
Fields inside fenced examples are ignored. Later fix/closure sections do not
override header status. Template bracket placeholders are not severity/priority.
The helper preserves original status text, source case-insensitive closure rules,
and rows for every matched record.

JSON includes `counts`, raw `statuses`, per-system open/high-severity counts,
`oldestOpen`, individual `bugs`, and `missingPaths`. `qualityAssessed` is always
false. No files means zero observations, not proof there are no bugs; consuming
workflows decide applicability and required evidence. Missing/unrated fields stay
visible. A workflow using a different closure policy can use the original statuses.

`--today` fixes age calculations for reproducible reports; otherwise it uses the
local calendar date. It preserves the source's YYYY-MM-DD shape validation and
Gregorian day arithmetic, including future and noncalendar reported values, rather
than claiming strict calendar validation. Missing reported dates produce null ages.

The runtime is portable Node code. The separate maintainer command
`node toolkit/test/bug-stats-parity.mjs` requires Bash and compares the migrated
observations against the retained source. It is not a prerequisite for native
Windows runtime operation or the portable core test suite.
