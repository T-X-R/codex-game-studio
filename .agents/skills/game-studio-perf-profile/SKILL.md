---
name: game-studio-perf-profile
description: Analyze a game's code and available profiling evidence against actual performance budgets, identify ranked bottleneck candidates and produce a saved profiling report. Use for a named system or full project performance assessment; static estimates remain distinct from runtime measurements.
---

# Profile performance candidates

## 0. Resolve policy and scope

Accept a system name or `full`. Resolve missing/ambiguous scope from the explicit
request or ask before dependent work. Do not silently audit an unrelated system.
Use the installed CLI from the actual project root, or a known toolkit command with
`--project` naming that root when the session started in a subfolder. Locate the
nearest initialized project rather than resolving `.game-studio/run.cjs` relative
to an arbitrary nested working directory.

Read `node .game-studio/run.cjs config get --json` for effective performance.enforce,
automation/always-ask policy, workflow and engine context, retaining provenance.
The local allowlisted enforcement override applies. Recognize only warn (default),
block and off; surface an invalid value and use warn for this assessment rather
than silently inventing semantics or changing configuration.

| Enforcement | Interpretation |
| --- | --- |
| warn | Budget violations are findings, not policy blockers; CI is intended to log without failing |
| block | Budget violations are blockers/release-stopping under the configured policy; the Polish gate must treat supported over-budget results as failures |
| off | Report values and budgets informationally; do not raise budget violations as findings or fix recommendations |

All settings use the same measurements/estimation rules. This report does not alter
CI, execute a gate or prove it failed. Qualify static estimates and missing runtime
evidence even under block. No director gate or agent dispatch occurs, whatever the
review mode. Guided scope reuses authorization; unresolved architecture, feature
scope and risk-acceptance decisions remain the owner's choices.

## 1. Inventory inputs and authoritative budgets

Record FOUND/ABSENT for relevant source, data, existing profiler traces/results,
prior reports and budget/design records; distinguish unreadable/invalid inputs.
Resolve code root through `node .game-studio/run.cjs config get engine_row --json`,
honoring actual state, overrides and exclusions rather than assuming src.
If no usable implemented surface or profiling data exists, stop with
`NOT ASSESSED — NO DATA`, name missing inputs and the available implementation/
profiling next action. Budgets alone cannot create a filled performance report.
For partial input, mark each unsupported section NOT ASSESSED with its actual gap.

Read these four committed budget keys from effective config before prose fallback:
performance.target_framerate, performance.frame_budget_ms,
performance.draw_call_limit and performance.memory_ceiling_mb. The view-all command
returns them together; single-key reads are also valid. Read source provenance and
ignored-local annotations: budget values are project agreements, not the local
enforcement setting. A subfolder must not make configured budgets appear absent.

For fields absent/empty in configuration, inspect actual design documents and
project AGENTS.md for agreed frame/FPS, total/per-system memory, load-time, draw-call
and applicable multiplayer bandwidth targets. Record each source. Config beats
conflicting prose; retain that conflict. Invalid/conflicting budgets are not a
reason to manufacture a replacement. If only a target FPS is given, show the
derived 1000/FPS frame budget and its provenance; an explicit frame-budget value
wins rather than a rounded template 16.67 ms.

No applicable budget means `NOT ASSESSED — no budget set`, never an OK row or
headroom against a template placeholder. Missing measurements differ from missing
budgets; name both where applicable. Do not silently adopt engine/role defaults as
the project's committed performance target.

## 2. Analyze all applicable surfaces

Follow [analysis and report](references/analysis-and-report.md) for every CPU,
memory, rendering and I/O check. Inspect actual scoped code and available traces,
not file names or reported averages alone. Cite file:line and named build/hardware/
workload where observed. Preserve raw evidence and prior reports for comparison.

Static analysis identifies candidates. Provide traceable cost models/complexity,
input counts and explicit assumptions for estimates; identify missing values rather
than inventing milliseconds, MB, draw calls or gains. A node count alone is not
measured draw calls; a nested loop alone cannot establish frame-time headroom.
Runtime profiling on target hardware confirms impact. No profiling session, game
execution, code optimization or new dependency is implied by reading existing data.

## 3. Report and save

Use the complete reference format. Rank findings by supported impact/effort, with
location, expected gain/model, risk and approach. Preserve every NOT ASSESSED row.
Summarize up to the actual top three hotspots, supported estimated/measured headroom
for each set budget and a next action. If no budget, say
`no budget set — headroom not assessed`; if no current observation/model, say so
instead of calculating headroom from zero.

Name `production/polish/[scope]-report-[date].md`, using a safe scope label and actual
date, the same destination used by team-polish. Present the report and reuse actual
save authorization in guided mode; collaborative mode retains draft/named-path
review when not already authorized. If scope is read-only or the save is declined,
write nothing, including directories, and say the report is unsaved. Otherwise
preserve unrelated content and verify the actual saved file. No report can silently
drop its gaps on the way to disk.

## 4. Decide significant effort and hand off

Only if a hotspot has M or L fix effort, present its analysis and obtain a decision
per item, reusing an already explicit choice:

- A — implement now or schedule. At minimal workflow there are no sprints: use the
  brief's build order. At standard/full use the installed sprint-plan update workflow
  for scheduling. Actual implementation needs its own agreed scope and measurements.
- B — reduce feature scope through the installed scope-check workflow.
- C — accept the performance hit and defer to Polish, recording the real decision,
  owner and issue under Deferred to Polish. This does not fabricate a passing
  measurement or automatically waive a block-policy release requirement.
- D — escalate architectural change through architecture-decision with the actual
  technical owner. Do not author/accept an ADR or run a gate automatically.

Offer these concrete choices through the host; unavailable interaction leaves a
pending decision, not inferred acceptance. Update a saved report with actual choices
within its authorization. Do not mutate a sprint/brief merely because it is named
as the recommended route. If a named downstream Skill is unavailable, disclose the
dependency and action instead of inventing execution.

Close every generated report with `Verdict: COMPLETE — performance profile generated`
and actual saved path or explicitly unsaved state. This means analysis/report
delivery, not budget compliance, implemented optimizations or runtime validation.
All-no-data stays NOT ASSESSED instead. Recommend architecture-decision for structural
changes, scope-check for reductions and workflow-appropriate scheduling. No code
rewrite, scope change, accepted performance hit or actual gate follows automatically.
