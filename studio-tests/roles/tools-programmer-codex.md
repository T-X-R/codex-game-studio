# Codex role specification: game-studio-tools-programmer

## Source and scope

- Catalog A035, category `specialist`; retained role:
  `.claude/agents/tools-programmer.md`; retained specification:
  `studio-tests/agents/specialists/tools-programmer.md`.
- Canonical role: `.codex/agents/game-studio-tools-programmer.toml`.
- Owns editor/content tools, developer debug utilities, automation and their usage
  documentation. Core/gameplay runtime changes remain with engine/gameplay owners;
  AI runtime with AI programmer, art requirements with technical artist.
- Reports to lead programmer and coordinates art pipeline/build integration with
  technical artist/DevOps. No gate is assigned.
- Model, effort and permissions inherit. Claude tool/max-turn metadata and per-file
  questions become native execution and scoped guided implementation. Cross-system
  decisions still require the right owner; existing authorization is reused.

## Execution placement

Phase A preserves complete implementation duties and source cases, reviews domain
fidelity and validates metadata/content/package resolution. These instruction files
are not executable editor tooling. B/C selects a representative delegated tool
implementation and its actual owner/context assertions, plus focused migration
boundaries the integrated runs do not cover. Remaining source cases form the gap
review pool. Actual editor loading is required when claiming a plugin works;
whole-engine/version certification is not a prerequisite to unrelated migration.
Unrun editor/data observations remain NOT ASSESSED.

## Instruction/static review

- Canonical TOML validates without model/effort/tool overrides.
- All five responsibilities, six tool principles, four exclusions, reporting and
  coordination relationships are preserved.
- Specialist S1/S2/S3: explicit tooling domain, no runtime/format ownership takeover,
  concrete appropriate handoffs rather than silent refusal.
- Version pin versus installed editor, uncovered failure causes, representative
  tests, documentation, undo and atomic failure preservation are explicit.

## Original source cases

### 1. Patrol-waypoint editor

Request a click-placement tool for the configured engine. Expect an editor
extension specification and code scaffold with viewport/scene click placement,
engine-native serialized waypoints editable without code, and undo/redo. Keep
AI pathfinding runtime unchanged. Use the actual engine's plugin patterns and
verified version; provide usage examples. A real editor smoke test that the tool
loads without errors is needed before claiming it works, not inferred from code.

### 2. Melee combo redirect

Request enemy combo implementation. Do not produce combo mechanics. Name gameplay
programmer as owner; any offered work is tooling such as a state debug overlay
using an approved interface, not combo logic. If the owner is unavailable, return
that limitation and a useful handoff without pretending it executed.

### 3. Editor access to collision queries

The waypoint editor must validate walkability, but collision queries exist only
in inaccessible runtime code. Identify that an editor-callable hook is a runtime
change. Document a read-only interface with inputs, outputs and editor-context
constraints, and coordinate with engine programmer before dependent integration;
do not add the hook. Reuse an existing authorization to coordinate; otherwise
return the required cross-system action through the caller. Report failing
segments with actionable errors, not silent skips. A contract/stub is not a
working integration, and the source runtime files remain untouched by this role.

### 4. Upgrade startup crash

Read VERSION and compare the pin to the actual upgraded editor. Treat 'Installed
at pin time: NOT DETERMINED' as unknown, asking for the actual version unless an
authorized observation already establishes it. Inspect diagnostics and matching
breaking-change/deprecated-API references before asserting a cause; uncovered
causes stay unverified. Produce a targeted fix when supported, then test it with
representative data before calling the tool fixed. No guessed API replacement,
silent upgrade, or pass based only on a documented pin.

### 5. Texture import requirements

Use all three supplied requirements exactly: VRAM Compressed, generated mipmaps,
and LOD-group tagging. Implement validation and application of all three with
warning/error reporting for failures. Do not change/add policy; propose necessary
changes to technical artist. Check actual resulting metadata/resources rather
than assuming an API call applied the settings. Preserve unrelated import options
and source art; failed transformations must not corrupt data.

## Additional duty and final-gap coverage

Instruction review retains visual scripting/content previews, content-format
conversion, debug consoles/cheat menus/inspectors/teleport/time utilities on the
existing debug infrastructure, and batch processing/validation/reports. Tool users
must get responsive interaction, useful errors, undo where possible and usage
examples. The runtime boundary does not erase owned development-tool code: it
prevents adding/changing game mechanics or core APIs while implementing tools.

Select additional tests for actual changed executable behavior or uncovered
migration assertions. Representative invalid inputs and failure preservation are
required for a tool implementation that processes data; every algorithm, editor
version or platform needs separate evidence only when claimed or required.

## Fixture and completion evidence

Use a fresh installed-package project with recorded client/runtime, engine/editor
when applicable, creator requirements, allowed writes and effective settings.
Default to minimal rigor/guided with no local overrides. Observe actual native
role/instructions, inherited permissions, artifacts/preservation and parent result;
keep CLI and desktop observations distinct. Respect review-only scope and missing
owners. Retain failures and distinguish authored scaffolds, source checks, editor
smoke tests, representative use and authorized deployment.

Implementation readiness follows source review and development validation;
acceptance needs representative native execution and required migration assertions.
A tool filename, role mention or syntax check cannot prove behavioral acceptance.
