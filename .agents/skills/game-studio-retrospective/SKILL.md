---
name: game-studio-retrospective
description: Review a completed game sprint or milestone using actual outcomes, blockers, estimates and prior action items, then save an actionable retrospective or update/archive an existing one. Use for iteration learning and velocity feedback; this is team reflection, not a delivery gate.
---

# Learn from actual sprint or milestone outcomes

Resolve `sprint-N` or a milestone name. Reuse a clear target in context; resolve
ambiguous matches rather than switching to another sprint. Read applicable
AGENTS.md and use the pinned runtime:

```sh
node .game-studio/run.cjs config get modes.automation --json
node .game-studio/run.cjs config get modes.automation_always_ask --json
node .game-studio/run.cjs config get modes.workflow --json
node .game-studio/run.cjs config get qa.level --json
```

Keep actual values/sources/warnings. Do not resolve review_mode or invoke director
gates/roles: retrospectives are self-reflection in every review mode.

1. **Before loading sprint data**, inspect existing retrospectives as specified in
   [input and history handling](references/inputs.md). Resolve Update existing vs
   Start fresh. A fresh start does not authorize an early rename or deletion.
2. Load actual plans, matching status YAML, history and prior retrospectives from
   that reference. Missing data offers the source's manual/stop/closed-story choices;
   do not fill a report before receiving usable data. Missing section evidence is
   **NOT ASSESSED — NO DATA**, with its source named. If nothing usable remains,
   return that whole verdict; an explicit choice to stop is **BLOCKED**.
3. Analyze all outcomes and generate every section in
   [analysis and report](references/report.md). Use real arithmetic and retain
   blocked-story action items, prior follow-up, estimates, carryover and unknowns.
4. Present the full report and top findings: completion rate, velocity trend,
   top blocker and most important action. Follow [save and handoff](references/save.md)
   for a concrete authorized write/update/archive. **COMPLETE — retrospective saved**
   requires a verified save. Declined write or stop is **BLOCKED**; an explicit
   read-only request returns findings without claiming persistence.

Guided mode reuses authorization for routine requested work; collaborative mode
asks before writing. Always-ask categories, conflicting user instructions and the
consequential update/archive choice remain explicit. Preserve history, concurrent
edits and actual failed attempts. No stage, story status, sprint plan, setting,
checkpoint, commit or publication changes are part of saving this retrospective.
