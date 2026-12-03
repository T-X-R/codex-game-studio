---
name: game-studio-test-flakiness
description: Analyze game CI or local test histories for intermittent failures, diagnose known quarantined tests, and update flakiness records. Use after repeated runs or unreliable CI; distinguish suspected flakiness from reproducible failures and missing evidence.
---

# Diagnose flaky tests

Usage: `$game-studio-test-flakiness [ci-log-path|scan|registry]`. Use during polish,
when CI failures are dismissed as flaky, or after regression-suite identifies
quarantined tests. No director gate applies, regardless of review mode.
Output is a conversation analysis, scoped updates to tests/regression-suite.md and
an optional production/qa/flakiness-report-[date].md. This workflow diagnoses and
records; it does not silently edit/delete tests, apply skips, rerun suites or claim
CI is green. Quarantine is temporary; always name the root-cause fix direction.

## 1. Resolve scope and find history

Read effective automation/always-ask, engine/version/language and runner configuration
with `node .game-studio/run.cjs config get --json`. Reuse agreed scope in guided mode;
collaborative shows concrete content and asks remaining write decisions. Quarantine
record updates and the optional report are separate choices: authorization for one
is not authorization for the other. Prior explicit choices need not be asked again.
Autonomous mode does not invent unavailable evidence or broaden into disabling tests.

- A log path: read that actual file; one file is not multiple runs merely because
  the same test appears repeatedly within it.
- scan: find available actual result artifacts in .github/, test-results/, reports/
  (gdUnit4's res://reports default), Saved/Logs/ (Unreal), and runner-configured
  output locations. CI YAML configuration is not test history. Unity game-ci's
  usual NUnit output is test-results/.
- registry: read the Quarantined Tests section of tests/regression-suite.md and
  give each existing entry cause-specific remediation using actual test code;
  no fresh statistical confirmation is implied by a prior quarantine entry.
- No argument: scan if logs are accessible, otherwise registry. Missing registry
  supplies no diagnosis; name it and use the no-data choices below.

No result data: state “No CI log data found”; offer (1) run the suite at least three
independent times and collect logs, (2) save CI output to test-results/, or (3)
`$game-studio-test-flakiness registry` for existing entries. Stop and ask which
option to pursue through an available question mechanism or ordinary chat. A caller
without a question channel returns these options to its coordinator. No clean table
or files; any unexecuted collection remains unexecuted. Unreadable/unsupported or
zero-result logs are data limitations, not successful zero-failure runs.

## 2. Parse and group actual run results

Read [result formats and statistics](references/results.md). Native observations:

```sh
node .game-studio/run.cjs flakiness stats --runs --all --json
node .game-studio/run.cjs flakiness stats test-results/run-1.xml test-results/run-2.xml --format junit --runs --all --json
```

This read-only helper parses and counts. Confirm it exists in the attached version;
if absent, report the dependency and parse actual files by the same documented rules
without pretending it ran or invoking retained legacy scripts. Its default discovery
covers test-results/, reports/, Saved/Logs/; explicitly include other discovered logs.
Pass files in known chronological run order when names do not sort that way.

Build test_id → per-run PASS/FAIL/SKIP history. Verify commit/source identity from
actual CI metadata or saved run context and separate differing code versions and
materially different configurations. Unknown code identity means an unconfirmed
mixed-outcome observation, not confirmed flakiness. Do not count copied artifacts,
multiple shard formats from one run or same-run retries as independent runs. If a
file contains multiple outcomes for one test or multiple runs, resolve run boundaries
from evidence before using the denominator; disclose any unresolvable ambiguity.
Missing tests in a run are absent, not PASS. Skips do not enter the fail-rate denominator.

## 3. Classify and diagnose

Flaky requires both PASS and FAIL at unchanged code across independent runs. Compute
failure rate using each test's counted PASS+FAIL runs, not global file count:
- Fewer than three counted runs: **suspected**, whatever the rate; ask for more data,
  no quarantine or skip recommendation (even 1/2=50%).
- **High**, >25% with at least three: recommend immediate temporary quarantine.
- **Moderate**, 5–25% inclusive: investigate/fix soon, do not quarantine yet.
- **Low**, 1% to below 5%: monitor, possibly a genuinely rare failure.
- Below 1%: explicitly below-low/monitor; the source defines no stronger tier.

Use exact ratios at edges; 5% is Moderate, 25% Moderate, 1% Low. All-fail has no
passing comparison: report persistent failure, not flaky. Skip-only means no counted
result, not clean. Confirmed here means demonstrated mixed outcomes at unchanged
code with adequate samples, not certainty about the root cause. Note fewer than
five runs in limitations, and each test's smaller sample where applicable.

Read [cause and engine actions](references/actions.md). Inspect test files for
async/timing, RNG, global/external state, float equality, setup/teardown, load readiness
and resource cleanup; correlate with order/load evidence when present. Present a
likely cause and concrete fix direction, not a proven diagnosis from grep alone.
Name only the project's actual engine/runner skip mechanism after version checking.
Source-unsupported skip mechanisms remain unknown; ask how the project excludes
that test rather than inventing an attribute or flag.

## 4. Present findings and make scoped record updates

Show “Flakiness Detection Results” with Runs analysed, Tests tracked, a table of
Test | System | Fail Rate | Confidence | Likely Cause | Recommendation, a clean/no-
flakiness section bounded to counted passing histories, and Data Limitations.
List persistent failures and skip-only/missing data separately so they do not become
clean tests. Include per-test denominators and run identity/order where material.
Registry mode provides guidance from recorded reasons without fabricated rates.

Present the proposed additions to tests/regression-suite.md's Quarantined Tests
section; add actual confirmed High quarantine recommendations and label suspected/
monitor findings explicitly as observations, not active quarantine. Never remove
existing entries. Preserve current rows/other sections, avoid re-appending an already
recorded same finding, and identify missing manifest structure before scoped creation.
If authorization is not present ask “May I update the quarantine section of
`tests/regression-suite.md` with the flaky tests found?” A written recommendation
is not an installed skip annotation.

Separately offer the optional full report at production/qa/flakiness-report-[date].md,
including per-test histories, cause detail and engine-specific fix snippets. Use
existing authorization or ask “May I write a full flakiness report to
`production/qa/flakiness-report-[date].md`?” Preserve existing unrelated reports.
Actual report save: **COMPLETE — flakiness report written**. Record-only or read-only
completion names exactly what happened; never say report written if declined.
A declined requested write is **BLOCKED — user declined write** for that output;
preserve any separately authorized completed output rather than implying a rollback.

After recording, recommend applying the verified engine skip for each confirmed
High test as a separate authorized implementation step, then re-enable after root-
cause fix and verification. For Moderate give the specific fix location/snippet;
Low/suspected collects more runs. Schedule quarantined-test fixes before the release
gate (at minimal, the actual release/checklist rather than an invented sprint).
Surface the list/actions clearly. Applying skips does not prove a green CI run;
only an actual subsequent run can establish that, and skipped tests remain uncovered.
