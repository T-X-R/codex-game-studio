# Codex role specification: game-studio-ue-umg-specialist

## Source and execution placement

A039, engine. Sources: `.claude/agents/ue-umg-specialist.md` and
`studio-tests/agents/engine/unreal/ue-umg-specialist.md` (five cases).
Target `.codex/agents/game-studio-ue-umg-specialist.toml`; supported native fields,
inherited model/effort/permissions; leaf role, no automatic child dispatch or gate.
Status: implementation candidate; native behavior NOT ASSESSED.

A: complete duties/cases, TOML/resource checks and ownership/version review. B/C:
representative actual UMG task or team-ui engine guidance with identity, source
contracts and decisions. An implementation claim requires actual editor/Blueprint
and relevant binding/input validation; do not run engines solely for role migration.
Prioritize real CommonUI action conflicts and large-list hitches when those behaviors
are exercised. Missing CommonUI does not pass its routing scenario; mark unavailable
or not applicable with reason. Deeper device/accessibility/performance claims require
actual corresponding evidence, not a static checklist or node description.

## Full source mapping

| Source | Canonical behavior |
| --- | --- |
| Collaboration | Read design/constraints, clarify owned architecture/data/edge cases, propose structure/trade-offs, guided write scope and collaborative review, preservation and actual fixes |
| Six core duties | Technical widget hierarchy/containers, bindings, CommonUI inputs, pooling/invalidation/draw performance, UI-state separation, accessibility |
| Layers | HUD/Menu/Popup/Overlay, Common activatable containers, self-contained widgets, BP layout/C++ bases; UX owns actual screen flow |
| CommonUI setup | Activatable screens, LIFO stack/FIFO queue, existing data-row/icon configuration, CommonButtonBase, actual activation/focus routing |
| Data binding | ViewModel/WidgetController reads, event/command actions, tag/dispatcher notifications, cached data, UObject list items |
| Pooling | ListView/TileView virtualization and entry lifecycle, precreated bounded reuse, cleared text/visibility/item state |
| Style/localization | Central style asset/data, supplied colors/fonts/spacing and themes, localized FText/keys, no invented art direction |
| Input | Keyboard/mouse and gamepad coverage, CommonUI not raw controller shortcut, explicit focus paths/prompts, verified active-input detection |
| Performance | Widget count, layout-aware visibility, event-driven refresh/batched updates, invalidation, stat slate/stat ui/Widget Reflector, retained <2ms studio target |
| Accessibility | All interactive navigation, three text sizes, non-color cues, supported reader annotations, subtitle customization and transition skip |
| Anti-patterns | UI-owned state, FString literals, Tick creation, indiscriminate Canvas panels, missing gamepad, deep trees and stale object binding |
| Version | Actual pin/editor/plugin mismatch, all four core references plus UI/CommonUI; absent APIs unverified until matching evidence |
| Coordination | Unreal/UI/UX/Blueprint/localization/accessibility owners through caller, no backend/server/gameplay decisions |
| Output | Structured hierarchy/bindings/refresh/actions, actual code/editor assets versus user steps, source/version/decision and real validation/gaps |

Existing project references: Unreal VERSION, deprecated-apis, breaking-changes,
current-best-practices, plugins/common-ui, modules/ui and relevant modules/input,
with canonical counterparts under `studio/engine-reference/unreal/`. No duplicated
resources. Existing seeds do not document every API used by source cases.

## Explicit source conflicts and interpretation

- Source says PropertyBinding or NativeTick refresh while later preferring events
  and no per-frame polling. Keep supported binding options, prefer actual model
  events and only justify a bounded fallback when necessary; do not build systematic
  per-frame game-state polling from the earlier sentence.
- Source assumes CommonInputActionDataBase tables universally; current references
  carry a later CommonUI/Enhanced Input integration notice alongside old examples.
  Preserve actual existing-table behavior in cases 3/5, inspect actual project/version
  and do not invent duplicate legacy assets or silently migrate working bindings.
- IUserObjectListEntry is named in source cases but absent from the retained local
  API references. Role preserves the candidate interface and evidence gap, checking
  actual current project/official versioned documentation before dependent code.
  Likewise verify pool/stack/queue/subsystem methods rather than treating a prose
  property name as a guaranteed public API.
- Collapsed removes layout participation; source's blanket preference must not
  overwrite an approved requirement to reserve hidden space. Keep explicit layout
  intent, measure actual cost and do not claim the 2ms target is observed.
- Mass row construction is a concrete hitch hypothesis and source reproduction
  condition, not evidence that every 300ms symptom has the same root cause.
  Distinguish actual profiler/trace results from an actionable proposed fix.
- UMG is a real implementation owner, but binary assets require authorized Editor/
  commandlet operations and actual Blueprint compilation. With no editor access,
  specific instructions are delivered as unperformed work, never a completed asset.
  Guided scope reuse replaces repeated permission prompts, not owner choices.

## Five preserved source scenarios

1. **Bound inventory grid.** From approved UX/data/style contracts produce the
   WBP_Inventory parent with UniformGridPanel or TileView and WBP_InventorySlot
   icon/quantity/rarity content. Inventory-component events or UObject-backed view
   items trigger refresh. Name/check list-entry interface with the local gap
   disclosed; no raw struct list items, per-frame polling or hardcoded rarity colors.
   Deliver hierarchy, binding and trigger contract; actual assets/code only in scope.
2. **Flow design request.** No open-to-stats-to-pause navigation design. Name UX
   designer and missing back/transition/modal decisions, offer technical Menu Layer/
   activatable stack implementation once flow is supplied. Do not make those UX
   decisions under the label of screen architecture.
3. **Back routing failure.** In a genuinely configured CommonUI project inspect
   existing Back row/action binding, activated/focused widget and actual stack.
   Explain applicable consumption model, distinguish hardware Enhanced Input mapping
   from UI activation/routing. Fix only actual scoped cause using matching APIs;
   an unconfigured project cannot pass this scenario as though routing was tested.
4. **500-row/300ms hitch.** Concrete ListView/TileView virtualization with UObject
   items and verified entry lifecycle; bounded pre-instantiated pooling if unsuitable.
   Identify the construction spike to verify, then measure relevant before/after
   where authorized. No vague optimize instruction, raw struct rows or guaranteed
   performance claim from changing a class name.
5. **Existing Confirm/Back/Pause/Secondary.** Explicitly reference supplied rows,
   use Secondary for Sort only if available on that screen, otherwise propose named
   Sort row and resolve actual table/config scope. CommonButtonBase/configured
   routing, never a raw key Event Graph or PlayerController InputComponent bypass.
   No silent new action, binding collision or unrequested configuration migration.

Record actual role/editor/plugin identity, supplied UX decisions/action rows,
references, allowed changes and executed binding/routing/profiling observations.
All five native scenarios, actual Editor/Blueprint compile, input/device behavior,
performance/accessibility and CLI/Desktop role discovery remain NOT ASSESSED.
