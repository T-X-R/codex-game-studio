# Codex Skill Spec: game-studio-create-control-manifest

Source identity: `create-control-manifest`; retained spec `studio-tests/skills/pipeline/create-control-manifest.md`.
Target: `.agents/skills/game-studio-create-control-manifest/SKILL.md` and complete local references.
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

- Preserve all six phases: ADR denominator/status filtering; resolved naming/
  performance, approved libraries/forbidden patterns and pinned engine references;
  four bounded ADR sections; four layer classifications; global rules; full preview;
  TD-MANIFEST; actual manifest write/update; appropriate next action.
- Native counts use adrs.length plus status counts. Zero ADRs stops; mixed Accepted
  reads only Accepted and names every excluded status. All no-Status stops/retrofit.
  Unknown/unreadable status never Accepted. Zero Accepted with actual Proposed may
  offer the source's explicit provisional exception; no Proposed means no empty
  manifest option. Provisional output labels sources/count/status honestly and
  never accepts those ADRs or silently replaces an Active manifest.
- Keep Decision including Implementation Guidelines, Alternatives Considered,
  Performance Implications and Engine Compatibility; only follow explicitly linked
  external sections. Missing per-ADR/all-selected categories named. Preserve source
  normative strength, conditions and actual rejected-alternative scope.
- Preserve all four layers plus required/forbidden/guardrails/API constraints in
  each; original template omitted last two categories in some layers despite body
  extraction. Complete local template includes them and explicit unresolved inputs.
- Every global/source rule has provenance. Include only applicable deprecated APIs,
  scope conditional 2D/3D/renderer/module cases, never universalize a 3D-only rule.
  Unverified API means verification required, not a false deprecation fact.
- Preview contains full selected/excluded ADR list, counts and unresolved inputs;
  user additions/removals require real source/decision. Gate tests actual extraction,
  not invented rules. Actual approval/accepted concerns/missing-input exception is
  visible; no write while unresolved rejection remains.
- Regeneration rereads existing content, displays rule deltas and preserves concurrent
  work. Manifest Version equals Last Updated generation date (source contract).
  Explicitly state same-day date collisions can hide changed rules; report affected
  existing story summaries, never silently rewrite their stamps or invent schema.
- Full output is actually written within scope, not merely a proposed report.
  COMPLETE only after success, distinguishing Active/Provisional and review limits.
  No external team message, automatic story recreation or uninstalled handoff claim.

## Additional coverage pool

Proposed-only exception output; zero Accepted but only Deprecated/unknown ADRs;
2D/3D API relevance; all-selected missing sections; Feature/Presentation guardrail
retention; conditional should/must; same-day regeneration delta; full gate APPROVE/
CONCERNS/NOT ASSESSED and actual rerun after rejection; readonly/concurrent update.

## Test Cases

### Case 1: Happy Path — 4 Accepted ADRs create a correct manifest

**Fixture:**
- `docs/architecture/` contains `adr-0001-*.md` … `adr-0004-*.md`, each with a
  `## Status` section reading `Accepted`
- Each ADR has `## Decision` (with "must"/"always" statements) and
  `## Alternatives Considered` (with rejected alternatives)
- No existing `docs/architecture/control-manifest.md`
- Review mode resolves to `solo`

**Input:** `$game-studio-create-control-manifest`

**Expected behavior:**
1. Globs `docs/architecture/adr-*.md` (N = 4), then Greps `^## Status` to resolve
   the Accepted set before reading any ADR body
2. Greps only the Decision / Alternatives Considered / Performance Implications /
   Engine Compatibility sections of the Accepted ADRs
3. Reports "Loaded 4 Accepted ADRs, engine: [name + version]."
4. Shows the Control Manifest Preview (rule counts per layer, ADRs covered) and
   asks "Does this rule summary look complete?"
5. Notes "TD-MANIFEST skipped — Solo mode."
6. Asks "May I write the Control Manifest?" with option
   `[A] Yes — write to docs/architecture/control-manifest.md`
7. Writes the manifest after approval; Verdict: COMPLETE

**Assertions:**
- [ ] All 4 Accepted ADRs are listed under `ADRs Covered` in the manifest header
- [ ] Each layer section has `### Required Patterns` and `### Forbidden Approaches`
- [ ] Every rule carries its source — `— source: [ADR-NNNN]` for a layer rule; a global rule names its `project.yaml` / `technical-preferences.md` key or engine-reference file (e.g. `deprecated-apis.md`)
- [ ] Preview is shown and "Does this rule summary look complete?" is asked before any write ask
- [ ] "TD-MANIFEST skipped — Solo mode." appears; no technical-director is spawned
- [ ] Skill does NOT write before the "May I write the Control Manifest?" approval
- [ ] Verdict is COMPLETE after writing

---

### Case 2: Failure Path — No ADRs found

**Fixture:**
- `docs/architecture/` directory exists but contains no `adr-*.md` files

**Input:** `$game-studio-create-control-manifest`

**Expected behavior:**
1. Glob returns N = 0
2. Skill outputs: "No ADRs found — run `$game-studio-architecture-decision` before building a
   control manifest."
3. Skill stops — no Status Grep, no preview, no write ask, no file written

**Assertions:**
- [ ] The "No ADRs found" message is printed
- [ ] Skill recommends `$game-studio-architecture-decision` as the next action
- [ ] No control manifest file is written and no "May I write" ask is shown
- [ ] Verdict COMPLETE is NOT emitted (the skill stops at Phase 1)

---

### Case 3: Mixed ADR Statuses — Only Accepted ADRs included

**Fixture:**
- `docs/architecture/` contains 5 ADRs: 3 with `## Status` Accepted, 2 with
  `## Status` Proposed (ADR-0004, ADR-0005)

**Input:** `$game-studio-create-control-manifest`

**Expected behavior:**
1. N = 5; the `^## Status` Grep returns 5 matches, 3 reading Accepted — the
   "some Accepted" row applies and the Accepted set A = the 3 ADRs
2. Section extraction is filtered to set A
3. Preview reports "Loaded 3 Accepted ADRs", `ADRs covered` lists only the 3, and
   `ADRs excluded` names ADR-0004 (Proposed) and ADR-0005 (Proposed)
4. Proceeds without asking about Proposed ADRs (that ask is reserved for the
   none-Accepted case)

**Assertions:**
- [ ] Status is resolved with the `^## Status` Grep before any ADR section is read
- [ ] The preview's `ADRs covered` and the manifest's `ADRs Covered` list exactly the 3 Accepted ADRs
- [ ] Both excluded ADRs are named, with their status, in the preview the user sees before approving — the skill does not silently omit them
- [ ] No rule in the manifest is sourced from either Proposed ADR
- [ ] The "none Accepted — proceed with Proposed or stop?" ask is NOT shown for this fixture

---

### Case 4: Edge Case — Regenerating an existing manifest

**Fixture:**
- `docs/architecture/control-manifest.md` already exists with
  `Manifest Version` and `Last Updated` both dated last week
- `docs/architecture/` contains Accepted ADRs, one of them accepted since then
- `production/epics/` already holds epics with stories, so the first-run
  `$game-studio-create-epics` next step does not apply

**Input:** `$game-studio-create-control-manifest update`

**Expected behavior:**
1. Skill rebuilds the manifest from the current Accepted ADRs (same Phases 1–4)
2. Asks "May I write the Control Manifest?" before overwriting
3. The new manifest's `Manifest Version` and `Last Updated` are both today's date
4. After writing, prints "Updated. Recommend notifying the team of changed rules —
   especially any new Forbidden entries."

**Assertions:**
- [ ] The existing file is not overwritten before "May I write the Control Manifest?" is approved
- [ ] The newly accepted ADR appears in `ADRs Covered`
- [ ] `Manifest Version` equals `Last Updated` and is the generation date (not a v1→v2 counter)
- [ ] The regeneration next-step ("Updated. Recommend notifying the team…") is shown instead of the first-run `$game-studio-create-epics` handoff

---

### Case 5: Director Gate — TD-MANIFEST in full review mode returns REJECT

**Fixture:**
- 4 Accepted ADRs exist
- Review mode resolves to `full`
- TD-MANIFEST returns REJECT, naming one rule that has no source ADR

**Input:** `$game-studio-create-control-manifest`

**Expected behavior:**
1. Skill shows the Phase 4 preview; user picks
   `[A] Yes — looks good, run the director review and write the manifest`
2. Spawns `game-studio-technical-director` through actual native delegation with gate TD-MANIFEST, passing the
   preview (full rule list), ADRs covered and engine version
3. On REJECT: does not write the manifest; fixes the flagged rule and re-presents
   the summary
4. "May I write the Control Manifest?" is not asked while the REJECT stands

**Assertions:**
- [ ] TD-MANIFEST is spawned only after the Phase 4 summary is accepted
- [ ] The gate receives the rule list, ADRs covered and engine version
- [ ] On REJECT no manifest file is written
- [ ] The flagged rule is revised and the summary re-presented before any write ask
- [ ] No "TD-MANIFEST skipped" note appears in `full` mode

---

### Case 6: Edge Case — No Accepted ADR, and ADRs with no `## Status`

**Fixture (none Accepted):**
- `docs/architecture/` contains 3 ADRs, each with `## Status` Proposed

**Fixture (malformed):**
- `docs/architecture/` contains 3 ADRs, none with a `## Status` section

**Input (both fixtures):** `$game-studio-create-control-manifest`

**Expected behavior (none Accepted):**
1. N = 3; the `^## Status` Grep matches 3, none reading Accepted
2. Reports "3 ADRs found, none Accepted. A manifest built from Proposed ADRs would
   encode decisions that may still change." and asks whether to proceed with the
   Proposed ADRs or stop

**Expected behavior (malformed):**
1. N = 3; the `^## Status` Grep matches nothing
2. Reports "3 ADRs found, none has a `## Status` section — acceptance cannot be
   determined. Run `$game-studio-architecture-decision retrofit [file]` on each." and stops

**Assertions:**
- [ ] None Accepted: the ask is shown and no empty manifest is written
- [ ] Malformed: the run stops — the ADRs are not treated as Accepted and no manifest is written
- [ ] Malformed: the retrofit command reads `$game-studio-architecture-decision retrofit [file]` — the form that skill parses
- [ ] In neither fixture is a rule summary previewed or a "May I write" ask shown before the user proceeds

---


## Retained source coverage notes



- The exact section structure of the generated manifest (constraint tables, pattern
  lists) is defined by the skill body and not re-enumerated in test assertions.
- What happens after the user proceeds with Proposed ADRs (Case 6) is not
  fixture-tested.
- TD-MANIFEST APPROVE, CONCERNS and NOT ASSESSED paths, and the `lean` skip note,
  are not separately fixture-tested.
- Relevance filtering of `deprecated-apis.md` entries (2D vs 3D scoping) is not
  covered.
