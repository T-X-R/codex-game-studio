# Codex Skill specification: game-studio-asset-spec

## Source and scope

- Catalog identity: `asset-spec`, utility, S006.
- Source: `.claude/skills/asset-spec/SKILL.md`; retained cases:
  `studio-tests/skills/utility/asset-spec.md`.
- Canonical entrypoint: `.agents/skills/game-studio-asset-spec/SKILL.md`.
- Supporting references: `references/inventory.md` and
  `references/spec-and-manifest.md` inside that Skill.
- Outputs: an optional entity/screen inventory, one asset-spec file per target,
  and the shared manifest. No generated media, engine implementation or gate verdict.

The complete source domain is retained: no-target selection/inventory discovery,
system/level/character/entity inputs, art-bible standards and minimal brief path,
visual/technical drafting modes, text prompts, audio descriptions, stable IDs,
shared asset reuse, revisions and immediate manifest reconciliation.

## Adapted mechanics

| Retained mechanism | Codex implementation |
| --- | --- |
| Dynamic shell config injection | Explicit pinned `config get --json` with effective policy/provenance; a run-local review override does not mutate config |
| Claude frontmatter/model/tools | Canonical name/description; actual host tools and inherited permissions |
| AskUserQuestion and collaborative defaults | Available host question interface or conversation; guided is the toolkit default, while original collaborative scenarios retain their deliberate review/write choices |
| Per-file asks after approval | Collaborative asks name the new/update spec and manifest; guided reuses approval for the agreed task, while unresolved scope/direction remains a real decision |
| Parallel Agent calls | Available/authorized native art-director and technical-artist roles; coordinator alone owns shared IDs/files; no invented consultation |
| Legacy preference location | Effective project settings, then project-owned `docs/technical-preferences.md` for absent/empty performance/naming keys |
| Slash-command handoffs | Installed `game-studio-*` Skills or honest missing-workflow handoffs |
| Future external generator guard | No external generator is wired; prompt-text approval is not permission to generate or publish media |

No source file is modified. The source case fixtures explicitly select collaborative
automation, so retain it for their runs even though the migrated default is guided.
No director gates are introduced: full/lean/solo here controls drafting consultations.

## Phase A instruction and package checks

- Canonical metadata, linked references and `config get` example validate.
- Source phases 0/0b–6 and shared-ID/recovery protocols map to the entrypoint and
  references; technical/visual fields and minimal-brief anchor format are retained.
- Installed/restored archive contains this Skill and both references; no runtime
  requirement on retained `.claude` inputs or maintainer absolute paths.
- Adjacent image generation, delivered-asset audit and UX layout are not silently
  implemented by the asset-spec trigger.

These checks establish implementation readiness only. Native discovery/delegation,
real file preservation and complete B/C acceptance require observed runs.

## Original scenario coverage pool

| Case | Setup and request | Required observable assertions |
| --- | --- | --- |
| 1 — Lean character | Standard rigor/collaborative, actual bible/profile/config, no manifest; `character:goblin-enemy` | Read context before questions, show grouped list, obtain its decision before drafting, use only art director, explicitly skip technical artist, preserve per-asset fields and source section anchors, ask named spec/manifest writes, IDs start at 001, offer next target/audit |
| 2 — Missing direction | Standard rigor, combat GDD, no bible or brief | Name absent art bible and next authoring work; no invented style, asset list, agents, spec or manifest |
| 3 — Shared IDs | Manifest highest 014, Generic Hit Spark 012 in combat, tower-defense needs it plus new build VFX | Reuse 012 and owning spec; assign 015 to new VFX; maintain referenced-by and unique summary counts; append only the new context and preserve existing records |
| 4 — Multiple asset categories | Combat hit spark, UI damage number and audio hit sound; collaborative | One target file, three asset blocks, audio sonic description without image prompt; inline minor revision without new specialist call; one spec approval/write rather than per-asset files |
| 5 — Solo brief | No modes override, minimal, actual brief Label, no bible or hero profile | Brief fallback disclosed as proposals, art-bible optional once, describe/skip/stop profile question, no spawned directors, both skips named, brief header/anchors instead of invented bible sections or tiers, no gate verdict |
| 6 — Existing target rerun | Existing 001–004 goblin blocks, global highest 009, new charge ability | Read old spec, propose only changed/new needs, retain all old blocks/IDs/statuses, append 010/011, collaborative asks update rather than new write, update existing manifest context without duplication |

## Core selection and final gap review

Prefer a representative live guided run that combines the shared-asset/rerun
assertions with source-backed drafting. This observes the migration's file ownership,
context and identity behavior without generating production assets. Record actual
native Skill discovery separately from a supplied-instruction fixture. Also cover
a missing art direction and an unrelated request as relevant failure/trigger cases.
Reuse prior valid evidence only when this specific Skill and assertions ran.

Additional source coverage for B/C, selected by actual gaps:

- No target: first Needed unspecced inventory item, manifest fallback, empty records,
  or initial inventory with named UI screens/HUD/audio and actual sources. Add/remove
  collaboration preserves the selected list; UI-screen layout routes to UX design.
- Level input: its production concept, props/VFX/lighting/ambient/material needs
  reach the list and per-asset output without inventing engine measurements.
- Full mode: actual independent specialists run concurrently when supported;
  visual/technical constraints conflict is surfaced before dependent final choices.
- Missing/BLOCKED specialist: useful partial draft retained, exact unvalidated
  fields and absent consultation disclosed; no fake PASS or implicit host expansion.
- Guided/collaborative/autonomous: reuse real task authorization, preserve deliberate
  collaborative approval boundaries and always-ask categories; no response is not
  consent. Read-only/declined writes do not mutate files.
- Missing/manual source needs, project-owned preference fallback, absent naming/
  budget, and minor revision versus changed direction take their specified branches.
- A partial manifest write failure is reported rather than hidden; shared assets
  remain single identities and previously delivered statuses survive regeneration.

Do not run an exhaustive engine/render/model/image-generation matrix solely for
this text-authoring Skill. No external image generation occurs in any fixture;
visual quality of produced media is outside this Skill's claimed deliverable.
Unexecuted cases remain NOT ASSESSED, not a new prerequisite for the next content
implementation. Required gaps and known migration defects remain open for B/C.

## Evidence and completion

For actual runs record tested revision/package/client, relevant settings, selected
roles, allowed writes, input/draft decisions and observed outputs. Capture original
and final bytes only where preservation/identity is asserted. Keep concise durable
logs and the original failure followed by the focused correction/retest.

Implementation completion needs source fidelity, canonical validation and packaged
resources. Catalog verification additionally needs the representative live scenario
and applicable required migration assertions from the approved plan. No live,
package-install or human acceptance result is asserted by authoring this spec.
