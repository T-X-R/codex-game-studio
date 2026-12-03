---
name: game-studio-team-combat
description: Deliver a game combat feature through design, architecture, parallel gameplay/AI/VFX work, audio specifications, integration and QA using the configured combat team.
---

# Deliver a combat feature

With no combat feature argument, print usage then stop immediately without files,
questions, agents or verdict: `$game-studio-team-combat [combat feature description]
[--review full|lean|solo]`. Examples: `melee parry system`, `ranged weapon spread`.

## Phase 0 — Policy, context and active team

Read `node .game-studio/run.cjs config get --json` for effective review mode,
automation/always-ask categories, team size, workflow, engine/specialists and sources.
`--review` changes this run's review mode only. No CD-, TD-, PR- or AD-PHASE-GATE
is invoked at any mode. Transition decisions remain phases regardless of automation.

| Team size | Actual native roles (game-studio- prefix) |
| --- | --- |
| individual | gameplay-programmer; ai-programmer only if the feature flags AI work |
| small | game-designer, gameplay-programmer, conditional ai-programmer, technical-artist, sound-designer, primary engine specialist, qa-tester |
| studio | Small set plus permitted engine sub-specialists for actual review needs and adversarial QA |

Before first spawn announce active and not-spawned roles, including conditional AI
and engine state. Route excluded perspectives through gameplay programmer with an
informational note. Core routing applies supplied design/visual/audio/test contracts
within that role's domain; it does not authorize designing new mechanics, authoring
VFX, sound production or claiming independent QA. Missing owner decisions or required
implementation remain explicit dependencies, not silently dropped phases. Distinguish
size-excluded from active-but-unavailable roles; never silently widen the roster.

Primary specialist derives from effective engine: Godot, Unity and Unreal map to
`game-studio-godot-specialist`, `game-studio-unity-specialist` and
`game-studio-unreal-specialist`; Web maps to `game-studio-lead-programmer`. Use supported
`docs/technical-preferences.md` Primary fallback only when effective configuration
permits; explicit null/unset is not a role name or authority to resurrect stale data.
At studio, authorize the primary specialist to request/delegate only actual available
sub-specialists allowed by its native role, with scoped independent review paths;
no legacy tool list grants permissions. Below studio it answers alone. A missing
required specialist task is reported, not fabricated as completed review.

Read relevant concept/brief, existing feature GDD, system/ADR contracts and current
code once, in relevant ranges. Share distilled facts/decisions with provenance,
not repetitive full-document reads. Missing inputs and conflicting requirements are
explicit; no silently invented formulas, state transitions or accepted ADRs.

Collaborative mode presents full relevant analysis then concise transition choices.
Guided advances within confirmed decisions/write scope unless BLOCKED or an actual
consequential/always-ask decision is unresolved. Autonomous records actual outcomes
and bounded assumptions, never fictitious approval or a nonexistent decision logger.

## Assignment and write protocol

The coordinator writes only the final feature GDD. Every other artifact, source,
asset, integration edit and QA file is assigned to its actual owner. Use native
roles and actual host delegation, naming allowed changes and exact paths; tell each
child others share the project, preserve their work, and prohibit unassigned shared
checkpoint/config edits, commits or publication.

Choose the feature slug once from the actual requested feature/existing identifier,
reuse it throughout; for the parry/riposte fixture use `parry-riposte`. Never create
a second GDD just because wording differs from its existing name.

| Phase / owner | Assigned destination |
| --- | --- |
| 1 game-designer or announced core routing | `production/combat/<feature>-gdd-draft.md` |
| 1 coordinator final | `design/gdd/<feature>.md` |
| 2 gameplay-programmer | `docs/architecture/<feature>-sketch.md` |
| 2 AI contribution when relevant | Distinct `production/combat/<feature>-ai-architecture.md`, integrated into the sketch by gameplay owner |
| 2 primary engine specialist | `docs/architecture/<feature>-engine-notes.md` |
| 3 gameplay/AI/technical-art implementers, 4 integration owners | Actual resolved code/asset/test files in approved set |
| 3 sound-designer | `production/combat/<feature>-audio-events.md` |
| 5 qa-tester | `production/qa/test-cases/<feature>-cases.md`, actual bugs under `production/qa/bugs/BUG-NNNN.md` |

Architecture sketch/engine notes are records, not accepted ADRs or automatic gate
inputs. Inspect existing files before updating; avoid clobbering old evidence or
parallel shared-file writes. QA allocates real unused bug IDs under its role rules.
Phase 6 is a conversational report, not an additional coordinator-written file.

End writable assignments with the concrete return contract: “Write the assigned
output to [actual path(s)]. Return only written path(s), at most five decision/result
bullets and each BLOCKED/CONCERNS item on its own line; retain full analysis and
evidence in the artifact.” Verify exact files/content/revision, not the reply alone.
For code/assets, first collect each implementer's file list with one-line changes,
including existing files and later integration edits. Settle that combined scope
once before edits; reuse actual prior authorization. A phase approval alone does not
implicitly authorize unspecified files. Collaborative mode retains the named write
set review when not already approved; guided avoids repeated ordinary-file asks.
Read-only tasks write nothing. No old bounded-exception/host question API is assumed.

## Phase 1 — Design

Game designer creates or updates the feature GDD draft from the complete resource
resolved by `node .game-studio/run.cjs resource path studio/templates/game-design-document.md --json`.
Retain existing agreed sections and actual source rules, rather than regenerate them.
Use Summary/quick reference plus workflow-appropriate core sections:
- Full: Overview, Player Fantasy, Detailed Design, Formulas with variables,
  Edge Cases, Dependencies, Tuning Knobs with safe ranges, Acceptance Criteria.
- Standard: Overview, Detailed Design, Edge Cases, Dependencies, Acceptance Criteria;
  Formulas whenever numeric rules exist, as combat almost always does. Respect
  actual document overrides and retain applicable template presentation fields.
- Minimal: game brief is the authoritative design record, GDD voluntary; say so.
  Draft the five standard core sections if this workflow's optional GDD is wanted,
  keeping numeric rules explicit in Detailed Design. Do not make full GDD/ADR a
  prerequisite for minimal game work. Summary stays explicit in a drafted GDD.

Include applicable Visual/Audio Requirements and Game Feel from the template for
combat, actual UI/cross-system contracts and open questions, proportional to selected
workflow. Optional omissions are not defects. Design specifies gameplay, not a
premature engine architecture. Present draft at the phase decision; coordinator
writes `design/gdd/<feature>.md` only within settled authorization (named question
in collaborative mode when needed). At minimal, a user declining optional GDD does
not lose the actual brief/approved behavior as the implementation contract.

## Phase 2 — Architecture and engine review

Gameplay programmer, with AI programmer when AI is involved, reviews the saved
GDD/brief and proposes classes, interfaces, data flow, existing-system integration
and file list. Separate AI contribution prevents concurrent edits to one sketch.
Then send the completed architecture's relevant content to the primary specialist:
idiomatic nodes/components/classes, engine-native alternatives and changed/deprecated
APIs for the pinned and actual installed version. Incorporate notes into the sketch
through its owner before Phase 3; do not append an unseen review after approval.

If no engine is configured, skip specialist dispatch and expected engine-note file,
report `Engine validation: NOT ASSESSED — no engine configured (engine.name unset)`.
Architecture decision still occurs without a false engine-validation claim; actual
implementation missing necessary engine/root context is a separate blocker.

Present architecture and review with Proceed / Revise / Stop options. Collaborative
mode starts implementation only after Proceed. In guided/autonomous this is an
ordinary transition within authorized scope, not a new release approval, unless
BLOCKED or consequential decisions remain. A Proposed governing ADR cannot be
silently accepted by the sketch; respect actual minimal-workflow absence separately.

## Phase 3 — Parallel implementation

After architecture decision, launch active gameplay, conditional AI, technical art
and sound streams before waiting; collect implementation file scope before any code/
asset edits. Give independent owners approved interfaces as inputs, not another
concurrent implementer's unfinished result. If host capacity limits concurrency,
disclose it and preserve dependencies without claiming simultaneous execution.

- Gameplay programmer implements core combat mechanic with meaningful logic tests.
- AI programmer implements required NPC/enemy reactions.
- Technical artist creates actual VFX/shader feedback within assigned scope.
- Sound designer specifies audio events/mixing at the named path; it does not produce
  audio files or change engine/middleware configuration.

Use `node .game-studio/run.cjs config get engine_row --json` for real code/asset
root states/exclusions and actual engine test conventions. Invalid/unresolved roots
block dependent writes. Version-sensitive APIs and binary asset/editor operations
follow owner contracts; no implicit engine install or byte edits to binary packages.
Wait for every required stream and verify outputs before Phase 4; a quick first
result does not authorize integration without the other owners' work.

## Phase 4 — Integration

Assign integration edits to actual gameplay/AI/technical-art owners in the settled
file set; coordinator does not write code. Wire mechanics, AI, VFX and audio events
through approved contracts, expose all tuning data/knobs, and verify compatibility
with existing combat systems. A sound event specification alone is not functioning
audio; use actual assets/events or name missing content. Resolve interface conflicts
with owners before changing contracts. Present observed integration and remaining
evidence before the Phase 5 transition decision.

## Phase 5 — Validation

QA tester derives test cases from acceptance criteria, tests all documented edge
cases, verifies performance impact against actual committed budgets and files actual
bugs. Use authorized runnable test/engine paths and inspect raw results; generated
cases, screenshots or unit-only checks do not prove all integration/feel/performance.
Missing engine/hardware/budget/evidence is NOT ASSESSED, not PASS. At studio explicitly
instruct QA: “Your job is not to confirm this works — find how it breaks.” Report
that adversarial pass as executed only if it actually ran. Below studio do not add it.

## Phase 6 — Sign-off, recovery and next work

Collect design status, per-owner implementation, tests/measurements, unfinished
issues and their owners. COMPLETE means designed, implemented and validated.
Skipped engine-specialist validation alone uses **COMPLETE — engine validation
NOT ASSESSED (reason)** when everything else required actually finished.
**NEEDS WORK** means all phases ran but validation left failures/open bugs.
**BLOCKED** means required phase could not complete or required active owner was
skipped; unperformed required validation cannot become COMPLETE. Keep partial outputs.

Read recovery through
`node .game-studio/run.cjs resource path studio/docs/error-recovery-protocol.md --json`.
Verify artifacts, resume an unmet write once, then BLOCKED if still missing. Surface
actual role errors immediately; offer skip-with-gap, narrowed retry or stop. Do not
invent a skipped expert's result. Missing GDD/story routes to authoring, large scope
to story splitting, Proposed ADR to actual architecture decision, conflicts to owners.
A skip may permit independent progress but never clears the final BLOCKED state.

Recommend installed code review before story closure, balance check for formulas/
tuning and `$game-studio-team-polish` for needed VFX/audio/performance work. Check
availability before claiming a handoff Skill can run; no automatic story closure,
formal gate acceptance, commit or release follows this report.
