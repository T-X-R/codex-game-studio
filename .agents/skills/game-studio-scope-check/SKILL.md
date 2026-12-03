---
name: game-studio-scope-check
description: Compare a game's feature, sprint or milestone scope with its original plan, quantify additions and removals, and recommend cuts or replanning. Use for scope-creep questions; finishing a game from its brief belongs to the cut workflow.
---

# Check scope against the original plan

This is a read-only advisory workflow. Return the report in conversation; do not
write reports, change plans/stories/code, remove features, invoke gates or spawn
roles. Full review mode does not change that boundary. Recommendations are not
permission to apply cuts or advance a project stage.

## 1. Locate the baseline

Treat the whole supplied target as a feature name, sprint number or milestone,
including multi-word names. Reuse a clear target already supplied in context;
otherwise ask which scope to compare rather than selecting unrelated work.

- Feature: locate `design/gdd/<feature>.md` or the matching document in `design/`.
  A multi-word name may use kebab-case in its actual filename.
- Sprint: resolve the actual plan such as `production/sprints/sprint-003.md` for
  sprint-3. Accept an existing equivalent naming convention, but surface ambiguous
  matches instead of switching to a different sprint.
- Milestone: locate `production/milestones/<name>.md`.

If absent, name the missing baseline and stop without a comparison or percentage.
If unreadable, report the error and what would make it assessable. Find headings
and read complete relevant sections of long GDDs. Record the baseline path/date
and enumerate actual scope items; headings, placeholders and TO BE CONFIGURED
markers are not scope items. Do not silently replace the original baseline with
an updated plan to erase additions.

## 2. Establish the current scope

Inspect related source files, actual work-in-progress records, TODO/FIXME comments
and the active sprint plan. Use read-only Git history for the relevant period,
such as `git log --oneline --since=<start-date>` when a real start date is known;
quote literal arguments safely. Commits provide leads and dates, not proof that
an entire feature works. Missing Git/history does not invalidate other usable
current evidence; report that limitation rather than fabricating commits.

Trace each current item to its actual source and distinguish implemented from
in-progress work. Compare items at the same granularity, deduplicating references
to one feature instead of counting files or commits as features. A TODO is a lead
to investigate, not automatic proof of an approved scope addition. Work merely
unfinished is not a confirmed scope removal. The baseline alone does not establish
current state; if no related source, commits or current work records can be read,
report that side as unassessable instead of assuming zero current items.

## 3. Compare and report

Use the report structure below. Keep evidence, unknown reasons and estimates
explicit; do not invent who authorized an addition or when it occurred.

- **Scope Check: [Feature/Sprint/Milestone]**, generated date and baseline/source paths.
- **Original Scope:** all identified original items.
- **Current Scope:** current items with their implemented/in-progress evidence.
- **Scope Additions:** Addition | Source | When | Justified? (Yes/No/Unclear) |
  Effort (S/M/L). Name discovered requirements and actual approvals or timeline
  extensions; not every addition is undesirable, but each must be accounted for.
- **Scope Removals:** Removed Item | Reason | Impact. Preserve unknown reasons.
- **Bloat Score:** original items N, current items C, added items A (+100×A/N%),
  removed items R, and net change C−N (100×(C−N)/N%). Reconcile C=N+A−R for the
  same comparable item set; do not conceal a mismatched scope with arithmetic.
- **Risk Assessment:** Schedule, Quality and Integration risks, each Low/Medium/High
  with its evidence and rationale. A count ratio alone is not an effort estimate.
- **Recommendations:** Cut, Defer, Keep and Flag, with concrete items and reasons.
  Preserve the core player experience over nice-to-haves; send decisions to the
  producer/creative director through the caller, without claiming they approved.

Check data sufficiency before rendering the numeric block. If the baseline has no
actual items, its denominator is zero, or current state cannot be determined,
replace counts and Bloat Score with `Baseline unusable — see verdict` or
`Current state unusable — see verdict` and the reason. Do not print zero counts,
0%, −100% or any computed percentage for an unperformed comparison. Show whatever
qualitative facts were actually observed, without suggesting the scope is on track.

## 4. Give the canonical verdict

For a meaningful comparison, use the exact net-change thresholds:

| Net scope change | Verdict | Meaning |
| --- | --- | --- |
| ≤10% | PASS | On Track — within acceptable variance |
| >10% and ≤25% | CONCERNS | Minor Creep — targeted cuts may suffice |
| >25% and ≤50% | FAIL | Significant Creep — cut or formally extend the timeline |
| >50% | FAIL | Out of Control — stop expansion, re-plan and escalate to producer |

Use `**Scope Verdict: PASS / CONCERNS / NOT ASSESSED / FAIL**` with the single
selected verdict, followed by net change and its meaning, or the missing-input
reason for NOT ASSESSED. NOT ASSESSED outranks an unsupported PASS. Retain any
CONCERNS/FAIL from a separately measured comparable scope alongside its coverage
gaps; do not hide a real finding or invent an aggregate percentage. A scope PASS
is neither proof of feature completion nor acceptance of the quality/removal impact.

## 5. Offer the relevant next action

- PASS: no scope intervention required; suggest another check before the next milestone.
- CONCERNS: offer the 2–3 additions with the best cut ratio. Propose sprint-plan
  update to formalize scope; when no sprint exists on minimal workflow, propose
  changing the brief's build order instead.
- FAIL: recommend producer escalation and sprint replanning or estimate revision.
  Use the brief's build order instead of forcing a sprint into a minimal project.
- NOT ASSESSED: identify the exact remedy—populate the baseline or locate the real
  current work. Do not recommend rerunning against the same unusable inputs.

Check installed Skill names before offering `$game-studio-sprint-plan`,
`$game-studio-estimate` or another invocation. If absent, describe the intended
owner/action and missing workflow honestly. Do not execute the handoff here.
End every assessed verdict with a suggestion to run `$game-studio-scope-check`
for this target after any cuts to check the result again; NOT ASSESSED ends with
the remedy instead. No approval request to save a report is part of this workflow.
