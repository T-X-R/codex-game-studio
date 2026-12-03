# Codex scoped-rule specification

## Source and scope

Preserves all14 .claude/rules documents under studio/rules with an explicit index.
The retained paths select domains; native Codex does not promise automatic glob
injection. Source .claude remains immutable and is not in the runtime archive.
Implementation includes full domain requirements and original examples, not an
index pointing to unavailable Claude-only resources.

## Responsibility mapping

| Rule | Retained duties and scope |
| --- | --- |
| agent-memory | Private notes do not ship, no declined-write workaround; method over transient state, invalidation conditions, disclosure, fresh verification; native host authorization and protected checkpoints replace assumed auto-memory/write exemptions |
| ai-code | AI2ms budget/profile, external parameters, state visualization and logs, readable intentions, utility/trees, data-driven group tactics, untrusted network validation |
| data-files | Valid JSON, engine-specific filenames and Web config exception, documented schemas/numeric rationale, snake_case wire keys and Unity/Unreal DTO boundary, references/versioning/defaults; complete correct/incorrect examples |
| design-docs | Tier-specific8/full and5+numericFormula/standard, minimal brief; numeric semantics not category labels, DetailedDesign alias, variables/ranges/examples, explicit edge cases, bidirectional dependencies, safe tuning, testable AC, rationale and incremental persisted sections |
| engine-code | Zero-allocation hot paths, threading contract, before/after profiles, engine←gameplay dependency, public API docs/deprecation, deterministic cleanup, graceful degradation, pinned engine-reference consultation; all3 engine examples preserved |
| gameplay-code | External tuning, delta time, UI events, interfaces, explicit state transitions, isolated logic tests, design traceability, DI; all3 engine examples preserved |
| narrative | Lore consistency/canon, character voice, world rules, true mystery answers, logical factions, named localization placeholders and120char dialogue limit |
| network-code | Server authority, versioned messages, prediction/reconciliation/rollback, reconnect/host migration, rate-limited logs, replication policies, bandwidth and packet validation |
| prototype-code | Isolated dirs/header/no production imports, one-shot vs throwaway boundaries, tuning/seed/offline/provenance/brief/polish, authorized grow preserving source, engine-paper allowances/README/findings/rewrite/archive |
| scene-files | Editor-first, Godot format/id/unique_id/uid/tile cell constraints, UID move/import/load verification; Unity reachable-editor prohibition, intact GUID/fileID/meta and later editor verification |
| shader-code | Engine naming, parameters/grouping/math comments/authorship, platform budgets/precision/samples/branching/no-loop texture reads/two-pass blur, minimum hardware/fallback/pipeline, variant accounting/stripping |
| skill-authoring | Five obligations: unknown verdict precedence, no permissive absent default, visible skips, sourced facts reach verdict, derived covered sets with explicit exceptions; distinctive assertions and observed negative controls |
| test-standards | Engine-specific naming (incl Unreal unique classes/filter), AAA/isolation/cleanup/budgets/fixtures/determinism, bug regression seen fail then pass; all3 engine examples retained |
| ui-code | Display/command separation, localized strings, keyboard/mouse+gamepad, motion accessibility, audio events, nonblocking thread, scalable text/colorblind support, min/max resolutions |

## Instruction and focused content checks

Check exactly14rulefiles plus index; every original source scope maps to an index
entry and original descriptive patterns remain in rulefiles except explicitly
adapted Skill/agent/private-memory paths. Every local link resolves within the
package. Native command examples use existing surfaces. Source domain headings,
examples and constraints survive host adaptation. No dependency on source runtime
scripts or nonexistent memory APIs; no runtime claim that globs auto-inject.

Source approval cadence changes only where owner-approved guided execution applies;
consequential choices/always-ask/read-only constraints remain. Source game test
standards do not force final domain acceptance before independent implementation.
Rules do not silently override explicit settled project choices; real conflicts
remain an owner decision, not an unreported waiver.

## Representative behavior and relevant final gaps

- Installed managed AGENTS resolves index; a real game gameplay task reads the
  gameplay rule and uses actual resolved root, no automatic-path injection claim.
- A custom-root networked AI change composes AI/network; game data+tests likewise
  compose relevant rules. Vendor/generated and unrelated toolkit paths are excluded.
- Minimal GDD/brief work respects workflow, numeric Formulas test is semantic;
  guided approved section writes continue without repeated routine permission.
- One-shot vs engine/paper prototype allows only the correct exceptions; production
  cannot import prototypes. Package/grow uses existing native workflow.
- Scene sidecar task gets reference-integrity rules even though the source's
  descriptive frontmatter omitted uid/meta; no fabricated editor/import test pass.
- Skill authoring unknown input yields honest NOT ASSESSED and visible skip; a
  changed executable gate's focused negative control must actually fail.
- Authorized memory uses actual host permissions and invalidation/disclosure;
  no permission inferred for global memory from project instructions.

Phase A: full source mapping, resource/command/reference review; root owns loading
hook and integrated packaging. Phase B/C: representative actual Skill use through
installed instructions and relevant uncovered cases above. Separate read coverage,
static compliance, execution and human acceptance; source examples are not a claim
of testing all engines. Preserve failure/unknown evidence. Do not require exhaustive
14rule×engine×host testing before independent implementation continues.
