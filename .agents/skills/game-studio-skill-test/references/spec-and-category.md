# Specification assertions and category metrics

## Spec mode

Resolve the target and its `codex_spec` through the catalog. Report a missing
catalog path, missing adapted spec field, or missing spec file distinctly; suggest
audit for coverage gaps. The historical `spec` remains a source mapping, not an
automatic replacement. With a user-supplied adapted spec, identify that explicit
scope rather than pretending it was catalogued.

Read target, every reference, adapted spec, its retained-case mappings and actual
required instruction context completely. Preserve literal-value assertions as
exact comparisons: a near match FAILS, not PARTIAL. Do not compare obsolete host
model aliases to inherited Codex models as though equivalent; report a missing
adaptation. Missing required context is NOT ASSESSED, not presumed loaded.

Evaluate each **Static Assertion**, every **Test Case**, and the spec's own
**Protocol Compliance** list. No section can disappear because another mode
checks something similar. A case with no Fixture uses Input as its fixture;
without Assertions, each Expected behavior bullet is an assertion. Missing
fixture definitions and inherently runtime-only assertions are NOT ASSESSED in
this instruction review, never inferred to PASS.

For gate cases, read the actual invoked gate's Prompt/Verdicts and required
inputs as instruction context, without spawning a director. For role redirects,
a context rule covering domain/escalation plus the role naming the correct owner
can satisfy the case; cite both. Do not require redundant wording. It fails if
the role claims the work itself or available instructions identify no owner.

Assertion results:
- **PASS**: written instructions clearly satisfy it given the defined fixture.
- **PARTIAL**: they address it ambiguously or incompletely.
- **FAIL**: they contradict it or omit a required behavior that can be assessed.
- **NOT ASSESSED**: missing inputs/files/fixture or runtime evidence make the
  assertion unevaluable. Silence in a readable instruction is not automatically
  missing evidence; it may be FAIL/PARTIAL.

Case verdict is the worst assertion; overall verdict is the worst across static
assertions, cases and protocol, ordered **FAIL, PARTIAL, NOT ASSESSED, PASS**.
For Skills, add these protocol checks only when the spec does not already cover
them: authorized writes/read-only boundaries; findings before an outstanding
approval decision; useful next action; no unrequested artifact creation. Apply
the role spec's own protocol list to roles. Use the actual Codex authorization
policy, not a literal phrase test.

Output `Skill Spec Test` or `Agent Spec Test`, target/date/spec/context paths;
Static Assertions first; each case's fixture summary, assertion results and
reasons with citations; Case Verdict; Protocol Compliance; Overall Verdict and
counts. Label this **instruction review**, with observed behavior NOT ASSESSED
unless cited live evidence actually covers it. Save/record only through
[the record procedure](targets-and-records.md).

## Category mode

Look up `category` on the actual Skill/role catalog row. No category means
NOT ASSESSED with the missing assignment; do not assign it during review.
Use the project's `studio-tests/quality-rubric.md` when present. If absent, resolve
the bundled Codex rubric with:

```sh
node .game-studio/run.cjs resource path studio/testing/quality-rubric.md --json
```

Read the returned file and report its provenance. Find the exact category section,
including its Skill versus role grouping; no matching section is NOT ASSESSED,
never another category's metrics. Read the whole target/context and each metric
from that section, not a remembered/hardcoded list. Utility evaluates U1 canonical
content validity and U2 gate-mode behavior when applicable; do not launch gates.
U1 needs actual applicable native validation results; if the required maintainer
catalog validation is unavailable, disclose its missing scope rather than claiming
the installed-project check validated the catalog.

Report instruction results **PASS, FAIL, WARN, NOT ASSESSED** for each metric,
with exact gap/citation or unavailable input. A genuinely inapplicable metric has
a reason and is excluded from scoring, not an invented PASS. Keep the rubric's
separate **observed behavior** dimension; it does not contribute to a written
instruction score. No live execution occurs merely to replace NOT ASSESSED.

Category verdict: any FAIL → **FAIL**; otherwise any WARN → **WARNINGS**;
otherwise any unavailable required metric → **NOT ASSESSED**; otherwise **PASS**.
Report target/category, each metric, counts, verdict and concrete Fix or next
action. No applicable metrics means NOT ASSESSED, not a vacuous PASS.

For `category all`, enumerate the actual Skills and roles as well as catalog
rows, reporting separate tables. Evaluate every assigned category; list each
uncatalogued, uncategorized, unreadable or missing expected target as NOT ASSESSED.
State denominators and aggregate counts; never silently exclude a gap.
Offer or perform only authorized record updates using the shared procedure.
