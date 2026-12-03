# Technical debt and test-result observations

These commands are development additions, not features of the published
`v0.1.0-alpha.0` archive. They read existing records without changing priorities,
running tests, quarantining tests or issuing a release verdict.

## Technical debt

```sh
node .game-studio/run.cjs debt score High XL --json
node .game-studio/run.cjs debt score --json
node .game-studio/run.cjs debt stats --since 2026-12-01 --until 2026-12-03 --today 2026-12-03 --older-than 30 --json
node .game-studio/run.cjs debt match --file src/game.js --category 'Code Quality' --json
```

The pair form scores Impact/Effort: Low/Med/High/Critical map to 1/2/3/4 and
S/M/L/XL map to 1/2/3/4. `Medium` is accepted. Scores round half-up to one decimal:
Low/XL is `0.3`, High/XL is `0.8`. Empty/dash values mean unjudged; unknown words
are errors in pair mode and explained unscored rows in register mode.

Register commands use `docs/tech-debt-register.md`; `--register` selects a confined
project-relative alternative. Pair mode rejects that irrelevant option. The reader
maps named columns, including a moved ID column, and retains row line numbers,
raw text and original priority/status. Headerless TD rows use the canonical ten
columns with an explicit diagnostic. Escaped pipes, BOM and CRLF are supported.
Commented/fenced examples are ignored. Malformed rows are diagnosed and excluded;
duplicate IDs remain visible rather than silently merging records. Invalid calendar
dates are diagnosed and never normalized into different dates.

`debt score` returns sorted `items`: descending displayed score, older Added date
first, then original order. Unscored rows remain in source order at the end.
`items[].rank` counts only scored Open entries; historical rows are retained.
`scored`, `notScored` and `openRanked` summarize the result.

`debt stats` reports state `totals`, inclusive `window` added/resolved/net counts,
`undated` counts, Open `categories` and `effortOpen` buckets. `openItems` retain
per-row `ageDays` and the strictly-greater-than `older` flag. Missing window/age
evidence is null, not zero. `--until` requires `--since`; its default is today.
Age is calendar days, not sprint count or a trend judgment.

`debt match` returns Open `matches` whose comma-separated Files cell contains the
exact requested path. Backticks and a leading `./` are normalized; substrings do
not match. Known categories normalize case and a trailing “Debt”; unknown category
names remain as written. Match candidates still require reading their descriptions
before deciding they describe the same debt. All commands retain diagnostics.

New TD IDs continue through the bundled registry helper, not a separate allocator:

```sh
node .game-studio/run.cjs resource path studio/scripts/registry.mjs --json
node <resolved-registry-path> --project . next-id td
```

Missing register is `ASSESSMENT_INCOMPLETE`, exit 3, distinct from a present empty
register. Linked/escaping register paths and invalid UTF-8 are rejected.

## Test-result flakiness

```sh
node .game-studio/run.cjs flakiness stats --runs --all --json
node .game-studio/run.cjs flakiness stats test-results/run-1.xml test-results/run-2.xml --format junit --json
```

Without paths, discover XML/log/text files under `test-results/`, `reports/` and
`Saved/Logs/`, in sorted path order. Explicit paths preserve caller order and stay
inside the project. `--format` accepts `auto`, `junit`, `nunit`, `unreal` or `text`.
No tools, remote entities, test processes or network requests are executed.

The result includes file/test counts, exact-ratio tiers and ordered P/F/S patterns.
`--runs` adds per-file observations; `--all` also includes pure passing tests.
Skipped results are excluded from the fail-rate denominator. Display percentages
truncate to one decimal; classification uses the exact ratio:

| Counted outcomes | Tier |
| --- | --- |
| Only skips | no-result |
| Passes, no failures | none |
| Failures, no passes | always-fail |
| Mixed, fewer than 3 results | suspected |
| Mixed, failure rate above 25% | high |
| Mixed, 5% through 25% | moderate |
| Mixed, 1% through less than 5% | low |
| Mixed, greater than 0% and less than 1% | below-low |

These are raw occurrence statistics. `independenceAssessed: false`, duplicate IDs
within a file, identical file contents and fewer-than-five-file warnings prevent
an unsupported claim of independent same-code runs. The workflow must verify run
identity and source revision before using a rate to justify quarantine or fixes.

Missing files, no recognizable named results and invalid/truncated XML remain
explicit non-success states. XML comments/CDATA do not create testcase records;
DTD/external entities are unsupported. Unknown result labels and missing test
identities are recorded, not invented as passes. `qualityAssessed: false` does
not mean tests passed: actual failures stay in the observations.
