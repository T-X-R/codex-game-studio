# Gap computation, full report and next steps

Render **System | Content Type | Specified | Found | Gap | Status**, with source
inventory/scan traceability. For a positive, comparable specified count S and actual
found count F: Gap = S−F. Classification uses the unrounded ratio:

| Condition | Row status |
| --- | --- |
| F ≥ S | COMPLETE |
| 0.5×S ≤ F < S | IN PROGRESS |
| 0 < F < 0.5×S | EARLY |
| F = 0 after an actual complete scan | NOT STARTED |

Use numeric counts or cardinality of an explicit named list; no guessed denominator.
Keep surplus F>S visible (negative gap), rather than silently clamping the source's
formula. A specified zero has no percentage; explain that there is no positive
count to audit. Unspecified rows are design gaps, excluded from numerical totals.
A Found NOT ASSESSED row has no Gap/Status and no high-priority inference, and stays
out of both totals; name every excluded row in the summary.

HIGH PRIORITY when a NOT STARTED/EARLY system is MVP/Vertical Slice-tagged, or when
actual index dependency evidence says the gap blocks downstream systems. Do not
flag unassessed rows as not started. Give the priority rationale, not only a label.

Totals sum only comparable assessed rows; report sumS, sumF and (sumS−sumF)/sumS×100.
No positive assessed denominator means no overall percentage. Use actual arithmetic
through `plan pct` for nonnegative part/whole when helpful; it does not accept signed
parts. For surplus, compute the positive magnitude then label the negative gap,
or use explicit exact arithmetic; never pass a negative value as a CLI argument.
Mixed known/unknown rows retain known findings but the run closes NOT ASSESSED with
its missing coverage. A qualitative Unspecified design gap alongside fully assessed
numeric rows is reported as such; the source Case4 still permits a completed audit
of the measurable rows, without inventing a value for the unspecified content.

## Full report for full/single-system modes

Present the table and summary, then the complete report at the concrete dated path
within actual write authority. Preserve these sections:

# Content Audit — [actual date]

## Summary
Total specified and systems count; Total found; Gap count and percentage; Scope
(full/single system, all GDD sections/standard required sections); **Not audited at
this tier** at standard (list actual excluded counts or none); actual data coverage
and excluded unknown/unassessed rows.

> Counts are approximations based on file scanning; shipped versus editor/test
> assets may not be distinguishable. Manually verify HIGH PRIORITY gaps.

## Gap Table
System | Content Type | Specified | Found | Gap | Status.

## HIGH PRIORITY Gaps
Actual systems and their MVP/Vertical Slice/dependency rationale.

## Per-System Breakdown
System name, actual GDD path, audited content types, matched definition paths/names,
scan coverage and limitations. Include the planned inventory/source-section evidence.

## Recommendation
Prioritize highest-gap HIGH PRIORITY systems; recommend only the number of concrete
useful actions the evidence supports, not invented rows to fill three slots.

## Unspecified Content Counts
Actual GDD/type/source with qualitative but uncounted content; design-system can
clarify counts. Keep this distinct from unresolved implementation scan.

## Persistence, verdict and follow-up

An explicit report request can authorize the shown dated report in guided mode;
collaborative mode asks for its concrete path. Save only the report; do not modify
assets, definitions, registry or backlog. A same-day existing report needs a scoped
update/other name decision if it would replace different work; preserve user edits.
Declining optional save leaves the assessed table in conversation, not a fake saved
path. COMPLETE describes the audit, not approval of the content or report persistence.

For `--summary`, show table and summary only and end with “Run
$game-studio-content-audit without --summary to write the full report.” No write or
write prompt; retain domain verdict and named coverage limits.

After an authorized save, offer to create backlog stories for selected gaps. If
accepted, suggest concrete story titles and the actual create-stories epic target
or quick-design for an appropriately small gap, checking installed availability.
Do not create stories as an implicit side effect. Recommend:
- Missing/Unspecified counts → design-system for the affected GDD. For a NOT STARTED
  MVP system, check whether counts need clarification rather than claiming an
  already explicit count is missing; its actual implementation gap stays visible.
- Overall measured gap >50% → sprint-plan for scheduling content work.
- HIGH PRIORITY gaps → create-stories for the actual relevant epic.
- Missing systems index → map-systems; unresolved engine/root → setup-engine or
  actual project root clarification, not another audit of unchanged missing data.

Close **Verdict: COMPLETE — content audit finished** for a meaningful assessed audit,
or **Verdict: NOT ASSESSED — NO DATA** when required design inputs/counts or Found
observations could not be obtained. Never COMPLETE over an empty table or a missing
root, and never treat a count-complete row as playable/quality/human acceptance.
