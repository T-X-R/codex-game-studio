# Same-seed comparison after a story

Apply after every story type to an actually grown Web game. Discover
production/qa/evidence/grow-<name>/ and its grow.md/reference/accepted records.
Legacy replay.args also signals a baseline, but read it as data, never execute or
source it as a shell script. A record with missing input/baseline is NOT ASSESSED,
not “not a grown game.” With multiple candidates choose the one corresponding to
this main game; do not choose a convenient passing reference.

Use the latest explicitly human-accepted run; absent one, the original growth
reference. Keep its exact seed, input string, hook mode and relevant environment.
Read report.json/grow record or legacy arguments. Do not substitute a default seed
or reconstruct unknown inputs from memory. Missing/incompatible historical
protocol is NOT ASSESSED until a comparable retained run is supplied or a new
baseline is explicitly accepted. A fresh baseline cannot prove historical parity.

After actual `npm run smoke` and a fresh `npm run build:single` where configured,
run `node .game-studio/run.cjs capture dist-single --seed <seed> --log <exact-log>
--output production/qa/evidence/grow-<name>/<story>-<attempt> --json`, adding
--hookless only when baseline used it. Keep each attempt in a new directory.
Equivalent existing project tooling may run a recorded protocol the CLI does not
support; report its real command/mode, never invent `replay`/`accept` CLI commands.
A failed smoke/build is not erased by a successful screenshot.

Read both reports: compare ordered scene/state/observable event RUN rows,
completion/errors and images; exclude timestamps/artifact paths, not game values.
Open both screenshots and inspect visible differences. Compare actual pixels/hash
where exact render equivalence is meaningful, and label environment limitations.
Two equally broken/incomplete runs are not equivalence. Hookless comparison
observes screenshots/errors, not hidden game state. Retain the ordered differences,
reference paths and current source identity in this story's comparison record.

- Matching completed comparable runs with no new errors: `Same-seed run: SAME —
  no regression observed in the retained scenario — <current-image>`.
- Different behavior/screen/value, or errors absent in reference: explain each
  change in plain language with both image paths. Ask whether this is the story's
  intended change in **every** automation mode. Existing approval of a feature
  does not silently accept a new replay outcome. Wait for the actual answer.
- Yes: record that actual decision with date/story/source identity and immutable
  current report/image paths in grow.md or the existing accepted-baseline record.
  Keep older evidence intact; update only the pointer, never overwrite the old
  screenshot/report to make it match. Report `CHANGED, accepted — <difference>`.
- No: `CHANGED, not accepted — <difference>`; leave the story INCOMPLETE and fix
  within agreed scope before recording a new attempt. No acceptance-pointer change.
- No answer: change awaiting acceptance remains unresolved/INCOMPLETE, not accepted.
- Missing browser, reports, comparable protocol, incomplete capture or explicit
  not_assessed rows: `NOT ASSESSED — <reason>`; inspect any available screenshot
  without promoting partial evidence to a comparison pass.

Record the one Same-seed run line in the final footer and matching checkpoint.
This establishes only the retained scenario; human feel/play acceptance is separate.
