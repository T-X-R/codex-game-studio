# Codex Skill specification: game-studio-team-ui

## Source and scope

S069, team category. Retained sources: `.claude/skills/team-ui/SKILL.md`, its shared
`.claude/docs/error-recovery-protocol.md`, and `studio-tests/skills/team/team-ui.md`
(six cases; Case 2 includes a NOT ASSESSED variant, Case 6 has four roster runs).
Canonical target `.agents/skills/game-studio-team-ui/SKILL.md` and
`references/coordination.md`. All source phases and ownership are retained.
Status: implementation candidate; native behavior NOT ASSESSED.

Required project content remains actual concept/brief, journey, relevant system
GDD requirements, pattern library, committed accessibility targets, UX/HUD specs,
art direction and pinned-engine/ADR context. Missing optional context is explicit;
missing required outputs and active roles are dependencies, not passing substitutes.

## Execution placement

- Phase A: complete source workflow, team roster, output/authorization contract,
  recovery mapping and case review; metadata/links/resources. Root checks installed
  content and package integration. No native-per-case or per-engine matrix before
  implementing the next complete workflow.
- Phase B/C representative: an actual installed-project UI workflow using the
  active configured roles, authorized writes and existing engine test tools; source
  Case 1 covers ordered spec/review/visual/engine/implementation then parallel
  reviews and polish. Reuse existing UX/engine evidence only for assertions actually
  observed in the same compatible context; do not rerun unrelated engines.
- Required uncovered gaps: blocking review/actual override continuation, source
  no-argument behavior, roster changes versus review mode, missing pattern choice,
  missing/null specialist, absent tier, missing returned artifact and partial-report
  recovery. Use focused fixtures where shared core evidence does not cover them.
- Optional deeper coverage: exhaustive engine/platform/UI styles, all accessibility
  devices, usability and aesthetic judgment. Require actual relevant runtime evidence
  when claiming those product outcomes; documented plans or screenshots alone do
  not satisfy the full pipeline's interaction tests.

## Complete source mapping

| Source contract | Canonical implementation |
| --- | --- |
| No argument | Full usage/example, no config/project read, question, spawn or verdict |
| Effective review/automation/team.size | Installed config with provenance; run-only --review; no host-specific injection |
| No director gates at any review mode | Team roles/phase decisions preserved at full/lean/solo; no CD/TD/PR/AD gate dispatch |
| Individual/small/studio | Exact 2/4/5 configured-role sets; pre-spawn active/excluded announcement; individual routes through core |
| Engine UI selector | Effective specialists.ui and permitted project-owned preference fallback; null stays unset, installed native identity checked |
| Phase decisions | Collaborative transition approval, guided scope reuse, autonomous outcome recording; real always-ask/override decisions |
| Source delegation and return contract | Real native role, distilled brief, exact authorized path, <=5 result bullets, blockers; coordinator reads full artifact |
| Source bounded write exception | Scoped Codex authorization, distinct report paths, implementation file set settled before mutation; no repeated file prompts |
| 1a five inputs | Each present/ABSENT/unreadable before design; actual audience/platform, relevant UI ranges, journey, library, tier |
| Missing contextual documents | Named in UX brief; absent concept/journey/HUD alone not a pipeline block; no invented facts |
| Missing accessibility commitment | Assumed target distinguished; accessibility authoring remedy; Phase 4/final unknown never passed |
| Missing pattern library | Actual owner choice to author first or proceed with all patterns new; UI programmer documents new patterns before completion |
| 1b UX/HUD/patterns | Installed authoring instructions or actual UX designer; correct full templates and canonical paths, preserve existing spec |
| 1c gate | Real saved-spec UX review; APPROVED, or explicit NEEDS REVISION/NOT ASSESSED risk choice; revise/input-first loop retained |
| 2 visual design | Full UX spec, art-bible style, contrast/non-color cues, asset dimensions/formats, existing UI consistency, assigned artifact |
| 3 engine then implementation | Engine framework/gotchas/structure precede UI programming; notes, pattern reuse/deviations, event/data ownership, localization, inputs, accessibility |
| 4 parallel review | UX/art/accessibility actual independent streams; all return before polish; studio failure-seeking prompts and observed coverage |
| 5 polish | Feedback fixes, skippable/reduced-motion animation, audio event system, resolutions/aspects, new patterns and HUD count/region/opacity budget |
| Summary/next steps | Every phase status, input/accessibility/engine facts, library status, overrides/issues; COMPLETE or qualified COMPLETE or BLOCKED |
| Shared recovery protocol | Verify artifact before success; resume once for missing output, immediate block, dependencies, retry/skip/stop choices, partial report, skip does not clear block |
| Common blockers | Missing inputs, Proposed ADR, oversized scope, ADR/story conflict retained without unsafe guessing |

Required templates are the existing canonical `studio/templates/ux-spec.md`,
`hud-design.md`, `interaction-pattern-library.md` and `accessibility-requirements.md`.
The actual UX authoring/review Skills supply their own required resources. No shared
error-recovery file is presumed to exist: the complete applicable source recovery
contract is local in `references/coordination.md`.

## Genuine dependencies and explicit adaptations

- UX design/review and four templates are required for their respective phases;
  native UX/UI roles are always active. The actual role must exist, not merely be
  mentioned in prose. At small/studio art/accessibility are active, and at studio
  a non-null configured engine UI role is additional. A required missing active
  role produces a named dependency. Installed content is not proof the host exposes
  a role or that it ran.
- `game-studio-code-review`, `game-studio-team-polish`, `game-studio-quick-design`
  and engine UI specializations may be unimplemented/unavailable in an installation.
  These are honest future handoffs, not fake invocations or a reason to claim their
  output. A missing core UX review cannot be replaced by an invented approval.
- Codex has no assumed nested-Skill invocation tool. The source permits direct
  UX-designer delegation: this remains real native authoring under a complete
  template contract. If a Skill is actually applied, its own rules also apply.
  Coordinator can apply read-only UX review to the child-authored saved document;
  the author does not approve itself. All artifact/code writes remain delegated.
- Source per-file permission and internal question/task/log helpers become actual
  Codex scoped authorization and conversation. Guided mode reuses existing scope;
  collaborative named phase/file-set decisions remain where not already granted.
  Missing answers never grant permission or settle aesthetics. No automatic shared
  checkpoint or persistent decision-log mutation is added.
- The migrated UX role prohibits engine/build/test execution. UI programmer executes
  authorized raw interaction checks; UX independently reviews those observations
  and requests missing checks through the caller. This preserves actual keyboard,
  gamepad and accessibility testing duties without violating role ownership or
  treating a written spec as execution evidence.
- At individual, all three review streams remain but are routed to the active
  core as the source requires, with distinct actual-author/stream filenames.
  Core roles cannot impersonate specialist approval or select new visual style.
  Unresolved aesthetics/criteria return to the owner. At small/studio the actual
  three reviewers launch before results are awaited; if host scheduling prevents
  simultaneity, report that limitation rather than claiming parallel execution.
- Source insists on keyboard/mouse AND gamepad. When actual configured scope
  excludes one, the conflict is explicit before implementation; no silent input
  removal, scope expansion or invented passed test. Supplied authoritative decisions
  may settle it; unconfigured targets do not license guessing.
- Source specifically allows missing accessibility commitment and no engine
  configuration to produce a qualified completion when delivery otherwise finishes.
  Missing required active agent output still means BLOCKED under the source shared
  recovery protocol. Null UI specialist is not an agent; its unassessed check is
  visible. Proposed ADR or absent engine context that blocks implementation still
  blocks that dependency. Missing HUD budget stays an explicit unassessed check.
- Source names only NEEDS REVISION and NOT ASSESSED override paths. MAJOR REVISION
  NEEDED routes to substantial rework; it is not silently converted to one of those
  allowed overrides. Owner override never rewrites the returned verdict.

## Six preserved source cases

1. **Full studio pipeline.** Full review, studio size, collaborative automation,
   all five context sources, Standard commitment and configured Godot UI specialist.
   Announce actual active set before spawning; author inventory-screen using the
   complete template, approve actual spec phase, review to APPROVED before visual
   design. Art director reads full spec, produces actual style/asset artifact;
   engine specialist notes precede UI programmer. Resolve implementation file set,
   write only authorized paths, document any new patterns. Launch UX/art/accessibility
   reviewers independently in parallel with studio adversarial prompts, await all,
   then polish and verify outcomes. COMPLETE only after actual delivery; final
   includes all statuses, adversarial coverage and honest next steps.
2. **Failed UX review and override.** NEEDS REVISION names incomplete gamepad flow
   and contrast concerns; do not start visual design. Present concerns before
   revise/re-review or explicit-risk choice. Preserve the same spec. Actual override
   carries verdict, open issues and user's choice into final report. **Variant B:**
   missing tier causes NOT ASSESSED; offer creating commitment before rerun, not
   re-review of unchanged missing input. Actual override permits advancement but
   Phase 4 and final retain accessibility NOT ASSESSED with assumed tier labeled.
3. **No argument.** Print full invocation syntax plus example and stop before any
   project/config read or native spawn. No question and no pipeline verdict.
4. **Small parallel review.** Resume from actual completed/approved spec, visual
   design and implementation, Standard tier. UX/art/accessibility launches precede
   waiting; distinct artifacts, no peer-review conclusions passed between reviewers.
   UX inspects actual input tests; art checks actual minimum/maximum resolution;
   accessibility violations are blocking. All streams reported together before
   Phase 5. Missing execution evidence is a gap, not a passing planned test.
5. **Missing library.** State absence; offer author-first or proceed-new-patterns.
   Do not invent preexisting patterns or treat guided mode as the answer. Proceed
   branch instructs UI programmer to document all created patterns in the authorized
   new library before completion. Final reports created/updated/absent truthfully.
6. **Review mode versus team size.** Small runs A/full, B/lean, C/solo retain the
   same four-role set, art director in phases 2/4 and accessibility in 4, three
   parallel review streams and no director gates. Individual run D/lean announces
   excluded art/accessibility/engine specialist and routes through core; size causes
   this, not lean. Phase decision cadence follows automation independently.

Retain source minimal-rigor/collaborative defaults except explicit fixture overrides;
new guided Codex runs are additional policy variants. Preserve both source Case 2
continuations, not merely the initial decision prompt. HUD routing/visual budget,
new-pattern in-place updates, null/no-engine cases, failure recovery and actual
scope changes remain documented gaps unless covered by compatible native evidence.

## Runtime evidence status

Record client/package/role identities, effective settings, actual scope decisions,
phase start/end order, saved artifacts, independent review inputs, executed engine
checks and evidence paths, outcomes/overrides and unauthorized-write preservation.
No completed source map proves those observations. A skipped role or zero tests
cannot pass by reclassification.

| Coverage | Status |
| --- | --- |
| Six source cases and review-mode/size variants | NOT ASSESSED |
| Native role dispatch, parallel ordering and scoped writes | NOT ASSESSED |
| Actual review decision continuations and artifact recovery | NOT ASSESSED |
| Engine/UI runtime, input methods, resolutions and accessibility | NOT ASSESSED |
| CLI/Desktop discovery and final installed-package journey | NOT ASSESSED |
