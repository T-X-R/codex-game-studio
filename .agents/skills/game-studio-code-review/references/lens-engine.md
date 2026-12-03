# Lens: engine review by file type (Phase 7)

What the engine specialists checked, one block per file type. Use the blocks for
the file types under review and the configured specialists only: a specialist
that is `null`, empty or missing has no block here, and its files go to the
**Primary** block. For depth on one point, consult the actual installed native role’s relevant
instructions or pinned engine reference. Do not spawn that role; all lens blocks
are performed by this one Primary reviewer, with actual authorship stated.

Before any version-qualified claim, read `docs/engine-reference/<engine>/VERSION.md`
and grep `deprecated-apis.md` and `breaking-changes.md` there for the API. An API
the reference does not cover is marked unverified, never asserted from memory.

## Code files (`specialists.code`: `.gd`, `.cs`, `.cpp`, `.ts`/`.js`)

- **Frame-rate independence**: every movement, timer and rate in a per-frame
  callback is scaled by delta (`_process`/`_physics_process` delta, `Time.deltaTime`,
  `DeltaSeconds`, the frame's `dt`). A fixed step per rendered frame is suspect; a deliberate fixed-timestep
  simulation with an accumulator/physics tick is valid. Inspect its actual clock
  and units before reporting frame dependence.
- **Hot paths**: no allocation per frame (new arrays, dictionaries, strings,
  `new`, `instantiate()`, closures, LINQ, `get_node()`/`$Path`/`GetComponent`/`querySelector`
  lookups) inside update loops. Distinguish confirmed allocations from repeated
  lookups; lookup syntax alone does not prove allocation or a budget breach.
  Consider caching in `_ready`/`@onready`/`Awake`/constructor when lifetime permits.
- **Lifetime**: a node, actor or object that can be freed is checked before use
  (`is_instance_valid`, `IsValid`, null) when it is held past the frame it was
  fetched in: a stored reference to something freed elsewhere, a signal or
  callback that fires after `queue_free()`/`Destroy`.
- **Language idioms**: static typing (GDScript), no Godot 3 syntax (`yield`,
  string `connect`); Unity: no `Find` or `GetComponent` per frame, no boxing in
  hot paths; Unreal: `UPROPERTY` on every `UObject*` the GC must see; Web: no unnecessary
  DOM work in the hot game loop; distinguish actual measured cost from a static risk.
- **Signals and events**: connected once, disconnected when the listener goes
  first; no synchronous call chains disguised as signals.

## Shader files (`specialists.shader`: `.gdshader`, `.hlsl`, `.shader`, `.usf`, shader graphs)

- Renderer and shader type fit the project (`shader_type`, render mode,
  Forward+/Mobile/Compatibility, URP/HDRP).
- Per-pixel cost: texture samples, branches on per-pixel values, loops with a
  variable count, `discard` on opaque surfaces, overdraw on transparent ones.
- Precision and range: division by a value that can reach zero, `pow` of a
  negative base, normalising a zero vector, unclamped values fed to colour.
- Uniforms have hints and sane defaults; time-based effects use the engine's
  `TIME` (or equivalent) when appropriate; inspect required simulation/pause/
  replay synchronization before rejecting a deliberate CPU-driven uniform.

## UI files (`specialists.ui`: screens, widgets, HUD, menus)

- The UI reads game state through signals or a view model; it does not own authoritative game state or mutate it behind domain boundaries.
  Sending a validated gameplay command through the interface is not itself a violation.
- Text comes from the string table, never hardcoded; room for longer
  translations.
- Input focus and navigation work without a mouse; pause and modal states
  restore what they changed.
- No per-frame rebuilds of labels or lists; update on change.

## Primary (engine architecture: scenes, node trees, lifecycle)

- Scene and node structure: ownership clear, no reaching up the tree
  (`get_parent().get_parent()`), no absolute paths to other scenes' nodes.
- Lifecycle hooks used for what they are for (`_ready` vs `_enter_tree`,
  `Awake` vs `Start`, `BeginPlay`); nothing relies on sibling order.
- Autoloads, singletons and managers hold no game state another system writes.
- Files the editor writes (`.tscn`, `.tres`, `.uid`, `.meta`, `.uasset`) are
  consistent with the scripts that use them.

## Limits

Each finding names file and line and quotes the code or gives the input that
triggers it. A spot that only looks wrong (a deliberate pattern, a guarded case)
is checked by enumerating its inputs before it is called a defect.

These are inspection questions, not proof every listed pattern is always a defect.
Keep all code/shader/UI/Primary checks, but establish the actual input, lifecycle,
thread, renderer/version and project rule for each claim. Do not invent measured
performance or current API deprecation. If pinned references do not support a
version claim, mark it unverified and identify the missing authoritative evidence.
No tests, engine runs, code edits, nested delegation or approval-record writes.
