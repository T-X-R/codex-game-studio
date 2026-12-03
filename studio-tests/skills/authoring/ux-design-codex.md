# Codex Skill specification: game-studio-ux-design

## Source and scope

S075, authoring. Source: `.claude/skills/ux-design/SKILL.md`, all seven of its
references, four connected `.claude/docs/templates/` templates and seven connected
guides, plus `studio-tests/skills/authoring/ux-design.md` (six cases).
Canonical entry: `.agents/skills/game-studio-ux-design/SKILL.md`.
Own one selected UX/HUD/pattern/accessibility document and coordinator checkpoint;
no UI implementation, implied role execution, director gate or stage advancement.
Status: implementation candidate; native behavior NOT ASSESSED.

## Execution placement

- Phase A: full contract/reference mapping, metadata validation, resource resolution
  and focused review. Root validates bundled resources at integration. No engine
  execution or exhaustive device matrix is needed to integrate authoring content.
- Phase B/C representative: original Case 1 in an installed project, retaining the
  unmatched-system confirmation and document/checkpoint persistence; exercise a
  screen's hierarchy-before-layout and input/event/data fields where shared UX
  workflow evidence does not already cover them. Use a collaborative variant for
  explicit skeleton/section review and a guided variant for authorized saves.
- Required uncovered gaps: Cases 2–6, pattern library mode and actual conflicting
  accessibility settings. Reuse observed integrated discovery/recovery/failure
  evidence; do not run duplicate matrices solely to populate every source row.
- Optional deeper checks: exhaustive platform permutations, external research,
  readability/usability, actual engine accessibility support and assistive devices.
  Required only for an explicit corresponding product claim or known defect;
  unexecuted checks remain NOT ASSESSED. A written design checklist is not an
  implementation test, playtest or accessibility certification.

## Complete resource mapping

| Retained source | Canonical candidate / use |
| --- | --- |
| `ux-design/SKILL.md` | `game-studio-ux-design/SKILL.md`: modes, settings, workflow, density, sequence, ownership and recovery |
| `references/2-gather-context.md` | Same reference name: concept/journey/GDD inventory, linked screens/patterns/art/tier, resolved platform/input and retrofit |
| `references/3-file-skeleton.md` | Same reference name: all four output skeletons and actual metadata; animation/sound standards also carried into patterns skeleton |
| `references/4-authoring.md` | Same reference name: incremental decisions, guided/collaborative cadence and transactional checkpoint |
| `references/5-crossref-handoff.md` | Same reference name: five cross-checks, review handoff, choices and actual COMPLETE scope |
| `references/sections-ux-spec.md` | Same reference name: all screen/flow section fields and dependency ordering |
| `references/sections-hud.md` | Same reference name: all HUD section fields and category-before-zone ordering |
| `references/sections-patterns.md` | Same reference name: additive inventory, per-pattern authoring and consolidation |
| `templates/ux-spec.md` + `guidance/ux-spec-guide.md` | `studio/templates/` with the same suffixes: complete 15-section screen contract and worked fields |
| `templates/hud-design.md` + `guidance/hud-design-guide.md` | `studio/templates/` with the same suffixes: complete 13-section HUD contract and worked fields |
| `templates/interaction-pattern-library.md` + `guidance/interaction-pattern-library-guide.md` | `studio/templates/` with the same suffixes: full catalog, animation/sound standards and routed guidance |
| Pattern guides `-standard-controls.md`, `-game-specific.md`, `-navigation-feedback.md` | Same names under `studio/templates/guidance/`: all standard controls, game patterns, navigation and feedback/loading patterns |
| `templates/accessibility-requirements.md` + its guide | Same names under `studio/templates/`: four project tiers; visual/motor/cognitive/auditory, platform APIs, per-feature matrix, tests, limitations, audit and resources |
| `templates/player-journey.md` | Existing `studio/templates/player-journey.md`: missing-journey authoring pointer, no recursive Skill invocation |
| Legacy active-session writes | Existing `studio/docs/recovery.md` and installed checkpoint CLI, observed hash/conflict handling; child consultants do not write it |

The seven local references and eleven shared resources are complete; only the
active mode/current section is loaded. Source model/tool/frontmatter grants and
shell injection become supported name/description metadata, installed config and
resource commands. Source assertions that ux-designer is automatically selected
are replaced with actual optional consultation and honest authorship. All role
consultations are scoped read-only; this session owns writes.

## Preserved authoring contracts

- Four modes and paths: HUD `design/ux/hud.md`; patterns
  `design/ux/interaction-patterns.md`; accessibility exactly
  `design/accessibility-requirements.md`; screen/flow `design/ux/<kebab-name>.md`.
  No-argument five-way choice; full/core/minimal applicability; density changes
  depth, not required fields. Review mode cannot add a director gate.
- Context reads precede drafting. Enumerate actual system GDDs and count matched
  UI Requirements; indexes/concept/other non-system documents are excluded from
  the denominator, unmatched systems require confirmation before being headless.
  Resolve primary input, platform targets, gamepad/touch Full/Partial/None once.
- Preserve completed sections and committed tier on retrofit; show section status
  and counts. Concept absence requires explicit proceed choice; journey absence
  becomes an Open Question plus hand-authoring template pointer, never a loop.
- UX purpose/arrival/navigation/entry-exit inform hierarchy before zones, component
  patterns, states, all-input interaction, owned data, emitted events and persistent
  writes, transitions/reduced motion, input checklist, accessibility, localization
  and at least five self-contained acceptance criteria. No UI-owned game state.
- HUD philosophy informs a complete information inventory and four-category
  selection before zones; each element includes data/form/update/context/animation.
  Preserve exploration/combat/dialogue-cutscene/paused states, keep/hide hierarchy
  and alternative channels, count/area budgets, notification queue policy, platform
  margins/touch, accessibility, tuning ranges/defaults and at least five criteria.
- Patterns preserve Used In, structure/states/input/feedback/timing/audio,
  accessibility, when-to-use/not-use and implementation notes; keep existing
  entries, identify duplicate/inconsistent/new patterns and resolve their ownership.
- Accessibility selects the project tier first, then all twelve sections. Actual
  feature commitments and existing choices govern; placeholder examples never
  become approved defaults or executed test results.
- Guided mode reuses authorized scope; collaborative mode preserves skeleton and
  per-section review without two redundant approval prompts. Consequential choices
  still wait. Read-only/declined work writes neither document nor checkpoint.
  Additional library/screen changes require scope. Checkpoints track actual saved
  sections; report checkpoint failure independently from a successful document save.
- Cross-check GDD coverage, patterns, navigation, tier and empty states. Recommend
  separate UX review before implementation; it is mandatory before Production at
  full workflow, recommended at standard. No new mandatory minimal-tier gate.
  Present review/design-another/update-patterns/stop choices; unavailable Skills
  remain explicit dependencies. COMPLETE describes actual authoring only.

## Explicit source conflict resolution

1. The per-screen template's tier definitions differ from the project-wide
   accessibility template. Screen specs now reference the committed project-wide
   tier and feature targets instead of maintaining a competing definition table.
   All four original project tier names and project-wide definitions remain.
2. Accessibility source proposes subtitles OFF while HUD/dialogue examples propose
   ON. No side wins implicitly: reuse the actual project setting or obtain the
   owner's explicit choice and align the documents. Keep the first-launch option.
3. Source numeric timing/size/margin/queue budgets remain proposed studio defaults
   until adopted. They are not removed as uncertain. Unsupported external/legal,
   certification and engine API guarantees are qualified for the actual program,
   standard and pinned engine; design behavior and fields remain intact. Specific
   stale private-keyboard, indeterminate-progress, focus-signal, drag-callback and
   billboard prescriptions become version-verified implementation questions.
4. Preserve contrast ratios and source font-size defaults, but avoid the source's
   pixel/point conflation when applying a WCAG large-text criterion. Project tier
   catalogs cannot substitute for that standard's actual definition. Screen-reader
   announcements are independent of subtitle visibility. The HUD fade-delay tuning
   example is corrected: a longer delay keeps HUD visible longer.
5. Visual accessibility preserves all colorblind-mode rows, non-color alternatives,
   flash warning/audit/reduction capabilities; unsupported prevalence estimates
   and universal palette substitutions are removed. Flash safety is not inferred
   from a frequency count or fixed amplitude reduction. The actual selected
   criterion/tool/content/results must be recorded. W3C contrast-minimum guidance
   is linked beside the corrected font-unit language.
6. The short patterns skeleton omitted animation/sound standards present in its
   full template. Carry both fields into the skeleton; keep the original pattern
   catalog, gaps and open questions. No generated art or new design mode is added.

## Six preserved source cases

1. **New HUD.** Combat/stamina have UI headings, save-system does not. Count three
   system GDDs, two matched; obtain headless confirmation, derive PC/gamepad inputs
   without reasking, show context. Create the full HUD skeleton in scope, read only
   HUD mode guidance plus relevant depth sections, save each completed section and
   checkpoint, cross-check, hand off to separate UX review and report COMPLETE.
2. **Retrofit.** Main-menu first four completed sections remain byte-preserved;
   fill only incomplete sections. Accessibility retrofit retains the existing
   Standard commitment and uses the exact project-wide output path. No skeleton
   replacement or unrequested tier change; checkpoint reflects true file state.
3. **Missing concept/journey.** Warn about absent concept, recommend brainstorm and
   wait for the explicit continue decision before dependent design. Missing journey
   can proceed with a visible gap/Open Question and canonical player-journey
   template; never call this Skill recursively to create its own prerequisite.
4. **Argument routing.** With no target present five choices and write nothing.
   Main Menu routes to a normalized new screen filename; accessibility routes
   outside `design/ux/`, selects the tier first and does not treat an undecided tier
   as permission. Supplied targets do not trigger redundant mode questions.
5. **Review/input/delegation.** Full review mode still adds no gate or gate-skip
   claim. PC/console input context appears in Platform Target metadata and all
   interactions. Optional actual specialists receive bounded read-only context;
   author owns writes and reports only real consultations. UX-review handoff and
   COMPLETE preserve the separation between authoring and validation.
6. **Standard handoff.** Explain separate review before presenting choices; full
   workflow requires review before Production, standard recommends it. If deferred,
   retain that review reminder and actual completion/checkpoint without fabricating
   a review, silently advancing production or falsely claiming readiness.

Additional adapted assertions cover pattern mode's complete resource chain,
guided no-repeat saves, unknown input resolution, conflicting subtitles/tier
labels, interrupted persistence, missing specialist/UX-review capability and
external API feasibility left unverified. Record fixtures, user replies, actual
client/version, observed files and assertions. No source case is passed merely
because its expected behavior is documented here.

## Runtime assessment

| Coverage | Status |
| --- | --- |
| Six source cases and guided/collaborative variants | NOT ASSESSED |
| Pattern authoring and conflict-owner continuation | NOT ASSESSED |
| Installed CLI/Desktop invocation and discovery | NOT ASSESSED |
| Recovery/failure and optional specialist calls | NOT ASSESSED |
| Engine implementation, devices, human usability/accessibility | NOT ASSESSED |
