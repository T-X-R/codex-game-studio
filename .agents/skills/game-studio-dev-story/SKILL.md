---
name: game-studio-dev-story
description: Implement one game story in actual code and appropriate tests, following its decisions, checking the result and retaining run evidence. Use when the user explicitly asks to build, implement or resume a story; not for planning, readiness or closure.
---

Accept one story path, including spaces, or an explicit resume request. This is
an explicitly invoked implementation workflow; preserve the user’s scope and
existing authorization. Read the linked runtime reference before taking action.

# Dev Story

Implements one story: checks it can start, marks it In Progress, hands the code to
the right programmer agent with a brief built from the story, then checks the
result parses and looks right, and hands off.

**Writes** within authorized scope: the story's `Status`, `Last Updated`
and `## Files`, and its `production/sprint-status.yaml` entry. The programmer agents
write the code and tests under the code root and test root
(resolved by the pinned runtime). The coordinator also writes the matching checkpoint and actual evidence stamp
within the authorized workflow; explicit read-only scope permits none of these.
**Next:** `$game-studio-story-done [story-path]`; at `standard` and `full`, `$game-studio-code-review
[files]` first. `$game-studio-dev-story` and `$game-studio-story-done` start only when the person types them, so never offer to start one as an option: print it as a line to type.

Read [runtime, authorization and checkpoint](references/runtime.md) before Phase 1.

Checklist (copy it and tick as you go):

```
- [ ] Phase 1: story found, tier resolved
- [ ] Phase 2: prerequisites checked (ADR, manifest, dependencies)
- [ ] Phase 3: story marked In Progress (within authorized scope)
- [ ] Phase 4: programmer and engine specialist chosen
- [ ] Phase 5: work handed out with a full brief
- [ ] Phase 6: finished? parse check, run and look, one Run result line; a grown game's same-seed run
- [ ] Phase 7: summary, ## Files, checkpoint, closing block
```

## Phase 1: The story

The text typed after the skill name is the story path. With nothing typed, take the
story the checkpoint in `production/session-state/active.md` names and confirm it:
"Continuing work on [title] — is that correct?" Reuse an already explicit
resume instruction when the named story and checkpoint branch still match; stale
context requires selection, not blind reuse. None there: ask "Which story are we
implementing?" with the `TODO` (Ready/Not Started) rows of `node <story-facts-path> --project . --all`
as options. No story file under `production/epics/` at all: stop with
"No stories found in `production/epics/` — run `$game-studio-create-stories [epic-slug]` to make them (at `standard` and `full`, run `$game-studio-create-epics` first if there is no epic yet)."

`node <story-facts-path> --project . <story-path>` gives its type, layer, TR-IDs,
ADRs and dependencies. Then read the story in full.

**Tier.** `workflow` for the story's system, keyed on the GDD filename stem of its
`GDD:` path (`design/gdd/<stem>.md` → `<stem>`; the `[system]` of its TR-ID only when
there is no GDD path): that system's `system_overrides` row if there is one, else the
project value. Say it in your first reply: `Tier: workflow [value]`. That value, never
`rigor` or `qa.level`, picks the Phase 2 column and the closing Next step.

## Phase 2: Can it start?

| Input | `full` | `standard` | `minimal` |
|---|---|---|---|
| TR registry `docs/architecture/tr-registry.yaml` | missing: **stop**, "Run `$game-studio-architecture-review` to bootstrap it" | optional | not expected |
| The ADR the story names | missing, `Proposed`, `Deprecated` or `Superseded`: **stop** | the same, only when the story names one | the same, only when the story names one |
| Control manifest `docs/architecture/control-manifest.md` | missing: warn, go on | missing: warn, go on | not expected |

A story whose ADR field reads `N/A — [reason]` names none.

**The ADR.** `node <adr-status-path> --project . <ADR id>` gives its status and
`version`. Stop messages: `Proposed` — "ADR-NNNN is still Proposed. Accept it with
`$game-studio-architecture-decision accept ADR-NNNN` before implementing." `Deprecated` or
`Superseded` — "ADR-NNNN is [status]; point the story at [successor] (edit its ADR
field; `$game-studio-create-stories` never rewrites an existing story) before implementing."
`NOT_FOUND` — "ADR file not found. Run `$game-studio-architecture-decision`, or correct the
story's ADR field."

**Do not open the ADR.** The story's ADR Decision Summary and Implementation Notes
are what the programmer reads instead. Compare the ADR's `version` with the story's
`ADR Version`:

- equal, or the story has no `ADR Version` (written before the stamp), or both are
  `unversioned`: trust the story. Note the last two in the summary ("summary
  trusted unverified").
- they differ, or the ADR is `unversioned` but the story names a date: read
  [version mismatch](references/version-mismatch.md). On a match, do not load it.

Never treat an absent stamp as a stale one: unknown falls back to the story, and
`$game-studio-story-readiness` and `$game-studio-code-review` are the checks that catch drift later.

**The manifest.** When it exists, compare its `Manifest Version` line with the
story's. They differ: read [version mismatch](references/version-mismatch.md).

**Dependencies.** For each path on the story's Depends on line,
`node <story-facts-path> --project . <path>`. Not `COMPLETE`: ask "[this story]
depends on [dependency], which is [status], not Complete. How do you want to go
on?" Options: Proceed anyway — I accept the risk / Stop — I'll finish the
dependency first / It is done, the status was never updated — mark it Complete.
Stop: the story is BLOCKED (Phase 7), no agent. Mark it: name the Status-only update in that choice; if already authorized
by the answer, do not ask for the identical update twice. Proceed: note it under Deviations. `NOT_FOUND`: warn
"Dependency story not found: [path]" and resolve Proceed with this named risk /
Stop; absence cannot establish completion. An actual user statement that a
dependency is done permits its Status-only correction, not invented test proof.

Any stop above: no agent runs. Go to Phase 7 and save the BLOCKED checkpoint only within permitted writes.

## Phase 3: Mark it In Progress

Before any agent, present the progress write set: this story's Status and
Last Updated, its existing `production/sprint-status.yaml` entry and top-level
updated date, and its final `## Files`. Use current authorization; if unresolved,
ask once for this set. Do not create a missing sprint file or reset another entry.
Set this story to `In Progress` and Last Updated to today's date; use native editing
or the resolved md-section `set-field` operation. Minimal keeps progress in the
story itself. If the sprint file is absent, report `Sprint status not updated:
production/sprint-status.yaml absent`.

If progress-record edits are explicitly declined, preserve them and report that
choice; continue implementation only if code changes remain authorized. Such a
decline also leaves `## Files` unchanged. This Skill never sets the target story
Complete/Done or closes its acceptance checkboxes; closure belongs to story-done.
An already Complete story needs an explicit reopen/change scope, never a silent
reset. Ready or an explicitly resumed In Progress story can proceed; Draft/Blocked
requires resolving its actual cause first. Empty criteria are not implementable.

## Phase 4: Who implements it

**Config/Data stories need no agent.** Show each value change as from → to and edit the authorized data files.
Ask only for unresolved values or scope. Go to Phase 6.

| Story | Programmer agent |
|---|---|
| Foundation layer, any type | `game-studio-engine-programmer` |
| Type UI | `game-studio-ui-programmer` |
| Type Visual/Feel | `game-studio-gameplay-programmer` |
| Core or Feature, gameplay | `game-studio-gameplay-programmer` |
| Core or Feature, AI or pathfinding | `game-studio-ai-programmer` |
| Core or Feature, networking | `game-studio-network-programmer` |

**The engine specialist, for every code story.** From the effective `specialists` setting:
`code` (`specialists.code`, the language specialist: it tells a Godot C# project
from a GDScript one, which `engine.name` cannot), plus `shader` when the story
touches shaders or materials and `ui` for a UI story; `primary` (the generic engine
specialist) when `code` is `unset`. Name no specialist from memory: the resolved setting is the project's
choice. Every value `unset` and no `primary`: say "No engine specialist configured"
and go on without one. On Web there is no engine specialist: `primary` is
`game-studio-lead-programmer`, and the engine check below goes to it, against
`docs/engine-reference/web/`. Say so in one line ("Web: engine check by
lead-programmer against docs/engine-reference/web/").

## Phase 5: Hand out the work

Hand the implementation to the actual native programmer role. State its
owned code/test paths, that other agents may be editing, and that it must preserve
others’ changes. No concurrent writers to the same file. Missing required role or
dispatch capability is a reported blocker, not an invented delegated result. The brief points at files; never
paste whole documents into it.

- **Objective:** implement [story path] against its acceptance criteria, within its
  Out of Scope boundaries.
- **Sources:**
  1. The story file. It carries the criteria, the boundaries and the QA test cases.
  2. Each TR-ID (`TR-[system]-NNN`) to look up: in
     `docs/architecture/tr-registry.yaml`, the lines matching `id: <TR-ID>\s*$`.
     Its `requirement` text is the source of truth, not text quoted in the story.
  3. The ADR guidance, **inline**: the story's ADR Decision Summary and
     Implementation Notes. Never the ADR path.
  4. The control manifest's [Layer] Layer Rules, by section.
  5. `naming.*` in `project.yaml` and effective `perf_budgets`.
  6. The exact test file path from the story's Test Evidence section. If QA Test
     Cases contains actual specs, implement them; never silently invent a new
     criterion. If explicitly N/A, derive tests from the acceptance criteria.
     Undefined/vague required expectations are questions, not guessed tests.
- **Tests,** by `qa.level`, for Logic and Integration stories:
  - `minimal`: "Do not write a test file for this story — test evidence is waived at
    `qa.level: minimal`." Say it: an omitted line and a forgotten one look the same
    to the agent.
  - `standard`: "Write the test at [path] with the code. Each acceptance criterion
    needs at least one test function." Naming per engine from
    [test standards](references/test-standards.md). No nondeterministic random seeds, no wall-clock-dependent
    assertions, no external I/O in unit tests; use fixed seeds and isolated fixtures
    for any required deterministic scenario.
  - `full`: the same, and "every criterion must be covered: `$game-studio-story-done` blocks on
    any untested one."
- **Output:** the files created or changed, the test functions written, any
  question or blocker, whether it finished, and every choice it made that the
  story and its design did not say (a value, a timing, a colour, a case nobody
  named, a word on the screen), one line each with where it is.
- **Boundaries:** write code only under the resolved code root and tests only under
  the test root. Code root unresolved: write nothing and report it. Touch no file
  outside the story's scope: report the need instead. Doc comments on public APIs.
  Include explicitly planned data/config sidecars in the owned write set.
  New gameplay values go in the game's data file (`data/config.json` on a grown game, with
  a line each in `data/config-notes.md`), never as literals in the code.
  An architectural choice the ADR does not cover: report the plan, don't decide it.
  No helper or abstraction for a one-time use, no error handling for cases that
  cannot happen (validate at input and data-file boundaries only), and general logic,
  never a value special-cased so a test passes.

**Say what the brief leaves out, to both readers.** Inputs Phase 2 found absent
(the TR registry, an ADR, the manifest) are left out: tell the agent "No [input] is
passed — [not required at this tier / required but absent with the stated handling];
do not invent it", and tell the
user one line before handing out: `Briefing omits: [inputs] — implementing against
the acceptance criteria and the [GDD | brief].`

**Then hand the engine check to the specialist** once the programmer reports.
Brief: check the changed files for engine-API use that is wrong or changed in
[engine + version], against `docs/engine-reference/<engine>/`; return a list of
file, line, problem, fix; edit nothing. A problem that breaks a criterion goes back
to the programmer once with a concrete correction brief, then verify it. Unresolved
criterion breakage remains INCOMPLETE; advisory findings stay in the summary.
Check actual files and content, not just a report. A risk of NOT ASSESSED is treated
as HIGH; every code story still receives the configured engine check, regardless
of LOW/MEDIUM/HIGH, workflow or review mode.

## Phase 6: Check the result

**Did the agent finish?** It stopped early, hit a limit, or its report ends
mid-task: the story is **INCOMPLETE**. Say so as the headline, list what exists,
name the breakage, offer to resume the agent. Never print "Implementation Complete"
over it, and leave the status as it is.

**Did it write what it said?** First verify the artifact: a file the agent's report
names that is not on disk is a failed step, however fluent the report: resume the agent and name the missing
file. A report of BLOCKED, an error, or "cannot complete": say so at once, go no
further past what it blocks, and give a partial report
(the resolved `studio/docs/error-recovery-protocol.md`). Scope too large: propose an explicitly authorized split of this existing story;
story creation can add new stories but does not rewrite the existing one. The ADR and the story disagree: report the conflict; never guess.

**Is the test there?** At `qa.level: standard` and `full`, for a Logic or Integration
story, look for the file at the Test Evidence path. Missing: at the type's BLOCKING
level in effective `gate_level`, flag "story unverifiable — test required before
`$game-studio-story-done`"; at ADVISORY, note it as a recommendation. At `minimal` there is
nothing to check: tests are waived.

**Does it parse?** Read [engine checks](references/engine-checks.md) and actually
run the applicable bounded check. Report command, exit code and error lines. A
compile/parse failure is INCOMPLETE, not Implementation Complete. Missing binary,
permission, package or runner means `parse NOT VERIFIED — <reason>`, never a
passing static inference. A successful build is not a game launch or passing tests.

At QA standard/full, actually run the relevant configured tests for the written
Logic/Integration code within authorized scope, retaining command/exit/log. Use
`node .game-studio/run.cjs test --kind test --output <new-evidence-dir> --json`
or the actual configured runner with correct retained flags. Unset/unavailable
commands are not passed. Source expected the caller to run these later; Codex's
implementation request includes meaningful verification now. A test mismatch or
real regression is INCOMPLETE. QA minimal waives new automated test files, not
known failures, existing necessary smoke/parse checks or visual observation.

**Run it and look** ([run and observe](references/run-and-observe.md)). For every story a player
can see (every Visual/Feel and UI story, and any other with a surface): launch
straight into the scene the story touched, capture a screenshot straight into
`production/qa/evidence/[story-slug]/` (`[story-slug]` is the story file's name
without `.md`; `mkdir -p` the folder first), stamp it with
the actual output of `node <review-receipts-path> hash <each changed file>`
saved to `production/qa/evidence/[story-slug]/stamp.txt`,
then open the image and compare it with the criteria. Not waived at `qa.level:
minimal`. Report exactly one line, plain text starting `Run result:` (no bold:
`$game-studio-story-done` reads it as written):

- `Run result: OBSERVED — <what was on screen>` with the retained path;
- `Run result: NOT VERIFIED — <reason>` (no engine, nothing captured); at the
  default gate level this blocks a Visual/Feel or UI story at `$game-studio-story-done`;
- `Run result: N/A — <reason>` for a story with nothing observable; the reason says
  why nothing is (`$game-studio-story-done` does not accept "it's a Logic story").

Only the feel half of a Visual/Feel criterion (timing, weight) is DEFERRED to
`$game-studio-team-qa`: a still cannot show it.

**A grown game: the same-seed run.** After every story type, following smoke and
a fresh single-file build, read [same-seed comparison](references/same-seed.md).
Replay with the retained seed/inputs/mode against the last human-accepted run,
else the original reference. Open both images. SAME, CHANGED accepted/not accepted,
NOT ASSESSED remain separate. Any changed behavior or new errors require an actual
user decision in every automation mode; a rejected change leaves INCOMPLETE.
Never replace a baseline silently or equate deterministic replay with human play.
No growth record/reference folder: omit the Same-seed run line.

Process permissions come from the actual session, not this Skill. Reuse authorized
execution; no hardcoded executable grant, automatic hook trust, sandbox bypass or
editing global host settings. A real denial remains an explicit verification gap.

## Phase 7: Summary, files, checkpoint

```
## [Implementation Complete | INCOMPLETE | BLOCKED]: [title]

**Files changed**:
- `[code root path]` — created / modified ([what])
- `[test path]` — [N] test functions
**Test evidence**: waived at `qa.level: minimal` — no test was required or written   (Logic/Integration at minimal, instead of the test line)
**Verification**: [command] — [exit code and result | parse NOT VERIFIED — <reason>]

**Acceptance criteria**:
- [x] [verified criterion] — [actual test pass or OBSERVED in <image path>]
- [ ] [implemented but not verified criterion] — [file:function; missing proof]
- [ ] [criterion] — DEFERRED: feel, needs a playtest
**Deviations**: [None | files outside scope, an accepted dependency or version risk]
**Engine risks**: [None | the specialist's findings]
**Blockers**: [None | each]
**Own calls**: [None | each choice the story and its design did not make, with where it is: `$game-studio-story-done` asks you to keep or change each]
```

Report actual test execution or its precise unavailable reason at QA standard/full;
never ask the user to rerun already-passing checks just to satisfy a template.
Minimal's no-test line applies only to Logic/Integration when no new test was
required/written. For Visual/Feel or UI retain screenshots of each touched screen;
missing images remain named evidence gaps (default blocking), and Visual/Feel
also needs the later lead sign-off in `production/qa/evidence/[story-slug]-evidence.md`.

**`## Files`.** Replace the section's body with the list of changed code and test
files, one per line, as the Phase 3 scope stated:
`node <md-section-path> --project . replace <story> "Files"` with the list on stdin.
A story with no such section: add `## Files` and the list at its end, with native editing. Skip
this when these record edits were declined.

**The checkpoint**, on every outcome within allowed writes. Use the optimistic
checkpoint save procedure in [runtime](references/runtime.md) to replace the
CHECKPOINT region while preserving surrounding history. The coordinator alone
writes it; failure is reported separately. Include these actual observations:

```
**Updated:** [date]
**Branch:** `[current git branch]`
**Current task:** $game-studio-dev-story — [story path] ([title])
**Next step:** [the Next step below]
**Blocked on:** [nothing, or the blocker]
**Files in progress:** [changed files, comma-separated]
**Run result:** [OBSERVED — … | NOT VERIFIED — … | N/A — …, as in the closing block: $game-studio-story-done reads it here]
**Same-seed run:** [a grown game only: SAME — … | CHANGED, accepted — … | CHANGED, not accepted — … | NOT ASSESSED — …]
**Own calls:** [the programmer's calls beyond the design, or none]
**Open questions:** [none, or one line each]
```

**The run's last reply ends with this block**, the only place the `Run result:` line
is printed: print it nowhere else in the reply. The Next step goes by the tier you stated in Phase 1 (the `workflow` line,
never `rigor` or `qa.level`). The Next step: at `minimal`, `$game-studio-story-done [path]`. At `standard` and `full`,
`$game-studio-code-review [files]`, then `$game-studio-story-done [path]`. INCOMPLETE: `$game-studio-dev-story [path]`
to resume. A same-seed run changed and not accepted is INCOMPLETE too: `$game-studio-dev-story [path]`
after the fix. BLOCKED: the action that unblocks it (`$game-studio-architecture-decision accept
ADR-NNNN`, the dependency to finish, the diff to review).

```
Story: [path] — [Implemented | INCOMPLETE — <breakage> | BLOCKED — <reason>]
Run result: [OBSERVED — … | NOT VERIFIED — … | N/A — …]
Same-seed run: [a grown game only, as in Phase 6]
Next step: [Implemented, Tier: workflow minimal → $game-studio-story-done [path] | Implemented, Tier: workflow standard or full → $game-studio-code-review [changed files], then $game-studio-story-done [path] | INCOMPLETE → $game-studio-dev-story [path] to resume | BLOCKED → the unblocking action]
```
