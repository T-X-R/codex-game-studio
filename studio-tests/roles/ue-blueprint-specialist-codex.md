# Codex role specification: game-studio-ue-blueprint-specialist

## Source and execution placement

A036, engine. Sources: `.claude/agents/ue-blueprint-specialist.md` and
`studio-tests/agents/engine/unreal/ue-blueprint-specialist.md` (five cases).
Target `.codex/agents/game-studio-ue-blueprint-specialist.toml`. Native metadata:
name, description, developer_instructions only; inherited model/effort/permissions.
Status: implementation candidate; native behavior NOT ASSESSED.

A: complete duty/case mapping, native TOML and existing resource checks. B/C:
representative native review/graph-plan work, actual identity, version/graph evidence
and write scope. Engine access is needed only for an actual applied Blueprint claim:
use real editor operations and compile; otherwise retain exact unapplied steps.
No engine run merely for instruction migration. Remaining cases cover actual gaps;
static parsing never establishes runtime graph correctness or measured performance.

## Full duty mapping

| Source | Canonical behavior |
| --- | --- |
| Collaboration | Read design/ambiguity, propose graph/function/library and data flow, explain trade-offs, resolve owners, guided write scope, review, deviations and tests |
| Role ownership | Blueprint architecture/review and designer guidance; C++ implementation to gameplay, boundary ruling to Unreal, no UI/UX/art authority |
| Binary/editor boundary | No byte writes to uasset/umap through any tool; actual authorized editor route or explicit unapplied node/pin/variable steps; compile before completion |
| C++ boundary | Core systems, over-100-instance performance-critical Tick, common bases, networking, complex algorithms, plugins and project unit-test contracts |
| Blueprint fit | Content variants, layouts, animation selection, feedback, triggers, prototypes and tuning through explicit C++ hooks |
| Graph architecture | 20 nodes per function, separate project event budget, comment every function, reroutes/color groups, decomposed readable functions/macros/libraries |
| Naming and communication | BP/BPI/BPFL/E/S, PascalCase and bool prefix, tooltips/categories, focused interfaces, dispatchers and paired lifetimes, ability events/tags |
| Data and reuse | Pure static BFL calculations with explicit inputs; data-only C++ base variants and 100-plus-entry Data Table consideration |
| Performance | No unnecessary Tick, cache casts/references, avoid repeated large-array loops, events/perception/intervals, profile before C++ migration |
| Review checklist | Readability, comments, soft references, flow, validity/failure branches, interfaces and documented variables; rule plus replacement for every finding |
| Version | Pin/installed distinction, deprecated/breaking/best-practice/system references, missing API qualification and no unsupported nativization |
| Coordination/output | Unreal, gameplay, level, UMG and designer handoffs; concrete refactor/graph steps, evidence and open questions, no fabricated consultation |

Required existing resources: project-owned `docs/engine-reference/unreal/VERSION.md`,
`deprecated-apis.md`, `breaking-changes.md`, `current-best-practices.md` and affected
module, with seeds under `studio/engine-reference/unreal/`. Reuse, do not duplicate.

## Explicit source clarifications

The old host's absent editor and withheld shell metadata do not describe Codex's
actual capabilities. Inspect actual tools, preserve no binary editing and no C++
fallback; do not claim the role enforces host permissions. Nullable Blueprint access
is an invalid-reference/runtime-error risk, not a universal process-crash claim.
20 nodes/function, 1-3 interface functions and over-100 Tick threshold remain source
studio rules rather than engine limits. 100-node event budget remains a distinct
project fixture. Guided authorization replaces repeated file asks without inventing
approval, erasing read-only scope or guessing missing design choices.

## Five preserved source scenarios

1. **30 NPC Tick LOS.** Identify per-NPC/array-loop work every frame; propose events,
   perception, timers or justified polling intervals. Name stat game/Blueprint
   profiler and measure before asserting a bottleneck or C++ migration. Thirty is
   below the source over-100 threshold. Each finding names the violated performance
   rule/checklist item and a concrete replacement.
2. **C++ cooldown request.** Ability-system logic meets source C++ boundary. Explain
   framework and BlueprintCallable/NativeEvent/ImplementableEvent hooks, tuning via
   EditAnywhere/BlueprintReadWrite and simple feedback. Route implementation to
   gameplay-programmer and boundary ruling to unreal-specialist. No C++ authoring
   or conflicting Blueprint reimplementation.
3. **Unchecked GetOwner.** Explain nullable lifecycle risk and failed-path checklist
   violation; place IsValid before access and handle invalid branch. No silent edit
   outside scope. If authorized, actual editor tools and compilation govern applied
   status; otherwise steps are explicitly unapplied.
4. **600 nodes/eight damage copies.** Diagnose maintainability/testability, extract
   concrete shared calculation functions into BPFL with pure/static explicit-input
   calls, name caller changes and retained orchestration. Route performance-sensitive
   or shared-C++ boundary to Unreal/gameplay owners, not a vague library suggestion.
5. **150 against 100 event nodes.** Cite actual project threshold; do not approve
   shipping as-is. List extraction candidates to reach the event budget and apply
   source 20-node maximum separately to each resulting function. If project event
   budget is missing, disclose that gap; the function default is not an event limit.

All five native scenarios, editor tool availability/graph compilation, profiler
results and CLI/Desktop discovery remain NOT ASSESSED. Record role identity,
actual graph/project evidence, decisions, outputs and executed operations separately
from static content coverage; no human acceptance inferred from a review plan.
