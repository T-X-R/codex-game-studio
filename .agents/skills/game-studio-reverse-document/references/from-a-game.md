# Brief from an existing browser game

Use for an HTML file or folder with index.html. It describes an already built game
so downstream stories target new work, not a rebuild. Do not import/copy/execute
or edit the game as a side effect. The prototype door may already have supplied
an authorized local copy, actual baseline tag and screenshots; reuse them.

## Observe the actual game

Run the portable, read-only observer with the actual project-relative file/folder:

```sh
node .game-studio/run.cjs game read <file-or-folder> --json
```

Read [game observation contract](game-observations.md). Preserve all actual rows,
paths, counts, missing dependencies and non-read reasons. If this operation is not
installed, stop the brief branch with **NOT ASSESSED — game read unavailable** and
name the missing operation. Do not substitute `check` classic-script syntax output,
pretend legacy Bash exists in the archive, or turn manual guesses into helper rows.
Other reverse-document types do not depend on this browser observer.

Read adjacent README/notes as named sources without pasting them into “In your words.”
Inspect available baseline screenshots `first.png`, `start.png`, `play-10s.png`,
`play-30s.png` under `<folder>/evidence/baseline/`; inspect actual files, not names
as proof they exist. No screenshots is recorded, not replaced with invented views.

Apply the all-minified branch first when no script was readable; a `loop none`
row alone cannot distinguish that from an inspected page without a loop.

- **loop none** with readable script coverage: say no frame loop/timer was found,
  so only the observed
  page can be described. Keep actual title/visible appearance, Features empty with
  the reason. Distinguish no loop in read code from unreadable/minified dependencies.
- **Every script minified/bundled**: rules were not read. Only visibly evidenced
  screenshot features may appear, each **(guessed; screenshot-only, code unread)**;
  do not claim source-verified built behavior. With no screenshots leave features
  unassessed/empty. The record and preview must make this reduced basis explicit.
- Otherwise search/read, in order: title, loop, input handlers, states/transitions,
  win/lose conditions, named tuning/config values, sound, saves and network calls.
  Read long files by ranges and list every unexamined range/dependency by name.

## Complete the one-page brief

Resolve/read the bundled game-brief template. Put the reverse-document provenance
banner below its title; actual door baseline tag may replace the commit. Intent
that code cannot establish remains **INTENT UNKNOWN**. Preserve template marks:

| Field | Evidence and labeling |
| --- | --- |
| In your words | The person's own game description verbatim; empty if none. README is a named source, not the person's words. |
| Pitch, Genre, Hooks | Code/screenshots *(guessed)*; title/README-supported facts *(inferred (strong))*. |
| Look and references | Actual screenshot view/camera/shapes/palette *(inferred (strong))*; an apparent reference game *(guessed)*. No invented sound from a still image. |
| First minute | Actual start state/screenshots, with what was not observed explicit. |
| Challenge | First possible loss and increasing difficulty from code; no loss condition → empty with reason, not invented danger. |
| Controls | Observed input rows and actual handlers *(inferred (strong))*. |
| Question | Empty: an existing game was not necessarily built to answer a prototype question. |
| Core loop, Goal & fail state | Observed states/transitions and actual win/loss rules, not inferred fun. |
| Features | `[x]` for built behavior with file:line evidence and screenshot when visible. Screenshot-only minified exceptions remain conspicuously guessed/unverified. `[ ]` only actual user-requested work or explicit TODO/coming-soon behavior *(inferred (strong))*, never invented enhancements. |
| Your systems / Intent | Retain actual user-named systems/intent with their evidence and appropriate template marks, no invented player goal/intent. |
| Keep | Only what the person says they love *(you said)*; empty until supplied. Never infer fun or Keep from source. |
| Avoid, Out of scope | The person's words only, otherwise empty. |
| Build order | Step1 is the game as received, its observed built set; subsequent steps only real `[ ]` work. |
| Games you love / don't | An apparent copied/followed game stays *(guessed)*, not the person's preference. |

Use *(you said)* for confirmed corrections and keep unresolved provenance clear.
Missing/minified/network/server/worker/iframe/service-worker files and unexamined
ranges belong in both brief INTENT UNKNOWN notes and the read record. A remote file
was not fetched; name whether the game's referenced functionality needs it. Do not
say the whole game requires network play merely from an unused remote reference.
Vendor-copying code or fetching dependencies is separate work requiring its scope.

## Read record and actual output targets

For `prototypes/<name>/`, add **Read from the game** to
`prototypes/<name>/evidence/door.md` (create if absent), preserving existing records.
Include files/ranges read; each built feature's file:line and screenshot; screenshot-
only guessed features; not-read list; tuning name/value/file:line; raw count rows and
observer limits. Write `prototypes/<name>/brief.md`, plus `design/game-brief.md` only
when absent or this is explicitly the active game. Do not replace another game's
brief without that decision. The read record carries source/date/provenance too.

For a game outside prototypes, keep **Read from the game** at the end of the brief,
not in a new evidence directory. Use an agreed adjacent brief path for a folder or
an agreed project documentation target for a single HTML file; show it before
writing. No guessed prototype name or unrelated folder copy. A global
`design/game-brief.md` remains conditional on actual active-game scope.

Show the full brief and not-read list together. Resolve “Looks right / Change
something” as the source's content review under current automation authority;
confirmed corrections become *(you said)*. Wait for still-required decisions;
guided mode can reuse explicit approval of these concrete outputs. Verify all
saved targets and record; declined write is BLOCKED, saved artifact COMPLETE.
Next describe actual `[ ]` work: prototype iteration for an imported prototype,
or create-stories for unchecked items only. Do not create stories for `[x]` items
or silently promote guessed features to verified completed requirements.
