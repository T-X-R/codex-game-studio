# Build the entity and screen inventory

Use this flow when no target, entity inventory or asset manifest exists. It
creates `design/assets/entity-inventory.md`, not a speculative set of asset specs.
Apply the entrypoint's collaboration/write policy; an inventory can be proposed
from available sources even while art direction needed for later specs is missing.

Read independent sources together where practical:

- `design/gdd/systems-index.md`: all named systems.
- GDD Visual/Audio Requirements and UI Requirements sections: locate headings,
  then read each whole relevant section. Do not full-read every GDD by default;
  use a full read when the expected visual section is absent or placeholder-only.
- `design/registry/entities.yaml`: populated entities/items for named characters,
  enemies, buildings and items; otherwise search the GDDs for named content.
  Do not treat malformed registry content as an empty registry.
- `design/art/art-bible.md`: named visual categories and expected asset types.
- `design/narrative/`: available character and world-entity documents; these are
  optional, not an inventory prerequisite. Retain the source for every item.

Organize Characters/Protagonists, Enemies/Creatures, Buildings/Structures,
Environment/Terrain, Items/Props, VFX/Particles, named UI Screens, HUD Elements,
Audio (SFX/music/ambient descriptions, no image prompts), and Other. Merge only
actual duplicates; a category name is not evidence that a game needs an asset.
If there is no substantive source, ask for the missing game/visual needs instead
of inventing a populated inventory.

Show the full proposed list and counts of visual entities and UI screens. Offer
save as shown, add, remove, or both. Accept short descriptions for added items;
apply removals and show the revised scope. Resolve new choices according to the
effective automation mode, reusing prior authorization. Write the agreed inventory:

```markdown
# Visual Entity & Screen Inventory

> Generated: [date]
> Sources: [actual documents and supplied descriptions]

## Entities

| # | Name | Type | Description | Source | Status |
|---|------|------|-------------|--------|--------|
| 1 | [name] | [Character / Enemy / Building / Environment / Item / VFX / Other] | [description] | [source] | Needed |

## UI Screens

| # | Screen Name | Description | Source | Status |
|---|-------------|-------------|--------|--------|
| 1 | [screen] | [description] | [source] | Needed |

## HUD Elements

| # | Element | Description | Source | Status |
|---|---------|-------------|--------|--------|

## Audio

| # | Name | Type (SFX / Music / Ambient) | Description | Source | Status |
|---|------|------------------------------|-------------|--------|--------|
```

Hand off named screens to UX design for interaction/layout requirements, visual
entities to the appropriate system/level/character asset-spec target, or offer
asset-spec again to select the next Needed unspecced item. Check the destinations
are installed before suggesting their invocation. Saving an inventory neither
generates assets nor implies an art bible or per-asset spec exists.
