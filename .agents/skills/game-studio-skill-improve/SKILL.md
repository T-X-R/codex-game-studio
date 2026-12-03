---
name: game-studio-skill-improve
description: Improve one Codex Game Studio Skill through a measured static/category baseline, targeted edits, an actual retest and a keep-or-restore decision. Use for demonstrated instruction defects; a better written score does not prove live behavioral improvement.
---

# One measured Skill improvement cycle

## 1. Resolve the requested Skill

Accept one Skill name. Missing name prints usage (`game-studio-skill-improve
<skill-name>`) and stops; no matching canonical Skill reports `Skill '<name>' not
found`. Resolve catalog source/canonical names and aliases using
`game-studio-skill-test`; this workflow edits Skills, not roles. If the old
`CCGS Skill Testing Framework/catalog.yaml` exists, announce the upstream 1.2.0
rename to `studio-tests/` and use the current folder without moving user files.

Read the actual `game-studio-skill-test` Skill and required references before
using its scoring rules. Missing dependency stops with NOT ASSESSED, not a
replacement checklist. Read applicable AGENTS.md and effective settings:

```sh
node .game-studio/run.cjs config get modes.automation --json
node .game-studio/run.cjs config get modes.automation_always_ask --json
```

Guided mode reuses the user's authorized improvement scope after showing a
concrete diagnosis and change; do not add a per-file approval loop. Collaborative
mode uses its selected review cadence. Explicit read-only limits and unresolved
consequential decisions still apply. No director gates or gate-skip messages.

## 2. Measure the baseline

Run the Skill's `static <name>` instruction review and record actual FAIL/WARN
counts plus the Check 1–7 IDs and reasons. Display `Static baseline: N failures,
M warnings`, with failing/warning IDs. NOT ASSESSED means no usable baseline;
stop with its cause, never interpret unread files as zero. Malformed readable
frontmatter is a scored Check 1 failure, not a reason to skip diagnosis.

Look up category. If absent, say `Category: not yet assigned — skipping category
checks.` Do not assign one. Otherwise run `category <name>` and record actual
metric FAIL/WARN counts and reasons before proposing any edit. Display its rubric
and counts. Do not save baseline/retest catalog records unless requested; their
ordinary result-record offers are not required writes inside this loop.

A clean static result alone never stops before the assigned category baseline.
If all applicable assessed dimensions are clean, report no improvements needed;
with no category, explicitly limit that to static checks. An assigned category
that is NOT ASSESSED is not zero or a clean dimension. Report its cause; continue
only with identified, assessable defects and preserve the unavailable dimension
in both comparisons. Do not claim a complete combined improvement across an
unassessed dimension.

## 3. Diagnose the exact defects

Read the full SKILL.md and every reference file. For each failed/warned check or
metric, cite the file and exact gap: native metadata, missing phases, outcome
vocabulary, authorization boundary, actionable handoff, native context/delegation,
or inconsistent input/mode contract. For category defects use actual metric IDs
and current rubric text, e.g. G2 panel sizing/omitted perspectives, A2 authorized
authoring, T3 stopping dependent work on blocked children. Do not restore obsolete
host fields or per-file questions merely to make a score lower.

Show the full diagnosis before proposing edits. Improve the specified behavior;
do not weaken a rubric, delete a case, change a category or change acceptance
criteria to get green counts.

## 4. Propose and apply the targeted improvement

Show before/after blocks for the failed/warned parts only and name every changed
file. A phase fix stays in that phase's reference file; preserve passing sections,
other references and pre-existing uncommitted edits. If the user declines, stop.
Resolve any outstanding write decision at the actual authorization boundary.

Before the first write, retain the **exact current contents of every changed
file**, with its identity, in a recoverable in-session/private snapshot. Re-read
before writing so concurrent edits are not overwritten by the proposal. Write
only authorized selected improvements; a report-only response is not an applied
fix. Preserve exact pre-run bytes, including line endings, for restoration.

## 5. Retest the actual written files

Re-run the same static review, and the same category review when assigned,
against the written files and unchanged scoring criteria. After counts come from
that real review, never from the edit's intended effect. Record the new failures,
warnings and unavailable checks; identify any newly introduced defects.

Display per-dimension before/after counts, then one combined line:
`Combined: 3 → 0 (improved)`, `(no change)` or `(worse)`.
The combined score is static FAILs + static WARNs + category FAILs + category
WARNs, excluding only the explicitly unassigned category. Spec-mode results and
live outcomes are not added. If a required dimension is unavailable, label the
combined score unavailable and show the known counts separately; do not write a
numeric claim of overall improvement.

## 6. Keep or offer restoration

With comparable complete scores, a strictly lower count reports
**Score improved. Changes kept.** Summarize fixes per dimension. Equal or higher
counts, or any NOT ASSESSED retest, report **Combined score did not improve.**
Show what changed and why the intended fix did not help; do not call an equal
score an improvement. A better instruction score is not a behavioral PASS.

For non-improvement, offer restoration of **every file this run wrote**, naming
each one, to the exact pre-run copy. Restore only on the user's affirmative
choice or explicit prior authorization for this same conditional restoration;
otherwise leave the edits and report that choice. A declined restoration is not
permission to describe the result as improved. Use saved contents, never a Git
checkout/reset that discards earlier uncommitted work. If a file changed after
this run's write, identify the conflict and reconcile the user's intervening edit
before restoring; do not blindly replace it.

## 7. Report next action

One fix/retest cycle per invocation; a further cycle requires a new request.
Report actual changed/retained/restored paths and measured score/limitations.
Suggest `game-studio-skill-test static all` to find the next failing Skill,
`game-studio-skill-improve <next-name>` for another selected improvement, or
`game-studio-skill-test audit` for coverage. These are Skill invocations, not shell
commands. Behavioral benefit remains NOT ASSESSED until a separately scoped
before/after real request observes it.
