---
name: game-studio-team-polish
description: Coordinate measured performance optimization, visual and audio polish, and edge, soak, stress and regression checks for an existing game feature, then report evidence-based readiness and remaining owner work.
---

# Polish and harden an existing feature

With no feature/area argument, print usage and exit without guessing from files,
questions or agents: `$game-studio-team-polish [feature or area] [--review full|lean|solo]`.
Examples: `combat`, `main menu`, `inventory system`, `level-1`.

## Phase 0 — Policy, team and scope

Read `node .game-studio/run.cjs config get --json` for review mode, automation/
always-ask categories, team size, workflow, actual performance settings and provenance.
`--review` overrides review mode for this run only. No CD-, TD-, PR- or AD-PHASE-GATE
runs at any review mode; phase transitions are ordinary workflow decisions.

| Team size | Actual native roles (game-studio- prefix) |
| --- | --- |
| individual | performance-analyst and technical-artist |
| small | Core plus sound-designer, qa-tester and engine-programmer; tools-programmer when Phase 1 traces a cause to an authoring tool |
| studio | Small set plus adversarial instructions to Phase 5 QA; no extra engine specialist |

Engine programmer is eligible at small/studio but spawned only for actual engine-
level causes found in Phase 1. Tools programmer is similarly conditional. Announce
active/eligible roles and excluded/conditional roles before the first spawn; update
actual conditional dispatch after assessment. At individual, name sound designer,
QA and programmers as not spawned, routed as questions through the core; their
phases are not secretly executed or passed by performance/technical art owners.

The analyst measures/recommends and never edits game code, shaders or assets. The
technical artist implements rendering/VFX within its role. No programmer is active
at individual: programmer optimization items are handed off, never reassigned to
analyst or disguised as technical art. At any size, a gameplay-owned script hotspot
still belongs to gameplay programmer, which this roster does not add. Preserve the
entire optimization list and identify work not implemented in this run.

Gather actual feature, design/architecture/art/audio standards, target hardware/build,
profile/test evidence and budgets. Share relevant facts/decisions inline with source
provenance, not repeated whole-document dumps. If the feature is missing or not yet
functional, expose prerequisite work rather than invent before/after measurements.

Collaborative mode reviews each phase transition after full analysis and concise
choices. Guided continues authorized implementation after goal/key choices/file scope
are settled, stopping unresolved consequential/always-ask choices or dependencies.
Autonomous records real outcomes/assumptions, not invented user decisions. Every
phase decision exists even when no new prompt is needed.

## Delegation and write protocol

All files are written by scoped native agents, not the coordinator. Use actual
available roles, tell each others share the project and preserve their changes;
no unassigned checkpoint/config edits, commits or release. Resolve actual code/asset
roots using `node .game-studio/run.cjs config get engine_row --json`; invalid or
unresolved roots block dependent writes. Engine/binary-asset operations follow each
owner's actual tool/version contract, not assumed access or direct binary editing.

Assign exact date-stamped paths, with a stable area slug and preservation of existing
unrelated evidence:

| Role | Run record |
| --- | --- |
| performance-analyst | `production/polish/<area>-report-<date>.md` |
| technical-artist | `production/polish/<area>-render-notes-<date>.md` |
| engine-programmer | `production/polish/<area>-engine-fixes-<date>.md` |
| tools-programmer | `production/polish/<area>-tool-fixes-<date>.md` |
| sound-designer | `production/polish/<area>-audio-notes-<date>.md` |
| qa-tester | `production/polish/<area>-verification-<date>.md` |

Each assignment ends: “Write the assigned output to [actual path(s)]. Return only
written path(s), at most five decision/result bullets and each BLOCKED/CONCERNS item
on its own line. Retain full analysis, raw evidence references and measurements in
the artifact.” Verify saved content/revision; a fluent response or stale file is not
completion. Reports are point-in-time records, not automatically consumed gate inputs;
this workflow introduces no automatic reader for production/polish. Do not claim no
project-specific reader exists without checking if that distinction matters.

Before any Phase 2–4 code/shader/VFX/asset changes, collect each implementer's proposed
files and one-line changes. Settle one combined Phase 2–4 write scope, reusing prior
explicit authorization or one collaborative set decision; never ask once per phase
or infer implementation authorization from a report path. Independent owners get
disjoint files; overlapping changes must be sequenced. Read-only work writes nothing.
Guided mode does not repeat ordinary-file approval. The coordinator reports in
conversation and never writes missing child evidence itself.

## Phase 1 — Actual assessment

Delegate first to performance analyst. Load and apply the installed
`$game-studio-perf-profile` workflow for this area, with actual profile inputs and
budget semantics. A Skill is an instruction workflow, not a fabricated nested-tool
call. If the required profiling Skill is unavailable, name that implementation/
runtime dependency; do not claim its run or silently replace its full contract.
The analyst may preserve independently available measurements, but that does not
complete the missing required workflow.

Profile CPU/GPU/frame time, memory/leaks and relevant bottlenecks against target
hardware and actual build/workload; benchmark only with evidence. Use committed
configuration budgets first, relevant design budgets for gaps, never a template
16.67ms placeholder. Preserve metric units and scope, overlapping CPU/GPU/nested
samples and the profiling workflow's enforcement setting; do not alter budgets.

The report includes the prioritized optimization list: change, evidence/cause,
expected gain against budget, cost/trade-offs and actual owner for every item:
rendering-side to technical artist, engine systems/hot paths to engine programmer,
authoring-tool causes to tools programmer, otherwise the responsible system programmer.
Expected gains are estimates until measured. Assessment and its phase decision must
complete before Phases 2–4; do not optimize an unverified source-level guess.

## Phases 2–4 — Scoped changes in parallel

After assessment/decision, launch all active independent owner streams before waiting.
Each returns its proposed file set before edits; after combined scope is settled,
resume independent implementation. Do not wait for Phase 2 completion before starting
visual/audio work. If host capacity prevents concurrency, disclose it; if files or
contracts overlap, sequence that dependency rather than racing shared writes.

**Phase 2 — Optimization:**
- Engine programmer only for measured engine-level root causes: rendering pipeline,
  resource loading, allocator pressure or core hot paths. Implement owned items,
  preserve gameplay behavior, and provide comparable before/after profiler evidence.
  A new architecture/public API change still needs its existing actual owner decision.
- Tools programmer only for traced content-authoring/editor-tool causes: implement
  pipeline/tool stability/automation fixes and show relevant before/after evidence.
- Rendering-side draw calls, overdraw, particles, shaders and LOD join technical
  artist's Phase 3 brief instead of a duplicate owner editing the same material.

If an item's owner is not active, do not implement it. Retain the exact item/owner
under `Optimisation list handed to game-studio-dev-story:
production/polish/<area>-report-<date>.md`, checking the destination's availability.
An unavailable story Skill is a pending handoff, not completed implementation. Any
metric still over budget remains a known problem even if the fix was handed off.

**Phase 3 — Visual polish:** Technical artist reviews art-bible quality/consistency,
implements particle/shader optimization, appropriate screen shake/camera/visual
feedback and graceful lower-setting degradation. Preserve committed accessibility/
reduced-motion behavior and actual visual decisions; do not add contradictory effects
merely because polish was requested. Return actual changed effects and measurements.

**Phase 4 — Audio polish:** Sound designer reviews event completeness/missing action
feedback, relative mix levels, ambient layering and spatial-position requirements.
Deliver concrete audio polish list/mixing and ambience notes within its documented
specification role, using actual supplied playback evidence where available. It does
not produce audio files, edit middleware or run the audio engine. If this scope needs
actual audio changes/playback checks, identify the real implementing/testing owner
and missing evidence; do not claim ambient layers were added or positioning verified
from proposed notes. Work outside the announced roster remains an explicit handoff.

Collect and verify all phase outputs before the Phase 5 decision; do not skip known
failures because independent visual/audio work completed. Separate actual changes,
unchanged-but-reviewed content, proposed work and missing evidence.

## Phase 5 — Hardening

QA tester checks the actual integrated changes, naming every Phase 2–4 change:
- Edge cases: boundaries, rapid input and unusual sequences.
- Soak: authorized extended runs and degradation observations, with actual duration.
- Stress: maximum entities and worst-case workloads against defined limits.
- Regression: existing functionality including each engine/tool/render/audio change.
- Minimum-spec hardware when available; missing actual hardware coverage is explicit.

Use real scoped test/engine tools and raw evidence; do not call plans, test scaffolds,
zero/skipped tests or missing devices a pass. At studio tell QA: “Your job is not to
confirm this holds — find how it breaks.” State the adversarial pass ran only with
actual review evidence; do not add an engine specialist. At individual hardening is
not run, even if the core discussed its tests.

Surface regressions immediately, with broken behavior and supported causal change;
present full findings and proposed resolutions at the Phase 5 → 6 decision. Do not
report an unexecuted in-session fix as verified. Preserve the bug, evidence and owner.

## Phase 6 — Readiness and next work

Collect all records and compare comparable before/after measurements with actual
budgets. List every remaining issue, S1–S4 severity or actual pending severity ruling,
quantified gap where measured, responsible owner and recommendation. Respect QA's
severity authority; do not turn a suspected S1 into an invented confirmed rating.
Name each absent budget, phase or evidence source alongside known problems.

Readiness precedence, first match:
1. **NEEDS MORE WORK:** known unresolved regression or metric over budget. Example:
   12ms reduced to 9ms against 6ms still means 3ms over, not release-ready. Budget
   enforcement mode affects profiling/CI policy, not permission to call a known
   comparison gap within budget in this source readiness assessment.
2. **NOT ASSESSED:** no known problem, but any required comparison/check did not run.
   Name unset performance.target_framerate, performance.frame_budget_ms,
   performance.draw_call_limit and performance.memory_ceiling_mb where applicable;
   none has an assumed default. Size-excluded audio/QA, skipped/blocked phases and
   handed-off unimplemented scope also remain unassessed. Individual is never ready.
3. **READY FOR RELEASE:** every required phase/check really ran, all relevant measured
   metrics have committed budgets and no unresolved problems. This is this team's
   readiness assessment, not formal release approval or authority to ship.

Keep phase process status separate: a missing required owner is still BLOCKED under
shared recovery; final readiness uses the three source values above, never COMPLETE
or fabricated success. A known problem outranks missing evidence, so an unrun check
cannot hide a failed metric or regression.

Summary: before/after metrics, actual visual/audio changes versus proposals, tests,
optimization handoff list, remaining issues and readiness. Production/polish records
are not automatic gate inputs; pass their actual paths in any later formal review.
- READY: recommend installed `$game-studio-release-checklist`.
- NEEDS MORE WORK: standard/full schedules issues through the installed sprint-plan
  update workflow; minimal instead adds them to the brief's build order, with no
  invented sprint. Re-run this polish workflow after actual fixes.
- NOT ASSESSED: supply missing budgets through project settings/owner decisions or
  run missing phases with appropriate team size/capability, then re-run. No release
  checklist handoff as if ready.
- Handed-off optimization items: actual story implementation, then remeasure here.
- Formal `$game-studio-gate-check` is required before the release handoff; this Skill
  does not invoke/approve it automatically or change project stage.

## Recovery

Read the shared resource via
`node .game-studio/run.cjs resource path studio/docs/error-recovery-protocol.md --json`.
Verify actual artifacts before completion, resume a missing write once, then mark
BLOCKED if still missing. Surface role errors, stop dependent work and offer narrowed
retry/skip-with-gap/stop; retain a partial conversational report and actual artifacts.
No replacing a skipped specialist with fabricated coordinator output. Missing input
routes to its actual producer, Proposed governing ADR blocks dependent implementation,
large scope to splitting, and ADR/story conflict to an owner decision. Skipping does
not clear the phase block; preserve readiness uncertainty/known problems as above.
