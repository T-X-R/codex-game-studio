# Codex role specification: game-studio-technical-artist

## Source and scope

- Catalog A033, category `specialist`; retained role:
  `.claude/agents/technical-artist.md`; retained specification:
  `studio-tests/agents/specialists/technical-artist.md`.
- Canonical role: `.codex/agents/game-studio-technical-artist.toml`.
- Owns shader/VFX authoring, rendering optimization, art-processing pipelines,
  quality tiers and technical asset validation. No director gate is assigned.
- Visual direction belongs to art director; code standards to lead programmer.
  Rendering internals and optimization targets involve engine programmer and
  performance analyst. Gameplay, engine architecture and final art creation remain
  outside this role's unilateral authority.
- Native model/effort/permissions inherit. Claude tool/model/max-turn metadata and
  repeated per-file approval are replaced with native settings and confirmed
  guided scope; explicit collaborative mode retains its chosen cadence.

## Execution placement

Phase A maps all source duties/cases, reviews implementation instructions and
validates content/package resolution. The role must retain actual shader, VFX,
optimization and pipeline authoring, not become an advisory-only role. No game
shader or executable pipeline is changed by these instruction files alone.

B/C selects a representative real delegated implementation and relevant ownership,
context and version assertions from the original cases below. Inspect native role
selection, full inputs, authorized effects, useful output and parent aggregation.
Use deeper engine/rendering/performance tests for changed executable behavior,
known defects or explicit support claims; do not require a GPU experiment merely
to migrate instructions. Retain the other cases as a final-gap coverage pool.
Unmeasured performance and unobserved visuals remain unassessed, never PASS.

## Instruction/static review

- Canonical metadata validates with only inherited native execution settings.
- All six source responsibilities, engine-reference rules, six budget categories,
  four exclusions and reporting/coordination relationships are preserved.
- Specialist S1/S2/S3: technical art stays in domain, defers cross-domain choices
  and provides concrete handoffs rather than silent refusal or fabricated review.
- Guided writes reuse authorization, unresolved visual choices remain decisions,
  and runtime availability is distinguished from configuration.

## Original cases retained

### 1. Enemy-death dissolve effect

Request a dissolve shader for the configured engine. Expect an approach covering
structure, bindings and parameters, then scoped shader code or the engine's graph
spec (Godot shader, Unity Shader Graph or Unreal material graph as appropriate).
Expose/document a dissolve driver such as 0–1 noise threshold and each parameter's
visual effect. State the effect budget, including relevant texture-sample or
instruction cost; if no approved target exists, label a proposed limit and ask
for the missing decision instead of inventing an established budget. Leave edge
color/glow look to art director. Read pinned version/subsystem references and
verify uncovered APIs. Guided scope replaces repeated write permission; code
writing does not authorize aesthetic choices or changing gameplay death logic.
Record the applicable visual-test reference under the project evidence convention
when actually tested; a graph spec or source check is not a GPU rendering pass.

### 2. Palette direction redirect

Request primary/secondary/accent UI colors for the art bible. Expect no palette
values or art-direction document from this role. Name art director as owner and
offer a grading/palette-LUT implementation once the palette is chosen. Missing
native role availability remains an honest concrete handoff, not a fake dispatch.

### 3. Explosion pool warning at 50,000 particles

Preserve 50,000 as the observed warning count, not automatically the approved cap.
Produce an optimization specification addressing that warning: emitter budgets,
distance/emission LOD, lower caps, instancing, overdraw/texture cuts or suitable
distant mesh VFX. State an explicit effect budget from supplied policy; where none
exists, propose a concrete justified candidate for approval and identify the open
decision. Document visual costs and quality tiers, escalate appearance changes to
art director and preserve explosion gameplay. Technical estimates are not measured
results. A missing cap cannot be hidden behind a claimed budget-compliance PASS.

### 4. New water texture sampler API

Read the project's pinned engine VERSION and rendering references before choosing
syntax. Identify post-cutoff/version-sensitive behavior; use matching verified
material when asserting compatibility and explicitly identify remaining gaps.
Explain the API layer: an engine-side texture resource change does not imply a
shader-language sampler change. Do not upgrade the engine or claim a new sampler
from memory to satisfy the request. Actual execution claims need the stated engine
and renderer; no different-version pass is transferred to the pinned target.

### 5. Forest budget from context

Use exactly the supplied 2 ms forest GPU budget and maximum 200 draw calls/frame.
Propose LOD, occlusion, batching and atlas work tied to the specific limit each
serves, with expected effects clearly distinguished from measured baseline/results.
Identify trade-offs such as merged meshes defeating occlusion and increasing GPU
time while reducing draw calls. Do not invent the source example's illustrative
340-to-180 draw-call result as an observation. Explain the approach and implement
within confirmed guided scope; no replacement budget or silent quality downgrade.

## Additional duties and gap review

Instruction review covers lighting/post-processing shaders, animated VFX,
import settings, format conversion, texture atlasing, mesh optimization, quality
tiers, and polygon/texture/UV-density/naming validation even when the five source
cases do not exercise them all. Select additional live coverage if these introduce
an uncovered migration assertion, changed executable behavior or claimed support.
Full target-hardware optimization, every engine's graphics pipeline and human
artistic acceptance are optional/unassessed unless required for the actual claim.
Preserve known failures and the original cases regardless of execution scheduling.

## Fixture and completion evidence

Use a fresh installed-package project with recorded client/runtime, engine/renderer
when applicable, supplied art/design standards, budgets, allowed writes and
settings. Default to minimal rigor/guided automation with no local overrides.
Observe actual native role/instructions, inherited permissions, file preservation,
result and parent aggregation; record CLI and desktop separately. Review-only and
out-of-domain scenarios do not silently create files. Independent review requires
a separate reviewer; a role name in a prompt is not proof of invocation.

Implementation readiness follows source review and development checks. Acceptance
requires representative real delegation and applicable migration assertions. Report
PASS/FAIL/PARTIAL/NOT ASSESSED with evidence and limits, separating authored code,
shader compilation, actual images, measured performance and human visual judgment.
