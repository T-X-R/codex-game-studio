---
name: game-studio-team-ui
description: Coordinate a game UI feature through context, UX specification and review, visual design, implementation, parallel review and polish, using the project's configured team size. Use for delivering a screen, flow or HUD through the full pipeline.
---

# Coordinate a game UI feature

With no feature argument, print usage and exit before reading project files or
spawning agents, with no question or verdict:
`$game-studio-team-ui [UI feature description] [--review full|lean|solo]`
Examples: `inventory screen`, `main menu`, `combat HUD`.

The coordinator owns phase decisions, integration and the conversational report;
all artifact/code writes belong to scoped native agents or actual authoring Skill
execution. Read [coordination and recovery](references/coordination.md) before
spawning. This pipeline has no director gates. Its phase decisions do not invoke
CD-, TD-, PR- or AD-PHASE-GATE at any review mode.

## Phase 0 — Policy and active set

Read `node .game-studio/run.cjs config get --json` for effective review mode,
automation, always-ask categories, team size, workflow, engine and specialists
with provenance. `--review full|lean|solo` overrides review mode for this run only;
it does not change team size, remove phases or disable the team reviewers.

| Team size | Actual native roles |
| --- | --- |
| individual | `game-studio-ui-programmer`, `game-studio-ux-designer` |
| small | Core roles plus `game-studio-accessibility-specialist`, `game-studio-art-director` |
| studio | Small roles plus the configured engine UI specialist; Phase 4 also has adversarial instructions |

Before the first spawn, announce `Active set (team.size: ...): ...` and
`Not spawned this run: ... — routed through ...`, naming every pipeline role not
in the resolved set. Distinguish size-excluded roles from active-but-unavailable
roles. Do not silently raise size, pretend a generic role is the configured
specialist, or claim excluded specialists reviewed anything. At individual,
route visual/engine feasibility through the UI programmer and UX/accessibility
questions through the UX designer. They apply supplied requirements within their
ownership; new visual style or accessibility criteria still need the actual owner.

Resolve engine UI role from effective `specialists.ui`, with project-owned
`docs/technical-preferences.md` Engine Specialists / UI Specialist as the supported
fallback when configuration permits it. Explicit YAML null is UNSET, not a role
name and not permission to revive a stale preference. Normalize a retained role
name to its actual `game-studio-` counterpart only if installed/available. Missing
required active roles are dependencies; follow the recovery protocol.

Present full phase analysis before concise choices. Collaborative automation
requires approval at each transition. Guided advances within authorized scope
unless BLOCKED or a consequential choice/always-ask category is unresolved.
Autonomous records actual phase outcomes and bounded assumptions in the run's
report; it never invents risk acceptance. A phase decision remains a phase decision
in every mode; no nonexistent host question/logging helper is assumed.

## Phase 1a — Context

Before design, read each relevant range once and report all five input groups as
present or ABSENT (or unreadable with its actual error):

1. `design/gdd/game-concept.md`, or `design/game-brief.md` at minimal rigor.
   Extract audience and platform context; the brief's Who it's for supplies the
   audience, not an invented platform.
2. `design/player-journey.md`: player state and arrival context.
3. Every relevant system GDD UI Requirements section; list coverage gaps.
4. `design/ux/interaction-patterns.md`: actual reusable patterns.
5. `design/accessibility-requirements.md`: committed tier and feature targets.

Also inspect relevant existing UX/HUD documents and the art bible when needed.
Name absent concept/brief, journey and `design/ux/hud.md` in the designer brief;
these contextual absences alone do not block this pipeline. Do not fabricate their
contents. Unresolved player goals or design choices can still block dependent work.

Missing/uncommitted accessibility is explicit: carry
`Accessibility: NOT ASSESSED — no committed tier (design/accessibility-requirements.md absent)`
(or the actual uncommitted/unreadable reason) into review and final status. Ask the
UX designer to label its proposed design tier as assumed, not committed. Recommend
`$game-studio-ux-design accessibility`; an assumption cannot pass the later check.

If the pattern library is absent, state that no existing patterns can be reused
and resolve the real choice before dependent design: establish it through
`$game-studio-ux-design patterns` first, or proceed without it and assign the UI
programmer to treat every created pattern as new and document each at completion.
Reuse an already supplied choice; do not infer one in guided/autonomous mode. No
patterns may be claimed to exist merely from a feature name or GDD. Carry library
created/updated/absent status into the final report. The choice authorizes only the
agreed scope; review may still flag a missing library at standard/full workflow.

Brief the UX designer with player activity, need, constraints, chosen inputs,
patterns, known gaps and actual decisions. Do not dump unrelated documents.

## Phase 1b — UX authoring

Use the installed UX authoring workflow or delegate to the actual UX designer
with the appropriate complete template contract. Codex Skills are instructions,
not a fabricated nested-Skill tool. For delegated authoring the UX designer writes
the authorized spec; the coordinator does not impersonate a child or write it.

- Screen/flow: `design/ux/<feature-slug>.md`, using `studio/templates/ux-spec.md`.
- HUD: authoring target `hud`, output `design/ux/hud.md`, using
  `studio/templates/hud-design.md`; do not create `combat-hud.md` as a substitute.
- Patterns: `design/ux/interaction-patterns.md`, using
  `studio/templates/interaction-pattern-library.md`.
- Project accessibility authoring uses `studio/templates/accessibility-requirements.md`
  and the owner-committed root-level target path.

Resolve templates via the installed `resource path` command, for example
`node .game-studio/run.cjs resource path studio/templates/ux-spec.md --json`.
Read only the needed template/section guidance. If applying UX authoring Skill
instructions, follow their context/decision rules as well. Fill every required
section for the selected mode; preserve and revise an existing spec in place.
Confirm actual completion and the phase decision before review. The artifact slug
used below follows the actual spec (`hud` for HUD).

## Phase 1c — UX review decision

Read and execute the installed `$game-studio-ux-review` contract on the actual
saved spec. The coordinator can perform this read-only review of child-authored
work; no fake Skill invocation or director gate is needed. Missing review capability
is a dependency, not an automatic APPROVED result.

Do not begin visual design until **APPROVED**, except the explicit user choices:
- **NEEDS REVISION:** show specific concerns, offer UX-designer revision in the
  same spec and re-review, or conscious acceptance of those risks.
- **NOT ASSESSED:** show each unassessed dimension and missing input, offer producing
  that input before re-review, or conscious acceptance of the named uncertainty.
  Rerunning unchanged missing inputs is not a new assessment.
- **MAJOR REVISION NEEDED:** return to UX authoring for the fundamental rework.
  Do not silently treat it as the source's limited revision/unknown override.

Record any allowed override verbatim in substance: verdict, still-open concerns
or dimensions, and the user's choice to proceed. It changes permission to advance,
not the review result or the Phase 4 accessibility criterion.

## Phase 2 — Visual design

The active art director reviews the full saved spec: flows, wireframes, patterns
and accessibility, not wireframes alone. Apply art-bible colors, typography,
spacing and animation; verify specified contrast and non-color state cues.
Specify required icons, textures, fonts and decoration with dimensions/formats;
match existing implemented screens. Produce visual-design notes and asset manifest
at the assigned path. At individual, route through the core as announced, using
existing approved art direction; unsettled aesthetics return to the owner rather
than being chosen in code. Report the actual author and any missing specialist view.

## Phase 3 — Engine guidance, then implementation

Before implementation, the active configured engine UI specialist reviews UX and
visual design and writes framework choice/gotchas/widget or node structure notes:
UI Toolkit versus UGUI, Control versus CanvasLayer, UMG versus CommonUI are examples,
not unverified selections. Validate against the pinned engine and approved ADRs.
Pass those actual notes to the UI programmer before code work. At smaller sizes,
route this guidance through the core and disclose that no specialist was spawned.

If no engine is configured, skip specialist dispatch and record
`Engine validation: NOT ASSESSED — no engine configured (engine.name unset)`.
If the engine exists but UI specialist is unset/null, do not spawn null; name that
unassessed specialist check. If implementation itself lacks enough engine context,
stop that dependency rather than inventing an engine.

The UI programmer first returns its implementation file/change scope; reuse
existing concrete authorization or resolve the set before writes. It then:
- Implements the approved UX and visual contracts, using actual existing patterns.
  Flags near-fit deviations for UX review; records every new pattern in the
  authorized pattern library before implementation is called complete.
- Displays game state through data bindings and emits actions/events; UI never
  owns or directly modifies game state. No hardcoded player-facing strings: use
  the localization system.
- Supports keyboard/mouse and gamepad paths in the source pipeline contract, plus
  other explicitly configured inputs. If the actual project excludes one of these,
  resolve that scope conflict before implementation; do not silently add support,
  ignore required coverage or label an unsupported path as tested.
- Implements the committed accessibility features, or labels the explicit assumed
  design target and absent commitment. No uncommitted compliance claim.
- Executes authorized implementation/input tests and retains raw evidence in scoped
  paths. Engine invocation/output scope must match the UI programmer's contract.
  Missing engine/device/runner results stay NOT ASSESSED, never PASS.

## Phase 4 — Parallel independent review streams

At small/studio, launch all three reviewers before awaiting results; do not pass
one reviewer's conclusions as another's input. Each writes a distinct artifact:
- UX designer: compare implementation with flows/wireframes/interactions; verify
  keyboard-only/gamepad-only navigation and accessibility function against actual
  evidence. The UX role does not run prohibited engines/builds/tests; request needed
  runtime checks through the UI programmer and inspect their raw results.
- Art director: compare actual visuals with the art bible at minimum and maximum
  supported resolutions. Screenshots alone do not prove interaction behavior.
- Accessibility specialist: audit actual evidence against committed tier/features;
  violations are BLOCKING. Absent commitment remains Accessibility NOT ASSESSED,
  carrying the assumed tier explicitly, never a passed accessibility check.

At individual retain all three review streams, routed through the announced core
roles with distinct outputs and honest authorship, without claiming three specialist
spawns or independent specialist approval. At studio tell each reviewer explicitly:
"Your job is not to confirm this matches the spec — find where it fails it."
Only report the adversarial pass ran when those reviews actually ran.

Wait for all required streams, verify their artifacts, and present their combined
results before Phase 5's transition decision. If host limits prevent actual parallel
execution, disclose the constraint, preserve independent inputs and never claim
simultaneous execution. Missing reviews follow recovery, not a fabricated consensus.

## Phase 5 — Polish and delivery

Assign fixes to the proper active owners; preserve findings until actual correction
and verification. Re-review affected behavior after fixes. Verify skippable animation
and reduced-motion preferences; UI sounds through the audio event system, not direct
playback; all supported resolutions/aspect ratios; current pattern library including
all new entries; and HUD visual budget (element count, region allocations, opacity)
from `design/ux/hud.md`. A missing HUD budget is a named unassessed check, not a pass.

Report UX spec status/path, UX review verdict and overrides, visual design, engine
guidance, implementation, all review streams, accessibility, actual input support
and tests, pattern-library status, polish checks, outstanding issues and actual
adversarial coverage. Distinguish observed outcomes from plans and assumptions.

**COMPLETE** means the feature traversed authoring → review → visual design →
implementation → review → polish with its deliverables actually present. Explicit
source allowances for absent accessibility commitment or absent engine validation
require **COMPLETE — accessibility/engine validation NOT ASSESSED (reason)**,
naming each applicable gap. Other untested checks must also remain visible; required
unfinished implementation/review/polish cannot be relabeled COMPLETE. A skipped
required active agent leaves **BLOCKED**, even if independent work continued.

For BLOCKED, name the phase/dependency and always preserve a partial report.
Recommend installed destinations only: UX review if the spec is still unapproved,
code review before closing stories, and team polish if visual/audio work remains.
Small UI changes without a new full spec can use the quick-design workflow when
available. Do not claim these handoffs ran or close stories/stages automatically.
