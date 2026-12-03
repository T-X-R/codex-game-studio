---
name: game-studio-consistency-check
description: Compare system GDDs with the shared entity, item, formula and constant registry using targeted name searches; report conflicting values, stale registry entries and unverifiable references, with optional scoped corrections. Use after GDD changes or before cross-GDD review/architecture; not holistic design theory or general code review.
---

# Check registered design facts

Use the registry as the cross-document baseline, then inspect only relevant
matches and conflicting sections. Analysis is read-only and spawns no agents or
director gates. Review mode and team size do not change this workflow. A helper
observation or successful command is not evidence that game designs agree.

From the game root read applicable AGENTS.md and resolve:

```sh
node .game-studio/run.cjs config get modes.workflow --json
node .game-studio/run.cjs config get modes.automation --json
node .game-studio/run.cjs config get modes.automation_always_ask --json
node .game-studio/run.cjs config get workflow_overrides.tuning_knobs --json
```

Keep effective values and provenance. For each system use
`config get modes.workflow --system <filename-stem> --json`: overrides can narrow
or widen its project tier. Full compares all sections; standard compares the
explicit section set in [scan and evidence](references/scan-and-evidence.md).
Minimal requires no formal GDD check: explain not applicable when no eligible
GDD scope exists, without changing settings or requiring formal documents.
If the user explicitly wants existing voluntary GDDs checked, label that advisory
scope and retain the same no-false-PASS and write boundaries.

## Establish scope, then compare

1. Resolve the mode: omitted/`full` checks all registered names across all system
   GDDs; `since-last-review` checks changed GDDs only; `entity:<name>` or
   `item:<name>` restricts the named registry kind while retaining all GDDs.
   Unknown/ambiguous arguments need clarification, not an invented target.
2. Read [scan and evidence](references/scan-and-evidence.md) before scanning.
   Load the live registry once, preserve complete entries and authoritative
   owners, then report entry counts and the actual GDD scope. Missing/empty
   registry, unknown selected name or empty scope stops with **NOT ASSESSED**,
   no scan and no writes (including checkpoints). Malformed/unreadable evidence
   is an explicit unavailable observation, not an empty valid registry.
3. Search registered names with immediate context; apply each GDD's tier before
   comparing. Investigate conflicting sections, ownership and history. Classify
   **CONFLICT**, **STALE REGISTRY**, or **UNVERIFIABLE** with exact citations.
   Do not choose a new design value or update a GDD during this scan.
4. Read [report](references/report.md) and present the complete results before
   any correction. Report **PASS**, **CONFLICTS FOUND** or **NOT ASSESSED** with
   actual comparisons and unassessed scope visible; agreement over nothing is
   never PASS.
5. Read [corrections and records](references/corrections-and-records.md) only for
   post-analysis actions. Reuse concrete authorization; otherwise present the
   named registry updates/additions and conflict-log append. Reread before every
   patch, preserve concurrent edits, validate changed entries and never delete
   registry history. Unresolved conflicts finish **BLOCKED**; completed authorized
   corrections finish **COMPLETE**, with remaining limitations explicit.

## Close within the requested scope

Offer the highest-priority conflict fix, a design review of the most conflicted
GDD, or stop when an unresolved next decision is needed. PASS can lead to
`game-studio-review-all-gdds` for holistic theory or `game-studio-create-architecture`
when all MVP GDDs are complete; neither is automatically launched. Conflicts or
stale entries should be corrected and this check repeated for the affected scope.
Verify the actual installed Skill name before offering a runnable invocation;
otherwise name the required capability as missing.

Use available native question UI or ordinary chat. Collaborative mode retains
its next-action choice; guided mode continues authorized work and asks only
unresolved consequential choices, without per-file approval loops. Autonomous
mode reports findings and records decisions only in authorized outputs. Explicit
read-only/stop requests end with findings, no extra log/checkpoint writes or
unrequested follow-on work. Do not change host permissions, trust Hooks, commit,
publish, advance stages or infer architecture acceptance.
