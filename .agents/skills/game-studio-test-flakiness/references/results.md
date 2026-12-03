# Result formats and observation semantics

JUnit/gdUnit4: testcase identity is classname.name, or name without classname.
A nested failure or error is FAIL; otherwise skipped is SKIP; otherwise PASS.
NUnit/Unity: test-case fullname (fallback name); Passed/Failed alone count, while
Inconclusive/Skipped and unknown outcomes are excluded from pass/fail counts.
Unknown outcomes require a diagnostic. Parse actual XML elements, not matching
strings inside comments/CDATA; support multiline/single- or double-quoted tags and
decode XML entities in identifiers. Malformed/truncated XML cannot certify PASS.

Unreal: `Test Completed. Result={Success}` / `{Fail}`, identifier Path={...}, else
Name={...}. Other statuses are unrecognized/skipped; unnamed outcomes are counted
as missing identity and excluded from test-level claims.
Plain text: Godot whole-word PASSED/FAILED or Unity Test passed/Test failed adjacent
to the identifier. Remove ANSI color codes, leading ISO timestamps, timing tokens
such as 12ms/(0.5s), and surrounding formatting punctuation from the identifier.
Multiple status markers/summary lines must not become a single named result.
When format ambiguity changes identity or count, preserve that limitation and inspect
runner output; do not fill missing data with a guess.

Native `flakiness stats` accepts positional FILE... in caller order; --format is
auto (per-file detection), junit, nunit, unreal or text; --runs adds per-file counts;
--all includes tests with no fail/skip. Default locations and extensions:
test-results/, reports/, Saved/Logs/, recursively *.xml/*.log/*.txt, sorted by path.
Auto precedence is NUnit, JUnit, Unreal, then text, based on genuine parsed content.
Use `--project` for an explicit project root. Native output is observations, not
permission to quarantine or proof that files represent independent unchanged-code runs.

Retain files read vs files with recognized results, distinct tests, clean histories,
mixed histories, tier counts, persistent all-fail tests, skip-only tests, missing IDs,
unknown outcomes, data limitations, and optional per-file RUN records. Per-test rows
carry ID, counted runs=P+F, P/F/S counts, failure percentage, ordered P/F/S pattern,
mixed-outcome flag and matched threshold/rule. Sort by exact failure ratio descending,
then identifier; no-count rows last. Display percentages truncated to one decimal
(1/3 = 33.3), classify on exact ratios. Below-three is per test, not total files.
Source helper counts result occurrences; the workflow must first establish distinct
run identity, avoid artifact/retry duplication and segregate revisions/configurations.
Skipped outcomes never inflate the denominator. Without logs/results, return an
explicit missing/no-result condition rather than a successful clean assessment.

History examples: PFF = High if three independent unchanged-code runs; PF = suspected;
FFF = persistent failure; SSS = no counted result. Unknown commit context leaves
any mixed pattern unconfirmed. A diagnosis from six files containing the same copied
run is not six-run evidence. Confidence and measured test behavior must remain separate
from a root-cause hypothesis and from actual engine skip implementation.
