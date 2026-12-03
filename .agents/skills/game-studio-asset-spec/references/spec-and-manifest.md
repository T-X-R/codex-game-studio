# Per-asset output and shared manifest

## Stable identities and shared assets

Read the manifest before assigning IDs. Start new assets after its highest
`ASSET-NNN`, using at least three digits. An otherwise new project begins at
`ASSET-001`. When specs already exist but the manifest is absent/incomplete,
reconcile their occupied IDs first; do not restart numbering or silently renumber
existing assets. Allocate sequentially project-wide, never per target. Keep the
coordinator as the ID/manifest writer when consultations run in parallel.

Look for equivalent assets in other contexts: common UI, props and shared VFX
with documented variants. Reuse the existing ID and link the owning spec rather
than cloning an asset block under a new ID. Record all using contexts in the
manifest's Referenced By column. A genuinely different variant needs an explicit
relationship and its own ID only when it is a separate asset.

## Spec file

Use one `design/assets/specs/<target-name>-assets.md` for the target. Preserve its
existing blocks, IDs, notes and statuses; apply only agreed changes and append
new blocks. If the path already belongs to a different target/context, resolve
that conflict rather than overwriting it. Present proposed changes on a rerun.

```markdown
# Asset Specs — [Target Type]: [Target Name]

> **Source**: [actual source path or supplied description]
> **Art Bible**: design/art/art-bible.md
> **Generated**: [date]
> **Status**: [N] assets specced / [N] approved / [N] in production / [N] done

## ASSET-[NNN] — [Asset Name]

| Field | Value |
|-------|-------|
| Category | [Sprite / VFX / Environment / UI / Audio / 3D] |
| Dimensions | [exact pixels, sheet layout/frame count or other applicable size] |
| Format | [file format and export settings] |
| Naming | [project naming convention and proposed filename] |
| Polycount | [actual 3D budget, not applicable, or unresolved] |
| Texture Res | [actual art-standard tier, not applicable, or proposal/unresolved] |

**Visual Description:**
[2–3 sentences anchored to the approved shape/color/identity rules.]

**Art Bible Anchors:**
- [actual section: relevant rule applied]

**Generation Prompt:**
[Style, composition, palette, lighting and negative prompts; text only.]

**Status:** Needed
```

Include engine constraints and LOD requirements when applicable, and name any
unvalidated technical fields. Use source-defined sizes/tiers; don't fill missing
constraints with invented precision. For Audio, replace Visual Description with
Sonic Description, retain relevant technical fields, and omit Generation Prompt.

On the minimal brief path, replace the header's Art Bible line with
`> **Art direction**: design/game-brief.md (Label) — no art bible` (name the older
Art & audio direction field if used). Replace every Art Bible Anchors block with
`**Brief anchor:** [actual line applied]`. Never cite nonexistent bible sections
or §8 tiers; distinguish proposed dimensions/colors from confirmed constraints.

Existing production statuses survive a rerun. Approval of a written spec is not
evidence that its asset was generated, delivered, completed or approved for use.
Keep the header counts tied to the actual records and explain that distinction.

## Manifest update

After saving the spec, update `design/assets/asset-manifest.md` in the same
authorized task. Create it if absent, or update only the affected context and
summary. On a rerun, add rows to the existing context rather than append a second
copy. Preserve other contexts and user notes. Reused IDs may occur as references
under several contexts; count unique assets once in Progress Summary.

```markdown
# Asset Manifest

> Last updated: [date]

## Progress Summary

| Total | Needed | In Progress | Done | Approved |
|-------|--------|-------------|------|----------|
| [unique assets] | [N] | [N] | [N] | [N] |

## Assets by Context

### [Target Type]: [Target Name]

| Asset ID | Name | Category | Status | Spec File | Referenced By |
|----------|------|----------|--------|-----------|---------------|
| ASSET-001 | [name] | [category] | Needed | design/assets/specs/[owner]-assets.md | [contexts using it] |
```

Keep shared rows' ID, owner path, status and referenced-by information consistent
without replacing existing manifest structure unnecessarily. Re-read the edited
spec and manifest: all intended new/reused assets accounted for, ID references
resolve, old blocks/statuses preserved, no duplicate context, counts reflect actual
unique IDs, and art anchors match the real source. If spec saving succeeds but
manifest writing is declined or fails, report that exact partial state and leave
the existing files intact; do not claim reconciliation succeeded.
