---
name: game-studio-cut
description: Propose evidence-based feature cuts and a polish list from a game's brief so the person can choose how to finish it. Handle selected cuts, bringing items back, and release or pitch dates for selling goals. Use when asked what to cut, how to finish, or for a polish list.
---

# Finish from the brief

Run when the person asks for this workflow, cuts, finishing/shipping choices or a
polish list. It works on `design/game-brief.md`, not a GDD-only project's scope;
use game-studio-scope-check for that. No arguments are required and no director
gate is invoked. The person picks every cut. A scope document is not permission
to remove game code or claim the game now plays better.

Read effective automation via `node .game-studio/run.cjs config get --json`.
Collaborative and guided both ask actual cuts and dates: these are consequential
scope choices, even when ordinary writes already have authorization. Reuse choices
already made for these exact items. Autonomous only maintains the polish list and
reports proposals: no cut/back/mark/date operations, no date questions, no commit.
If the person later answers, honor that actual choice without inferring other ones.

Use a supported question tool for choices if available. If no multi-select is
available, show numbered choices in conversation and end the turn waiting for the
person. At most four proposals fit one multi-select; show more as numbered text.
No response, dismissed UI or timeout is not consent: ask plainly and await a real
answer. Never make a cut from an inferred default or predicted preference.

## Phase 1 — Read the actual game

From the game root, use the installed helper:

```sh
node .game-studio/run.cjs cut read --project <game-root> --json
```

Read `data.rows` as arrays of strings, preserving row identity and config
sources/warnings. `qualityAssessed: false` means the helper has not assessed the
game, selected cuts or approved dates. Read [row and transaction contract](references/helper-contract.md)
for all row meanings and exact apply operations. If the installed command is
unavailable, disclose the missing helper; do not invoke a legacy script or fabricate
rows/transaction success.

- Missing brief returns `ASSESSMENT_INCOMPLETE` (exit 3), without `data.rows`.
  Recognize its explicit missing-design/game-brief.md diagnostic, explain that this
  workflow needs the brief's Features list, and name game-studio-scope-check if GDD
  files exist. Stop with no question or product writes. Do not expect the source
  script's `brief none` row in a native error response.
- The first brief target must be `design/game-brief.md`; the only optional second
  target is an identical `prototypes/<name>/brief.md`. Identical game-folder copy
  is updated with the canonical brief; `brief_differs` means say only the canonical
  brief will be written and preserve the differing copy.
- Read the brief itself: In your words, Question, Hooks, First minute, Challenge,
  Goal & fail state, Build order, Features, Keep, Avoid and Out of scope. Reasons
  must trace to these or actual observed evidence, not assumed product priorities.
- Read actual feel-log and polish rows, preserving the person's entries/ticks.
  `polish other_game`: say so and issue no polish/tick/drop operation against it.
- Inspect traced story rows. Say how many `stories_other` are outside this brief's
  Features and leave them alone. A Complete story can justify marking its not-yet
  feature built; this is a recorded completion mark, not invented human acceptance.

Read [evidence freshness and the light check](references/light-check.md) before
using check/smoke evidence. A stale original build record stays stale and its open
findings still count. Reuse a fresh real light check or perform the supported light
check once; never rerun the original small-build suite or overwrite its record here.
A project gets one actual smoke run. Fix no gameplay/code/config or Keep pin during
these observations. Missing execution is `not checked: <why>`, never pass.

## Phase 2 — Propose cuts, marks and polish

Propose in this order, with an exact evidence-based reason for every candidate:
1. A not_yet feature already ruled out by Out of scope or Avoid.
2. A built feature with an actual open failure: offer **cut it or polish it**.
3. A not_yet feature named by none of Question, Hooks, First minute, Challenge,
   Goal & fail state or Keep.

Never propose any feature named by a Keep line. The person can explicitly name
any item, including a protected one; make its Keep conflict visible and resolve
the actual scope decision rather than quietly treating it as an ordinary proposal.
For a selling goal, each remaining not_yet item also shows **build before the agreed
freeze date, or cut it** once that date exists; no fabricated deadline.

Show not_yet features with a Complete traced story as built and include their
`mark` operations with the approved writes. Do not simultaneously cut and mark the
same original number. Helper operations use the pre-change feature numbering.

Polish comes only from existing open check findings, actual light-check errors or
Keep changes, smoke failure, relevant recorded feel feedback and the person's own
additions. Every new row ends ` · from: <source>`: `<check> check of <date>`,
`light check of <date>`, `smoke run of <date>`, or `you said` with the actual recorded
feedback identified. Preserve exact existing rows and ticks; no invented issues.
Tick a row only when its actual source now passes, announcing it in one line.
Do not tick an old failed check because an unrelated replay succeeded. Rows specific
to a selected cut go with it via explicit `drop`; retain multi-feature or unrelated
rows rather than deleting them through a loose name match.

## Phase 3 — Goal and dates

Read [goal and date decisions](references/goals-and-dates.md). Only `sell`,
`early_access` and `publisher` get date questions or a Dates screen line. Other goals
receive no displayed, asked or newly written target/freeze, even if an old line
exists; leave it untouched rather than silently deleting history.

Show valid existing goal as set. Unset/unknown uses the source goal table against
In your words, labeled guessed; guessing never writes a setting. A person's explicit
changed goal is the one scoped exception to waiting for the cut pick: preview/apply
only `project.goal`, name the file first and re-read effective sources. It does not
change engine, rigor, automation or another setting. Re-evaluate date applicability.

Recorded dates are shown, not re-asked unless the person says move dates or target
has passed. Mention a passed freeze once; it has no enforcement. Ask target in the
goal's own words and resolve an ambiguous month/season to a disclosed exact date.
Use helper `cut read --target <ISO-date>` for its 70%-elapsed freeze proposal; ask
Freeze then / Another date. A past/nonfuture target needs a new choice. A personal
freeze date is recorded intent: nothing automatically blocks new features on it.
Autonomous leaves proposed selling dates pending for the person, never guesses them.

## Phase 4 — Show every effect and obtain the pick

Show one screen before material writes, omitting inapplicable Cut?/Dates lines:

```text
Cut · <title> · Goal: <goal> (set | guessed)
Cut? You pick; nothing is cut without your pick.
  <original feature number>. [ ] <item>
     · <reason>
Staying: <n> built features · Never offered: your <n> Keep lines
Polish: <n> rows, from <actual sources>
Dates: target <date> (<what>) · freeze <date>
Writes: <each brief>, <polish list if applicable>, <every affected story> · one commit
```

Count from actual rows; numbers stay tied to the helper's original feature identities.
Name all stories that can be cut or renumbered by the proposed choices, not just the
cut story. Include marks, ticks and drops in the disclosed scope. Avoid listing an
unrelated polish file as a write. With no cut candidates, omit Cut? and obtain the
remaining named write/commit decision without manufacturing a feature choice.
Ask **Cut which? Pick none to cut nothing**; selecting none still requires clarity
on the disclosed polish/mark/date changes. A stop/read-only answer writes nothing.
Use the person's reason when supplied, otherwise the displayed proposal reason.
Combine cut selection and target question when the host supports it; freeze follows
actual target resolution. Keep every source decision when separate questions are
needed; do not simulate unsupported multi-select APIs.

The source contract includes one focused commit in this screen: the actual pick
accepts that listed commit unless the person says no commit or existing policy
requires a separate decision. Do not infer commit authority from an unattended run.
Evidence files from earlier checks and an explicitly requested goal change are
separate disclosed effects; the brief/story/polish transaction waits for the pick.

## Phase 5 — Preview, apply and commit

Read the helper contract before generating the request. After the actual pick,
create one fresh project-relative JSON request in a named temporary staging path,
containing only the selected cuts, approved marks/dates and sourced polish changes.
This request is a transport artifact, never a game file or commit target. In
Autonomous mode its operations may only be polish/tick/drop for this game.

Run `cut apply --input <request> --dry-run --json` through the installed runtime.
Inspect exact planned changes, rows and planHash. Reconcile touched paths with the
Writes line and choice. Unexpected additional files, changed feature identities or
new decisions require a revised screen/decision, not automatic approval. Then apply
the same immutable request using `--expect-plan <planHash>` and inspect actual
result/wrote paths. A mismatch or bad request stops with no claimed transaction;
reread and regenerate a fresh preview, reusing approval only while meaning/scope
remain exactly the same. Never bypass a conflict by direct file edits.

Check resulting brief/story/polish content against the chosen operations and preserve
unrelated text, files and work. Remove only this invocation's transport file when
finished; no wildcard cleanup. When the helper reports no changes, say so and make
no empty commit. The helper does not remove built gameplay: for a cut built item,
say **Say 'take out <item>' to remove it**; actual code removal is a separate change.

When the listed focused commit is authorized, inspect Git and existing work. Commit
only successful material `wrote` paths from this transaction, design paths first;
exclude temporary request, check evidence, game source, separate goal config change
and unrelated staged work. Use explicit pathspecs and the source message contract
in the reference. If any selected file includes unrelated pre-existing edits, do
not silently include them or reset them: preserve changes and resolve a scoped
commit with the person. A successful commit command does not justify including an
unlisted file. No Git: **Not committed: this project has no git.** A failed commit
leaves actual document writes reported, with commit failure, never a fabricated hash.

Summarize actual cuts/marks/dates/polish/story changes, written files and commit or
why not; keep quality unassessed and any failed/unavailable checks explicit. Build
remaining not-yet items before an agreed freeze, with game-studio-create-stories
for a project when installed, then work down the polish list. Missing downstream
Skill is a named handoff, not a claim that stories were created.

## Afterwards — Restore scope or move dates

**Bring back <item>:** inspect its exact cut record and current game. Use `back`
with built while the feature is still implemented, otherwise not_yet; ask if actual
state is unresolved. Show affected briefs and traced stories, then preview/apply
with the same protection. It returns to the end of Features, story Requirement is
retargeted, and cut-blocked story becomes Ready; completed status stays completed.
Never delete a story or modify gameplay to make the mark true. Commit authorized
wrote paths as `docs: bring back <item>`.

**Move the dates:** show current dates, rerun actual target/freeze choices, then
preview/apply and focused commit. Freeze remains informational, with no hidden
warning, automatic enforcement, stage change or task scheduling.
