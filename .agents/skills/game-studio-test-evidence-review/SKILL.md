---
name: game-studio-test-evidence-review
description: Review the quality and criterion coverage of game test files, playtest records, screenshots, sign-offs and smoke evidence for a story, sprint or system. Use before QA handoff or when evidence quality is in question; reports gaps without running tests or fixing evidence.
---

# Test Evidence Review

An actual applicable test/smoke run can establish execution results; the presence
of a test or smoke report alone cannot. This Skill goes further — it reviews the **quality** of those tests and evidence documents.
A test file that exists and passes may still leave critical behaviour uncovered.
A manual evidence doc that exists may lack the sign-offs required for closure.

Read [runtime and evidence policy](references/runtime.md) before starting.
This Skill does not run tests/game code, capture replacement evidence, modify tests
or evidence, sign on another person’s behalf, close stories or invoke directors.

**Output:** Summary report (in conversation) + optional `production/qa/evidence-review-[date].md`

**When to run:**
- Before QA hand-off sign-off (`$game-studio-team-qa` Phase 5)
- On any story where test quality is in question
- As part of milestone review for Logic and Integration story quality audit

---

## 1. Parse Arguments

**Modes:**
- `$game-studio-test-evidence-review [story-path]` — review a single story's evidence
- `$game-studio-test-evidence-review sprint` — review all stories in the current sprint
- `$game-studio-test-evidence-review [system-name]` — review all stories in an epic/system
- No argument — ask which scope: "Single story", "Current sprint", "A system"

---

## 2. Load Stories in Scope

Based on the argument:

**Single story**: Read the story file directly. Extract: Story Type, Test
Evidence section, story slug, system name.

**Sprint**: Read the most recently modified file in `production/sprints/`; extract
the list of story file paths from the sprint plan.

**System**: Glob `production/epics/[system-name]/story-*.md`.

> **If the resolved scope contains ZERO stories, stop here.** Report
> `NOT ASSESSED — no stories in scope`, name which scope was searched and which
> path was empty, and route: no sprint file → `$game-studio-sprint-plan new` (at `workflow: minimal`,
> which has no sprints, `$game-studio-test-evidence-review [epic-slug]` instead); a sprint plan
> listing no stories → `$game-studio-create-stories [epic-slug]`; a `[system-name]` glob that
> matched nothing → name the glob. Do not continue to Section 3.
>
> **Guard the empty scope, not just the per-story unknown.** The verdict
> vocabulary here — ADEQUATE / INCOMPLETE / MISSING — needs a "could not check"
> value, or an unverifiable story acquires a verdict claiming somebody verified
> it; that is what `NOT ASSESSED` is for. **But giving the per-story unknown a
> home does nothing for the empty-scope unknown.** With no stories
> the Section 6 report renders an empty Summary table and ends
> `BLOCKING items: 0 / ADVISORY items: 0` — which reads as *everything reviewed,
> all fine*. This skill gates story closure, and `coding-standards.md` marks Logic,
> Integration, Visual/Feel and UI evidence BLOCKING, so a false-clean closes stories nobody
> reviewed.

For each selected story, use bounded complete sections (the resolved Markdown
section observer, or exact heading boundaries), not a fixed -A 8/-A 15 window that
can silently truncate paths/criteria. Extract Test Evidence, Acceptance Criteria,
relevant Type/Last Updated/GDD headers and any Formulas section needed later.
Collect every stated evidence path, not only the first. Prefer the Test Evidence
Story Type; inspect the header/full story when missing or ambiguous. Conflicting
unresolved types are NOT ASSESSED, never guessed from filename. Story slug comes
from the filename (normally full story-NNN-slug), system from the epic directory;
recognize explicit older short-slug evidence references without claiming an
unrelated file belongs to this story. Full-read only when necessary to resolve
missing/ambiguous sections. Sprint reads stay confined to its selected paths.

Preserve individually missing/unreadable named stories in a nonempty scope as
NOT ASSESSED. Unreadable/malformed sprint plans are not an empty valid plan.
An mtime tie between candidate sprint plans needs actual scope resolution, not a
silent choice that excludes stories. Report the selected plan and actual count.

---

## 3. Locate Evidence Files

For each story, find the evidence. **Check the story's stated evidence path first**
— the one Section 2 captured from its `## Test Evidence` section. If it exists, use
it. Fall back to searching only when no path is stated or it is not found:

**Logic stories**: search the engine's unit-test root — `tests/unit/[system]/`
(Godot), `Assets/Tests/EditMode/` (Unity), `Source/<Module>/Private/Tests/`
(Unreal); use the effective engine_row/test root and project runner layout — for a file whose name
contains the story slug or its system. Test files are named per
[test standards](references/test-standards.md), not necessarily `[story-slug]_test.*`.

**Integration stories**: the same, under the integration root (`tests/integration/[system]/`,
`Assets/Tests/PlayMode/`, or Unreal's test root)
  - Also check `production/qa/playtests/` for playtest records mentioning the story

**Visual/Feel and UI stories**: Glob `production/qa/evidence/` for a retained image
(`*.png`, `*.jpg`, `*.gif`) belonging to this story, and for
`[story-slug]-evidence.*`

**Config/Data stories**: Glob `production/qa/smoke-*.md` (any smoke check report)

Use the configured test root, not these default examples as a new root. Web
usually uses tests/unit/*.test.ts and tests/integration/*.spec.ts. Godot C# uses its
actual configured test framework/language naming. An unset root cannot establish
MISSING through a guessed search. A named unreadable/out-of-scope path stays NOT
ASSESSED; do not conceal it by selecting a different file. For each candidate
verify actual story/criterion relevance, not a filename substring alone. Retain
all stated applicable paths and report missing pieces even if another one exists.

Note what was found (path) or not found (gap) for each story. Read automated tests
and relevant helpers/fixtures to understand real assertions; open actual visual
artifacts before claiming their contents. A retained corrupt/unreadable image is
NOT ASSESSED for that artifact, not an image pass. Never capture or fix it here.

---

## 4. Review Automated Test Quality (Logic / Integration)

For each test file found, read it and evaluate:

### Assertion coverage

Count actual assertions per test function using language/framework semantics.
Tokens assert/expect/check/verify are discovery hints; comments, strings, mocks
without expectations and unreachable assertions do not count. Follow a relevant
helper/property/snapshot assertion before labeling an indirectly asserted test
vacuous. Record the method/limits if precise counting is unavailable. Low assertion count is a quality signal, not proof of inadequate behavior coverage.

Thresholds:
- **3+ assertions per test function** → normal
- **1-2 assertions per test function** → note as potentially thin
- **0 effective assertions** (test exists but verifies no outcome) → flag as BLOCKING (the story
  type's gate level; ADVISORY at `qa.level: minimal`) — the test passes
  vacuously and proves nothing

These thresholds are retained diagnostic signals: 3+ is not automatic ADEQUATE,
and one precise assertion can fully prove a criterion. Only a concrete unverified
criterion or ineffective test justifies a blocking quality gap. Do not demand
extra redundant assertions to meet a quota. Report per-function gaps as well as
average; a strong function cannot hide a vacuous one. This is a static quality
review, not proof that any assertion executed/passed.

### Edge case coverage

For each acceptance criterion in the story that contains a number, threshold,
or "when X happens" conditional: check whether a test function name or
test body references that specific case.

Heuristics:
- Grep test file for "zero", "max", "null", "empty", "min", "invalid",
  "boundary", "edge" — presence is only a search hint, not proof the case is exercised
- If the story has a Formulas section with specific bounds: check whether
  tests exercise at minimum/maximum values

Map each criterion's actual input, action and expected outcome to reachable tests;
check the specific numeric bounds, threshold sides and conditional branches. A
function named zero/max may still never exercise the criterion. Known missing
bounds remain explicit; no suitable GDD Formulas section means formula review N/A,
not a requirement to invent or create one at minimal workflow.

### Naming quality

Test function names should describe: the scenario + the expected result.
Pattern per engine ([test standards](references/test-standards.md)): Godot
`test_[scenario]_[expected]`, Unity `[Scenario]_[Expected]`, Unreal
`<Project>.[System].[Scenario]`; Web descriptive plain-language test titles in
.module.test.ts/.spec.ts as the configured framework expects.

Flag functions named generically (`test_1`, `test_run`, `testBasic`) as
**naming issues** — they make failures harder to diagnose.

### Formula traceability

For Logic stories where the GDD has a Formulas section: check that the test
file contains at least one test whose name or comment references the formula
name or a formula value. A test that exercises a formula without naming it is a traceability suggestion;
verify actual values/behavior before claiming coverage missing. Mentioning the
formula in a comment is not itself evidence that the formula is tested.

---

## 5. Review Manual Evidence Quality (Visual/Feel / UI)

For each evidence document found, read it and evaluate the checks below.

**A UI story needs no evidence document.** When it has none, its retained
screenshots are the evidence: apply only Screenshot / artefact completeness (an
image of each screen the story changes — a screen a criterion only navigates to,
such as the title screen after Quit, needs none of its own) and Date coverage (the images'
dates). A UI story is ADEQUATE on those two — never INCOMPLETE for lacking a doc,
its criterion linkage or a sign-off.

### Criterion linkage

The evidence doc should reference each acceptance criterion from the story.
Check: does the evidence doc contain each criterion (or a clear rephrasing)?
Missing linkage means its verification is not established by this record;
do not assert nobody ever verified it elsewhere.

### Sign-off completeness

What closes the story follows the evidence table in
[runtime evidence policy](references/runtime.md) — the same rule `$game-studio-story-done` applies, at every
`qa.level`:
- **Visual/Feel**: the evidence doc (resolve `studio/templates/test-evidence.md`) must have
  every sign-off row `[x] Approved`. A blank, missing or Deferred row is INCOMPLETE. Every actual listed row is
  required; solo may deliberately sign as lead. Do not fabricate names, dates or
  approvals. A template’s Deferred option does not count as Approved.
- **UI**: no sign-off is required — the retained screenshots close it. Note a
  sign-off if one exists; never mark a UI story INCOMPLETE for lacking one.

### Screenshot / artefact completeness

For Visual/Feel stories: Glob `production/qa/evidence/` for a retained image
(`*.png`, `*.jpg`, `*.gif`) belonging to this story. Open the relevant image and
confirm it depicts the requested surface/state. A still cannot prove timing,
weight or audio synchronization; distinguish the visual evidence from actual
human/video play observations. A filename alone does not establish relevance. A doc that describes a
visual check but retains no image is INCOMPLETE — this gate is BLOCKING by
default, and a description is an assertion rather than evidence.

For UI stories: require the same retained screenshot of each screen touched.
A walkthrough log is welcome but not required.

### Evidence older than its code

For each story with a retained image, run
`node <review-receipts-path> check production/qa/evidence/[story-slug]/stamp.txt`.
List each `CHANGED:` or `GONE:` file as POTENTIALLY STALE — it changed after the
evidence was captured. `RECEIPT: NONE`: say "no stamp" and use the date check
below. Freshness alone remains a report note and never changes the quality verdict
in this Skill. Distinguish that source contract from story-done’s current-build
closure check: an ADEQUATE quality result does not certify stale evidence applies
to current code. NEW/unresolved/error receipts are named unknowns, not UNCHANGED.

### Date coverage

Evidence doc should have a date; for UI images without a document use the actual
image timestamp/provenance and label it a heuristic, not verified capture time. If the date is earlier than the story's
last major change (heuristic: compare against sprint start date from the sprint
plan), flag as POTENTIALLY STALE — the evidence may not cover the final
implementation.

---

## 5b. Integration playtests and Config/Data smoke evidence

An Integration story may use an actual documented playtest instead of automated
tests. Read its story/criteria linkage, scenario/setup, observed expected/actual
outcomes, date, tester and build/platform identity. A generic “played fine” record
does not cover specific interactions or save/load boundaries. Missing proof of a
required criterion is INCOMPLETE at the applicable level; no applicable artifact
is MISSING (or WAIVED at minimal), inaccessible evidence is NOT ASSESSED. Do not
impose the Visual/Feel lead sign-off schema on an Integration playtest.

For Config/Data inspect the relevant smoke report, scope/build/date, actual command
and result, including failed/unassessed critical paths. Any smoke-*.md filename is
only a candidate, not proof this story's configuration was exercised. A report
that covers the actual change with observed results may be ADEQUATE; a real
failure or uncovered relevant critical path is INCOMPLETE. No relevant report is
MISSING unless QA minimal waives it; unreadable evidence remains NOT ASSESSED.
Name any performance/feel claims that the report cannot substantiate. This Skill
never runs a replacement smoke check or creates missing evidence itself.

---

## 6. Build the Review Report

For each story, assign a verdict:

| Verdict | Meaning |
|---------|---------|
| **ADEQUATE** | Test/evidence exists, passes quality checks, all criteria covered |
| **INCOMPLETE** | Test/evidence exists but has concrete quality gaps (uncovered criteria, missing sign-offs) |
| **MISSING** | No test or evidence found for a story type that requires it at this `qa.level` |
| **NOT ASSESSED** | The review could not be performed for this story — see below |
| **WAIVED (qa.level: minimal)** | A Logic, Integration or Config/Data story with no test evidence at `qa.level: minimal` — tests are not required, so nothing is missing; name it as waived |

> **`NOT ASSESSED` is required, and it is not a softer `MISSING`.**
> The other three verdicts all presume the review actually ran. `MISSING` means
> *I looked and there was nothing there* — a real, reportable failure. It must
> never be used for *I could not look*, which is not a finding about the story
> at all. Use `NOT ASSESSED` when:
>
> - the story's **type cannot be determined**, so the required evidence is
>   unknown (the type→evidence mapping in [runtime evidence policy](references/runtime.md) is
>   what makes any other verdict meaningful);
> - the evidence path is named but **unreadable or outside this run's scope**;
> - the story file itself could not be parsed.
>
> **Say which of those it was, per story.** A reader cannot act on a bare
> `NOT ASSESSED`, and the whole point of separating it from `MISSING` is that
> the two have different fixes: one needs a test written, the other needs the
> reviewer given access or the story classified.

Use MISSING > INCOMPLETE > NOT ASSESSED > ADEQUATE > WAIVED for overall
aggregation, keeping every story and all known gaps/unknowns visible.
The overall sprint/system verdict is the worst story verdict present, and
**`NOT ASSESSED` outranks `ADEQUATE`**: a run that could not assess part of its
scope has not established that the scope is adequate. It does not outrank
`INCOMPLETE` or `MISSING` — a known failure is more actionable than an unknown,
and demoting a real failure behind an access problem would bury it. `WAIVED`
ranks below `ADEQUATE`: the overall verdict reads WAIVED only when every story
in scope was waived, and the report names each waived story either way.

> Why this matters: evidence review **gates story completion**, and
> the evidence policy makes Logic, Integration, Visual/Feel and UI evidence BLOCKING. A verdict
> vocabulary with no way to express "I could not check" forces every unknown
> into one of three claims about the story — which is how a story nobody
> verified acquires a verdict that says somebody did.

```markdown
## Test Evidence Review

> **Date**: [date]
> **Scope**: [single story path | Sprint [N] | [system name]]
> **Stories reviewed**: [N]
> **Overall verdict**: ADEQUATE / INCOMPLETE / MISSING / NOT ASSESSED / WAIVED
> **qa.level**: [minimal | standard | full] — **testing.strict**: [the resolved per-type values, or "unset — resolved default levels"]

---

### Story-by-Story Results

#### [Story Title] — [Type] — [ADEQUATE/INCOMPLETE/MISSING/NOT ASSESSED/WAIVED]

**Test/evidence path**: `[path]` (found) / (not found)

**Automated test quality** *(Logic/Integration only)*:
- Assertion coverage: [N per function on average] — [adequate / thin / none]
- Edge cases: [covered / partial / not found]
- Naming: [consistent / [N] generic names flagged]
- Formula traceability: [yes / no — formula names not referenced in tests]

**Manual evidence quality** *(Visual/Feel/UI only)*:
- Criterion linkage: [N/M criteria referenced]
- Lead sign-off: [✓ approved | ✗ missing | deferred — reason] *(Visual/Feel only; a UI story needs none)*
- Artefacts: [screenshots present / missing / N/A]
- Freshness: [dated [date] — current / potentially stale]

**Issues**:
- BLOCKING: [description] *(prevents story-done)*
- ADVISORY: [description] *(should fix before release)*

---

### Summary

| Story | Type | Verdict | Issues |
|-------|------|---------|--------|
| [title] | Logic | ADEQUATE | None |
| [title] | Integration | INCOMPLETE | Uncovered boundary criterion (thin assertion signal confirmed) |
| [title] | Visual/Feel | INCOMPLETE | Lead sign-off missing |
| [title] | Logic | MISSING | No test file found |
| [title] | Logic | WAIVED | No test — waived at `qa.level: minimal` |

**BLOCKING items** (must resolve before story can be closed): [N]
**ADVISORY items** (should address before release): [N]
```

---

## 7. Write Output (Optional)

Present the report in conversation.

The report is useful standalone. Save only when persistent output was requested
or is already authorized. Otherwise offer the optional
`production/qa/evidence-review-[date].md` record and await an actual choice.
Existing authorization to review alone is not automatic authorization to save.
Recheck collision: preserve an earlier review, using an agreed distinct filename
or a scoped update; never overwrite history silently. Report actual save outcome.
An explicit read-only request forbids even this optional record/checkpoint.

After the report:

- For BLOCKING items: "These must be resolved before `$game-studio-story-done` can mark the
  story Complete. Would you like to address any of them now?"
- For thin assertions: "Consider running `$game-studio-test-helpers [system]` to see
  scaffolded assertion patterns for common cases."
- For missing sign-offs: "Manual sign-off is required from [role]. Share
  `[evidence-path]` with them to complete sign-off."

End with `Review process: COMPLETE` when the scoped review process finished,
or `Review process: CONCERNS` when BLOCKING items were found. Always repeat
`Evidence verdict: [overall quality verdict]` beside it. COMPLETE describes the
review process, not story completion, test execution, shipping approval or a
conversion of NOT ASSESSED into ADEQUATE. Empty scope stops earlier as NOT ASSESSED.
Name remaining unknowns and actual saved-report path or “conversation only”.

---

## Collaborative Protocol

- **Report quality issues, do not fix them** — this skill reads and evaluates;
  it does not modify test files or evidence documents
- **ADEQUATE means adequate evidence quality for the assessed scope, not perfection
  or shipping approval** — avoid nitpicking
  tests that are functioning and comprehensive enough to give confidence
- **BLOCKING vs. ADVISORY distinction is important** — only flag BLOCKING when
  the gap leaves a story criterion genuinely unverified
- **Optional record** — reuse actual persistent-output authorization; otherwise
  obtain it before writing. Follow-ups describe actions, never fix/sign/close here

Before suggesting an invocation, verify the actual installed Skill name; if missing,
name the intended action and unavailable capability instead. No directors or QA
agents are dispatched by this workflow. Missing sign-offs are routed to the actual
owner for a real review; do not send external messages unless explicitly authorized.
