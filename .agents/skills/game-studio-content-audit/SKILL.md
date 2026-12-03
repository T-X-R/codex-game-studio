---
name: game-studio-content-audit
description: Audit a game's specified content counts and named lists against actual implemented content, with per-system gaps, MVP/blocking priorities and an optional full report. Use for planned-versus-built enemies, levels, items, abilities, dialogue or quests; asset format and size compliance belongs to asset-audit.
---

# Compare planned content with the implementation

No argument audits all systems; a system name restricts scope; `--summary` prints
only the table/summary with no file write. Resolve ambiguity from the request
rather than auditing another system. No director gate or role delegation applies.
The scan is read-only; reports do not authorize asset/GDD/story changes.

Read applicable AGENTS.md and actual settings:

```sh
node .game-studio/run.cjs config get modes.workflow --json
node .game-studio/run.cjs config get modes.automation --json
node .game-studio/run.cjs config get modes.automation_always_ask --json
node .game-studio/run.cjs config get engine_row --json
```

Retain effective sources/warnings. Full audits all GDD content specs. Standard
audits only required sections, listing excluded counts explicitly. Minimal has
no required systems index: this workflow cannot run there; return **NOT ASSESSED —
NO DATA**, naming actual absent inputs and map-systems/design-system rather than
inventing content counts from the brief or silently changing the tier. If a minimal
project has voluntary GDDs, state the selected tier limitation and offer an explicit
appropriately scoped workflow choice, not a hidden permanent settings change.

1. Read [planned inventory](references/inventory.md): actual systems index,
   registry-first named content, two separate pre-scans, full-read exceptions and
   section-aware counts. Record FOUND / ABSENT and invalid/unreadable separately.
   Missing required index/GDD evidence stops dependent work; all absent means no
   table, percentage or save prompt. Missing/empty registry alone falls back to GDDs.
2. Read [implementation scan](references/implementation.md): real engine paths and
   content definitions, unique counting and format limitations. Unknown root/scan
   cannot become Found0, NOT STARTED or a high-priority finding.
3. Read [gap report and output](references/report.md). Produce the complete table,
   totals, scope, priority rationale and report when authorized. An empty or
   unknown denominator yields no gap percentage. A run with unassessed required
   input/count ends NOT ASSESSED even when some rows were measurable.
4. Summary mode never writes. Otherwise present the full report and actual dated
   target `docs/content-audit-<YYYY-MM-DD>.md`; guided mode reuses concrete report
   authority, collaborative mode asks before writing. Preserve conflicting existing
   or concurrent reports; verify an authorized save and name the actual path.
   Declined optional write leaves the conversation findings and files unchanged;
   it does not invalidate a completed numerical audit.

Close **COMPLETE — content audit finished** only when a meaningful gap was assessed
with required data, or **NOT ASSESSED — NO DATA** with exact gaps/remedy. Report
persistence is separate from that domain verdict. Never call content-file counts
proof that items work, ship or meet quality. Recommend selected implementation/
design/planning follow-ups without creating content or accepting cuts here.
