---
name: game-studio-review-all-gdds
description: Review relationships across system GDDs for contradictions, broken economic loops, dominant strategies, cognitive overload, pillar drift and cross-system scenarios. Use for a holistic design review, a consistency or design-theory pass, or changes since the last cross-review; not one-GDD completeness or registry-only checking.
---

# Review the GDDs together

Review the relationships between systems after individual MVP GDD reviews, after
significant design revisions, or before architecture. Present findings and options;
do not choose which conflicting design is right or silently revise the game.
Analysis is read-only. This workflow has **no director gates** and does not use
review mode or team size to suppress its independent Game Designer passes.

Resolve the requested focus: omitted/`full` runs consistency and design theory;
`consistency` or `design-theory` runs only that pass; `since-last-review` runs both
over the deterministic incremental set. An unknown focus needs clarification.
Scenario walkthrough and reporting still apply to one-pass focus runs, with the
omitted pass explicitly named. A focused PASS is not full-review approval.

From the game root read applicable AGENTS.md, then use the pinned runtime:

```sh
node .game-studio/run.cjs config get modes.workflow --json
node .game-studio/run.cjs config get modes.automation --json
node .game-studio/run.cjs config get modes.automation_always_ask --json
node .game-studio/run.cjs config get workflow_overrides.tuning_knobs --json
node .game-studio/run.cjs config get engine.name --json
node .game-studio/run.cjs config get engine.version --json
```

Keep values, sources and warnings. Resolve each system's effective workflow with
`config get modes.workflow --system <filename-stem> --json`; per-system overrides
apply in either direction. At full, account for all eight core sections. At
standard, the five required sections are Overview, Detailed Rules/Design, Edge
Cases, Dependencies and Acceptance Criteria; Formulas is required for numeric
rules, Player Fantasy and Tuning Knobs otherwise advisory (an explicit tuning
knobs requirement still applies). Minimal requires no formal GDD cross-review:
report not applicable when there is no eligible scope. An explicit review of
existing voluntary GDDs can be labeled advisory without changing settings.

## Follow the phase references

Read each reference **before** that phase's work. After compaction/resume, reread
the active phase reference and verify the actual inputs/outputs before continuing.

1. [Load and select the scope](references/1-load.md): establish the complete system
   denominator, summary manifest, registry baseline, relevant section ranges and
   missing evidence. Missing Summary/section matches never remove a system.
2. Read [cross-GDD consistency](references/2-consistency.md) and/or
   [design holism](references/3-design-holism.md) according to focus. Dispatch
   the independent passes as described below; collect their actual results.
3. Read [cross-system scenarios](references/4-scenarios.md), identify the key
   multi-system moments, and walk trigger/order/data/player feedback/failure modes.
4. Read [report and verdict](references/5-report.md). Show the full analysis,
   per-GDD section/tier observations, actual coverage and findings before any write.
5. Read [authorized outputs](references/6-write.md) when recording results. Report,
   index changes and checkpoint are separately named effects, not design approval.
6. Read [handoff](references/7-handoff.md) to choose only applicable next actions.
   An explicit read-only or stop-after-review request ends with findings.

## Independent passes

For both-pass runs, dispatch two actual native `game-studio-game-designer` agents
in parallel, one for consistency (2a–2f), one for holism (3a–3g). For focus runs,
only dispatch the selected pass. Use inherited model/reasoning/permissions and
read-only ownership; children return their reports and never edit shared files,
log decisions, write checkpoints or make scope decisions. Check actual host role
availability, not only installed TOML. A missing role/capacity limit is explicit:
retain independent contexts if capacity requires sequential batches; never claim
parallel execution or impersonate a missing specialist. An unrun required pass
remains NOT ASSESSED; preserve findings from completed work in a partial report.

Pass the **loaded content**, with exact document/section/line citations, rather
than paths alone: consistency gets Dependencies, Detailed Rules/Design, Formulas,
Tuning Knobs, Acceptance Criteria and declared Cross-References; holism gets
Player Fantasy, progression/reward mechanics and pillars/anti-pillars. Include
relevant cross-referenced context when needed. Both receive the complete loaded
entity registry, effective per-GDD tiers, actual selected manifest and checklist,
and independently resolved engine name/version plus the observed
`docs/engine-reference/<engine>/VERSION.md`. Use `docs/technical-preferences.md`
only as field-by-field legacy fallback when needed; an absent version is unknown.

Require a substantive checklist report with citations, findings, missing evidence
and covered GDDs. Empty output is not “no findings.” Verify any promised artifact
actually exists before accepting a child return; response-only reports need no
fabricated file. Surface blocked/error/empty returns, retain the partial result
and retry the unmet contract with fewer GDDs or one system where useful. Do not
proceed past a dependency its failure blocks or claim full coverage from a retry
that reviewed less.
