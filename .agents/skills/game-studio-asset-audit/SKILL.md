---
name: game-studio-asset-audit
description: Audit delivered game assets for naming, size and format compliance, code-referenced missing files and potential orphans. Use for a read-only asset compliance report; asset specification and GDD content completeness are separate workflows.
---

# Audit delivered assets

Accept a category or `all`; without a category audit all supported asset categories
under the resolved game asset root. State any requested category restriction.
Return the report in conversation. Do not write a report, edit/rename/convert/delete
assets, create placeholders, install tools, invoke director gates or spawn agents.
Full review mode does not change this read-only diagnostic workflow. Never ask
permission to save a report as part of the audit.

## 1. Establish inputs and standards

Read `design/art/art-bible.md` Asset Standards and relevant design/asset-spec
standards by heading. Record where each naming rule, size budget, format, texture
dimension, sample rate and duration requirement comes from. A manifest or spec is
not proof that its assets were delivered. Explicit project standards override the
baseline rules below; contradictory standards remain unresolved, not silently chosen.

List the required input groups as FOUND or ABSENT: standards, actual asset files,
engine/root configuration and source code. Distinguish unreadable/invalid inputs
from absent ones. Mark each section lacking required input
`NOT ASSESSED — NO DATA` with its actual missing input. If no usable asset or code
data and no standards exist, stop with `NOT ASSESSED — NO DATA`; do not generate
empty compliance tables or invent zero violations. Partial data permits the
checks it actually supports.

If no applicable size budget is defined, Size is
`NOT ASSESSED — no size budget set`. Name art-bible Asset Standards as the next
place to establish it; do not choose an arbitrary budget. Absence of the art bible
does not discard explicit standards from another actual design document.

## 2. Resolve roots and enumerate assets

From the restored game root, read the current installed engine table and root
observations through the pinned runtime:

```sh
node .game-studio/run.cjs config get engine_row --json
```

Use the returned engine, code_root, asset_root, their states/provenance and
excluded_code_directories. A project-owned code-root override wins; never silently
replace an invalid, ambiguous, wrong-case or unresolved root with `src/`. The
runtime's effective settings own resolution; do not implement a second legacy
precedence chain. If engine/asset-root identity is unresolved, stop with
`NOT ASSESSED — engine unresolved` and the setup-engine next action. Invalid or
unresolved code root leaves code-dependent sections NOT ASSESSED with its reason;
an otherwise known asset root can still supply factual file measurements.

Enumerate actual regular files beneath the returned asset root, respecting case:

| Engine | Asset scan |
| --- | --- |
| Godot | `assets/art`, `assets/audio`, `assets/vfx`, `assets/shaders`, `assets/data` recursively, relative to the game root |
| Unity | Actual `Assets/` tree, excluding script/assembly definitions (`.cs`, `.asmdef`) and `.meta` files |
| Unreal | Actual `Content/` `.uasset` and `.umap` files |
| Web | The configured/table asset root; use actual project categories and standards, not Godot naming assumptions |

Use the resolved root if it differs from the usual paths above. Do not scan the
maintainer checkout, generated build outputs or imported tool dependencies as game
assets. Do not infer an engine from case-insensitive existence of `assets/Assets`.
`Total assets scanned` is the number actually enumerated in scope. Missing or empty
asset directories yield zero scanned and Naming/Size/Format/Orphaned
`NOT ASSESSED — no assets under <root>`; still search known code for missing files.
An unreadable tree cannot be reported as a successful empty scan.

## 3. Measure and check

Start with `node .game-studio/run.cjs check --kind assets --files --json` for
portable measurements and explicit per-check states. Pass the requested category
and only documented budgets/rules through `--category`, repeatable `--budget`,
`--max-dim`, `--sample-rates` and `--name-regex` when applicable. Do not invent
thresholds merely to enable a check. The helper uses the effective roots above;
its raw observations do not assign this audit's verdict.

Retain `not_run`/`not_checkable`, nullable hits, missing roots and NOTREAD reasons.
PNG header dimensions do not prove a valid image. The helper does not assess full
encoded format, duration, modification time or data/schema validity, and only
Godot has reference observations. Complete the applicable read-only checks below
with actual available tools/evidence, or name each remaining gap. Missing asset
roots do not waive the separate known-code search for missing references.

Use available read-only filesystem/metadata tools such as `stat`, `file` or binary
header inspection, with safely quoted literal paths. Sizes mean actual file bytes,
not an estimate or allocated-disk-block count. Record actual dimensions, format,
sample rate and last-modified time when observed; an extension or filename does
not establish the encoded format/dimensions. Do not execute an asset or install a
decoder. An unavailable/unsupported measurement is NOT ASSESSED, never guessed.

- **Naming:** honor the art bible's naming rule when present. Otherwise on Godot,
  art uses `[category]_[name]_[variant]_[size].[ext]`, audio uses
  `[category]_[context]_[name]_[variant].[ext]`, lowercase with underscores.
  Do not impose these patterns on Unity, Unreal or Web. Without an explicit rule
  there, Naming is `NOT ASSESSED — no naming rule for <engine>`.
- **Size:** compare measured bytes with the applicable documented budget and units.
  Report actual, budget and overage for violations; missing budgets stay unassessed
  even if sizes are measurable. Do not infer a texture budget for an unrelated
  asset type.
- **Format:** preserve the source baseline checks where applicable: texture
  power-of-two dimensions, PNG for UI and compressed formats for 3D; SFX OGG and
  music OGG/MP3, plus documented sample rate and duration limits. Apply explicit
  project/engine standards where they differ. Parse JSON/YAML data and validate
  against an actual supplied schema; syntax success alone is not schema compliance.
  A missing schema or measurement leaves that part unassessed. `file` may expose
  format/sample rate but does not prove duration; without an available read-only
  duration measurement, mark the named files `NOT ASSESSED — duration not measurable
  here`. Unreal `.uasset/.umap` containers do not expose original source format or
  dimensions: Format is NOT ASSESSED, though their bytes can still be measured.
- **Orphaned:** search actual source files in the resolved code root for references
  to scanned assets. On Godot, report no-code-reference files as potential orphans,
  with measured modified time/size and a manual-review recommendation. Code absence
  is not proof of safe deletion: scene, resource or dynamic references may exist.
  On Unity/Unreal, Orphaned is NOT ASSESSED because asset-to-asset references are not
  covered by this code search. Apply the same limitation to Web when its asset
  usage cannot be established from the scoped sources.
- **Missing:** extract concrete code asset references and verify actual targets.
  Resolve `res://` against the Godot project root, Unity asset paths using their
  actual project meaning, and Unreal `/Game/.../Name` against `Content/.../Name`
  with the relevant `.uasset/.umap` suffix. Retain the source location and expected
  path. Unresolved GUID/UID/dynamic paths are unassessed, not fabricated missing
  files. Do not count a GDD-only asset mention as a missing code reference.

When code root is `.` or otherwise broad, exclude the runtime's framework/test/
dependency directories from source searches. If no source files exist, Orphaned
and Missing are `NOT ASSESSED — no code to search`. Import metadata compliance
(Godot import settings, Unity metadata, Unreal import settings) is outside this
audit; do not silently claim it was checked.

## 4. Report and next actions

Use the [report and verdict contract](references/report.md). Include only actual
violations in finding tables, and list every unassessed section with its reason.
Findings outrank coverage gaps; a real failure remains visible alongside missing
evidence. An honest NOT ASSESSED result is useful diagnosis, not a compliance pass.

Recommend a concrete change per violation, without executing it: corrected name,
target format, or candidate resolution/compression followed by remeasurement
against the real budget. Only manually confirmed orphans are candidates for later
deletion. Recommend standards authoring when standards are missing, setup when
root identity is unresolved, and content audit for GDD-vs-asset completeness.
Offer installed `$game-studio-art-bible`, `$game-studio-setup-engine` or
`$game-studio-content-audit` only when available; otherwise describe that missing
workflow and the needed action. Do not launch the next workflow here.
