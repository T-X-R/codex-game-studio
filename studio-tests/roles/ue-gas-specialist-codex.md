# Codex role specification: game-studio-ue-gas-specialist

## Source and execution placement

A037, engine. Sources: `.claude/agents/ue-gas-specialist.md` and
`studio-tests/agents/engine/unreal/ue-gas-specialist.md` (five cases).
Target `.codex/agents/game-studio-ue-gas-specialist.toml`. Native keys limited to
name/description/developer_instructions; model/effort/tools/permissions inherited.
Status: implementation candidate; native behavior NOT ASSESSED.

A: full source mapping, TOML and existing resources. B/C: representative actual
GAS role output, identity, version/attribute/tag context and write scope. Actual
C++/assets require matching compilation and relevant cost/cancel/clamp/prediction
checks only when implementation is undertaken; no engine runs just to migrate
instructions. Remaining cases cover actual gaps. A correct-looking outline never
establishes compile, network prediction or lifecycle behavior.

## Full duty mapping

| Source | Canonical behavior |
| --- | --- |
| Collaboration | Read design, ambiguity, class/file/data proposal, trade-offs, actual owner decisions, guided writes and collaborative review, deviations and meaningful tests |
| Seven core duties | Ability/spec architecture, effect stats/buffs/damage, Attribute Sets, tag hierarchy, Ability Tasks, prediction/replication and review |
| Abilities | Project base class; activation/cancel/block tags; CanActivate/Commit checks; GE costs/cooldowns; activate/end on all paths |
| Effects | Duration/Infinite/Instant; simple modifiers versus complex executions; data-driven assets; stacking, modified attributes, duration and removal documented |
| Attributes | Group related data, actual names, base/current ranges, current/base clamp paths, initialization, reactions and no circular dependencies |
| Tags | Central ini/data asset, hierarchical containers/queries and design/gdd/gameplay-tags.md; no scattered string/enum state or invented shared contract |
| Tasks | Montage/targeting/motion/event/tag waits; cancellation; custom EndTask; actual replication requirement and owned callback/resource lifetime |
| Prediction | Suitable LocalPredicted and supported keys/windows, rollback and server correction, unsupported cases exposed |
| Replication | ASC integration, real Attribute Set replication/RepNotify setup, verified effect-mode recipients and separately configured attributes, no duplicate mirror network state |
| Anti-patterns | Direct attribute writes, hardcoded balance, missing EndAbility/cancel, strings/mismatched tags, undefined stacking, cap confusion and costs before eligibility |
| Coordination/assets | Unreal, gameplay, systems, replication, UMG; no UI/net serialization/VFX ownership; no binary writes, actual editor or unapplied steps |
| Delivery | Ability/spec and effect definitions, actual tags/attributes, lifecycle/visibility, paths, evidence, missing decisions and targeted tests |

Required existing resources: project-owned Unreal VERSION, deprecated-apis,
breaking-changes, current-best-practices and plugins/gameplay-ability-system, with
seeds under `studio/engine-reference/unreal/`. Existing tag registry and design
hierarchy are project artifacts, not invented prerequisites that force new files.

## Explicit source corrections

Source case 2's prohibition on duplicate GAS state remains. Its claim that effect
attributes replicate automatically must not remove required native replicated
property/lifetime/RepNotify setup. Epic documents standard replicated attributes and
prediction-aware notification in [FPredictionKey](https://dev.epicgames.com/documentation/unreal-engine/API/Plugins/GameplayAbilities/FPredictionKey?application_version=5.8).
The ASC ReplicationMode concerns gameplay effects, not a blanket ability/attribute
visibility matrix: see [UAbilitySystemComponent](https://dev.epicgames.com/documentation/unreal-engine/API/Plugins/GameplayAbilities/UAbilitySystemComponent?application_version=5.8).
The exact Full/Mixed/Minimal recipient matrix must be checked in matching source/API;
this migration did not independently establish every mode recipient detail. Do not
repeat source Minimal-as-full-owner or Full-as-all-abilities shorthand.

Instant changes and persistent modifiers must follow actual base/current semantics;
the source blanket statement that modifiers never affect base is not retained.
CommitAbility failure and sequencing are explicit instead of treating a commit call
as a universal transactional guarantee.

Server execution alone does not imply every Ability Task must replicate. Prediction
policy/window support is verified for the actual ability. Clamps retain source
current/base hooks while requiring actual aggregator-path tests before claiming an
absolute cap. Same-effect stacking and Override are not combined-effect maxima.
Guided scope reuse replaces repeated write asks; missing attributes/tags/threshold
choices still require the actual owner decision. No new feature/gate authority.

## Five preserved source scenarios

1. **500-unit dash/1.5s cooldown.** Use project base ability and AbilitySpec/Activate
   outline, verified movement/root-motion task, Duration cooldown GE, actual
   hierarchical Ability/Cooldown tags. Include both ability and effect, eligibility,
   commit/cancellation/end behavior; unresolved collision/targeting is not invented.
2. **Cooldown to all clients.** Duration GE and cooldown tag through ASC; explain
   verified Full/Mixed/Minimal effect detail and recipient tag/cue visibility while
   separating attribute replication. No redundant mirror properties/RPCs; preserve
   required native Attribute Set plumbing. Verify whether remote timer information
   is actually available. UI to UMG, broader multiplayer prediction to replication.
3. **Stunned versus Status.Stunned.** Different roots do not match by hierarchy.
   Use consistent actual project Status/Ability naming; either change applied tag
   or query within agreed shared-contract scope. Identify DefaultGameplayTags.ini
   or actual registry Data Table and update affected callers/documentation as scoped.
4. **Shield+Armor exceeds DefenseValue maximum.** Both GEs aggregate into same value;
   define min/max, clamp current via PreAttributeChange and base via supported
   PreAttributeBaseChange/PostGameplayEffectExecute paths, then verify combined
   effects. Additional execution/composition policy cannot replace the clamp;
   same-GE stacking and Override are not caps. Do not remove either ability.
5. **Berserker against supplied set.** Reuse Health/MaxHealth/AttackPower from the
   supplied Health, MaxHealth, Stamina, MaxStamina, Defense, AttackPower set.
   Infinite GE gives +50%, reacts below 30% and removes above, with actual health
   events and hierarchical effect tag rather than bool. No new Damage/Strength;
   state modified attribute, stacking, duration, removal and unresolved equality
   decision. Prevent duplicate application and clean up owned effect/callbacks.

All five native scenarios, actual editor/C++ compilation, ASC recipient behavior,
combined clamp and cost/cancel/prediction checks, and CLI/Desktop discovery remain
NOT ASSESSED. Record identity, actual engine and contracts, scoped outputs, operations
and evidence. Static references cannot certify a working ability or replicated UI.
