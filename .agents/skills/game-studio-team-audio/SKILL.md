---
name: game-studio-team-audio
description: Coordinate a game feature's audio direction, sound specifications, accessibility, engine integration and gameplay implementation through the configured audio team. Use for audio delivery across a feature or area.
---

# Coordinate audio delivery

With no feature argument, print usage and exit without project inference, questions
or delegation: `$game-studio-team-audio [feature or area] [--review full|lean|solo]`.
Examples: `combat`, `main menu`, `forest biome`, `boss encounter`.

## Phase 0 — Context, team and decisions

Read `node .game-studio/run.cjs config get --json` for effective review mode,
automation/always-ask categories, team size and engine/specialists with provenance.
`--review` overrides review mode for this run only. There are no CD-, TD-, PR- or
AD-PHASE-GATE director gates; changing review mode never removes the four steps.

| Team size | Active native roles (game-studio- prefix) |
| --- | --- |
| individual | sound-designer only |
| small | sound-designer, audio-director, technical-artist, gameplay-programmer |
| studio | Small set plus accessibility-specialist and primary engine specialist |

Before spawning, announce `Active set (team.size: ...): ...` and `Not spawned this
run: ... — routed through ...`, listing every excluded role. Route size-excluded
work through sound-designer as the core contact, with honest authorship. It can
apply supplied palette, requirements and integration contracts to specifications;
it cannot compose/direct music, invent a sonic palette, change middleware or write
engine code. Return missing owner decisions/implementation to the caller. Do not
silently enlarge the roster or claim excluded specialist review. Full implementation
remains required: if it cannot be delivered within the active roster and scope,
report that dependency, rather than calling documentation implemented.

Resolve primary specialist from effective engine/specialists: Godot →
`game-studio-godot-specialist`, Unity → `game-studio-unity-specialist`, Unreal →
`game-studio-unreal-specialist`, Web → `game-studio-lead-programmer`; use the supported
project-owned `docs/technical-preferences.md` Primary fallback only when configuration
permits it. Explicit null/unset is not a role name or permission to resurrect stale
preferences. Missing required active capability differs from a size-excluded role.

Read shared inputs once, by relevant headings/ranges:
- Feature GDDs under `design/gdd/`, existing sound design and `assets/audio/` lists.
- `design/audio/sound-bible.md`; if only legacy `design/gdd/sound-bible.md` exists,
  read it and recommend moving it because GDD checks count that folder as systems.
  Do not move it automatically. If neither exists, state: `No sound bible at
  design/audio/sound-bible.md; audio direction starts from the GDDs alone`.
  Carry that fact into Step 1's brief and the next action; absence alone is no block.

Present each phase's full relevant analysis before concise choices. Collaborative
mode requires transition review/approval; guided continues within settled scope
unless BLOCKED or a consequential/always-ask choice is missing. Autonomous records
actual outcomes and bounded assumptions in the run report, never invented acceptance.
Every transition remains a phase decision regardless of prompting mode.

## Delegation and write ownership

Use actual available native roles; invocation authorizes this scoped team workflow,
not arbitrary fan-out or host configuration changes. Brief each with relevant facts,
provenance, decisions and unresolved inputs rather than repeated whole-file reads.
An unread source needed only by that owner may be supplied by path. Give each child
exact output paths and allowed changes; say others share the project and their work
must be preserved, with no shared checkpoint edits, commits or publication.

Use the feature slug (lowercase, spaces to hyphens), inspecting existing artifacts
before updating so prior unrelated evidence is preserved:

| Step / owner | Working output |
| --- | --- |
| 1 audio-director or announced core routing | `production/audio/<feature>/direction.md` |
| 2 sound-designer | `production/audio/<feature>/sfx-spec.md` |
| 2 accessibility-specialist or announced core routing | `production/audio/<feature>/accessibility.md` |
| 3 technical-artist or announced core routing | `production/audio/<feature>/integration-plan.md` |
| 3 primary engine specialist or announced core routing | `production/audio/<feature>/engine-notes.md` |
| 4 gameplay-programmer | Actual authorized code, asset and engine test files |

A routed artifact names its actual author, not an excluded reviewer. End each
writable assignment: “Write the assigned output to [actual authorized path]. Return
only the written path(s), at most five decision/result bullets, and each
BLOCKED/CONCERNS item on its own line. Retain full analysis/evidence in the artifact.”
Read and verify returned artifacts before advancing. The coordinator compiles the
final audio design; it does not fabricate missing child outputs.

Guided authorization reuses the confirmed goal, decisions and concrete file scope.
Collaborative mode retains named artifact and implementation-set review when not
already authorized. Code/assets require the gameplay programmer's actual proposed
file set and settled scope; naming a report does not authorize engine changes.
Read-only work writes nothing. No nonexistent host question/log/task helper or
per-agent repeated write permission loop is assumed.

## Step 1 — Audio direction

Audio director defines sonic identity, emotional tone/palette, adaptive music
layers/stems/transitions, audio priorities/mix targets and combat/exploration/tension
rules. Include absent sound-bible context. Confirm the phase decision before Step 2.
A proposed palette is not a final audio asset or proof of a working adaptive system.

## Step 2 — Sound design and accessibility

Launch active sound designer and accessibility specialist independently before
waiting; if host limits prevent concurrency, disclose it and preserve independent
inputs. Supply existing/requested event inventory; reconcile the completed SFX event
list with accessibility requirements before the transition so newly drafted critical
events are not missed merely because reviews started in parallel.

- Sound designer: every event's SFX specification, ambient/UI/gameplay/music/dialogue
  categories, volume range/pitch variation/attenuation, event triggers, mixing groups
  and ducking rules.
- Accessibility: identify critical information such as damage, approaching enemies
  and objective completion; visual alternatives, caption text format/on-screen
  duration and which events need captions. Ensure no gameplay state relies on audio
  alone; review high-frequency alerts, sudden loud sounds and sensitivity options.
  Merge requirements into the event spec without overlapping child writes.

A critical event without a visual cue or subtitle is **BLOCKING**. Name the event
and gap before Step 3. Offer a visual/caption fix, supported haptic alternative or
stop; haptics alone do not prove coverage for players/devices without that modality.
Step 3 waits for correction or the user's explicit acceptance of the named residual
gap. Guided/autonomous cannot infer risk acceptance. Record accepted gaps as open
questions in the final report; acceptance does not turn the check into a pass.

## Step 3 — Technical plan and engine validation

Launch active technical artist and primary engine specialist independently before
waiting. Technical artist plans native/Wwise/FMOD integration, bus/routing structure,
platform memory budgets, streamed versus preloaded assets and audio-reactive visuals.
The engine specialist validates idiomatic middleware choices, audio node/component
patterns and pinned-version changes. Reconcile notes with the completed integration
plan before approval; do not claim a review of a plan the specialist never saw.
These roles provide guidance/plans; actual implementation remains Step 4.

If no engine is configured, skip only engine-specialist dispatch and report
`Engine validation: NOT ASSESSED — no engine configured (engine.name unset)`.
Technical planning and gameplay-programmer review still run; missing specialist
validation alone does not halt them. Use actual existing implementation evidence
if sufficient. If code work itself needs unresolved engine context, surface that
separate dependency rather than inventing an engine or claiming unwritten code done.

## Step 4 — Gameplay code integration

After Step 3's decision, gameplay programmer supplies its file set and then executes
within authorized scope: implement or review existing audio manager, wire gameplay
triggers, adaptive music when specified, occlusion/reverb zones, and meaningful unit
tests for event triggers. Resolve code and engine test roots through the runtime's
`node .game-studio/run.cjs config get engine_row --json`; unresolved/invalid roots
block writes, not silently fall back to src. Respect actual programmer/engine asset
boundaries, tool availability and output paths. Report tests as run/failed/unavailable;
a written test or integration plan alone does not demonstrate functioning audio.

## Final document, result and next work

The coordinator compiles verified outputs into `design/audio/audio-<feature>.md`.
List that final destination and actual implementation scope; reuse existing explicit
authorization or, in collaborative mode, obtain the named write decision before
saving. Create the directory when the authorized save requires it. No child is
re-spawned merely to compile a document the coordinator already has.

Report event count, estimated asset count, implementation tasks/status, engine and
accessibility findings, actual tests and open cross-team questions. **COMPLETE**
requires delivered document and finished pipeline. The source allowance for skipped
engine validation is **COMPLETE — engine validation NOT ASSESSED (reason)** when
all other required work really finished. A missing required owner output or unfinished
implementation is **BLOCKED — reason**, with partial deliverables retained.

Review direction with audio director before implementation; recommend the installed
story implementation workflow for future unimplemented scope and asset audit after
asset production. If no sound bible existed, recommend audio director drafting
`design/audio/sound-bible.md` from this run's direction and the full template resolved
by `node .game-studio/run.cjs resource path studio/templates/sound-bible.md --json`.
That follow-up is not an automatic additional write or audio-generation feature.

## Recovery

Load `studio/docs/error-recovery-protocol.md` through
`node .game-studio/run.cjs resource path studio/docs/error-recovery-protocol.md --json`
when coordinating. Verify exact artifact existence/content before phase completion;
resume a missing write once, then report BLOCKED. Surface actual errors immediately,
stop dependent work, offer skip-with-gap/narrow retry/stop, and always keep a partial
report. Skipping a required active role leaves BLOCKED. Missing GDD/story routes to
its authoring workflow; Proposed ADR cannot authorize dependent implementation;
large scope routes to story splitting; ADR/story conflicts require owner resolution.
Never fill a skipped specialist's output yourself or claim the shared protocol was
loaded if its resource is unavailable.
