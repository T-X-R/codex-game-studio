---
name: game-studio-tech-debt
description: Scan game source for technical debt, add entries, prioritize the debt register, or report its trends. Use to maintain conscious engineering tradeoffs and choose debt work, without silently fixing code or changing sprint scope.
---

# Track technical debt

Usage: `$game-studio-tech-debt scan|add|prioritize|report`. No subcommand: print
these four choices and stop **FAIL — missing required subcommand**, before reading
the register or scanning. Unknown subcommands also receive usage, not a guessed mode.
No director gate applies, including full review mode.

Read effective automation/always-ask and workflow through
`node .game-studio/run.cjs config get --json`. Guided mode reuses authorized register
scope after goals/key decisions are agreed; collaborative mode presents proposed
content and asks the concrete write decision unless already approved. Autonomous
mode logs scoped decisions; it does not invent estimates, duplicate-entry decisions
or acceptance reasons. Respect actual declines. Read-only report never writes.
Read [register schema and arithmetic](references/register.md) before register work.

## 1. Scan actual game code

For scan, read `node .game-studio/run.cjs config get engine_row --json` and honor its
code-root value, state, override, provenance and exclusions. Engine defaults are
Godot/Web src, Unity Assets and Unreal Source/module directories. Project-owned
engine.code_root overrides these; an invalid override must not fall back. The
supported docs/technical-preferences.md fallback and exact-case unambiguous tree
inference must agree with the resolver. Do not mistake assets for Unity Assets.
For a project-root scan exclude toolkit/framework, dependency, generated, docs,
design, production, tests and prototype trees according to resolved exclusions.

Unresolved root: **NOT ASSESSED — code root unresolved**; invalid root: **NOT
ASSESSED — code root invalid**, naming why. Count source files actually inspected,
not all files discovered. Absent root or zero source files: **NOT ASSESSED — no
source files to scan**; no write offer, no register mutation and no COMPLETE.
Report inaccessible/unscanned portions separately. Zero findings across inspected
code is a bounded observation, never a finding from an empty search.

Search actual source for TODO, FIXME (bugs disguised as debt), HACK, @deprecated,
duplicated blocks/similar patterns across files, files over 500 lines and functions
over 50 lines. Inspect context to identify the debt, not merely count tokens;
retain marker kinds so a TODO and a FIXME in the same file are not merged blindly.
Categorize Architecture (abstractions/patterns/coupling), Code Quality (duplication,
complexity/naming/types), Test (missing/flaky/edge tests), Documentation (missing,
outdated docs/APIs), Dependency (outdated packages/deprecated APIs/conflicts), or
Performance (slow paths/queries/memory). State the scan denominator with findings,
including zero findings. Do not claim measured performance from a suspicious pattern.

Match findings to existing Open rows by affected file and same debt kind before
appending; category/file helper matches are candidates, not proof of identical kind.
Update a matching TODO row instead of duplicating it; different FIXME debt may be a
new row. Propose an Open row as Resolved YYYY-MM-DD only when its referenced pattern
is demonstrably gone in the inspected source. Missing/unreadable files or a marker
renamed without the issue fixed are not resolution evidence. Show these proposals
with findings in one concrete change set; do not delete historical rows.

When authorized, update matched rows, apply agreed resolutions and append new rows
using the schema. If permission remains needed ask “May I write these findings to
`docs/tech-debt-register.md`?” Decline: **BLOCKED — user declined write**, unchanged.
Actual save: **COMPLETE — scan findings written to register**. Fixing discovered
bugs/debt is a separate implementation task, not a scan side effect.

## 2. Add an entry

Collect description, WHY the tradeoff was taken (deadline/prototype/missing info)
and affected files, reusing supplied facts. Collect these judgments with options:
- Category: Architecture, Code Quality, Test, Documentation, Dependency, Performance.
- Fix effort: S under 1 day; M 1–3 days; L 3–7 days; XL over 1 week.
- Impact if never fixed: Low, Med, High, Critical.

Use the host's available question mechanism or plain numbered choices. If running
as a delegated role unable to question the user, return missing description/files
and all three option lists together to the caller, then pause; do not write until
answers return. Do not treat a role's former preload declaration as actual execution.

Present the full entry. Match an existing Open row by file and category and show it
before any append. Ask update versus add anyway if not already decided; choosing
add anyway is not a declined write. Then use existing scoped authorization or ask
“May I update the existing entry instead?” / “May I append this entry to
`docs/tech-debt-register.md`?” Update preserves ID/Added/history; new entries get
next IDs. Actual save: **COMPLETE — entry added to register** (name update if so).
Declined save: **BLOCKED — user declined write**. No partial row while waiting.

## 3. Prioritize existing debt

Missing register: **NOT ASSESSED — no register at docs/tech-debt-register.md**;
suggest `$game-studio-tech-debt scan`, stop. Read all rows and compute each item's
Impact ÷ Effort from its own columns, one decimal half-up. Higher displayed scores
first; ties older Added date first, undated last; then original order. Unknown
Impact/Effort remains unscored after scored items, naming missing/unrecognized fields.
Never use existing Priority as the calculation input or guess estimates.

Present re-ranked register, retaining resolved/accepted history. Recommend actionable
Open items for the next sprint using actual capacity; at workflow minimal recommend
what to build next in design/game-brief.md's build order, with no invented sprint.
Save the re-prioritized register within authorized scope or ask “May I write the
re-prioritized register back to `docs/tech-debt-register.md`?” Actual save is
**COMPLETE — register re-prioritized and saved**; decline is **BLOCKED**. This does
not schedule tasks or change sprint/brief files implicitly.

## 4. Report and hand off

Missing register: **NOT ASSESSED — no register to report on** and suggest scan;
no synthetic zero totals/trend. Otherwise present a read-only report: Open items
by category, effort-size totals, items Added and Resolved in the actual current
sprint's inclusive dates, and added minus resolved trend (positive growing, zero
stable, negative shrinking). Flag entries older than three actual sprint intervals
without action; propose fix or conscious acceptance with a documented reason.
Ages in days do not establish sprint length. Unknown dates/history stay unknown.
At minimal, no sprints exist: report counts/ages and only an explicitly known date
window's trend; mark sprint-specific measures N/A, never invent a two-week sprint.
End **COMPLETE — debt report generated**, no files changed.

Suggest `$game-studio-sprint-plan` only when installed and workflow has sprints;
otherwise name the planning dependency, or at minimal add high-priority items to
the brief's build order as the next authorized task. Suggest this Skill's report
at sprint start and scan at least once per actual sprint; minimal can revisit after
implementation changes. Debt is a conscious tradeoff, not inherently a defect;
record WHY and require a real decision before Accepted — reason.
