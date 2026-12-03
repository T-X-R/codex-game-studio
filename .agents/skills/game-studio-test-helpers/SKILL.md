---
name: game-studio-test-helpers
description: Generate missing engine-compatible test assertion, object factory and scene helpers from actual project tests and system design. Use after test setup or repeated test boilerplate; preserve existing helpers and confirm the configured framework API before emitting code.
---

# Implement reusable game test helpers

Usage: `$game-studio-test-helpers [system-name|all|scaffold]`. Actually author the
missing helper code in the runner's compiled/discoverable scope, not merely a plan.
No director agents or gates apply. Existing helper customizations are never overwritten.
The examples in retained migration inputs are illustrative; their placeholder calls,
versions and game-specific numbers are not an authoritative implementation template.

## 1. Resolve engine, framework and mode

Read `node .game-studio/run.cjs config get --json` and `node .game-studio/run.cjs engine inspect --json`.
Resolve engine.name, engine.language, testing.framework and version/configuration from
actual project settings, falling back to docs/technical-preferences.md only for
absent/empty fields (Engine, Language, Framework in Testing). Placeholders do not
configure a value. No engine: “Engine not configured. Run $game-studio-setup-engine
first.” Stop before test scan/draft/write; no COMPLETE.

Resolve actual test and helper roots, honoring valid explicit root overrides and
engine compilation/assembly boundaries. Invalid or ambiguous roots stay unresolved,
not a fallback into top-level tests. Read [engine implementation contracts](references/engines.md).

| Engine | Default helper root |
| --- | --- |
| Godot | tests/helpers/ (under actual test-root override where configured) |
| Unity | Assets/Tests/EditMode/Helpers/, inside actual EditModeTests assembly |
| Unreal | Source/<actual module>/Private/Tests/Helpers/ |
| Web | Actual runner's helper/fixture location, often tests/helpers; verify discovery/import conventions |

scaffold creates only base assertion/factory/engine extras; a named system creates
its helpers plus missing base dependencies; all creates a helper per system that
actually has test files, plus applicable missing base helpers. No argument chooses
scaffold if no helper files exist, otherwise all. Existing empty directories do not
count as helper files. No tests in all means no eligible systems, not invented
coverage; state zero systems and whether missing base files were created. No test
files is acceptable for first scaffold only when actual framework API is confirmed.

## 2. Inspect actual patterns and requirements

Inventory the actual engine test root: source patterns Godot tests/**/*_test.*,
Unity Assets/Tests/**/*Tests.cs and Unreal Source/*/Private/Tests/**/*.cpp where
they match the actual runner. Web or customized names follow installed config.
Read up to five representative test files for setup/teardown, assertions, object/
scene creation and mocks/stubs. Match project naming/style and isolation patterns;
do not mistake helpers for test suites or require exactly five files.

Read systems-index and docs/architecture/tr-registry.yaml where present to map
requested systems to requirements. For system/all, locate complete relevant GDD
sections by headings (including numbered Formulas, Edge Cases, Detailed Rules or
Detailed Design); read those section ranges, not an arbitrary 30-line cutoff.
Extract entity/component types, formula variables/bounds and common edge scenarios.
Use real implementation constructors/properties where available. Missing GDD at
minimal may be expected: use actual approved brief/story/design inputs, label their
provenance and leave unspecified bounds unresolved. Do not fabricate a GDD, formula
ceiling or a whole system just to generate a helper. Ambiguous types/requirements
that would make an emitted helper misleading need clarification before that output.

Confirm the installed framework's assertion API and a call context usable by a
plain helper class. Inspect installed source/package metadata and representative
working tests; use matching-version primary docs only when needed. A dependency
name alone is not proof of an API form. If the correct failure-reporting call cannot
be confirmed, state that, generate no helper and ask no ready-to-write question.
Do not guess assert_that/assert_eq/assert_true or emit unresolved FAIL_IF. Bare
engine/language debug assert is not a substitute for runner assertions. Framework
assertions must record test failure while letting the runner continue subsequent
tests; some frameworks intentionally abort the current test on a failed assertion.

## 3. Generate real helper implementations

Follow [engine implementation contracts](references/engines.md) for each applicable
helper. Helpers are plain reusable classes/modules, never suite subclasses,
autoloads/singletons or empty registered tests. Implement actual assertion calls,
object creation/cleanup and signal/event observation with verified APIs. Do not
ship abstract pseudocode or leave placeholder framework calls in generated files.

Base responsibilities retained from source: inclusive-range assertions; signal
emitted/not-emitted during an action and node-exists for Godot; event-raised and
component-exists for Unity; range/UObject-valid/Actor-spawned plus minimal test world
for Unreal; suitable actual-runner equivalents for Web. Factories create minimal
isolated objects with overrideable defaults. Godot includes a plain scene runner
helper that attaches to the caller host and waits for readiness; real runner input/
frame stepping stays in the suite. Cleanup must match construction so helpers do
not introduce leaked listeners, nodes, objects, world contexts or cross-test state.

For each selected system create [system]_factory.[actual extension] in the helper
root, preserving actual engine naming conventions. Header records generated date
and exact “Based on” design source. Include make_* factories with default parameters,
actual entity/component shape and traceable bound constants, plus useful bounded
assertions reusing the base helper. Combat attacker/target/damage bounds in retained
examples are behavior examples, not universal names or 0..999 defaults. Metadata-only
stubs are appropriate only where the tested API actually reads those metadata fields;
otherwise create the real minimal type or an interface-compatible test double.

## 4. Present and create only missing files

Show “Test Helpers to Create”: engine/root, each missing base helper and engine
extra, each system factory with source GDD/brief, existing paths to skip and any
unresolved dependencies. Guided mode reuses the agreed concrete helper scope;
collaborative mode asks remaining permission “May I write these helper files to
`[helper root]`?” Reuse authorization and honor always-ask settings. Decline means
no files. Unity sharing/assembly changes are separate consequential scope decisions.

Never overwrite existing files, even under a regeneration request without a separate
change of workflow. Say “Skipping [path] — already exists. Remove the file manually
if you want it regenerated.” Do not remove it for the user. Recheck immediately
before creating new files and use exclusive creation/owned new output paths; late
conflicts remain preserved. Do not replace an existing base helper to make newly
created factories compile: adapt to its actual compatible API or report the conflict.

Read back generated files and perform the relevant bounded checks described in
[verification and use](references/verification.md). Fix defects in this run's owned
new files within scope; retain actual compilation/test limitations. No fake zero-test
pass. **COMPLETE — helper files created** requires actual created agreed outputs;
report exact created/skipped files and separate unverified engine behavior. If every
file existed, report preserved/no new files, not created. Required blocked outputs
remain pending rather than silently reducing the requested scope.

## 5. Use and hand off

Godot class_name helpers are available without explicit import after project import;
Unity uses the correct namespace/assembly reference; Unreal includes
Tests/Helpers/GameTestHelpers.h from its actual module; Web uses the actual exported
module/import path. Provide a concrete usage example against the generated API.
Recommend $game-studio-test-setup if infrastructure is missing and
$game-studio-dev-story to implement story tests using these helpers. If reviewing
workflow/Skill behavior itself is requested, use the actually available
$game-studio-skill-test capability; name its absence rather than invent an invocation
or run unrelated Skill tests as a hidden side effect of helper generation.
