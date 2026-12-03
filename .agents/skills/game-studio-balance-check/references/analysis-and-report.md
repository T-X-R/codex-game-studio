# Domain analysis and report

Every domain first compares each named value against its actual registry/GDD
target. Missing inputs make the dependent check NOT ASSESSED, not zero or healthy.

## Combat

- Calculate every weapon/ability's DPS at each power tier using the actual attack,
  reload, cooldown, uptime and resource rules that affect it.
- Calculate time-to-kill at each tier against the specified targets/defenses.
- Identify options strictly better than every alternative under the actual relevant
  constraints, not merely a higher raw damage number with an ignored tradeoff.
- Check whether defenses can create unkillable states under the given rules.
- Evaluate actual damage-type/resistance interactions and their intended targets.

## Economy

- Map all observed resource faucets/sinks and their flow rates/units.
- Project accumulation over time from stated acquisition, spending and recurrence.
- Check executable-in-design infinite resource loops and their preconditions.
- Compare sink growth with generation growth and the intended economy targets.
- Identify items never worth purchasing under actual price/benefit alternatives.

## Progression

- Plot or tabulate XP and power curves using actual formulas/data and named axes.
- Identify dead zones against intended progression timing, not an invented interval.
- Identify abrupt power spikes and compare them with intended milestone rewards.
- Check content gates against expected player power at the relevant point.
- Evaluate skip/grind strategies against intended pacing and prerequisites.

## Loot

- Calculate expected acquisition time per rarity tier from actual probabilities,
  attempt rates, eligibility and conditional mechanics.
- Verify pity-timer math including reset/guarantee rules; don't use a memoryless
  geometric estimate when the specified distribution changes with attempts.
- Check whether any loot is strictly useless at a relevant progression stage.
- Compare inventory pressure with acquisition, consumption/discard and capacity.

## Complete output

```markdown
## Balance Check: [System Name]

### Data Sources Analyzed
- [Every file actually read; relevant registry/source/revised provenance]

### Health Summary: [NOT ASSESSED / HEALTHY / CONCERNS / CRITICAL ISSUES]
[Scope, decisive findings and named gaps]

### Outliers Detected
| Item/Value | Expected Range | Actual | Issue |
| --- | --- | --- | --- |

### Degenerate Strategies Found
[Actual strategy, preconditions, numeric evidence and why problematic]

### Progression Analysis
[Graph or table with axes/units and target comparison; applicable gaps or N/A reason]

### Recommendations
| Priority | Issue | Suggested Fix | Impact |
| --- | --- | --- | --- |

### Values That Need Attention
[Specific values, suggested adjustments and rationale; unjudged values named separately]
```

An unassessed target-dependent section contains its reason and missing source,
not an empty table that implies zero findings. Clean measured tables can have no
finding rows while retaining their actual denominator and scope. Include every
unjudged value without treating it as an outlier.

Choose the first matching Health Summary:

1. **CRITICAL ISSUES:** a demonstrated degenerate strategy dominating every
   alternative, stalled/impossible progression, or a sinkless economy loop.
2. **CONCERNS:** outliers/curve problems fixable by tuning, without a critical-kind
   finding. Show the actual violation; a high-looking number alone is insufficient.
3. **NOT ASSESSED:** no usable data, missing target-dependent coverage or any value
   with no stated target. Name each; do not invent ranges to reach HEALTHY.
4. **HEALTHY:** every value judged against an actual target, no outliers or
   degenerate strategies, and applicable progression within stated targets.

Finding verdicts retain missing-data warnings alongside them. A single noncritical
outlier is CONCERNS, not CRITICAL. HEALTHY is scoped to this analysis and its inputs,
not independent playtesting, a director gate or approval to ship.
