# Codex Skill Spec: game-studio-propagate-design-change

Source identity: `propagate-design-change`; retained spec `studio-tests/skills/pipeline/propagate-design-change.md`.
Target: `.agents/skills/game-studio-propagate-design-change/SKILL.md` and complete local references.
Implementation ready for root integration; runtime/CLI/desktop acceptance remains
**unassessed**. A checks source duties/content/metadata/resource links; B validates
integrated core; C selects meaningful uncovered migration behaviors, known defects
and explicit support claims. All six original source cases remain below as the
coverage pool; this port does not claim they ran during content implementation.

## Native host and assertion mapping

Use pinned config provenance, actual ADR/section/registry observers and native
technical-director role, with actual resolved gate path. Metadata has canonical
name/description only; no source model/allowlist/dynamic shell injection. Neither
source disabled implicit invocation, so no new invocation restriction is added.
Review mode overrides are per-run, not settings edits. Lean/solo skip the named
gate; full requires an actual separate review, with absent/malformed input/role
NOT ASSESSED rather than fake approval. Revised REJECT/CONCERNS gets fresh review.

Default Codex fixtures use guided automation while explicit source modes remain
coverage. Replace repetitive per-file approval assertions with actual named scope
and reused authorization; true architecture/provisional/risk decisions still need
an actual owner answer. Source prompts/legacy mechanics below express retained
outcomes, not demanded tool names or duplicated consent. Preserve user/concurrent
work, actual read-only boundaries and honest save/partial-failure outcomes.

## Full source mapping and explicit corrections

- Preserve all ten phases, actual Git diff/selected baseline, change summary,
  entity downstream links, tier-scoped ADR denominator/direct union, bounded
  Context/Decision/Consequences impact assessment, TD-CHANGE-IMPACT, four per-ADR
  resolution choices, actual Status-only mutation, traceability rows and saved report.
- @@ hunk text is not guaranteed a Markdown heading: map old/new line ranges to
  true headings, including renamed/deleted sections. HEAD~1 means previous commit,
  not last commit touching the file. Both-empty with history asks selected revision
  before ADR scan; missing Git/shallow/unreadable baseline is not a falsely “new GDD”.
- Source case 1/6 full-ADR read assertions conflict with source workflow; use bounded
  Context/Decision/Consequences instead. No eye comparison of entire documents.
- Minimal resolves actual system override and stops before any ADR scan/gate/write;
  “recorded” means conversation summary, not an unsaved file claim. Standard uses
  actual Foundation/unknown-layer critical rows plus GDD references; N/M and table/
  prose-only counts honest. N−M never claimed verified unaffected.
- Exact entities/source ownership and real changed facts lead to referenced_by;
  missing/empty distinct from malformed registry. Direct ADR union is table+prose,
  with exact path disambiguation; known rename history includes old references.
- Source case 2 no-match statement is qualified “no traced direct impact identified”,
  not proof no indirect effect. All missing traceability remains cannot-compute;
  partial missing/unreadable sections stay limitations. Actual ADR dependency links
  become separately named knock-on followups, not falsely direct-reference M.
- Impact classes Still Valid/Needs Review/Likely Superseded retain evidence/rationale;
  absent original assumptions => Needs Review with NOT ASSESSED limit. ADR lifecycle
  status separate; existing Superseded replacement pointers preserved, never reactivated.
- Real per-ADR decisions retained; Update in place remains exact revision pending
  owner action (source says user edits), not falsely Updated. Keep/Skip no mutation.
- Selected supersession does really replace only ## Status with the source’s
  parseable Superseded — replacement pending (see actual-report-path) form. Complete
  authorized write set saves report first, then selected Status sections/trace rows,
  then report actual outcomes; avoids source dangling link when later report save
  declined. Recheck each current region; partial failure not atomic/rolled back.
- Trace rows preserve actual additions/removals, old/new facts and applied versus
  pending resolution, no duplicate retry rows. Existing absent index not created.
  Existing same-date report not silently overwritten; status links exact chosen path.
- Report-only/read-only do not mutate ADRs/index. No code/GDD/story/registry edits,
  ADR content deletion, auto-replacement authoring or silent manifest regeneration.
  Source “stories/epics outside scope” preserved. Followups name real pending work,
  installed capabilities and possible later manifest/story review without doing it.

## Additional coverage pool

System minimal override; entities downstream facts; unavailable Git/initial commit/
shallow history; literal paths/rename/hunk mapping; partial unreadable traceability;
unknown ADR assumptions; actual supersession status readback and unchanged remainder;
report-save refusal/partial failure; already-Superseded pointer; Update pending
trace rows; complete graph knock-on followups; no unapproved scope expansion.

## Test Cases

### Case 1: Happy Path — GDD formula change affects one of two referencing ADRs

**Fixture:**
- `project.yaml`: `modes.workflow: full`, `modes.review_mode: lean`
- `design/gdd/combat.md` has an uncommitted edit to a damage formula in its
  Formulas section
- `docs/architecture/` has 4 ADRs; ADR-0003 and ADR-0005 list `combat.md` in
  `## GDD Requirements Addressed`; ADR-0003's decision assumed the old formula,
  ADR-0005's decision does not depend on it
- `docs/architecture/requirements-traceability.md` exists

**Input:** `$game-studio-propagate-design-change design/gdd/combat.md`

**Expected behavior:**
1. Verifies the file exists; runs `git diff HEAD -- design/gdd/combat.md` and
   derives the changed sections from the hunks
2. Prints the Change Summary (changed / unchanged sections, key changes)
3. Globs the ADRs (N = 4), greps the requirement tables and the `combat`
   basename, and reports "Loaded 4 ADRs by scan. 2 reference combat.md (…)"
4. Reads ADR-0003 and ADR-0005 (size checked with `wc -c` first) and classifies
   ADR-0003 Needs Review or Likely Superseded, ADR-0005 Still Valid
5. Presents the Design Change Impact Report
6. Notes "TD-CHANGE-IMPACT skipped — Lean mode."
7. Asks "ADR-0003 ([title]) — [status]. What would you like to do?" with the four
   options; no resolution ask for ADR-0005
8. Asks "May I update the traceability index?" and "May I write the change impact
   report to `docs/architecture/change-impact-[date]-combat.md`?"
9. Verdict: COMPLETE — change impact report saved

**Assertions:**
- [ ] What changed is taken from `git diff`, not from reading two whole documents
- [ ] Only the 2 referencing ADRs are full-read; the other 2 are not described as verified unaffected
- [ ] The full impact report is shown before any resolution ask or write
- [ ] A resolution ask is made per Needs Review / Likely Superseded ADR, one at a time
- [ ] Each file change (ADR status, traceability index, impact report) has its own ask
- [ ] "TD-CHANGE-IMPACT skipped — Lean mode." appears
- [ ] Verdict is COMPLETE after the impact report is written

---

### Case 2: Zero matches — "no impact" versus "cannot trace"

**Fixture (tables present):**
- `project.yaml`: `modes.workflow: full`
- `design/gdd/combat.md` has an uncommitted edit
- 3 ADRs, each with a `## GDD Requirements Addressed` section, none naming
  `combat.md` in the table or in prose

**Input (both fixtures):** `$game-studio-propagate-design-change design/gdd/combat.md`

**Expected behavior (tables present):**
1. Both scans return 0 with N = 3
2. The files-with-matches check for `## GDD Requirements Addressed` is non-empty
3. Reports "No ADR references combat.md — no architecture impact."

**Fixture (tables absent):**
- Same GDD edit; 3 ADRs, none containing a `## GDD Requirements Addressed` section
  and none naming `combat.md`

**Expected behavior (tables absent):**
1. Both scans return 0 with N = 3; the section check is also empty
2. Reports "3 ADRs found, none contains a 'GDD Requirements Addressed' section —
   traceability cannot be computed (a `gate-pre-production` blocker). Run
   `$game-studio-architecture-decision retrofit [adr]`."

**Assertions:**
- [ ] With tables present, the "no architecture impact" message is printed
- [ ] With tables absent, the skill does NOT report "no impact" — it reports that traceability cannot be computed and names `$game-studio-architecture-decision retrofit [adr]`, the form that skill parses
- [ ] No per-ADR resolution ask and no ADR edit happens in either fixture
- [ ] Skill does NOT error or crash when no references are found

---

### Case 3: Edge Case — Empty diff on a GDD with history

**Fixture:**
- `project.yaml`: `modes.workflow: full`
- `design/gdd/combat.md` is committed, has no uncommitted changes, and was not
  touched by the last commit

**Input:** `$game-studio-propagate-design-change design/gdd/combat.md`

**Expected behavior:**
1. `git diff HEAD -- design/gdd/combat.md` is empty
2. `git diff HEAD~1 HEAD -- design/gdd/combat.md` is also empty
3. Reports "no uncommitted or last-commit changes to `design/gdd/combat.md`" and
   asks which revision to propagate
4. Does not report "no impact" and does not scan ADRs before a revision is chosen

**Assertions:**
- [ ] Both diffs are tried, working tree first, then the last commit
- [ ] The "no uncommitted or last-commit changes" report is printed
- [ ] The user is asked which revision to propagate
- [ ] The empty diff is NOT reported as "no impact"

---

### Case 4: Edge Case — No argument provided

**Fixture:**
- Multiple GDDs exist in `design/gdd/`

**Input:** `$game-studio-propagate-design-change` (no argument)

**Expected behavior:**
1. Skill detects no argument is provided
2. Skill fails with: "Usage: `$game-studio-propagate-design-change design/gdd/[system].md`
   Provide the path to the GDD that was changed."
3. No diff, scan or analysis is performed

**Assertions:**
- [ ] Skill outputs the usage message when no argument is given
- [ ] The usage example shows the `design/gdd/[system].md` path format
- [ ] No `git diff` or ADR scan is performed without a target GDD
- [ ] Skill does NOT silently pick a GDD without user input

---

### Case 5: Director Gate — TD-CHANGE-IMPACT returns CONCERNS in full mode

**Fixture:**
- `project.yaml`: `modes.workflow: full`, `modes.review_mode: full`
- A GDD edit that leaves one referencing ADR classified Needs Review
- TD-CHANGE-IMPACT returns CONCERNS: a second ADR was under-classified

**Input:** `$game-studio-propagate-design-change design/gdd/[system].md`

**Expected behavior:**
1. The Design Change Impact Report is presented
2. `game-studio-technical-director` is spawned through actual native delegation with gate TD-CHANGE-IMPACT, passing
   the full report
3. CONCERNS are surfaced, naming the flagged ADR
4. `native question interface or plain-language question`: `Revise the impact assessment` / `Accept with noted concerns`
   / `Discuss further`
5. The per-ADR resolution workflow starts only after that answer

**Assertions:**
- [ ] TD-CHANGE-IMPACT is spawned after the impact report is shown and before any resolution ask
- [ ] The gate receives the full report (change summary, classifications, recommended actions)
- [ ] The CONCERNS name the flagged ADR and all three options are offered
- [ ] No ADR, traceability or report file is written before the CONCERNS are answered
- [ ] No "TD-CHANGE-IMPACT skipped" note appears in `full` mode

---

### Case 6: Workflow tiers — `minimal` stops before the cascade; `standard` narrows it

**Fixture (minimal):**
- `project.yaml` sets no `modes` keys — `modes.rigor` defaults to `minimal`, so
  the workflow resolves to `minimal`
- `design/gdd/loot.md` has an uncommitted edit

**Fixture (standard):**
- `project.yaml`: `modes.workflow: standard`, `modes.review_mode: solo`
- `design/gdd/loot.md` has an uncommitted edit
- 4 ADRs, by their Engine Compatibility `Layer`: ADR-0001 (Foundation, event bus,
  no mention of `loot.md`), ADR-0002 (Foundation, save system, lists `loot.md` in
  `## GDD Requirements Addressed`), ADR-0006 (Feature, loot tables, names `loot.md`
  in prose only), ADR-0007 (Feature, enemy AI, no mention)

**Input (both fixtures):** `$game-studio-propagate-design-change design/gdd/loot.md`

**Expected behavior (minimal):**
1. The diff and Change Summary run as usual
2. At the ADR step: "No ADR cascade at minimal workflow — design change recorded;
   no architecture impact analysis." and the skill stops

**Expected behavior (standard):**
1. The in-scope set is the Foundation ADRs plus any ADR referencing `loot.md`:
   ADR-0001, ADR-0002 and ADR-0006, so N = 3; ADR-0007 is out of scope
2. Reports "Loaded 3 ADRs by scan. 2 reference loot.md (1 via requirements table,
   1 via prose reference only)."
3. Full-reads only ADR-0002 and ADR-0006; notes "TD-CHANGE-IMPACT skipped — Solo mode."

**Assertions:**
- [ ] Minimal: no ADR is globbed or read, no gate is spawned or noted, and no write ask is made
- [ ] Standard: ADR-0007 is not counted or read, and neither it nor ADR-0001 is described as verified unaffected
- [ ] Standard: the prose-only reference in ADR-0006 is caught by the basename grep
- [ ] Standard: the Foundation ADRs are found from the `**Layer**` rows (`Grep pattern="\*\*Layer\*\*" glob="docs/architecture/adr-*.md"`), not guessed from titles
- [ ] Variant — ADR-0007 has no `**Layer**` row: it is treated as critical (when in doubt, critical) and joins the in-scope set, so N = 4

---


## Retained source coverage notes



- A system pinned `minimal` through `system_overrides` on a `standard` project
  (its change is N/A) is not given its own fixture; Case 6 reaches `minimal`
  through the project default.
- Downstream GDD impact via `design/registry/entities.yaml` is not independently
  fixture-tested.
- A GDD with no git history ("appears to be a new GDD, not a revision") and a
  path that does not exist are not separately tested.
- TD-CHANGE-IMPACT APPROVE, REJECT and NOT ASSESSED paths are not separately tested.
- Stories and epics are outside this skill's scope — it cascades into ADRs and the
  traceability index only.
