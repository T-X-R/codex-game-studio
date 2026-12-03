---
name: game-studio-balance-check
description: Analyze a game's combat, economy, progression or loot data against registry and design targets to find outliers, broken curves and degenerate strategies. Use for balance diagnosis and a prioritized tuning report, not automatic balancing or design approval.
---

# Check game balance

## 1. Establish the requested domain

Accept a system name or the entire supplied data-file path, including spaces.
Combat covers DPS/TTK/resistances; economy covers faucets/sinks/pricing;
progression covers XP/power/gates; loot covers rarity/pity/inventory pressure.
For an explicit path, read that exact scoped file and infer its domain from actual
content. If no domain is supplied or inferable from an already explicit request,
ask which system before dependent analysis. Do not silently select combat.

Read `node .game-studio/run.cjs config get --json` for effective automation,
always-ask policy and actual engine/project context. This analysis spawns no agents
or director gates, including at full review mode. Guided mode reuses settled scope
and decisions; it does not select a tuning change or report save on the user's behalf.

## 2. Inventory and read actual data

Read relevant files under `assets/data/` (`data/` for the Web game convention) and
`design/balance/`, respecting actual project paths or the explicitly supplied file.
List required input groups and record FOUND/ABSENT; distinguish invalid/unreadable
files. Do not scan toolkit templates as the user's tuning data. List every file
actually read, including registry/GDDs, in Data Sources Analyzed.

Each section with missing required inputs is `NOT ASSESSED — NO DATA`, naming
what is missing. If all required inputs are absent, stop with that whole verdict,
identify the missing data/design sources and the available workflow that produces
them. Do not invent a report of numeric results or estimate missing inputs from
adjacent artifacts. Partial data permits only the analyses it actually supports.

## 3. Establish authoritative targets

Read `design/registry/entities.yaml` before the GDD when it exists. Use its actual
constants and formulas: constant `value` is an exact target, formula `output_range`
is a range. Retain units, source GDD and revised-date provenance. Registry values
govern listed entries even when a stale GDD disagrees; flag the contradiction
without silently rewriting either source. An absent/empty stub supplies no targets.

Then inspect relevant headings/sections of the system GDD under `design/gdd/`
for intended behavior, ranges, tuning knobs and targets not supplied by the registry.
Do not treat data being audited as its own target or use a stale GDD to override a
registry value. Invalid/conflicting target entries stay explicit gaps, not guessed
numbers. Registry constant 100 is not a silently widened 90–110 tolerance.

If data exists but neither source supplies domain targets, mark Outliers Detected
and target-dependent Progression Analysis `NOT ASSESSED — NO DATA`; name the
missing GDD and absent/empty registry and recommend the actual available
game-studio-design-system workflow that authors them. Other measurable defects
remain reportable and can outrank that gap.

## 4. Calculate and compare

Compare every named data value against its authoritative exact target/range.
Report each mismatch with actual value, expected target, units and source. A value
without any target belongs in Values That Need Attention as
`no stated range — not judged`, never an inferred outlier or silently omitted value.

Perform all applicable [domain checks](references/analysis-and-report.md). Show
formulas, inputs, units, relevant tiers and intermediate arithmetic so another
reader can reproduce DPS, accumulation, XP or expected-time claims. Respect actual
cooldowns, probabilities, conditional rules and modifiers; do not supply missing
parameters or substitute independent probabilities for a stated pity system.
Distinguish measured telemetry, deterministic calculation and design assumptions.
Do not execute project code or modify data merely to produce this read-only report.

## 5. Present findings and choose the next action

Use the complete report and first-match verdict in the reference. Known critical
problems/outliers outrank missing-target gaps; gaps outrank HEALTHY. Include actual
scope, sources, numeric justification and priority-ranked proposed fixes with impact.
Suggestions are not adopted tuning changes. Never claim playtest validation from
formula arithmetic or a smooth-looking curve alone.

After the report, present these choices unless the user already explicitly chose
the same action: **A — walk through fixing the highest-priority issue; B — save to
design/balance/balance-check-[system]-[date].md; C — stop and review manually**.
An audit request alone does not select A or B. If running as a child without a
user-question interface, return the choices to the caller and stop dependent work;
do not impersonate an answer. Autonomous operation also cannot invent this choice.

- **A:** confirm which recommendation to address, reusing an explicit issue choice.
  Guide the user through the relevant data/formula change (Web convention:
  data/config.json). Actual edits require the corresponding explicit implementation
  scope; the analysis does not automatically tune files. After each actual fix,
  offer to rerun affected checks for new outliers. If a GDD-defined or ADR-referenced
  knob changes, identify that document and recommend the installed
  game-studio-propagate-design-change workflow before committing. If unavailable,
  name the missing workflow and required downstream-impact review, without invoking it.
- **B:** save the full report to the displayed path using the actual YYYY-MM-DD date
  and a safe system label; resolve path ambiguity rather than using raw path input
  as a filename. Create directories only for this authorized save, preserve unrelated
  content and confirm the actual saved path. Reuse an already explicit save request.
- **C:** write nothing, summarize open issues and leave all data unchanged.

End B/C with a reminder to rerun game-studio-balance-check after fixes to verify.
Read-only/declined saves create no files or directories. No commit, registry/GDD
rewrite, director approval or automatic next-workflow execution follows a report.
