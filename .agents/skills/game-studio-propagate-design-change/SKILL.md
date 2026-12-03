---
name: game-studio-propagate-design-change
description: Trace a changed game design document into affected architecture decisions, review the impact, and apply selected supersession and traceability updates with a saved impact record. Use after a GDD rule or value changes; not for silently rewriting design, stories or game code.
---

# Propagate Design Change

When a GDD changes, the architecture decisions written against it may no longer
hold. This skill finds every ADR the change touches, compares what the ADR assumed
with what the GDD says now, and walks the user through each one.

**Example:** `$game-studio-propagate-design-change design/gdd/combat-system.md`

Read [runtime and authorization](references/runtime.md) first. Reuse established
scope/write authorization; each consequential ADR resolution is still a real
architecture decision (schema_changes/architecture_decisions always-ask categories
apply when configured). No automatic risk acceptance in any automation mode.
This workflow actually applies selected Superseded statuses, authorized traceability
rows and the impact record; it never silently rewrites decisions, game code, stories
or GDDs. An Update-in-place choice records the requested revision for its owner or
separately authorized ADR workflow, not a claim it has already happened.

**Tier.** `workflow` for the changed GDD's system: its `system_overrides` row if
there is one, else the project value. A system pinned `minimal` needs no ADR impact analysis even on
a `standard` project; do not claim actual ADR files cannot exist. `full` checks every ADR; `standard` checks the critical
(Foundation-layer) ADRs and any ADR that names the changed GDD; `minimal` has
nothing to check (Phase 4).

## Phase 1: The GDD path

The text typed after the skill name, with any `--review <mode>` pair removed, is the
changed GDD. It is required. Missing: "Usage: `$game-studio-propagate-design-change
design/gdd/[system].md` — give the path to the GDD that changed." Not a file:
"[path] not found. Check the path and try again."

## Phase 2: What changed

Read [diff and traceability](references/diff-and-traceability.md) and use actual
Git evidence; do not compare whole documents by eye or infer a revision from
current contents. First `git diff HEAD -- <literal-gdd-path>`. If empty, try
`git diff HEAD~1 HEAD -- <literal-gdd-path>` when that parent exists. This fallback
means the immediately previous commit, not necessarily the last commit touching
the file. No-change history requires the user’s intended revision, not a “no impact”
claim. No usable prior version gives a named unassessed/new-document stop as the
reference describes; errors/shallow history are not proof a file is newly created.

Map the diff’s old/new line ranges to actual old/new Markdown headings; @@ text is
not guaranteed to contain a section name. List deleted/renamed/moved headings too.
Read only necessary surrounding sections to understand changed values/rules. Keep
exact source revisions and current working-tree/staged state in the report.

## Phase 3: The change summary

```
## Change Summary: [GDD filename]
Assessment date: [today]
Compared revisions: [actual base and target; worktree when applicable]

Changed sections:
- [Section]: [what changed — new rule, removed rule, formula modified, …]

Unchanged sections:
- [Section]

Key changes affecting architecture:
- [change likely to affect ADRs]
```

**Other GDDs that use these facts.** When `design/registry/entities.yaml` does not
exist or has no entries (it ships as an empty stub until `$game-studio-design-system` fills it),
skip this with a named absent/empty state; the ADR phase below follows its workflow tier.
Unreadable/malformed registry is unassessed, not an empty stub. Otherwise it records which GDDs depend on
this system's facts: search it for `source: design/gdd/[filename]`. For each entity, constant or formula this GDD owns
whose value the diff changed, its actual `referenced_by:` list names the GDDs
that may now disagree. Match the exact owned source path/name; a source substring
is only discovery, not proof every entity changed. List them under "Downstream
GDDs to re-check" with the changed fact and reason; do not rewrite those GDDs.

## Phase 4: The ADRs in scope

At minimal stop before ADR discovery: `No ADR check at minimal workflow —
design change summarized in this conversation; no architecture impact analysis.`
No gate, write or claimed saved record follows that stop.

Otherwise `node <adr-status-path> --project .` lists every ADR with its status, layer and
missing sections.

- **`full`:** every ADR.
- **`standard`:** the critical ones (the `layer` column reads Foundation, or holds
  no layer: when in doubt, critical) and any ADR that names the changed GDD.
- **`minimal`:** the early stop above applies; do not scan merely to conclude N/A.

Establish the denominator first: their count is **N**. N is 0: "No ADRs found in `docs/architecture/` — nothing to
check." Stop.

**Which ones reference this GDD.** Without reading whole ADRs:

1. each ADR's GDD Requirements Addressed section
   (`node <md-section-path> --project . extract <adr> "GDD Requirements Addressed"`),
   for rows naming the changed GDD;
2. a search of the ADRs for the changed GDD's file name, which catches an ADR that
   cites it in prose without a table row.

The union of the two is the affected set **M**.

| Result | Meaning | Action |
|---|---|---|
| **M ≥ 1** | Normal. | Go on. The N − M others are out of scope for this check: never describe them as verified unaffected. |
| **M = 0**, and every in-scope ADR lacks GDD Requirements Addressed (`missing` column) | Traceability cannot be computed. | "[N] ADRs found, none has a 'GDD Requirements Addressed' section — traceability cannot be computed (a pre-production gate blocker). Run `$game-studio-architecture-decision retrofit [adr]`." Stop. |
| **M = 0**, required traceability is readable | No references were found in this scanned set. | Report "No ADR references [gdd] found in the scanned scope — no traced architecture impact identified." Stop; this is not proof there is no indirect impact. |

Read `docs/architecture/requirements-traceability.md` when it exists. Partial
missing/unreadable traceability is reported explicitly even if some tables exist;
it cannot support a comprehensive no-impact claim. Report candidate/selected/
referencing counts separately. A basename match must resolve to the intended GDD,
not an unrelated same-named file. N−M were not impact-verified.

Inspect actual ADR dependency links/requirements traceability for potential knock-on
effects of M. Name them separately as downstream decisions to re-check with the
link/reason; do not falsely merge them into direct-reference M or declare them
Still Valid without reading relevant assumptions. A required expansion beyond the
selected workflow scope stays a concrete follow-up, not silent unrelated edits.

Report: "Checked [N] ADRs. [M] reference [gdd filename] ([X] in a requirements
table, [Y] in prose only)."

## Phase 5: Impact analysis

For each ADR in **M**, read its Context, Decision and Consequences sections with
the resolved Markdown section observer’s extract: whether a decision still holds needs its reasoning, never
only its table row. Then, for each requirement it lists from the changed GDD:

1. Does the requirement still exist in the current GDD?
2. What did the GDD say when the ADR was written, and what does it say now?
3. Does the decision still hold?

Use actual quotes/known revisions for what the ADR assumed; a selected GDD diff
baseline is not automatically the GDD revision when that ADR was written. If old
assumptions or current required sections cannot be established, mark Needs Review
with an explicit NOT ASSESSED input limit, never Still Valid by guess. The source
classification describes design impact; retain the ADR’s existing lifecycle status
(Accepted/Proposed/Deprecated/Superseded) separately. Do not reactivate historical
decisions or erase existing replacement links.

Classify each ADR:

| Status | Meaning |
|--------|---------|
| ✅ **Still Valid** | The change does not touch what this ADR decided |
| ⚠️ **Needs Review** | The change may affect it; human judgement needed |
| 🔴 **Likely Superseded** | The change contradicts what this ADR assumed |

```
### ADR-NNNN: [title]
Status: [Still Valid | Needs Review | Likely Superseded]

What the ADR assumed about this GDD:
  "[quote from its GDD Requirements Addressed or Context]"

What the GDD now says:
  "[quote from the current GDD]"

Assessment:
  [whether the decision still holds, and why]

Recommended action:
  [Keep as-is | Review and update | Mark Superseded and write a new ADR]
```

## Phase 6: The impact report, then the review

Show the whole report before asking for any action:

```
## Design Change Impact Report
GDD: [filename]
Date: [today]
Changes detected: [N sections changed]
ADRs referencing this GDD: [M]

### Not Affected
[ADRs whose decisions still hold]

### Needs Review ([count])
[ADRs that may need updating]

### Likely Superseded ([count])
[ADRs whose assumptions the change contradicts]
```

**The technical review.** Use the effective review gate from the runtime reference. `skill-gates=skip`
(solo or lean): no agent; note `TD-CHANGE-IMPACT skipped — [Solo | Lean] mode`.
`skill-gates=run`: hand the review to the `game-studio-technical-director` native role with gate
**TD-CHANGE-IMPACT** (resolved `studio/docs/director-gates/td-change-impact.md`; the agent
reads it itself). Brief:

- **Objective:** check the impact report before the user acts on it.
- **Give it:** the whole report above: the change summary, every affected ADR with
  its classification and recommended action.
- **Check:** no ADR is under-classified; the recommended actions are sound; no
  knock-on effect on other ADRs or systems was missed.
- **Return:** APPROVE, CONCERNS, REJECT, or NOT ASSESSED naming a missing input.
- **Boundaries:** it edits no file.

Act on the verdict:

- **APPROVE:** go to Phase 7.
- **CONCERNS:** show the flagged ADRs or actions, and ask: "How do you want to go
  on?" Options: Revise the impact assessment / Accept with the noted concerns /
  Discuss further.
- **REJECT:** do not go to Phase 7; analyse the impact again, show it and rerun the review first. A revised
  CONCERNS branch also gets fresh review; no old approval clears changed findings.
- **NOT ASSESSED:** it is not an approval (see runtime review contract). Name
  what was missing, then supply it and run the review again; or, when the user
  chooses to go on without it, go to Phase 7 and state `TD-CHANGE-IMPACT: NOT
  ASSESSED — [input]` in the report and the final verdict line.

## Phase 7: Resolve each ADR

For each ADR marked Needs Review or Likely Superseded, one at a time, ask: "ADR-NNNN
([title]) — [status]. What would you like to do?" Options:

- Mark it Superseded (I'll write the new ADR)
- Update it in place (a small revision): note what to revise; the user edits it
- Keep it as it is (the change does not affect this decision)
- Skip it for now (revisit later)

**Mark Superseded.** This choice authorizes only the ADR Status-body change
below, with the linked actual impact record named in the write scope. Do not ask
again for the identical approved edit. Collect decisions now; apply them with the
Phase 9 complete write set so the status cannot point at a report never saved.
The only status form this Skill writes is:

```text
Superseded — replacement pending (see docs/architecture/change-impact-[date]-[system-slug].md)
```

The resolved ADR-status observer recognizes it as Superseded. Story creation and
implementation therefore block still-referencing stories; no story file is edited
here. A future replacement ADR records what it replaces. If the ADR already has a
real replacement pointer, preserve it; do not downgrade it to replacement pending.
An already Superseded ADR needs no duplicate transition. Keep/Skip change no ADR.
Update in place records exact fields/guidance to revise and owner, as source
requires; it is pending until that actual update is performed separately.

## Phase 8: The traceability index

Only when docs/architecture/requirements-traceability.md exists and its update is
within authorized scope, prepare a row per actually changed requirement. Reuse
approved scope; otherwise ask whether to add these named rows. Do not create the
index merely because it is absent. Preserve all existing rows and sections.

```markdown
## Superseded Requirements
| Date | GDD | Requirement | Changed To | ADRs Affected | Resolution |
|------|-----|-------------|------------|---------------|------------|
| [date] | [gdd] | [actual old text or absent for addition] | [actual new text or removed] | [actual ADR IDs or none traced] | [Superseded applied / Update pending / Kept by owner / Skipped] |
```

The legacy section name stays, but not every changed requirement was removed or
superseded. Name additions/removals exactly. “Updated” is only valid after an actual
update, not merely selecting Update in place. Link to the actual impact record
where useful; avoid duplicate rows on retries for the same change/resolution.

## Phase 9: Save and apply the authorized change set

Present the exact write set: impact report path, selected ADR Status sections,
and selected traceability rows. Reuse prior approval; if report persistence is not
authorized, ask before applying report-dependent status changes. A report-only
request authorizes no ADR/index mutations, and explicit read-only means no files.

The report contains change summary with compared revisions, all impact reasoning,
selected and actually applied resolutions, downstream GDD/ADR re-checks, missing
inputs/review limits, and ADRs still needing replacement/update. Preserve existing
same-date reports: choose a distinct approved path or reconcile an explicitly
requested update. Use that exact path in each status link.

Apply sequentially:
1. Save the authorized impact record with resolutions labeled selected/pending.
   If save fails, stop before any linked ADR mutation.
2. Reread each ADR’s current Status body. If it changed since the reviewed choice,
   reconcile; never overwrite concurrent work. Replace only that body through
   native editing or resolved md-section replace; preserve the rest of the ADR.
   Verify actual Status and content, not just a successful tool response.
3. Add only authorized traceability rows, with actual outcomes; preserve other work.
4. Update the saved report with applied/failed/skipped outcomes and remaining work.

These are individual writes, not an atomic multi-file transaction. On partial
failure stop dependent edits, preserve completed changes and report exact paths /
current states; never claim rollback, successful propagation or user-declined.
When report persistence is declined, apply no report-dependent status change and
end BLOCKED with the unsaved/unchanged result. No deletion of ADR content, no
unrequested registry rewrite, manifest regeneration, story update or code work.

## Phase 10: Follow-up

From the resolutions:

- ADRs marked Superseded: "Run `$game-studio-architecture-decision [title]` to write the
  replacement, then `$game-studio-propagate-design-change` again to check coverage."
- ADRs to update in place: the fields to change in each and their pending owner.
- A later accepted/revised ADR may require control-manifest regeneration; identify
  that follow-up and affected story references, without rewriting them here.
- Many ADRs affected: "Run `$game-studio-architecture-review` once they are updated, to check
  the traceability matrix still holds together."

After a successful authorized change set, end with `Verdict: COMPLETE — change
impact report saved`, Review: [actual gate/skip], and actual applied versus pending
resolutions. Saving a report is not proof all pending ADRs are resolved. On decline,
partial write or unavailable required input, end BLOCKED with the exact cause and
current state. No-reference/minimal/new-document exits state their bounded result,
never claim a report was saved. Verify downstream installed Skill names before
invocation recommendations; missing capability is named, not pretended executed.
