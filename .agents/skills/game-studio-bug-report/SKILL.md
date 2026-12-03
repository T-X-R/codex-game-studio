---
name: game-studio-bug-report
description: Create game bug reports from descriptions or code analysis, verify fixes with actual tests/manual play, and close only verified bugs with a resolution record. Use for bug lifecycle records, not implementing fixes or filing external issues.
---

# Report, verify and close game bugs

Read effective automation through `node .game-studio/run.cjs config get --json`.
Resolve/read `studio/docs/bug-lifecycle.md` using the installed `resource path`
command for shared severity/priority, identity, status and authorization rules.
This workflow spawns no agents/director gates and changes no game code. Vendor,
engine or plugin issues receive an upstream tracker draft in Notes only; do not
file, open or comment on external issues/PRs. Record only supplied reporter names.

## Phase 1 — Select mode

- Description without keyword: structured new report from the observed problem.
- `analyze [path]`: inspect target code and report concrete potential defects.
- `verify [BUG-ID]`: execute relevant available verification and obtain required play.
- `close [BUG-ID]`: close a record whose current status is Verified Fixed.

No argument asks for a bug description; do not invent or write one. Missing analyze
path/bug number needs the corresponding input before dependent work. Keep labels
and paths as data, never unchecked shell text.

## Phase 2A — Description

Extract what broke, when, reproduction and expected behavior, distinguishing given
facts from unknowns. Search related actual project code for context/likely files;
resolve code root through `config get engine_row --json` when needed rather than
assuming src. With unavailable code, report that gap instead of invented filenames.

Read the [complete report format](references/report.md). For one causal issue across
systems, create one report: primary System is whose code must change, with others
under Related systems. Do not assert an unverified root cause just to choose a field.
Classify severity/priority with shared labels and evidence; ask consequential gaps,
leaving nonessential unknowns explicit. P4 acceptance is not automatic.

## Phase 2B — Analyze

Read the specified target files. Inspect plausible null errors, off-by-one mistakes,
races, unhandled edge cases, resource leaks and invalid state transitions. For each
concrete potential defect, use the complete report with trigger and recommended fix.
Label static findings as potential unless reproduction proves them; do not treat a
language's automatic resource cleanup as a leak without evidence. Do not implement
fixes, manufacture bugs for every category or convert unrelated findings into scope.

## Phase 2C / 2D — Verify or close

Read [verification and closure](references/verification.md) for the actual execution,
manual-play and lifecycle contract. Find existing files by numeric identity including
legacy padding/slugs. These modes update that record; they never allocate a new ID
or fall through into the new-report save phase. Missing/ambiguous identity blocks.

Verify runs configured related tests when possible, checks the original code path
and recurring pattern, obtains required named-build manual play and returns VERIFIED
FIXED, STILL PRESENT or CANNOT VERIFY. A changed code path is not a pass. Close
requires current Verified Fixed plus actual closure authorization and preserves
verification evidence. Neither a fix commit nor pending status permits closing.

## Phase 3 — Save new reports

Allocate IDs using the shared max-number rule before presenting destinations.
Present the complete reports and all assigned production/qa/bugs/BUG-[NNNN].md paths.
With guided authorized reporting scope, save without redundant per-file questions;
otherwise ask once for the concrete single/batch output. Respect collaborative draft
review. A declined save produces BLOCKED — user declined write, with no file/directory.
Read-only drafts remain explicitly unsaved, not falsely COMPLETE — filed.

Create only authorized files, protect against allocation conflicts, then verify
actual saved content. **COMPLETE — bug report filed** means the local report exists,
not a public tracker submission. If analyze finds no supported defect, report that
bounded result with inspected scope and limitations; create no empty bug report.

## Phase 4 — Next steps

After filing, recommend installed game-studio-bug-triage; S1/S2 may warrant the
explicitly invoked game-studio-hotfix workflow. Do not auto-start that emergency
workflow. After a developer reports a fix, use verify before close. VERIFIED FIXED
can proceed to close and refresh triage; CANNOT VERIFY needs the specified evidence/
named-build play and a repeat verify; STILL PRESENT reopens Open and routes to
appropriate fix work (hotfix only if severity/emergency scope qualifies).

Confirm recommended workflow availability; missing capabilities stay explicit.
No fabricated stage gate, issue submission or code change is part of this utility.
