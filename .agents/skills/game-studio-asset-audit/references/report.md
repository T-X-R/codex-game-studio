# Report and verdict contract

Output in conversation only. Name category, resolved roots, actual standards and
the FOUND/ABSENT input inventory before the finding sections. Add unreadable,
invalid or unmeasurable details rather than treating them as absence or zero.

```markdown
# Asset Audit Report — [Category] — [Date]

## Summary
- **Total assets scanned**: [actual count]
- **Naming violations**: [observed count or NOT ASSESSED]
- **Size violations**: [observed count or NOT ASSESSED]
- **Format violations**: [observed count or NOT ASSESSED]
- **Orphaned assets**: [potential no-code-reference count or NOT ASSESSED]
- **Missing assets**: [confirmed missing reference count or NOT ASSESSED]
- **Sections not assessed**: [none, or each section/part and reason]

## Naming Violations
| File | Expected Pattern | Issue |
|------|------------------|-------|

## Size Violations
| File | Budget | Actual | Overage |
|------|--------|--------|---------|

## Format Violations
| File | Expected Format | Actual Format |
|------|-----------------|---------------|

## Orphaned Assets (no code references found)
| File | Last Modified | Size | Recommendation |
|------|---------------|------|----------------|

## Missing Assets (referenced but not found)
| Reference Location | Expected Path |
|--------------------|---------------|

## Recommendations
[Prioritized, concrete correction for each finding and next step for missing evidence.]

## Verdict: [NOT ASSESSED / COMPLIANT / WARNINGS / NON-COMPLIANT]
```

Only findings belong in violation tables; clean scanned files still count in the
summary. For partially assessed sections, report observed findings with the gap
explicitly beside the count. Do not populate a missing-data table with plausible
numbers. An applicable known section with zero findings differs from an unrun one.

Choose the overall verdict by this order, first match wins:

1. **NON-COMPLIANT** — at least one measured size-budget violation or confirmed
   missing code-referenced asset, even when other sections are unassessed.
2. **WARNINGS** — findings are limited to naming, format or potential orphans,
   even when other sections are unassessed. State the remaining gaps as well.
3. **NOT ASSESSED** — no findings above, but the requested scope was not assessed:
   no usable data, zero scanned assets, or any applicable section/part unassessed.
   Name each missing input/measurement. A non-applicable asset-type check needs
   its reason, not a fictitious pass or an unrelated prerequisite.
4. **COMPLIANT** — at least one asset scanned, every applicable section assessed
   and no findings. Qualify this by the actual category/code-search scope; it is
   not certification of untested import settings or game completeness.

Recommend exact corrections for naming/format issues. A size recommendation
names a target resolution or compression approach and the budget to remeasure;
do not promise a guessed output size. No automatic fix, deletion, conversion,
placeholder creation, saved report, agent dispatch or director gate follows a verdict.
