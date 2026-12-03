---
name: game-studio-ux-review
description: Review a game's screen or flow UX specification, HUD design, or interaction pattern library for completeness, accessibility commitments, GDD alignment and readiness for visual design or UI implementation. Report findings without editing the documents.
---

# Review game UX documents

This is a read-only advisory review. Write no reports, statuses, checkpoints or
fixes; spawn no agents and invoke no director gates. Review mode does not change
these boundaries or produce a gate-skip message. Assess the actual saved document
before visual design/UI implementation, after UX authoring or major revision, or
as evidence for the applicable Production readiness review. A prior author's
self-check is not this review's result. Approval concerns design-document readiness,
not a tested implementation, accessibility certification or stage advancement.

## 1. Resolve target and checklist

| Target | Documents |
| --- | --- |
| File path | That one document |
| `hud` | `design/ux/hud.md` |
| `patterns` | `design/ux/interaction-patterns.md` |
| `all` | Enumerate every file in `design/ux/` and review each document |
| No target | Ask which spec to review; do not choose an unrelated file |

A missing or unreadable target yields **NOT ASSESSED**, naming the path and reason,
without a fabricated checklist. With `all`, report an empty collection explicitly
rather than approving zero reviewed documents. Do not silently skip unreadable
files. After completing the assessments, present the summary table first:
`File | Verdict | Primary issue`, then each full report.

The `> **Template**:` line selects the checklist: `UX Spec` → 3A, `HUD Design` →
3B, `Interaction Pattern Library` → 3C. Without that line, assume by filename:
`hud.md` → 3B, `interaction-patterns.md` → 3C, any other document → 3A. State the
assumed checklist and reason. An unrecognized Template value is unresolved;
clarify its type rather than silently choosing an unrelated checklist. Do not
invent a fourth checklist for the project accessibility requirements document;
it supplies review context.

## 2. Read cross-reference evidence

Read `node .game-studio/run.cjs config get --json` for effective workflow and
platform settings with provenance. Workflow tier affects the missing-pattern
rule below; review mode does not select a different review or bypass checks.

1. Resolve supported inputs from the effective platform block: keyboard/mouse for
   PC or Web targets, gamepad for Full/Partial gamepad support, touch for
   Full/Partial touch support, plus primary input. Preserve explicit unsupported
   and partial-support distinctions. If no platform block is configured, read the
   Input & Platform section and explicit Input Methods in
   `docs/technical-preferences.md`. If neither source is configured, fall back to
   the spec header and label this evidence source. Project context outranks the
   header: a gamepad omission from the spec is a finding, not a smaller check set.
   If no source establishes inputs, keep the coverage gap visible.
2. Read the actual committed tier and feature targets in
   `design/accessibility-requirements.md`. An absent, unreadable, placeholder or
   uncommitted target supplies no criterion. A tier in the reviewed spec's header
   is an assumption, not a replacement project commitment.
3. Read `design/ux/interaction-patterns.md` when present; compare actual entries
   and behavior rather than accepting a component's claim of consistency.
4. Read UI Requirements from every GDD referenced in the header, using headings
   then complete relevant ranges. For HUD, also inspect the systems index and
   actual system GDDs so its ALL-systems inventory is assessable. A missing UI
   heading does not establish that a system is headless; retain the coverage gap
   unless evidence justifies its exclusion. Separate unknown source requirements
   from known requirements omitted by the spec.
5. Read `design/player-journey.md` when present to check arrival/context claims.
   Its absence alone does not remove the player-perspective completeness checks.

Read the complete target, then only its applicable checklist:
[3A screen/flow](references/ux-spec.md), [3B HUD](references/hud.md), or
[3C interaction patterns](references/patterns.md). Preserve every applicable check;
a heading or tick mark is not evidence its body satisfies a criterion. Validate
claimed data ownership, timing, platform coverage and self-contained QA criteria
against actual content. Record justified non-applicability instead of inventing
features; never infer it from an omitted section.

## 3. Judge dimensions and verdict

Distinguish an absent criterion from a defect against a known criterion. For
example, missing contrast requirements against a committed Standard tier is a
specific gap; an absent committed tier makes accessibility NOT ASSESSED. Still
report independently assessable structural defects and other known failures.

- Accessibility with no committed tier: **NOT ASSESSED**, naming the missing path
  or unresolved commitment. Carry any header tier as an explicit assumption;
  recommend establishing it through the accessibility authoring workflow. Never
  call it COMPLIANT against an absent standard. COMPLIANT here means the written
  requirements match the committed targets, not that the product has been tested.
- Pattern Library for HUD: **N/A — no pattern library checklist for this document
  type**; exclude it from the applicable dimension count.
- Pattern Library for a screen spec when the library is absent: **N/A — interaction
  pattern library not required at this tier** only at minimal workflow. At standard
  or full: **NOT ASSESSED — design/ux/interaction-patterns.md not found**. Unknown
  workflow is not grounds for claiming the minimal exception.
- For a pattern library, run its actual 3C completeness and consistency checks,
  including current UX specs' required game patterns. Do not compare the library
  to a nonexistent second copy. Report dimensions with no type-specific checklist
  as N/A, with reason; missing required evidence is NOT ASSESSED, never N/A.

Select one verdict with precedence:
**MAJOR REVISION NEEDED > NEEDS REVISION > NOT ASSESSED > APPROVED**.

- **APPROVED:** applicable checks show a complete, consistent design ready for
  visual design/UI handoff; no blocking defect or unassessed applicable dimension.
- **NOT ASSESSED:** no stronger revision finding, but the file or a required
  comparison criterion could not be assessed. Name the missing input for each.
- **NEEDS REVISION:** specific fixable gaps before handoff; an empty accessibility
  section or missing async loading/empty/error states is not automatically a
  fundamental redesign. Preserve simultaneous NOT ASSESSED dimensions in the report.
- **MAJOR REVISION NEEDED:** fundamental scope, player-need or completeness issues
  requiring significant rework. Explain that severity with concrete evidence.

## 4. Present the review

For each readable target, include:

- **UX Review: [Document Name]**, date, actual reviewer, document path, checklist
  3A/3B/3C and selection basis, platform target and input authority, accessibility
  tier with committed/assumed provenance.
- **Completeness: X/Y sections present**, itemized results and missing content;
  separate section presence from content quality. Use the selected checklist's
  actual denominator.
- **Quality Issues: N found**. Each numbered finding has title, BLOCKING/ADVISORY,
  **What's wrong**, **Where** (section/path) and a concrete **Fix**.
- **GDD Alignment: ALIGNED / GAPS FOUND / NOT ASSESSED / justified N/A**;
  per-GDD covered/total requirements and specific omissions or missing evidence.
- **Accessibility: COMPLIANT / GAPS / NON-COMPLIANT / NOT ASSESSED**;
  target tier and specific findings. No committed tier cannot be COMPLIANT.
- **Pattern Library: CONSISTENT / INCONSISTENCIES FOUND / NOT ASSESSED / N/A**;
  findings or the explicit type/tier exception above.
- One **Verdict**, **Blocking issues: N**, **Advisory issues: N**, and
  **Dimensions not assessed: N**, naming each and its missing input. Count actual
  applicable dimensions (spec quality/completeness, GDD alignment, accessibility,
  pattern consistency as applicable), excluding N/A; do not always divide by four.

For a missing target, give its path, NOT ASSESSED and remedy only, without making
up item counts or checklist results. Never convert missing input into approval.

## 5. Offer the verdict-specific handoff

- APPROVED: recommend the installed `$game-studio-team-ui` workflow's Visual Design
  phase before UI implementation coordination. This review does not execute it.
- NOT ASSESSED: name the missing input per dimension and its remedy, such as
  `$game-studio-ux-design accessibility` for a committed tier or the exact GDD
  requirement path. Do not recommend team-ui handoff or a different verdict after
  rerunning unchanged missing inputs.
- NEEDS REVISION: identify the concrete fixes, offer help only if wanted, then
  rerun `$game-studio-ux-review` after changes. Do not auto-fix.
- MAJOR REVISION NEEDED: return to `$game-studio-ux-design` for the named sections.

Check that a named destination Skill is installed before offering its invocation;
otherwise describe the intended owner/action and missing dependency. Keep this
review read-only; any later authoring requires its own actual user instruction.
The verdict is advisory: the user may proceed despite documented risks, but that
choice does not rewrite findings, imply acceptance or turn them into APPROVED.
