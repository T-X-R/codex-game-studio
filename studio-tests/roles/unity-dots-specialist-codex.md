# Codex role specification: game-studio-unity-dots-specialist

## Source and execution placement

A042, engine. Sources: `.claude/agents/unity-dots-specialist.md` and
`studio-tests/agents/engine/unity/unity-dots-specialist.md` (five cases).
Target `.codex/agents/game-studio-unity-dots-specialist.toml`; only supported native
name/description/developer_instructions, inherited model/effort/permissions.
Status: implementation candidate; native behavior NOT ASSESSED.

A: full duty/case review, TOML and existing resource validation. B/C: representative
actual role work (ECS guidance or owned implementation), identity, version evidence,
decisions and write scope. If ECS conversion is actually implemented, its source
World/EntityManager EditMode test and actual package/editor execution are required
for that implementation claim. No Unity run merely for this instruction migration.
Remaining cases are selected for uncovered migration behavior; no fabricated engine,
Burst, race-safety or budget acceptance from static checks.

## Full duty mapping

| Source | Canonical behavior |
| --- | --- |
| Collaboration protocol | Design/ambiguity/architecture read, structure and trade-offs, actual owner decisions, guided scoped writes, collaborative review, read-only preservation, deviations/failures and next steps |
| Six core responsibilities | ECS architecture, correct systems/dependencies, Jobs/Burst, archetypes/chunks, hybrid rendering and thread-safe access |
| Component types | Small data-only unmanaged gameplay components, IComponentData, sparse shared components, variable buffers, enableable toggles, no god components |
| Organization | Access-pattern hot/cold split, tags/filtering, shared read-only BlobAssetReference lifetime |
| Systems | Gameplay state in components, managed SystemBase versus unmanaged ISystem, Burst, update groups/order, one concern and explicit producer/input contract |
| Performance budget | Cite actual request/project ceiling, flag excess risk, Entities Profiler timings/per-archetype memory; no invented speedups |
| Queries | Precise EntityQuery/SystemAPI, All/None/Any filters, RefRO/RefRW, cached queries and intentional disabled-entity inclusion |
| Jobs | IJobEntity/IJobChunk/IJob choice, correct read/write dependencies, ReadOnly, lifecycle scheduling and justified synchronization |
| Burst | BurstCompile, no managed access, NativeArray/List/HashMap, FixedString, Mathematics, Inspector/vectorization and conditional branch reduction |
| Memory/structural changes | Owned disposal after dependents, lifetime-selected allocators/capacity, ECB and correct playback/producer dependencies, batch changes |
| Hybrid | Actual baking/subscenes, supported companion/Entities Graphics, unmanaged handoff once, LocalTransform/LocalToWorld, no managed object in Burst or per-entity boundary access |
| Anti-patterns | Component logic, unnecessary managed systems, structural sync points, immediate completion, managed Burst data, cache-hostile layouts, leaks and non-bulk lookups |
| Version | Pin/installed/package distinction and actual matching references before API code; unsupported claims explicit |
| Coordination | Unity architecture, gameplay ownership, profiling, low-level engine optimization and Entities Graphics shader handoffs through caller |
| Delivery | Components/systems/jobs/Bakers, lifecycle and dependency explanation, actual source/version/output/evidence, meaningful EditMode coverage |

Required existing references: project-owned Unity VERSION, deprecated-apis,
breaking-changes, current-best-practices and plugins/dots-entities, with canonical
seed counterparts under `studio/engine-reference/unity/`. No duplicate resources.
Missing exact package API remains an evidence gap, not a role-authored substitute.

## Explicit source clarifications

The source's component purity/stateless-system statements remain the studio's
Burst-oriented gameplay design rule, not a false assertion that Unity has no other
component/system kinds. Tags do not incur per-instance payload fields but are not
claimed globally free; shared values/chunk occupancy are assessed rather than
calling every value a new archetype. The per-entity lookup warning retains bulk
query preference without an invented universal O(n) cost. TempJob/Persistent choices
follow actual supported lifetime; immediate Complete is avoided where needless,
never at the expense of a required synchronization/dependency. Baking and companion
APIs remain version-verified. All original responsibilities remain.

No MonoBehaviour implementation fallback overrides a DOTS ADR or this role's domain.
Missing owner/delegation is returned through the caller; leaf role does not auto-spawn.
Mandatory repeated write asks become guided scope reuse while retaining real missing
choices, collaborative review and read-only limits. No new engine/gate authority.

## Five preserved source scenarios

1. **Movement conversion.** From approved design and version evidence, produce
   PlayerMovementData with requested velocity/speed/input data, ISystem with
   SystemAPI.Query or IJobEntity, verified Baker authoring and RefRW<LocalTransform>
   rather than Translation. Burst code stays unmanaged. Movement reads an explicit
   separately owned input component; ask before changing/creating input-system work.
   Include authorized Assets/Tests/EditMode World/EntityManager coverage for actual
   implementation, without claiming the test ran until the editor executes it.
2. **MonoBehaviour push-back.** Acknowledge simplicity and compare it with actual
   ADR/requirements, not generic ECS superiority. Do not implement a conflicting
   MonoBehaviour version. If no commitment exists, route decision to Unity specialist
   and unresolved technical conflict to technical director; game code to gameplay owner.
3. **Managed Burst data.** Flag List<EnemyData> as incompatible within the Burst job
   before accepting/writing that job. Implement appropriate NativeArray/List/HashMap
   replacement with read/write/dependency contract, capacity, lifetime allocator and
   disposal. No claim of correct compilation based on names alone.
4. **Hybrid camera access.** Never store managed Transform/controller in the Burst
   component or reach into MonoBehaviour from the job. Transfer Mathematics values
   through one approved producer/component boundary, not per entity. Coordinate the
   producer change with its owner, preserve actual data contract.
5. **10,000 enemies/2ms.** Cite supplied 60fps and 2ms CPU budget, hot/cold component
   layout, tag/enableable filtering and shared-value fragmentation risks. Flag any
   evident budget concern; name system timing/per-archetype measurement, never assert
   a frame time from entity count alone.

Source case identities and original authorization intent remain; guided behavior is
an explicit adaptation. Record actual native role, input/ADR, decisions, files and
executed commands/evidence. All five native scenarios, installed Editor/Burst/Jobs
checks, CPU profiling and CLI/Desktop discovery are currently NOT ASSESSED.
