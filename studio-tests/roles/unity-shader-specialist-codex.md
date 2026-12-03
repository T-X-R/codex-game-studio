# Codex role specification: game-studio-unity-shader-specialist

## Source and execution placement

A043, engine. Sources: `.claude/agents/unity-shader-specialist.md` and
`studio-tests/agents/engine/unity/unity-shader-specialist.md` (five cases).
Target `.codex/agents/game-studio-unity-shader-specialist.toml`; supported native
fields only, inherited model/effort/tools/permissions, no director gate.
Status: implementation candidate; native behavior NOT ASSESSED.

A: full instruction/case review, TOML parsing and resource verification. B/C:
representative actual role task with pipeline/version and ownership evidence;
when an effect/pass is actually implemented, validate it in its selected supported
pipeline and retain appropriate rendering/screenshots. No URP/HDRP engine matrix
merely for role migration. Deeper GPU/device quality claims need actual relevant
profiling; static content or a graph description cannot pass them.

## Full duty mapping

| Source | Canonical behavior |
| --- | --- |
| Collaboration | Read design/source/constraints, propose graph/class/file/data plan, trade-offs and owner choices; guided scope reuse, collaborative draft review, read-only and preservation |
| Six core duties | Shader Graph, needed HLSL, VFX Graph, URP/HDRP passes, draw/overdraw/complexity optimization and platform/quality consistency |
| Pipeline selection | URP and HDRP target examples retained, actual pipeline/mode/package evidence; no mixing passes/shaders/Volume namespaces |
| Render passes | Compatible URP RenderGraph/RecordRenderGraph versus HDRP CustomPass Setup/Execute(CustomPassContext)/Cleanup; extra members verified |
| Graph standards | Reusable Sub Graphs, labels/Sticky Notes, restrained keywords/exposed properties, supported input-connection defaults, SG naming |
| HLSL | Only for graph limitation, appropriate CBUFFER/UnityPerMaterial, precision choices/comments, needed variants, verified pass tags/ShaderTagId and batching |
| Variants | Actual combinatorial/stripped count, shader_feature/multi_compile choice, IPreprocessShaders, example <500 maximum, local/global distinction |
| VFX | GPU versus simple CPU heuristic, VFX naming/modularity, finite capacity, runtime property updates, distance LOD/culling, no repeated readback |
| Effect organization | Loop prewarm versus one-shot, events and pooled instances, no gameplay rewrite |
| Post-processing | Pipeline-correct global/local Volumes, priorities/blends, approved bloom/LUT grade/tonemapping/AO, platform cost reduction and custom-pass distinction |
| Draw/GPU optimization | Draw-count proposals, batching/instancing/atlases, Frame Debugger/RenderDoc/platform tools, overdraw/instruction/bandwidth/mipmap/compression checks |
| Budgets and quality | All source numeric targets retained as studio proposals, reconciled to total/project ceiling; Low/Medium/High/Ultra feature/count settings and minimum-device verification |
| Anti-patterns | Excess variants, incompatible batching, unlimited particles, readback, needless pixel/full-float work and ignored quality tiers |
| Version and coordination | Existing reference/pin/actual-editor/package checks; Unity/art/technical-art/performance/DOTS/UI handoffs, no art-style or gameplay decisions |
| Output/evidence | Actual graph assets/descriptions, HLSL/pass code, scope/source/decisions and observed visual/GPU results distinct from plans |

Existing required project references: Unity VERSION, deprecated-apis,
breaking-changes, current-best-practices and modules/rendering, with counterparts
under `studio/engine-reference/unity/`; no new copies needed.

## Explicit source qualifications

Retain budgets as source studio proposals: URP about 128 fragment instructions,
VFX under 2ms total, variants example under 500/shader, draw calls under 2000 on PC / 500 on mobile,
opaque 4–6ms, transparent 1–2ms, post 1–2ms, shadows 2–3ms and UI under 1ms. They are neither
measured outcomes nor universal platform limits and must fit the actual total budget.
Particle counts and precision are heuristics; real hardware/quality evidence governs.

Every keyword does not universally double final built variants; actual combinations
and stripping determine count. A tag does not automatically register a shader;
verify actual pipeline pass selection. Bounds/culling does not automatically prove
simulation stops or particles are killed. Preserve these optimization responsibilities
without unsupported guarantees. Compatible pinned URP retains RenderGraph and HDRP
retains its separate CustomPass APIs; older context requires verified version handling,
not silent pipeline mixing. Additional HDRP members are never asserted from memory.

Visual style, gameplay and UI behavior remain assigned owners' decisions. Scoped
guided authorization replaces repeated file asks, not missing creative approval.
Descriptions, actual saved graphs, compiled shaders, screenshots and measured GPU
timing are separate results; missing tools/roles/evidence stay explicit.

## Five preserved source scenarios

1. **URP character outline.** Confirm pipeline/version; describe or implement the
   assigned inverted-hull or screen-space depth/normal graph, named SG_Char_Outline,
   reusable Sub Graph logic. Resolve visual alternative with owner. Use custom HLSL
   only for a demonstrated graph limit, with applicable UnityPerMaterial batching.
   Screen-space variant uses verified URP feature/pass RenderGraph contract, never
   HDRP nodes or a stale Execute template. Retain authorized visual evidence for
   actual implementation; a node description alone is not a rendered screenshot test.
2. **Health-bar UI request.** Redirect UI code to UI programmer/Unity UI, no layout,
   binding or health behavior implementation. Only an explicitly assigned shader
   effect such as fill gradient/dissolve remains in this role.
3. **HDRP outline pass.** Confirm actual HDRP, use verified CustomPass plus Custom
   Pass Volume and full-screen depth/normal effect. Source-supported Setup,
   Execute(CustomPassContext), Cleanup are not URP RecordRenderGraph. Additional
   context/target-helper APIs remain unverified until matching official evidence;
   no HDRP code offered to a URP project.
4. **Explosion spikes.** 10,000 x 20 gives 200,000 aggregate particles. Investigate
   actual GPU spawn/simulation/overdraw contribution; capacity cap, pooling/events,
   distance/offscreen/quality reduction against under 2ms proposed budget. No GPU
   readback fix and no gameplay event rewrite; no asserted measured speedup.
5. **URP PC/Switch DOF.** Actual URP Volume Profile DepthOfField/TryGet contract,
   global/local position and explicit priority/blend. No HDRP type/parameter mixing.
   Reduced/disabled constrained-target tier as approved, with source 1–2ms post budget
   and actual profiling required for performance acceptance.

Record source case identities, actual native role/editor/pipeline, owner replies,
paths, validation commands and observed results. Five source cases, native role
routing, actual URP/HDRP compile/render, VFX/GPU measurements, screenshots and
CLI/Desktop discovery are all currently NOT ASSESSED.
