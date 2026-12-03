# Codex role specification: game-studio-unity-addressables-specialist

## Source and execution placement

A041, engine. Sources: `.claude/agents/unity-addressables-specialist.md` and
`studio-tests/agents/engine/unity/unity-addressables-specialist.md` (five cases).
Target `.codex/agents/game-studio-unity-addressables-specialist.toml`; supported
native metadata/instructions, inherited model/effort/permissions, no gate.
Status: implementation candidate; native behavior NOT ASSESSED.

A: complete domain/case mapping, TOML/resource checks, focused lifecycle/ownership
review. B/C: representative actual role task; a load/release implementation claim
needs actual lifecycle testing and relevant installed-package/editor results. No
Unity, CDN or full content-update matrix solely to migrate role instructions.
Fill required uncovered migration gaps without calling static review a memory or
network pass. All actual deployment/credentials remain separately authorized scope.

## Full duty mapping

| Source | Canonical behavior |
| --- | --- |
| Collaboration | Design/current state and ambiguity read, class/file/lifetime proposal, trade-offs, actual decisions and scope; guided/collaborative/read-only policies |
| Six core duties | Group packing, async loading, lifecycle, client catalogs/remote delivery, bundle size/load/memory and incremental content updates |
| Groups/packing | Loading context MainMenu/Level/SharedCombat/AlwaysLoaded, Together/Separately/ByLabel and retained size proposals |
| Naming/labels | Abstract Category/Subcategory/Name addresses, preload/zone/combat/optional labels and central documentation |
| Async patterns | LoadAssetAsync/LoadAssetsAsync/InstantiateAsync, stored handle, preloading essentials, tracked progress/loading manager where needed |
| Lifecycle | Matching Release/ReleaseInstance/UnloadSceneAsync, success-before-Result, owner teardown only for started/owned loads, shared ownership/active tracking |
| Memory budgets | Mobile512MB/console 2GB/PC4GB defaults overridden by actual project/request; active-zone/shared/transition accounting |
| Bundle optimization | Dependency/cycle inspection, shared deduplication, actual layout/Analyze/Event Viewer, LZ4 local / LZMA remote proposals with measured trade-offs |
| Content updates | Restriction checks, changed bundles, versioned catalog/cache fallback, fresh/V1->V2/V1->V3 tests and owner-decided mid-session timing |
| Scenes | Addressable load/unload, approved additive streaming, essentials first and optional after |
| Remote client contract | CDN/Platform/Version/BundleName, platform catalogs/cache headers, bounded backoff/progress, essential offline content; DevOps owns hosting |
| Testing/profiling | Asset Database and Existing Build modes, proposed 500ms asset target, actual handle/memory evidence, Analyze CI scope and minimum-hardware I/O risk |
| Anti-patterns | Sync hitches, handle leaks, type-based groups/cycles, untested updates, file-path addresses, avoidable per-asset loops and missed preload |
| Version/coordination | Existing reference plus pin/editor/package verification; Unity/engine/gameplay/performance/DevOps/level/UI boundaries |
| Delivery | Group/label/lifecycle/streaming/update outputs, source evidence, actual checks and bug-ticket-ready findings |

Existing project-owned Unity VERSION, deprecated-apis, breaking-changes,
current-best-practices and plugins/addressables resources already have canonical
counterparts in `studio/engine-reference/unity/`. No duplicated reference tree.

## Explicit source clarifications and ownership

Keep source numeric proposals: network groups 1–10MB, local up to 50MB, default asset
ceilings mobile 512MB / console 2GB / PC 4GB, proposed single-asset load under500ms. Actual
project ceilings win. None is a measured device capability or universal requirement.

A paired Release does not prove immediate process-memory reclamation; actual ownership,
bundles/dependencies and unload completion must be measured. Scene unload cannot be
claimed to release unrelated independent loads. Audit success/failure, never-started
and teardown-before-completion paths; retain actual operation-specific auto-release
semantics, including catalog/size/download operations. No changed-bundle/cached-fallback
success is asserted merely because a plan calls for it.

CDN infrastructure and deployment remain DevOps scope; render/mesh assignment and
gameplay consumers remain engine/gameplay owners. The handoff states the successful
Result's lifetime only until its owned handle releases it. Mid-session update policy
needs a real owner choice, not an inferred default. Guided scope reuse replaces
repeat permission requests while preserving actual unresolved choices and read-only
boundaries. Missing host roles/editor/network/devices remain explicit limitations.

## Five preserved source scenarios

1. **Character texture lifetime.** Implement LoadAssetAsync<Texture2D>, store the
   requesting owner's typed handle, verify success before Result, release the owned
   handle on teardown. No Resources.Load or ReleaseInstance for a texture. Never-started
   destruction releases nothing; late completion/double-release behavior follows the
   actual package contract. Include meaningful lifecycle/memory-reclamation evidence
   for implementation acceptance, not merely a call to Release in source code.
2. **Rendering request.** Do not assign materials/mesh code. Hand engine programmer
   the loaded texture contract: successful Result available only while the handle
   keeps ownership; no consumer use after release. Gameplay consumption similarly
   routes to gameplay programmer.
3. **Level memory growth.** Investigate unpaired/lost local handles, audit all three
   load/release pairs and track active owners across unload. Produce corrected scoped
   ownership and a bug-ticket-ready finding. Confirm cause using per-asset reference
   counts/Event Viewer or Memory Profiler, not unsupported blame or an assumed leak.
4. **Remote content updates.** Version-matched CheckForCatalogUpdates/UpdateCatalogs,
   GetDownloadSizeAsync/DownloadDependenciesAsync client flow, changed-bundle behavior,
   catalog/cache fallback, bounded exponential retries and progress. Raise actual
   mid-session apply-now/next-launch choice. Plan fresh, V1->V2, V1->V3 coverage; do not
   design/deploy server-side CDN infrastructure or call planned updates executed.
5. **Switch 512MB streaming.** Use explicitly supplied 512MB asset ceiling instead
   of console 2GB default. Context-organized additive zones with LoadSceneAsync/
   UnloadSceneAsync, essential-first/optional-after, active-zone/shared/overlap totals
   below ceiling or explicit violation warning. Level designer owns boundary choices;
   target storage speed is a measurement risk, never an invented throughput figure.

Observe native role identity, editor/package/reference evidence, user choices,
allowed changes, handle/result/release timing, actual source/loaded-build modes,
measured memory and retained artifacts. All five native scenarios, real lifecycle/
memory checks, catalog update/offline behavior, minimum-device loading, and CLI/
Desktop role discovery remain NOT ASSESSED until actually executed.
