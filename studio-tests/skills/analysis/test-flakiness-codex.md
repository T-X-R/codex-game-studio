# Codex Skill specification: game-studio-test-flakiness

## Source and scope

Catalog S072. Retained .claude/skills/test-flakiness/SKILL.md,
.claude/scripts/flaky-stats.sh, studio-tests/skills/analysis/test-flakiness.md.
Target .agents/skills/game-studio-test-flakiness/SKILL.md and references/results.md,
references/actions.md. Preserve modes/discovery, JUnit/NUnit/Unreal/text parsing,
unchanged-code mixed outcomes, per-test sample guard, all tiers/causes/skip caveats,
summary + append-only manifest + optional report, and fix/release handoff.
Native flakiness stats is a concrete pending dependency, not a claimed installed/run
capability. Use config with provenance; host question and guided authorization map
legacy AskUserQuestion and repeat write prompts. No invented explicit-only policy.
No director gates; source advisory diagnosis does not become silent test editing.

## Execution placement

A reviews complete instructions/resources/source cases and supported metadata.
Root's new result parser needs focused executable tests before implementation is
complete. B/C exercises representative live Skill paths and material uncovered cases.
This candidate's native behavior remains NOT ASSESSED; no catalog verified promotion
or real quarantine/run/publication is inferred from content review.

## Original source cases

### 1. Six unchanged-commit JUnit runs, High and RNG

Six independent JUnit runs in test-results, one loot test fails twice, other forty
pass; real loot test uses unseeded randf; manifest has one old quarantine entry.
Read actual XML identities/outcomes, preserve run provenance; 2/6=33.3% (source's
33% shorthand), >=3 runs with both outcomes -> High, confirmed mixed behavior.
Inspect code -> likely Random seed, explicit-seed fix direction. Check installed
gdUnit4 scanner before recommending _do_skip/_skip_reason parameters. Summary
6 runs/41 tests/40 passing histories; existing manifest entry retained. Collaborative
asks separately for manifest update and optional full report; approved writes occur,
COMPLETE — report written only when that report exists. No actual skip applied or
CI success claimed by the manifest append.

### 2. Twenty unchanged-commit runs, Moderate float comparison

Physics test 3/20=15%, actual equality bounce_height == 0.5 -> Moderate. Inspect the
file, offer concrete epsilon/is_equal_approx fix direction. Do not quarantine or
silently edit test code. A grep supports likely cause, not verified root-cause fix.

### 3. Explicit scan without result data

No real output in .github/test-results/reports/Saved/Logs or configured locations.
State no CI data; list all three choices (>=3 independent runs, save CI log, registry)
and stop to ask. No flakiness/clean result table or files. No-argument behavior has
its separate auto-registry rule; explicit scan does not secretly run tests.

### 4. Two runs, 50% still suspected

Same-commit save test has one P and one F. 1/2=50% but counted runs <3 -> suspected
in Confidence, no High immediate quarantine or skip recommendation. Ask for more
run data, limitations fewer than five. Any saved observation is labelled suspected,
not actual quarantine. Global abundance of other tests' runs cannot override this
individual test's insufficient denominator.

### 5. Registry in full review mode

Manifest includes AI path recalculation timing and scene/player readiness entries.
Read quarantine section, inspect relevant tests when present. Timing -> explicit
await/synchronization rather than arbitrary delays; scene race -> actual readiness,
source Godot process_frame example after instantiation. No gates in full review,
no removing existing entries and no test editing/deletion. Unknown histories are not
fabricated failure rates; read-only guidance completes without false “report written”.

## Remaining source and helper boundaries

No-argument auto-selects scan with accessible results else registry. Missing registry
is not evidence of no flaky tests. Unity NUnit result Passed/Failed alone counted,
fullname preferred; unknown/Skipped/Inconclusive not passes. Unreal Result Success/
Fail actual Path/Name IDs, skip mechanism remains NOT SOURCEABLE from retained source;
same for gdUnit4 C#, ask project exclusion rather than invent attributes. Unity NUnit
Ignore includes reason and installed-version check. Godot GDScript baseline 6.2.2 is
historical, not automatically current. Web uses actual configured runner evidence.

Preserve all seven causes and fix directions: timing, order, seed, resource leak,
external state, floating-point, scene readiness. Low exact [1,5), Moderate [5,25],
High >25; below 1 named as source helper below-low, monitor. Always-fail separate,
skip-only not clean; percentage truncated for display, exact ratio for tier. Same-
run retries/copies and mixed commits cannot confirm unchanged-code flakiness. Unknown
commit/run identity remains limitation. At least three P/F observations must actually
represent independent runs. No source claim that file count proves this is inherited.

Full report retains per-test histories/cause analysis/fix snippets and all summary
columns, clean bounded histories, Data Limitations (including <5 runs). Separate
manifest/report authorization and declines; preserve actual partial outcome. Never
remove existing quarantine entries or delete tests. Recommendations to apply real
skips, fix before release and re-enable after verified fix survive; source's “CI
should run green” is corrected to require actual follow-up run evidence.

## Evidence and completion

Record exact client/package/config, source file identities/commit/run context,
parser output and limitations, per-test denominator, matching test-source locations,
proposed manifest/report changes, permission decisions and actual artifacts. Distinguish
statistical observation, cause hypothesis, quarantine recommendation, installed skip
and verified CI outcome. Phase A review cannot establish those runtime outcomes.
