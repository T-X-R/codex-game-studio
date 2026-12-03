# Cause classification and engine actions

| Likely cause | Evidence to inspect | Fix direction |
| --- | --- | --- |
| Timing / async | Failure after signals/timers, correlation with system load | Explicit await/synchronization; avoid arbitrary delays |
| Order dependency | Fails after another test, passes alone | Setup/teardown and test isolation |
| Random seed | RNG involvement, intermittent output without other pattern | Explicit seed; avoid unseeded randf() in tests |
| Resource leak | Failures later in the run | Teardown cleanup, Godot orphan nodes, Unity disposal |
| External state | Prior files/scenes/globals influence results | Isolated filesystem/state or appropriate in-memory mocks |
| Floating point | Exact float equality such as == 0.5 | Epsilon comparison, engine-appropriate is_equal_approx / Assert.AreApproximately |
| Scene/prefab load race | Access before scene readiness | Await readiness; source Godot example awaits get_tree().process_frame after instantiation |

Investigate underlying production behavior too: a consistent logic failure is not
made safe by calling the test flaky. Fix examples are suggestions until implemented
and verified in a separately authorized task.

For confirmed High flakiness, recommend temporary quarantine + root-cause fix. Name
only the actual project's mechanism, checking installed version/configuration:
- Godot gdUnit4 GDScript: source baseline 6.2.2 accepts function parameters
  `func test_x(_do_skip := true, _skip_reason := "flaky: [cause]")`.
  Verify do_skip/skip_reason (optional leading underscore) in installed
  addons/gdUnit4/src/core/GdUnitTestSuiteScanner.gd. This historical baseline is
  not a claim about an uninspected installed version.
- Godot gdUnit4 C#: source documentation did not establish C# skip attributes.
  Mark NOT SOURCEABLE from retained evidence; record quarantine recommendation and
  ask the project owner for their actual test exclusion mechanism. Inspect installed
  runner/authoritative matching-version documentation before asserting one.
- Unity NUnit: `[Ignore("flaky: [cause]")]`, with reason required by the source's
  NUnit 3 baseline. Check the installed runner/API version before proposing a patch.
- Unreal: source references establish automation result logging but no skip flag.
  Record recommendation and ask how the project's CI excludes a test; do not invent
  an automation switch.
- Other configured runners (including Web): use their actual installed-version
  exclusion mechanism and evidence; do not substitute a Godot annotation.

Moderate: investigate/fix directly, without quarantine. Low/below-low: monitor for
rare real faults. Below three runs: suspected, collect more data, no skip. Registry
mode maps recorded timing and scene-readiness reasons to the same concrete remedies,
preserving all entries and editing no tests. Re-enabling requires fixing the root
cause and actual follow-up verification; a recommendation alone does neither.
