---
name: game-studio-team-level
description: Design a complete game level or area by coordinating narrative and visual direction, spatial layout, systems, production concepts, accessibility and QA planning, then compile the level document.
---

# Design a complete level

Without a level argument, print usage and stop before project reads, questions,
agents or verdict: `$game-studio-team-level [level name or area] [--review full|lean|solo]`.
Examples: `forest temple`, `tutorial village`, `final boss arena`.

## Phase 0 — Settings, roster and context

Read `node .game-studio/run.cjs config get --json` for effective review mode,
automation/always-ask categories and team size with provenance. `--review` overrides
review mode for this run; it does not change team size or remove the five steps.
No CD-, TD-, PR- or AD-PHASE-GATE is spawned; team members at phase decisions are
not optional director gates.

| Team size | Actual native roles (game-studio- prefix) |
| --- | --- |
| individual | level-designer |
| small | level-designer, systems-designer, art-director, qa-tester |
| studio | Small set plus narrative-director, world-builder, accessibility-specialist |

Before first spawn announce `Active set (team.size: ...): ...` and every excluded
role under `Not spawned this run: ... — routed through level-designer`. Routing
uses supplied narrative/world/style/accessibility requirements within level design;
it cannot authorize new canon, visual style, game-wide mechanics or fake specialist
review. Surface missing owner decisions through the caller, not an expanded secret
roster. Active-but-unavailable capabilities are explicit dependencies.

Gather all five context groups once, using relevant ranges/headings:
1. `design/gdd/game-concept.md`, or minimal's `design/game-brief.md` when available.
2. `design/gdd/game-pillars.md`.
3. Existing `design/levels/` documents.
4. Relevant `design/narrative/` documents.
5. World-building documents for the area's region/faction.

Report absent inputs without inventing their contents. Missing formal concept/pillars
at minimal does not erase the actual brief; missing required lore still needs owner
input. Art direction additionally uses relevant `design/art/art-bible.md` sections.
Supply distilled facts/decisions inline with provenance, unread owner-only paths
when needed; no repetitive dumping of shared whole documents.

Collaborative mode presents full phase analysis then concise approval choices before
advancing. Guided continues within confirmed scope unless BLOCKED or a consequential/
always-ask decision is missing. Autonomous records real outcomes and bounded assumptions,
never invented approval. Each transition remains a phase decision in all modes;
explicit adjacency/risk acceptance below is not inferred from automation.

## Assignment and write ownership

Use actual available native roles. Each child gets exact paths, purposes, boundaries
and relevant context; tell it others share the project, preserve their work, and
avoid unassigned checkpoint/config edits, commits or publication. Core-routed outputs
name the actual author. Use one distinct file per stream and inspect existing work
before scoped updates rather than overwrite unrelated evidence.

Slug level and adjacent-area names consistently: lowercase, spaces to hyphens;
`forest dungeon` → `forest-dungeon`, `crystal caves` → `crystal-caves`. Keep the
chosen safe identifier stable throughout the run and existing project documents.

| Step / owner | Assigned output |
| --- | --- |
| 1 narrative-director / routed context | `production/levels/<level>/narrative.md` |
| 1 world-builder / routed context | `production/levels/<level>/lore.md` |
| 1 art-director / routed direction | `production/levels/<level>/visual-direction.md` |
| 2 level-designer | `production/levels/<level>/layout.md` |
| 3 systems-designer / routed systems | `production/levels/<level>/systems.md` |
| 4 art-director / routed concepts | `production/levels/<level>/production-concepts.md` |
| 4 accessibility-specialist / routed review | `production/levels/<level>/accessibility.md` |
| 5 qa-tester / routed planning | `production/qa/test-cases/<level>-cases.md` |
| Coordinator final | `design/levels/<level>.md` |

End every writable prompt: “Write the assigned output to [actual path]. Return only
the written path(s), at most five decision/result bullets and each BLOCKED/CONCERNS
item on its own line. Retain full analysis/evidence in the artifact.” Verify the exact
saved artifact's contents before calling the step done. A returned path is not proof.

Guided mode reuses the approved goal/creative decisions/document scope; collaborative
mode retains phase/final-file review when not already authorized. Read-only work
writes nothing. The coordinator compiles and writes only the final level document;
children write their assigned drafts. Do not re-spawn a level designer just to copy
outputs already held. Naming a design artifact does not authorize engine construction,
source/assets edits or an automatic new world/adjacent level.

## Step 1 — Narrative, lore and visual direction

Launch active narrative director, world builder and art director independently before
awaiting results; disclose actual host concurrency limits rather than claim parallel
execution that did not occur.
- Narrative: area story purpose/beats, key characters/dialogue triggers/lore elements,
  emotional arc entering/during/leaving.
- World: history, faction presence, ecology, environmental storytelling opportunities
  and world rules affecting gameplay.
- Art: art-bible-aligned visual theme, color temperature/lighting mood compared with
  adjacent areas, shape language and primary visual landmarks for orientation.

Collect all three outputs and resolve their dependencies at the step decision.
Visual targets are explicit inputs to layout, not decoration added after the layout
is chosen. Pass the complete relevant targets to the level designer in Step 2.

## Step 2 — Layout, encounters and cross-level dependencies

Level designer uses narrative, lore and visual targets to design critical/optional/
secret paths, tension/rest/exploration pacing, encounters with difficulty progression,
puzzles/navigation challenges, points of interest, landmarks and entry/exit connections.
Primary paths and wayfinding landmarks must agree with Step 1's art targets; pacing
matches its emotional arc. Spatial diagram/description must show actual navigation,
not just a room list. Preserve required versus optional exploration.

After layout, inspect `design/levels/<adjacent-area>.md` for every referenced adjacent
area. When missing, name exact area/path and offer the real choice:
- Proceed with a placeholder connection marked **UNRESOLVED** in the level document
  and the final open cross-level dependencies list.
- Pause to run `$game-studio-team-level <area>` with that area's own scope first.

Do not invent adjacent layout/lore/entry coordinates or recursively start another
level without the decision. Circular/forward references are tracked as dependencies,
not an infinite generation loop. Existing adjacency also needs actual matching
connection evidence; file presence alone does not prove consistency.
Present layout and unresolved connections before the Step 3 decision.

## Step 3 — Systems integration design

Systems designer specifies enemy compositions/encounter formulas, loot tables/reward
placement, difficulty relative to expected player level/gear, area mechanics/hazards
and resources including health pickups, save points and shops. Use actual approved
systems and content; new game-wide rules need their owner decision. This is design
integration, not implemented encounters. Present results before Step 4.

## Step 4 — Production concepts and accessibility

Launch both active streams from finalized layout before waiting, and collect both:
- Art director defines entrance/encounter/landmark/exit-specific concept specifications,
  unique versus shared asset requirements, per-space sightlines/lighting and layout-
  specific VFX such as weather/particles/atmosphere. Surface layout conflicts with
  Step 1 visual targets as production risks. This pass differs from initial direction.
- Accessibility specialist checks navigation without color alone, critical-path
  shape/icon/sound cues, cognitive puzzle load (source studio trigger: more than
  three simultaneous states), and key-space contrast against actual committed
  requirements. The three-state flag is a design-review trigger, not a universal
  cognitive limit or medical guarantee. Return BLOCKING / RECOMMENDED / NICE TO HAVE.

At smaller sizes preserve review streams through announced core routing, with real
authorship and any absent specialist view. Do not claim uncommitted tier compliance
or turn static plans into tested player accessibility.

Present both outputs. Any BLOCKING concern needs explicit acknowledgment before
Step 5: offer level/art redesign and relevant re-review, or documenting the known
accessibility gap and proceeding. Name exact hazard/puzzle/location and its impact.
Acceptance permits design planning to continue, not a passed accessibility check;
retain resolution/accepted-unfixed status in final document/report. Do not discard
completed art work because the other review raised a blocker.

## Step 5 — QA planning

QA tester writes critical-path cases, boundaries/edge cases including sequence breaks
and softlocks, area playtest checklist and level-completion acceptance criteria at
the assigned path. These are plans; no runtime playthrough or human acceptance is
claimed. Source workflow ends with design and QA planning, not a built/played level.

## Final design and verdict

Coordinator compiles actual outputs using the full resource from
`node .game-studio/run.cjs resource path studio/templates/level-design-document.md --json`.
Preserve all template fields: Quick Reference, Narrative Context, map and critical/
optional routes/POIs, combat/noncombat encounters, pacing, audio, visual direction,
collectibles/secrets and technical notes. Include the role's level name/theme,
play time and all actual narrative beats/audio cues, plus cross-level dependencies,
accessibility findings/status and QA-plan linkage from this workflow. Mark unknown
values rather than fabricate counts, assets or performance claims.

List `design/levels/<level>.md`, reuse concrete write authorization or obtain the
collaborative named write decision before saving. Summary includes overview, encounter
count, estimated asset list, story beats, cross-team questions, every UNRESOLVED
adjacent area and accessibility findings with resolution status.

**COMPLETE** means required design outputs were actually compiled and saved. Explicit
source allowances for accepted unresolved adjacency/accessibility gaps remain visible;
they are not engine completion or release acceptance. **BLOCKED** means a required
active owner/step could not complete or was skipped; keep a partial report.

## Recovery and handoff

Read `studio/docs/error-recovery-protocol.md` via
`node .game-studio/run.cjs resource path studio/docs/error-recovery-protocol.md --json`.
Check actual artifacts, resume a missing write once, then BLOCKED if still missing.
Surface blockers immediately, retain successful parallel outputs, offer skip-with-gap,
narrow retry or stop and respect actual dependencies. Never fill missing world lore
yourself. Missing story/GDD routes to authoring; Proposed ADR blocks dependent
implementation, not this design draft automatically; large scope goes to splitting,
ADR/story conflicts to owner resolution. Skip never clears missing required work.

Recommend `$game-studio-design-review design/levels/<level>.md` in a fresh chat/session
without the authoring history, plus installed story implementation and QA-plan
workflows. Check destinations exist before claiming they ran. No automatic level
implementation, stage transition or external publication.
