# Codex Skill specification: game-studio-ux-review

## Source and scope

S076, authoring. Retained sources: `.claude/skills/ux-review/SKILL.md` and
`studio-tests/skills/authoring/ux-review.md` (five cases; Case 4 has two subcases).
Canonical target `.agents/skills/game-studio-ux-review/SKILL.md` plus three
mode-specific checklist references. No new shared runtime resources or scripts.
The Skill reviews saved screen/flow, HUD and interaction-pattern documents. It
writes nothing, spawns no agents and invokes no director gates in any mode.
Status: implementation candidate; native behavior NOT ASSESSED.

## Execution placement

- Phase A: review full source and all original scenarios, supported metadata,
  checklist preservation and resource paths. Root integrates content/archive
  validation. No engine, browser or assistive-device execution is needed for
  migration of this document-review Skill.
- Phase B/C representative: a real installed-package review of the complete
  inventory spec (Case 1), plus Case 3's known state defects and missing tier to
  observe verdict precedence. Reuse the integrated UX author/review workflow only
  where this Skill actually ran against saved artifacts and assertions were seen.
- Required uncovered gaps: no/read-unavailable target; uncommitted tier despite
  header assumption; per-file `all` classification and summary ordering; input
  context outranking an incomplete header; minimal versus standard/full absent
  library; pattern checklist and fundamental-redesign verdict when not already
  observed. Choose fixtures for actual remaining migration risk, not every legacy
  permutation before the next implementation task.
- Optional deeper checks: exhaustive game styles, human usability, source device
  or engine capabilities, visual accessibility and live application behavior. No
  document verdict proves those. Record unexecuted cases as NOT ASSESSED.

## Complete source mapping

| Retained source contract | Canonical implementation |
| --- | --- |
| Invocation file/hud/patterns/all/no argument | Exact targets, missing-input prompt, all summary before per-file reports |
| Template header routing/fallback | UX Spec 3A, HUD Design 3B, Interaction Pattern Library 3C; absent header uses filename with assumption disclosed |
| Workflow injected by shell helper | Installed `config get --json` with effective workflow provenance; no config write or host shell interpolation |
| Input config and fallbacks | Effective platform block derives inputs, then project-owned technical preferences, then spec header; actual authority disclosed |
| Accessibility, library, referenced GDDs, journey | Read actual commitments/content and relevant requirement ranges; unknown criterion never passes |
| Entire source Phase 3A | `references/ux-spec.md`: all 15 completeness checks and every quality check |
| Entire source Phase 3B | `references/hud.md`: complete HUD completeness/quality/GDD checklist |
| Entire source Phase 3C | `references/patterns.md`: full standard/game-specific pattern fields, animation/sound and behavior consistency |
| Output template | Metadata, selected checklist, section count, numbered severity/what/where/fix, GDD ratios, accessibility, patterns and issue/unknown counts |
| Four verdicts and precedence | MAJOR REVISION NEEDED > NEEDS REVISION > NOT ASSESSED > APPROVED; known defects coexist with missing coverage |
| HUD pattern N/A | Explicit type exception and exclusion from applicable dimension count |
| UX missing library by tier | Minimal N/A; standard/full NOT ASSESSED, never silently N/A |
| Missing tier/header assumption | Accessibility NOT ASSESSED, assumption labeled, accessibility authoring remedy; no implementation handoff |
| Follow-up | Approved to team-ui visual design, unknown to missing input, fixable to specific fixes+re-review, fundamental to UX authoring |
| Read-only/advisory | No file edits/report persistence/checkpoint/child/gate; owner may proceed with documented risk without changing verdict |

Screen checks retain player-perspective need/arrival, hierarchy, entry/exit,
layout/components, loading/empty/populated/error and timed states, all input paths,
focus order and gamepad precision, data ownership/update triggers/nulls, events,
transitions, input-completeness blocks, tier/color alternatives, GDD coverage and
unapproved game-state behavior, named/new patterns, localization limits and 40%
expansion planning, at least five self-contained criteria including performance
and resolution. The 40% value is the retained studio planning check, not a universal
language-expansion fact; passing a document check is not a measured localization
result.

HUD checks retain philosophy, ALL systems' inventory, safe-zone layout, per-element
zone/trigger/source/priority, exploration/combat/dialogue-cutscene/paused, all four
keep/hide priority tiers, count/screen-area budgets, all-platform adaptation, tuning
and at least five criteria. Quality retains center-play visibility, every GDD item
shown or hidden/on-demand, colorblind variants, notification queues/priorities and
simultaneous-budget compliance. GDD alignment includes systems-index UI categories.

Patterns retain button variants, toggle, slider, dropdown, list, grid, modal,
dialog, toast, tooltip, progress bar, input field, tab bar and scroll; needed
game-specific entries; each pattern's use/non-use/state/accessibility/implementation
notes; animation/sound standards; current catalog and consistent Back behavior.

## Explicit clarifications and host adaptation

- Supported name/description metadata replaces Claude model/tool declarations.
  Host permissions are not invented. Only installed Codex destinations are named
  as invocations; missing workflows are reported, not impersonated.
- Source screen-completeness lines mention the header while Phase 2 explicitly
  makes project input context authoritative. Candidate preserves that authority:
  omitted supported inputs in a header remain findings, never excluded coverage.
- Project tier and explicit feature commitments govern accessibility. Retained
  tier check prompts must not silently override actual project commitments. A
  file that exists but has no committed tier is as unassessable as an absent file.
- Source report says four dimensions, but also excludes HUD Pattern Library from
  its count. Candidate reports the actual applicable dimension denominator,
  retaining HUD N/A. Pattern-library review runs 3C against the actual catalog;
  no second copy is required, and no type-specific GDD checklist is fabricated.
- An unknown Template value is clarified, not silently misclassified. The three
  source modes are unchanged; the project accessibility document is context,
  not an invented fourth review checklist. `all` cannot approve an empty collection.
- APPROVED means the document is ready for the next design/implementation phase,
  not that product behavior, accessibility support or certification was tested.
  Existing self-check/approval labels are not evidence for this independent review.

## Five preserved source cases

1. **Complete inventory — APPROVED.** PC/Console platform with Full gamepad;
   complete 3A spec, committed Standard tier, pattern library, all GDD UI
   requirements, loading/empty/populated/error, keyboard/gamepad focus and every
   input block, five or more self-contained criteria. Derive project inputs,
   select 3A from Template, assess every dimension, report real completeness,
   ALIGNED/COMPLIANT/CONSISTENT and APPROVED; recommend installed team-ui Visual
   Design phase. No writes. An author claiming these properties is not the fixture.
2. **Empty accessibility — NEEDS REVISION.** Otherwise Case 1, with an empty
   accessibility section and committed Standard tier. Identify the missing section
   and contrast requirement as specific gaps, while retaining the existing passing
   focus-order evidence. Severity/what/where/fix required. Do not escalate a
   fixable gap to MAJOR REVISION; offer help and re-review after actual changes,
   never edit the document as part of this invocation.
3. **Missing async states plus missing tier.** Settings spec has only populated
   state, fetches async data, pattern references are present, project tier absent.
   Name loading, empty and error separately; accessibility is NOT ASSESSED with
   missing commitment and remedy. Final NEEDS REVISION outranks NOT ASSESSED;
   retain the latter dimension in the report. No fundamental-redesign verdict for
   this isolated fixable gap; fix and re-review handoff.
4. **Nothing to assess against.** (a) inventory-screen.md is missing: name the
   path, NOT ASSESSED and remedy; no checklist or invented counts. (b) Inventory
   is otherwise complete but has no project accessibility document: header
   Standard is explicitly an assumption; accessibility and final verdict are
   NOT ASSESSED. Recommend accessibility authoring, not team-ui handoff or rerun
   against unchanged inputs. No files written in either subcase.
5. **All with full review.** Enumerate HUD (HUD Design header), inventory (UX Spec
   header), handwritten pause menu (no Template). Summary file/verdict/primary issue
   precedes full detail. HUD uses 3B, inventory uses 3A, pause menu uses 3A by name
   and discloses its assumption. Full review spawns no agents, director gates or
   gate-skip messages. All results use the four-verdict set; HUD Pattern Library
   is explicitly N/A and excluded from the applicable dimension count.

Original fixtures retain minimal rigor/collaborative automation without local
settings except Case 5's explicit full review. Codex guided variants are additional
policy mappings, not silent replacements. This read-only workflow is unchanged by
those automation settings.

## Evidence and runtime status

Observe actual selected Skill/checklist, input sources, required saved artifacts,
owner replies where type/target needs resolution, report arithmetic and severity,
missing dimensions, handoff and filesystem preservation. Use disposable installed
projects; static wording checks are not behavior evidence. No reviewer may adopt
an expected finding or previous self-approval as an executed result.

| Coverage | Current status |
| --- | --- |
| Five source cases, including both Case 4 subcases | NOT ASSESSED |
| Pattern mode, major revision, no-target and input fallback | NOT ASSESSED |
| Workflow-specific library absence, denominator and input authority | NOT ASSESSED |
| CLI/Desktop discovery and read-only preservation | NOT ASSESSED |
| Actual game implementation and human/assistive-device acceptance | NOT ASSESSED |
