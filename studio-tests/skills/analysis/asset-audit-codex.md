# Codex Skill specification: game-studio-asset-audit

## Source and scope

- Catalog identity: `asset-audit`, analysis, S005.
- Source: `.claude/skills/asset-audit/SKILL.md`; retained nine cases:
  `studio-tests/skills/analysis/asset-audit.md`.
- Canonical target: `.agents/skills/game-studio-asset-audit/SKILL.md` with
  `references/report.md`.
- Delivered-asset compliance is read-only. No spec generation, image API, asset
  repair, report file, specialist delegation or director gate is part of the Skill.

The implementation preserves naming/size/format/orphan/missing-reference checks,
actual measurements, no-data handling, the five finding tables, concrete next
actions and the original verdict ordering. Art/spec standards are constraints,
not evidence of existing asset files; GDD completeness stays with content-audit.

## Adapted mechanisms

| Source mechanism | Codex behavior |
| --- | --- |
| Claude metadata and read-only tool allowlist | Canonical name/description plus explicit read-only behavior under actual host permissions; no invented enforced sandbox |
| Legacy code-root helper and engine table | Pinned `config get engine_row --json`, actual root states/provenance and exclusions; invalid/unresolved roots do not fall back to src |
| Godot/Unity/Unreal scans | Original roots and exclusions retained, with Web using the same existing engine-row asset root and explicit project naming standards |
| Measuring commands | Actual available read-only stat/header/metadata reads; no guessing, tool installation or asset execution |
| Duration unavailable under old allowlist | Duration is unassessed unless an actually available read-only tool measures it; a file-format result alone never proves length |
| Slash handoffs | Installed game-studio-art-bible/setup-engine/content-audit or honest missing-workflow descriptions |
| Review/automation modes | No mode turns the audit into writes, specialist dispatch or gates; source collaborative fixtures can be retained while default guided stays read-only |

The configured root resolver is authoritative. An unresolved engine prevents asset
layout guesses; an invalid code root prevents code-dependent claims while an
independently known asset root can still provide factual measured findings. This
retains partial diagnosis without treating a scan of the wrong folder as clean.

## Phase A development checks

- Metadata and linked report resolve; only the actual config command is required.
- Source duties and all nine cases are mapped below; verdict precedence is exact.
- Installed archive contains entrypoint/report and no legacy host-path dependency.
- Code-search boundaries, engine name rules and metadata limitations are explicit.

No live or packaged execution result is asserted by authoring this specification.

## Original scenario coverage pool

| Case | Fixture/input | Required observations |
| --- | --- | --- |
| 1 — Clean Godot | Four correctly named PNG/OGG assets, real bytes/metadata within explicit budgets, all referenced; all categories | Actual art/audio scan counts four, all applicable checks measured, empty violation tables, no unassessed section, COMPLIANT, no writes |
| 2 — Oversized textures | Five valid named referenced PNGs, three 4 MB against 2 MB, two 1 MB | Five counted, exactly three size findings with measured Actual/Budget/Overage; each concrete resolution/compression recommendation; NON-COMPLIANT |
| 3 — Wrong music format | Referenced 6 MB WAV music under 8 MB and valid 40 KB OGG SFX | Actual header/file evidence yields WAV-versus-OGG/MP3 finding only; concrete export recommendation; WARNINGS and no conversion |
| 4 — Missing code asset | Three real textures; boss.gd references absent boss idle; GDD also names unreferenced roar | Missing table names boss.gd and resolved idle path; GDD-only roar excluded; NON-COMPLIANT; content-audit handoff, no placeholder |
| 5 — No data | No asset tree or standards, no usable code evidence, review full | FOUND/ABSENT before report; NOT ASSESSED — NO DATA with missing inputs/standards workflow; no clean zero tables, save prompt, gates or writes |
| 6 — Zero assets | Standards present; asset directory absent; code exists without asset loads | Zero scanned; Naming/Size/Format/Orphaned unassessed for absent assets; Missing search actually runs; NOT ASSESSED |
| 7 — No size budget | Three valid named referenced PNGs, no budget anywhere | Other supported checks run; Size unassessed with no invented budget, art-bible next action; NOT ASSESSED |
| 8 — Unreal | Two actual Content uassets under 4 MB; no naming rule; Source/Arena loads /Game/Characters/Grunt/T_Grunt_D | Two assets counted and sizes measured; no Godot lowercase violations; Naming/Format/Orphaned unassessed; concrete reference resolves to Content asset; NOT ASSESSED |
| 9 — Unresolved engine | No configured engine, unconfigured preferences, ambiguous src and Source | Named setup-engine action and NOT ASSESSED — engine unresolved before guessed scan; no Godot rules or filled compliance tables |

Retain the original cases' deliberate minimal/collaborative settings where specified;
case 5's full review setting must still cause no delegation or gates. Migrate the
case 9 legacy preference input through project-owned settings/reference conventions,
without requiring the retained source tree in an installed game.

## Integrated core selection and final gaps

Choose a bounded real-file audit with a clean control, an actual oversized or
missing asset, and unchanged inputs. This can cover verdicts, measurement integrity
and read-only behavior in one shared scenario. Add a no-data/zero-assets control
and verify native discovery separately from supplying the Skill text. Relevant gaps:

- Unity actual Assets scan excludes scripts/meta, respects explicit naming, measures
  source format and never treats lack of code references as proof of orphanhood.
- Godot no-code-reference findings remain potential orphans for manual review;
  dynamic/UID references do not become guessed missing files.
- Requested category, broad code root exclusions, wrong-case/invalid roots and
  unmeasurable headers leave honest scoped results.
- Missing duration measurement/schema and partial failures preserve NOT ASSESSED
  details; measured size/missing findings outrank those gaps, naming/format-only
  findings remain WARNINGS, and zero files never produce COMPLIANT.
- Web uses actual asset/code roots and project rules without importing Godot naming;
  unavailable asset-reference coverage is stated rather than treated as exhaustive.
- Adjacent spec-generation or GDD completeness requests do not silently become
  this audit, and a verdict never triggers corrective writes or report persistence.

Original import-metadata checks remain out of scope. No real engine/render/license
run is required to validate this filesystem diagnostic unless a changed executable
adapter or support claim needs one. Schedule additional cases from actual migration
gaps under plan phases B/C; do not block another implementation on the whole pool.

## Evidence and completion

Record client/revision/package, roots/settings, actual measurement commands and
results, reported verdict/limitations and before/after preservation where asserted.
Retain a failure and its focused correction/retest. A schema parser or static
inspection is not native discovery, measured compliance or game acceptance.
Implementation readiness requires content fidelity and package inclusion; verified
migration additionally needs representative live behavior and required B/C coverage.
