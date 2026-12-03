# Planning observations

Development builds provide four read-only replacements for `plan-math.sh`:

```sh
game-studio plan days 2024-02-28 2024-03-01 --json
game-studio plan pct 23 40 --places 0 --json
game-studio plan sprint 003 --project ./my-game --json
game-studio plan progress --project ./my-game --today 2026-11-06 --json
```

`plan days` validates real YYYY-MM-DD dates and returns a signed whole-day
difference using the source integer calendar arithmetic, independent of local
daylight-saving transitions. `plan pct` accepts nonnegative decimal inputs and
0–9 decimal places, rounds half up, and returns a fixed-precision string. A zero
denominator returns `value: null` with an explicit reason. For source compatibility,
a lone decimal point is accepted as zero; scientific notation and signs are not.

`plan sprint` accepts padded numbers and sprint prefixes. It examines direct
regular `production/sprints/sprint-N.md` files only. `latest` means the highest
numeric sprint, **not newest modification time**. Multiple files representing the
same selected number are an explicit conflict (exit 4); no match is not assessed
(exit 3). This does not change sprint-status's newest-modified default selection.

`plan progress` reads `production/sprint-status.yaml` and reports source-compatible
line observations: sprint/dates, day counts, status counts, must-have counts,
rounded time/done percentages, their gap, matched band, time left and update age.
Its parser deliberately follows the old helper's line and field-overwrite rules;
it is not a general YAML validator. Invalid or absent recorded dates and undefined
percentages remain null. A missing file is not assessed (exit 3); an empty file is
an empty observation, not a healthy sprint. Invalid explicit CLI dates are usage
errors. Omit `--today` to use the machine's current local calendar date.

The source bands are On Track for gap ≤ 10, At Risk for 10 < gap ≤ 25 and Behind
for gap > 25. They are arithmetic labels, not verified delivery judgments. All four
operations return `qualityAssessed: false`; none changes plans, evaluates story
quality, calculates velocity or proves completed work. Linked input paths are
subject to the toolkit's normal path protections.

Portable unit/CLI tests live in `toolkit/test/plan-math.test.mjs`. The optional
`node toolkit/test/plan-math-parity.mjs` compares all four operations with the
retained Bash source. Bash parity is separate from the portable core suite.
