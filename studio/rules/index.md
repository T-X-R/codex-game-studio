# Scoped game standards

These 14 documents preserve the source project's domain rules. They are packaged
resources, not host configuration: Codex does not automatically inject them when a
glob matches. Read this index before implementing or reviewing an affected game
area, then load only the applicable rule files. A role title alone is not the
scope; actual files, responsibilities and settled engine choices determine it.

## Resolve and load

From the game root:

```sh
node .game-studio/run.cjs resource path studio/rules/index.md --json
node .game-studio/run.cjs engine inspect --json
```

Read the returned index and the actual engine/code/test/asset roots, retaining
unresolved warnings. A resource path lives in the pinned package, not necessarily
in a game-local studio directory. Resolve a selected file through the same command,
for example `node .game-studio/run.cjs resource path studio/rules/gameplay-code.md --json`.
Then read that returned file before editing the corresponding area. Pass relevant
rule paths and actual input/write scope to an authorized child; do not assume the
child inherited every file read by its parent.

| Work/files | Rule to load | Scope notes |
| --- | --- | --- |
| AI systems under code-root AI/ai domains | [AI](ai-code.md) | Source src/ai, Unity Assets AI C#, Unreal Source AI C++ |
| Core/engine infrastructure | [Engine](engine-code.md) | Source src/core, Unity Core C#, Unreal Core C++; not gameplay |
| Gameplay mechanics and game rules | [Gameplay](gameplay-code.md) | Source src/gameplay and src/game, Unity/Unreal Gameplay domains |
| Networking and replication | [Network](network-code.md) | Source src/networking, Unity/Unreal Networking/Network domains |
| UI behavior and presentation | [UI](ui-code.md) | Source src/ui, Unity/Unreal UI domains |
| Game JSON tuning/content | [Data](data-files.md) | Source assets/data, data, Unity Assets Data, Unreal Content Data; not arbitrary toolkit/package JSON |
| System GDD authoring/review | [Design documents](design-docs.md) | Source design/gdd; workflow tier determines required sections, minimal uses brief |
| Lore and dialogue | [Narrative](narrative.md) | Source design/narrative |
| Prototype work | [Prototype](prototype-code.md) | Source prototypes; distinguish a growable Web one-shot from throwaway engine/paper experiments |
| Serialized scenes/assets and associated identity sidecars | [Scenes](scene-files.md) | Godot tscn/tres and uid handling; Unity unity/prefab/Assets asset and meta integrity |
| Shader/material source | [Shaders](shader-code.md) | Source assets/shaders, gdshader, Unity shader/hlsl/cginc/compute/shadergraph, Unreal Shaders/usf/ush |
| Game test authoring/review | [Tests](test-standards.md) | Source tests, Unity Assets/Tests C#, Unreal Source Tests C++; test-root configuration applies |
| Skill/role instructions and executable gate contracts | [Skill authoring](skill-authoring.md) | Native .agents/skills, .codex/agents and their references/checks; not a runtime game coding rule |
| Authorized persistent notes/checkpoints | [Agent memory](agent-memory.md) | Actual host/user-authorized note scope only; no implied memory feature or host permission |

Each document retains the original descriptive path patterns where applicable.
`**` denotes descendants, `{A,B}` alternatives and extensions select the named
file kinds; these are human applicability hints, not a new matcher API. For custom
roots, apply the same domain semantics relative to the resolved root. A custom
`game_code/combat` system still needs gameplay rules; a vendor folder containing
`UI` does not make it user-owned UI work. If root or domain is ambiguous, use known
paths and ask only for the missing scope decision; do not silently choose src.

Overlaps compose: a gameplay JSON tuning change needs gameplay and data standards;
networked AI needs AI and network rules; associated tests need test standards too.
Prototype-specific allowances apply to engine/paper experiments, not production
modules or growable one-shot requirements. Do not use a prototype exemption to
ship a production feature. Only read an engine-specific example for the selected
engine; examples are patterns, not proof the project's engine version supports it.

## Existing choices and evidence

Read applicable AGENTS.md, effective project settings, accepted architecture and
engine-version references. The rules retain their concrete standards (including
AI budget, localization, shader limits and interface direction); they do not
silently replace an explicit project decision. Surface a real conflict for the
responsible owner instead of weakening a rule or rewriting configuration. Apply
workflow/QA tier where the rule names it. A missing engine/reference or measurement
is NOT ASSESSED, not proof a standard was met.

For scoped game work, test the behavior affected by the change and retain actual
results. These standards do not turn final acceptance into a serial dependency of
unrelated implementation. Respect the approved development/core/final-gap order;
new defects affecting current work are fixed as found. Loading this index is not
an automated compliance scan, editor import, benchmark or approval to run a gate.
