# Task estimate output

Include all of the following with observed facts, explicitly labeled estimates
and missing evidence distinguished. Do not manufacture counts or past velocity.

## Task Estimate: <task name>

Generated: <date>. Restate the concrete task in one or two sentences.

### Complexity Assessment

| Factor | Assessment | Notes |
| --- | --- | --- |
| Systems affected | Actual names | Core, gameplay, UI or other domain |
| Files likely modified | Count and key paths | Name unmeasured candidates separately |
| Size of affected files | Nonblank lines; branch lines | Actual search counts; branching is a proxy, not measured complexity |
| New code vs modification | Estimated ratio or qualitative split | Basis |
| Integration points | Count | Actual interacting systems |
| Test coverage needed | Low / Medium / High | Gaps to address |
| Existing patterns available | Yes / Partial / No | Actual precedent |

List **Key files likely affected**, with each path and expected change. Future
files are proposed paths, not already measured files.

### Effort Estimate

| Scenario | Days | Assumption |
| --- | --- | --- |
| Optimistic | Half-day increment | Known approach, no surprises |
| Expected | Half-day increment | Normal pace, minor issues and review |
| Pessimistic | Half-day increment | Specific unknowns/delays surface |

Recommended budget: **expected days**. Keep optimistic ≤ expected ≤ pessimistic;
show a genuine range rather than only one number. A missing precedent widens the
uncertainty explanation, not an unexplained contingency multiplier.

### Confidence: High / Medium / Low

Name the drivers, including unresolved approach/requirements and historical
calibration limits. Unknown approach or core TBD requirements requires Low.

### Risk Factors

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |

### Dependencies

| Dependency | Status | Impact if delayed |
| --- | --- | --- |

### Suggested Breakdown

| # | Sub-task | Estimate | Notes |
| --- | --- | --- | --- |
| 1 | Research/spike if needed | Days | Resolve named uncertainty |
| 2 | Core implementation | Days | Defined task scope |
| 3 | Testing and validation | Days | Actual required coverage |
| | Total | Expected days | Reconciles with the recommendation |

### Notes and Assumptions

List scope boundaries, day/capacity assumptions, missing/binary/unreadable file
counts, absent/unusable sprint history, externally blocked time and risk allowance.
Do not hide missing evidence behind zero counts. Then give the brief budget,
confidence and largest-risk summary, COMPLETE verdict and applicable next steps.
