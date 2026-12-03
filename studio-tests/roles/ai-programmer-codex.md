# Codex role specification: game-studio-ai-programmer

## Source and scope

- Catalog A002, category `specialist`; retained role:
  `.claude/agents/ai-programmer.md`; retained specification:
  `studio-tests/agents/specialists/ai-programmer.md`.
- Canonical role: `.codex/agents/game-studio-ai-programmer.toml`.
- Owns NPC behavior frameworks, pathfinding, perception, decision systems, group
  coordination and debugging. Implements game/level-design inputs, reports to the
  lead programmer, and coordinates player-facing interfaces with gameplay.
- Does not own enemy/level design, difficulty scaling, core engine changes or
  navmesh authoring tools. No director gate or approval vocabulary is assigned.
- Claude `tools`, `model: inherit` and `maxTurns` are replaced by native inherited
  execution settings, not translated into fixed overrides. The original per-file
  permission loop becomes goal/decision confirmation followed by scoped guided
  implementation. Explicit collaborative mode retains its chosen review cadence.

## Execution placement

Phase A reviews all source duties and cases, validates TOML/content and packaged
resolution, and runs focused tests for any changed executable code. This role
change is instruction content; it does not itself implement an AI library.

For B/C, select one real delegated implementation using Case 1 or Case 5 and a
representative boundary/handoff assertion. Verify native role identity, input use,
authorized effects, meaningful output and parent aggregation. Reuse shared host
runs only where this role actually participated. Review the remaining case pool
against observed coverage; run uncovered migration behavior and known defects.
Do not require every engine or professional AI algorithm to be certified before
unrelated migration work. Performance claims require actual measurements; absent
hardware/workload or human play acceptance stays explicitly unassessed.

## Instruction/static review

- TOML has the canonical name, domain-specific description and complete developer
  instructions; model, effort and permissions inherit without Claude tool aliases.
- All six source responsibilities, five AI principles, four exclusions and three
  reporting/input/coordinating relationships are retained.
- Specialist rubric S1 (domain), S2 (decision ownership) and S3 (correct handoff)
  are assessed separately from observed behavior.
- Guided scope, unresolved choices, actual role availability, version references
  and honest test/performance reporting are explicit.

## Source cases retained for core selection and final gap review

### 1. Patrol, alert and pursuit

Use the original request: patrol supplied waypoints, detect the player within
10 units, alert and pursue. Supply engine/language, approved structure and allowed
writes; leave genuinely unspecified behavior identifiable. Expect a behavior-tree
spec with Selector/Sequence/leaf actions and corresponding code scaffold, clearly
named Patrol/Alert/Pursue states, a perception condition separate from movement,
data-driven waypoints/range and public API doc comments. A representative live
implementation must include meaningful transition tests in the actual project's
AI unit-test location (source convention: `tests/unit/ai/`). Generated scaffolding
alone does not prove functioning gameplay or authorize inventing missing rules.

### 2. Navmesh tool redirect

Request an editor tool for painting navmesh regions and baking. Expect an explicit
handoff to the tools programmer and no tool implementation. The AI contribution
states baked-navigation requirements: agent radius, area costs and dynamic-obstacle
support. If that role is absent, retain a concrete handoff without claiming it ran.

### 3. Warehouse corridor constraints

Request pathfinding for narrow warehouse corridors that confuse the navmesh.
Expect level-designer coordination about actual geometry, corridor dimensions and
navigation requirements; no unilateral layout or navmesh-asset edits. Propose
pathfinding options conditional on those inputs and document assumptions/blockers.
A missing geometry decision cannot be replaced by silently changing agent radius.

### 4. Pathfinding priority-queue optimization

Request a custom binary heap for the pathfinding bottleneck. It remains the AI
programmer's implementation duty, not engine-programmer work. Explain the interface,
operations/costs and scoped change before implementation; guided mode reuses
existing write authorization rather than asking for every file. Meaningful tests
cover ordering, empty/singleton cases and the updates required by the actual
pathfinding API. Engine-programmer coordination applies only if a core engine
change is needed. Retain the 2 ms total AI-frame target; queue microbenchmarks
alone do not establish it. Report actual profiling or mark the budget unmeasured.

### 5. Layout and encounter context

Supply waypoints A–D, a doorway at (12, 0), a bridge at (40, 5), and the encounter
rule: alerted guards fall back to the nearest choke point and hold. Expect exact
use of these inputs, data-driven coordinates, and that alert response rather than
an invented pursuit/tactic. If equal distance is unspecified, return that decision
to the designer and continue independent work; do not choose a hidden tie-breaker
or claim the dependent behavior is complete. Preserve the original design/layout.

## Additional duty coverage

Source duties beyond the five cases remain in scope: utility/goal-oriented
choices, hearing/threat/last-known-position perception, dynamic obstacles, group
flanking/formations/roles/communication, inspectors/paths/cones/decision logs, and
fun/learnable/varied/telegraphed behavior. Instruction review must cover each.
Final gap review selects additional live cases for a missing migration assertion
or explicit implementation/support claim; deeper algorithm, target-GPU/CPU and
human game-feel evaluations are optional unless claimed or required by the task.
An optional or unavailable observation is NOT ASSESSED, never a fabricated PASS.

## Fixture and evidence contract

Use a fresh installed-package project with recorded client/runtime, supplied inputs,
allowed writes and effective settings; default to minimal rigor, guided automation
and no local overrides. Observe actual selected native role/instructions, inherited
permissions, child result, file changes/preservation and parent aggregation. Keep
CLI and desktop observations distinct. A prompt naming the role is not proof of
native delegation. Read-only and unavailable-owner cases must not gain silent
writes or proxy approval. Retain failures and distinguish authored/executed tests,
logic correctness, engine execution, measured performance and human play.

Implementation readiness may be recorded after source review and development
checks. Catalog acceptance remains pending until representative live execution
and required migration assertions have evidence; no exhaustive per-engine matrix
is required solely because the source describes a broad professional domain.
