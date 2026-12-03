# Analysis checks, calculations and report

## CPU

List relevant `_process`/Update/Tick or the actual framework's frame callbacks and
their supported cost estimates. Inspect nested large-collection loops, hot-path
string work, per-frame allocations, entity search/sort, and per-frame physics
raycasts/overlaps. Tie each candidate to actual counts, frequency and code location;
O(n*m) describes scaling, not a measured frame cost.

## Memory

Inspect large structures and growth, texture/asset memory estimates, pooling versus
instantiate/destroy, references that outlive their owner, cache size and eviction.
Use actual format/dimensions/mips/compression/retention evidence for estimates.
Disk bytes are not automatically resident memory; a reference is not a proven leak.

## Rendering

When applicable, assess draw calls, overlapping transparent overdraw, shader
complexity, particles, missing LODs and occlusion. Distinguish static candidates from
actual renderer counters/passes/visibility. A justified worst-case estimate names
assumptions; do not present it as measured demand on the target device.

## I/O

Inspect save/load costs and sync/async asset-loading patterns, plus network message
frequency/size where applicable. State actual timing/counter sources or estimation
inputs, including relevant concurrency and load. Unknown load time is not zero.

## Comparison and enforcement

For an applicable upper-bound budget B and supported current value C, show remaining
headroom B-C in the same units and, only for positive B, 100*(B-C)/B percent. Keep
measured and modeled values separately labeled; negative headroom is over budget.
Use the project's own warning margin if stated; do not invent one to label WARNING.
Budget absence or missing current evidence/model is NOT ASSESSED for the comparison.
An estimate's result remains qualified, especially when policy is block.

Under warn, report supported violations as findings; under block, flag blockers
and the Polish-gate policy implication without claiming that gate ran. Under off,
retain values/status as informational and suppress budget-violation findings and
fix recommendations based on those violations. Missing evidence remains missing
under every enforcement setting. Independent actual correctness defects are not
erased by a disabled budget policy.

## Complete report

```markdown
## Performance Profile: [System or Full]
Generated: [Actual date]
[Scope, effective enforcement/workflow, input inventory and evidence provenance]

### Performance Budgets
| Metric | Budget | Estimated Current | Status |
| --- | --- | --- | --- |
| Frame time | [Actual source/value or missing] | [Measured/model estimate or unknown, labeled] | [OK/WARNING/OVER/NOT ASSESSED] |
| Memory | [Actual target] | [Supported value or unknown] | [Actual status] |
| Load time | [Actual target or missing] | [Supported value or unknown] | [Actual status] |
| Draw calls | [Actual target] | [Supported value or unknown] | [Actual status] |
[Other applicable budgets, including network or per-system targets]

### Hotspots Identified
| # | Location | Issue | Estimated Impact | Fix Effort |
| --- | --- | --- | --- | --- |

### Optimization Recommendations (Priority Order)
1. **[Title]** — [Supported issue]
   - Location: [file:line]
   - Expected gain: [Evidence/model and assumptions, or the measurement needed]
   - Risk: [Low/Med/High]
   - Approach: [Specific strategy]

### Quick Wins (< 1 hour each)
- [Actual bounded candidates; estimates, not elapsed time claims]

### Requires Investigation
- [Actual runtime profiling needed, target device/workload and comparison criteria]

### Deferred to Polish
[Include only when selected: actual item, owner/decision, remaining impact/evidence]
```

Do not fill mandatory cells with fictional estimates. Recommendations need a
defensible impact model; when inputs are missing, specify how to measure the
candidate before committing to optimization. Never optimize on intuition alone.
Compare equivalent build/workload/hardware before claiming measured improvement.
Preserve failures, invalid runs and not-assessed sections in both summary and file.
