# Evidence freshness without rewriting the game

Read actual helper record/game/smoke/open/feel/polish rows. This phase observes;
it never fixes code, edits tuning values, restores Keep pins or overwrites the
original `evidence/check-run.yaml`. Initial small-build checks and changed-game
light checks are distinct. A static parse, screenshot or successful replay is not
human play acceptance or overall design quality.

## One-shot: reuse a fresh light observation or run once

A fresh original build record needs no rerun. A stale original record stays stale
and all its non-deliberate open failures remain candidates; a newer light check
cannot silently tick an unrelated original failure.

For a stale record, inspect existing `prototypes/<name>/evidence/changes.tsv` and
`prototypes/<name>/evidence/cut-end.png` compatibility markers. For each real marker,
compare its modification time against every actual game file beneath that prototype,
excluding evidence/, dist/, brief.md, feel-log.md and polish-list.md. A successful
complete walk with no newer game file establishes the source's freshness condition;
an absent marker or filesystem error does not. Verify it is this game's actual
light evidence, not an unrelated copied screenshot. If either is fresh, run nothing.
Read the last changes.tsv row when available: its recorded errors and bot stop not
already represented become polish rows. Missing associated detail remains unknown,
not a claim that the image proves a clean console.

Also recognize this native workflow's prior capture evidence: an actual report.json
with source matching this game, replayComplete true, its screenshot/browser.log and
cut-light-check.md recording the Keep assessment from that same run. Reuse it only
when all game files are no newer and the current relevant Keep lines/pins match the
recorded assessment. This adds compatibility with real native evidence, not a fake
rewrite of a legacy marker. Actual failures in a completed run remain failures even
if the record is fresh.

Otherwise perform one light check using existing supported capabilities:

1. **Keep, without executing config.js.** Read each Keep line and its `pins:` against
   the actual declarative config values. Classify unchanged, changed or gone with
   exact key/expected/current value; do not guess values hidden behind expressions.
   Unpinned lines require a direct read against the relevant game/changed code and
   a statement of what was checked. An unreadable/missing config or pin is
   `not checked: <reason>` for that check. Imported games without config use the
   same manual Keep review; no invented automated --keep command. This workflow
   does not repair unreadable pins or restore changed values; changed/gone findings
   become polish rows.
2. **Play the relevant flow once.** Use the existing game-studio-prototype capture
   interface and the real controls/previous input trace. Inputs must leave the title
   and exercise the relevant changed path for a few seconds; do not invent controls.
   A valid example shape is:

   ```sh
   node .game-studio/run.cjs capture prototypes/<name> --output prototypes/<name>/evidence/cut-<unique-run> --log "<space-separated actual inputs>" --seed <actual-seed> --json
   ```

   Output must be a fresh directory. Preserve prior evidence; native capture writes
   screenshot.png, report.json and browser.log, so do not claim it wrote the source's
   fixed cut-end.png. It runs from a temporary game copy and leaves original source
   alone. Use --hookless only for an actual imported game without window.game;
   report its CSS animation/worker/pointer-lock limits. It is not a fabricated legacy
   four-run import check. Missing controls/browser/hooks is explicit NOT ASSESSED;
   no package/browser install or new robot player is authorized by this workflow.
3. Inspect actual JSON status and saved report/browser log, plus the screenshot.
   Collect crash/error/nonfinite/console errors, uncaught above zero and any actual
   botfail/bot-stop observation. Not every console line is an error: retain actual
   diagnostics. A replay ending at the planned log boundary is not a bot failure.
   Do not rely only on the outer command exit: incomplete replay, missing screenshot
   or missing observation stays unassessed. Do not repeat or fix a failing game here.
4. When capture produced its new evidence directory, record a concise
   cut-light-check.md there with date, actual Keep lines/pins reviewed and results,
   relevant inputs, capture artifact paths, observed errors/stops and any unassessed
   checks. Do not create a success marker when no run occurred. Keep this evidence
   out of the later brief/story/polish commit. No original build record is rewritten.

Each resulting issue ends ` · from: light check of <actual date>`. Do not invent
polish defects merely because a tool was missing; state `not checked: <why>` and
retain observed failures/feedback. There is no second small-build run, change
acceptance interaction, bug repair or gameplay edit in this observation phase.

## Project: one exact smoke command

The helper's smoke row is the command for this run. Execute it unchanged once with
a 900-second timeout; do not append a pipe, redirect, fallback or second command.
The existing portable configured-runner accepts an explicit exact command:

```sh
node .game-studio/run.cjs test --kind smoke --command "<exact smoke row command>" --timeout 900000 --output production/evidence/cut-smoke-<unique-run> --json
```

Pass the command as a safely quoted structured argument, never interpolate raw user
text into a shell command. Preserve actual workdir/config and inspect saved report,
stdout/stderr, command status and timeout. The wrapper preserves evidence without
changing the configured command or writing a new project setting. If the stored
command requires additional effects outside the authorized smoke operation, surface
that concrete issue rather than silently widening or rewriting it.

An actual smoke failure becomes a polish row ending ` · from: smoke run of <date>`;
a real pass adds no new failure. Missing/unperformed execution remains not assessed,
not a pass or an invented gameplay defect. If record none and no smoke command,
say polish comes from the feel log and the person. Do not substitute a full test
suite or remembered engine invocation just to get a passing result.
