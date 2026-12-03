# Engine implementation contracts

Read only the configured engine branch. Confirm actual engine/language/runner
versions and APIs from the installed project; source examples are not universal
runnable templates. Generate complete code using those verified APIs and project
style, without bare debug assertions, FAIL_IF markers or test-suite inheritance.
Read the relevant packaged historical reference as a concrete resource file (for
example, `resource path studio/engine-reference/godot/VERSION.md --json`) and
compare with the actual pinned installation. The engine-references
resource only copies historical snapshots during setup; it does not verify installed
versions or APIs. No resource proves an uninstalled engine/framework was verified.

## Godot / GDScript

Base files: game_assertions.gd, game_factory.gd, scene_runner_helper.gd under actual
test-root/helpers. Plain classes (source uses class_name GameAssertions, GameFactory,
SceneRunnerHelper extending RefCounted), static methods where the verified assertion
API allows it. Never extend GdUnitTestSuite merely to gain access to its assertions;
if the framework requires a suite/context, pass the actual caller explicitly or use
its documented plain-class API. No autoload/singleton.

GameAssertions responsibilities:
- assert_in_range(value, min_val, max_val, label="value"): inclusive comparison,
  useful actual/expected/label failure text via confirmed framework assertion.
- assert_signal_emitted(obj, signal_name, action) and assert_signal_not_emitted:
  observe the supplied action, with a shared mutable Dictionary flag (a captured
  local bool is not the caller's state). Handle the signal's actual arity: the
  source variadic func(...args) requires Godot 4.5+, so use it only when the project's
  pinned version supports it. On older versions select documented arity-compatible
  callbacks/adapters; never emit unsupported syntax or a one-argument callback for
  arbitrary signals. Keep the callable reference, connect, invoke action, disconnect
  this connection, then assert; do not leave observers accumulating across tests.
  Specify whether only synchronous emissions during action are covered; asynchronous
  signals require actual framework waiting/completion support and a bounded timeout,
  not an immediate false “not emitted” assertion.
- assert_node_exists(parent, path): actual parent.has_node check through framework,
  useful path failure message.

GameFactory provides a minimal make_player-style object with configurable health/
max-health or other actual project type. The retained Node metadata example only
works when the tested code consumes metadata. Match real classes/interfaces; no
fictional production properties/constants. Define caller cleanup ownership for each
new Node; tests release them even when assertions fail.

SceneRunnerHelper.load_scene_and_wait(host, scene_path) loads/instantiates the real
scene, adds it under the caller's Node host and awaits process_frame/readiness as
appropriate, then returns the instance. Record caller responsibility to remove/free
it. Use the suite's actual gdUnit4 scene_runner for input simulation/frame stepping;
this plain helper must not masquerade as a runner or register an empty suite.

System helper example contract: [system]_factory.gd, class_name [System]TestFactory,
RefCounted, static make_* with explicit defaults and actual type/metadata usage.
For Combat, make_attacker(attack,crit_chance), make_target(defense,health) and damage
bounds assertions only when those actual concepts are present; the retained 10/0/100
and 0..999 values cannot supply undocumented game facts. Trace constants to complete
Formulas sections. For Godot C#/Both, use the real .NET test framework/plain helper
APIs and naming, not GDScript output or assumed gdUnit4 C# assertions.

## Unity / C#

Default GameAssertions.cs and GameFactory.cs live inside
Assets/Tests/EditMode/Helpers under the existing EditModeTests assembly. Confirm
com.unity.test-framework package/API availability and actual asmdef game visibility.
Plain static classes with project namespace; no test fixture attributes on helpers.

GameAssertions implements inclusive AssertInRange via the verified NUnit assertion
API (the source illustrates Assert.That(value, Is.InRange(min,max), message)),
AssertEventRaised during an Action, and AssertHasComponent<T> on GameObject. The
source AssertEventRaised(ref bool wasCalled, Action action, eventName) relies on the
caller's event subscription: it does not subscribe automatically. Make that usage
explicit or accept suitable subscription/unsubscription callbacks; reset the local
observation, execute action, remove only owned event handlers and assert the actual
notification. Do not conflate an arbitrary caller-set flag with a raised event.
Use installed-version APIs; old Assert.IsTrue/IsNotNull examples are not proof for
an installed NUnit version. Failures belong to the test runner, not Debug.Assert.

GameFactory implements MakeGameObject(name="TestObject") returning a new minimal
GameObject and MakeScriptableObject<T>() using the actual ScriptableObject factory.
A method returning an empty GameObject does not claim it attached a component;
create a real required component only when the actual tested type requires it.
EditMode tests destroy created objects appropriately (source DestroyImmediate);
PlayMode has its own lifetime rules. Teardown must run after failure too.

When both PlayMode and EditMode need shared helpers, first settle the change to
Assets/Tests/Helpers/TestHelpers.asmdef and references from both test assemblies.
This changes existing assembly boundaries; generic helper-file permission does not
silently authorize it. Keep shared assembly free of Editor-only dependencies. Existing
asmdefs/helpers stay untouched under this missing-only generator; route needed edits
to separately approved work. No top-level tests/helpers C# output (not compiled by
Unity) or speculative game assembly creation. If test setup is missing, use the
actual game-studio-test-setup workflow rather than write inert helper files.

## Unreal / C++

Resolve actual compiled module and Editor target from project/target/module metadata;
project basename is not sufficient. Use Source/<Module>/Private/Tests/Helpers/
GameTestHelpers.h within the real test module. Include CoreMinimal.h,
Misc/AutomationTest.h and actual headers required by world/context calls. Guard test-
only definitions with the project's WITH_DEV_AUTOMATION_TESTS arrangement. Keep
normal game builds free of test-only dependencies and module changes out of scope.

Implement range, UObject-valid (IsValid) and Actor-spawned/non-null checks through the
actual automation test instance. Source macro names GAME_TEST_ASSERT_IN_RANGE,
GAME_TEST_ASSERT_VALID and GAME_TEST_ASSERT_SPAWNED may be retained when compatible,
but the source's TestName parameter is unused: use a real test reference/context or
a properly scoped instance call. Ensure value expressions are evaluated once and
use actual test names/messages; no accidental dependence on a caller's hidden `this`.
Plain functions/templates may be clearer than macros while preserving capabilities.

GameTestHelpers::CreateTestWorld provides an isolated minimal UWorld and world context
for the actual test environment. Verify GEngine/world APIs and required initialization
against the pinned installation. Supply explicit paired cleanup for the created
world AND GEngine world context, using verified ordering/API so repeated tests do
not leak contexts. Source DestroyWorld alone does not establish full context cleanup.
Do not start unrelated real levels, network sessions or register empty automation
cases. Where module/engine/test context cannot be established, report missing setup
instead of claiming a generated header compiles.

## Web / actual configured runner

The migrated toolkit supports Web; inspect its real package/lock/test configuration
and TypeScript/JavaScript module conventions. A compatible starter uses Vitest for
Node-only game rules and Playwright for browser behavior; an existing game may use
other runners. Implement small exported assertions/fixtures/factories using the
actual installed runner API, with the same inclusive-bound, event/observable-state
and lifecycle responsibilities where they apply to the game. Browser-dependent
fixtures belong in browser tests, not accidentally imported by Node-only tests.
No new framework install, package/lock rewrite, test discovery change or pretend
Godot class is implied. Helpers should not themselves match suite discovery names.
