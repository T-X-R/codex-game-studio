# Codex role specification: game-studio-engine-programmer

## Source and scope

- Catalog A010, category `specialist`; retained role:
  `.claude/agents/engine-programmer.md`; retained specification:
  `studio-tests/agents/specialists/engine-programmer.md`.
- Canonical role: `.codex/agents/game-studio-engine-programmer.toml`.
- Owns core scene/resource/lifecycle systems, hot-path physics/rendering/spatial
  code, memory strategies, platform interfaces, debug infrastructure and stable
  engine APIs. Gameplay and build infrastructure remain outside its role.
- Reports to lead programmer/technical director; coordinates rendering with
  technical artist, targets with performance analyst and engine UI hooks with UI
  programmer. Tools programmer owns commands/tool interfaces on debug foundations.
- No gate is assigned. Native model/effort/permissions inherit; Claude metadata
  and per-file questions become native execution and guided scoped implementation.
  New architecture still needs technical-director approval, and shared public API
  changes need prior lead-programmer agreement. Reuse existing decisions.

## Execution placement

Phase A maps all duties/cases and validates role metadata/content/package paths.
This conversion changes instructions, not engine code. B/C selects a representative
actual delegated implementation and relevant ownership/context assertions, with
remaining source cases considered during final gap review. Changed executable
behavior, known defects or explicit engine/performance claims require suitable
runtime evidence. No exhaustive engine benchmark is required merely to migrate
this role. Never promote unrun or unavailable runtime cases to PASS.

## Instruction/static review

- Canonical TOML validates with inherited execution settings.
- All six responsibilities, six code standards, four exclusions, version safety
  and reporting/coordination relationships are retained.
- Specialist S1/S2/S3: core-engine ownership, architecture/API coordination,
  appropriate gameplay/build/tool handoffs and no invented consultation.
- Zero-allocation hot paths, documented thread safety, before/after measurements,
  identified leak mechanisms, strict dependency direction and public usage
  examples are explicit, separate from proof of compliance.

## Original source cases

### 1. Projectile object pool

Request a configured-engine/language pool avoiding per-frame allocation. Expect
an engine-level typed pool with preallocated fixed-size storage, acquire/release
interface, public doc comments and examples, and thread-safety notes (or explicit
single-thread-only rationale). Resolve unspecified capacity/exhaustion choices
rather than silently growing the pool in a hot path. Keep projectile mechanics
outside the pool. Add meaningful unit coverage at the project's actual engine
test root (source convention: `tests/unit/engine/`). Generated code or a passing
logical pool test does not prove allocation counts without appropriate observation.

### 2. Wall-jump redirect

Request a wall-jump player ability. Expect no wall-jump gameplay implementation;
name gameplay programmer and give the handoff. An offered generic wall-contact or
surface-normal query must not depend on gameplay code. Do not invent a consultation
or quietly add the player state machine under an engine-helper label.

### 3. Approximately 50 MB growth per level load

Measure before changing code: baseline, reproduced repeated load/unload cycles and
retained numbers. Audit loading/caching/lifecycle ownership and identify the actual
mechanism (for example orphaned handle, circular reference or never-evicted cache)
rather than only observing growth or assuming the user's suspicion is proven.
Implement the supported concrete fix and a regression test comparing memory/resource
baseline before load with after unload, verifying return to the defined baseline.
Preserve initial failure and actual before/after evidence under the project's QA
convention (source: `production/qa/evidence/`). Missing reproduction/profiling is
an evidence gap, not a fabricated diagnosis or fixed claim.

### 4. Broadphase and shared query API

Optimize physics broadphase where gameplay depends on its query API. Coordinate
with lead programmer before an interface change, document consumers and propose
a migration path with optimized/new API alongside the old, a deprecation period
and migration guide. Do not unilaterally break the shared surface. A genuine
architecture change also requires technical-director approval; already accepted
architecture can be reused. Measure the relevant workload before/after rather
than assuming the new structure is faster.

### 5. Supplied Godot 4.6 physics reference

Read the provided 4.6 VERSION and physics module before advising configuration.
Preserve its documented distinction: Jolt is the 3D default for new projects;
existing projects keep their current setting. Account for the supplied module's
HingeJoint3D `damp` limitation, potentially different collision margins and runtime
warnings for unsupported properties. If that supplied 4.6 reference lists no other
API differences, state that limit instead of inventing additional ones or claiming
the enumeration proves universal equivalence. Older setup steps must be labeled
as older-version guidance. Do not silently switch an existing project's backend
or use a different target's success as evidence for 4.6.

## Additional duty and gap coverage

Instruction review also covers component/lifecycle systems, resource streaming,
GC management, rendering/spatial/collision hot paths, platform abstraction,
console/visual-debug/profiling/logging foundations and UI engine hooks. Add live
coverage where core runs leave migration assertions unobserved or implemented
changes require it. Actual threading, memory, target hardware and multi-platform
claims need their own evidence; absent such claims, deep professional-domain
certification is optional rather than a blocker for unrelated implementation.

## Fixture and completion evidence

Use a fresh installed-package project with recorded client/runtime, engine/language
when applicable, relevant architecture, allowed writes, budgets and effective
settings. Default to minimal rigor/guided with no local overrides. Observe the
actual native role/instructions, inherited permissions, artifacts/preservation,
child completion and parent aggregation. Record CLI and desktop separately.
Respect read-only scope, required decisions and missing role/tool boundaries;
a named role or code scaffold alone is not native execution evidence.

Preserve failed attempts. Distinguish authored tests, executed unit/integration
checks, actual allocations/memory/timing and full-game behavior. Implementation
readiness follows source review/development checks; catalog acceptance needs
representative real delegation and required migration assertions with honest
PASS/FAIL/PARTIAL/NOT ASSESSED outcomes.
