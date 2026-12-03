# Count implementation evidence within resolved roots

Use the actual `engine_row` engine/code_root/asset_root and their states/provenance.
Respect project overrides, case and excluded code directories. Never silently use
src/ when the root is unresolved. A relevant root-dependent scan becomes
**NOT ASSESSED — code root unresolved**; independently known asset/data paths may
still supply other rows. Missing engine tooling is not needed for a read-only file
inventory, but opaque data remains an explicit measurement limit.

For each planned system/type, locate and inspect actual regular content definition
files, record patterns/paths and count unique candidates. An overlapping glob is
not a second item. Generic behavior code, metadata sidecars, UI scenes and base
classes are not automatically named content instances. When a JSON/YAML file holds
several definitions, inspect the records before treating one file as one item.
Use actual names/IDs to reconcile a planned named set where readable. Do not claim
specific planned content exists solely because unrelated files reach its count.

| Type | Source scan duties |
| --- | --- |
| Levels/areas/maps | assets/**/*.tscn, .unity, .umap plus actual code-root scene files; inspect levels/areas/maps/worlds/stages folders, separating gameplay from UI/system scenes. Web uses data/levels or assets/data/levels definitions, not scene files. |
| Enemies/characters/NPCs | assets/data/**/enemies/** and characters/**, plus corresponding code-root folders; inspect JSON/TRES/ASSET/YAML stats and character scene/prefab definitions. |
| Items/equipment/loot | assets/data/**/items/**, equipment/**, loot/**; JSON/TRES/ASSET and actual equivalent data definitions. |
| Abilities/skills/spells | assets/data/**/abilities/**, skills/**, spells/**; JSON/TRES/ASSET and equivalent definitions. |
| Dialogue/conversations/cutscenes | assets/**/*.dialogue, .csv, .ink plus actual dialogue data under assets/data/. |
| Quests/missions | assets/data/**/quests/** and missions/**; JSON/YAML definitions. |

Apply the required engine additions, not just lower-case generic paths:

- **Unity**: scan actual **Assets/** without requiring a data segment for every
  content type: e.g. Assets/**/items/**, Assets/**/Items/**, Assets/**/*Item*.asset;
  analogous actual Enemy/Ability/Quest/Dialogue folders/types. Include .asset and
  .prefab definitions; .unity levels under Assets. Respect actual case and ignore
  .meta sidecars. A lower-case assets/data-only result cannot mean NOT STARTED.
- **Unreal**: actual **Content/** holds data assets (.uasset) and levels (.umap);
  Source/<Module>/ contains C++, not the content inventory. Run corresponding
  content-folder scans under Content. Binary candidates support only approximate
  file observations; cannot infer internal entries or shipped usability without
  actual engine/export evidence. Name that limit.
- **Godot**: include relevant assets/data and configured source .tscn/.tres/.res
  where real project content resides, distinguishing entity data/scenes from UI.
- **Web**: use actual configured source/data roots and levels data; do not require
  Godot folders or infer gameplay content from arbitrary HTML/JS files.

The installed asset scanner can locate files/metadata when useful, but its media
categories and size checks do not replace planned-content interpretation. Do not
invoke `check --kind content` for this domain audit: that command validates toolkit
Skills/resources, not game enemy/quest counts. No new generic validator is needed.

If relevant directories are readable and a complete defined scan finds no candidate,
Found0 is an actual observation. Unknown/unreadable/unresolved scan means Found
NOT ASSESSED, not0. Keep potentially ambiguous scene/editor/test candidates and
coverage limits explicit; source counts are approximations, never proof of shipped
content or successful execution. Inspect likely matches rather than counting every
UI scene as a level; where distinction cannot be made, name it for manual review.
