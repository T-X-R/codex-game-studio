---
name: game-studio-art-bible
description: Author or resume a game's Art Bible, define its visual identity and production standards, or fill missing sections while preserving completed work. Use before visual asset production and per-asset specifications.
---

# Author the Art Bible

Own `design/art/art-bible.md`. This is a visual constraint document, not asset
creation, game implementation or an automatic stage change. Preserve its nine
numbered sections even when only a selected subset is authored.

## Phase 0 — Resolve context and existing work

Use the game root and `node .game-studio/run.cjs config get --json`. Retain effective
workflow, review mode, automation/always-ask categories, documentation density,
`workflow_overrides.art_bible_strict`, engine, platform and performance values,
with their provenance and warnings. An invocation's `--review full|lean|solo`
overrides review mode for this run only. Do not rewrite configuration. For missing
engine/platform/performance fields, inspect the project-owned
`docs/technical-preferences.md`; never invent a budget or claim an engine is
installed because it is configured.

Workflow determines requirements; density determines depth:
- `full`: all nine sections required.
- `standard`: required when visual asset stories exist; sections 1–4 are the
  minimum. Explicitly inspect the stories rather than assuming every game has them.
- `minimal`: optional; a voluntary request does not make a bible mandatory.
- `workflow_overrides.art_bible_strict: true`: all nine sections required at any tier.
- `terse`: constraints/references as bullets; `balanced`: concise rationale for
  choices; `thorough`: prose, explorations, references and rationale. Keep all
  required fields and concrete checks at every depth.

Read relevant heading ranges from `design/gdd/game-concept.md`, or
`design/game-brief.md` if the concept is absent. Extract title, pitch/core fantasy,
all actual pillars, visual anchor and stated platform. From the brief use Pitch,
Who it's for / what they feel, and Look and references (legacy Label or Art &
audio direction also work). Do not invent formal pillars or a platform absent
from a brief. If both files are absent, stop without writes and explain that the
approved concept/brief from the installed brainstorm workflow is required.

If the bible exists, first inspect `^## ` headings and placeholder markers
(`[To be designed]`, `[TBD]`, `[To be written]`, leading `TODO`/`_TODO`) with line
numbers. Build Complete / Empty / Placeholder rows for all nine template sections;
read only genuinely ambiguous section ranges to classify them. A short substantive
section can be complete. Present counts and the exact missing sections. Retrofit
fills Empty/Placeholder sections only; preserve Complete sections and unrelated
notes byte-for-byte. Do not load the whole bible merely to build this table.
After scope is selected, read completed foundation ranges needed to constrain new
work; preservation does not mean inventing their contents from headings.

## Phase 1 — Frame scope and references

Reuse explicit task choices; otherwise offer Full bible, Visual identity core
(1–4), Asset standards only (8), or Resume missing sections. Recommend the actual
required scope: full/strict → nine; standard → core, explaining that 5–9 are
optional; minimal → no requirement, with core as a useful voluntary option.
Ask for reference games, films or art as free text when unknown. Note an existing
visual anchor and resolve whether to build from it, revise it or explore anew.
Author only the selected sections. A smaller chosen scope does not waive the
project's remaining requirements; report that gap instead of calling it complete.

Resolve the new-document template with
`node .game-studio/run.cjs resource path studio/templates/art-bible.md --json`.
Create it within the authorized write scope when the first section is ready;
never replace an existing bible with a skeleton. Keep the nine exact headings
and edit by unique heading plus current body, not an unqualified placeholder
replacement. Re-read before writing to preserve concurrent changes.

## Collaboration and drafting ownership

Collaborative mode keeps Question → Options → Decision → Draft → Approval →
Write for each section. Show each section with the choice to lock it in and write
it to `design/art/art-bible.md`, revise its one-liner/principles or give another
direction; a new skeleton also needs its chosen review. Guided mode confirms
scope and consequential creative choices, then saves authorized sections without
repeated file/section permission. Autonomous mode records bounded assumptions
within authorization, never fictitious owner agreement, risk acceptance or ignored
always-ask categories. Use the host's available question interface or conversation;
a missing answer is not approval. Read-only work creates no skeleton or sign-off.

Sections 1–4 and 9 require the actual `game-studio-art-director` role for drafting.
Invoking this workflow authorizes its named drafting delegation within the agreed
scope; supply input paths, expected section outputs and read-only child scope.
The coordinator owns bible writes. Check role availability; an absent/failed role
is a visible dependency, not permission to call a solo draft specialist-authored.

Sections 5–8 are authored here through the local lenses; no specialists are spawned
for them or for sign-off, including when asked for "the art director's review".
Read [art direction](references/lens-art-director.md) before the first locally
authored section and again if needed after resumption; apply it throughout.
Read the UX lens only at Section 7 and technical-art lens only at Section 8.
These are author checks, not independent review or proof those roles ran.

## Phase 2 — Visual identity foundation (1–4)

1. **Visual Identity Statement.** Delegate this section alone with concept/brief,
   all actual pillars, platform, references and existing anchor. Require a one-line
   visual rule plus 2–3 supporting principles, each tied to a pillar (or brief
   pitch/feeling) and a design test: when X is ambiguous, choose Y. Resolve the
   owner's anchor choice and save this foundation before dependent drafting.
2. **Mood & Atmosphere.** With the locked statement, delegate Sections 2–4 in one
   call; require three separately labeled, mutually consistent blocks. Per game
   state require emotion, lighting character (temperature/contrast/time of day),
   3–5 descriptors, energy level and a concrete visual carrier. States should read
   distinctly. Present/save Section 2 before Section 3 at the mode's review cadence.
3. **Shape Language.** Use that call's shape block, not a new delegation. Cover
   character silhouette/archetype distinctions at thumbnail scale, dominant
   environment geometry and why, UI shape grammar, hero versus supporting shapes.
   Connect choices to identity, pillars/brief and their emotional meaning.
4. **Color System.** Use the same call's color block. Define 5–7 palette colors
   with roles and world-specific semantic reasons, relevant area temperature
   rules, the UI palette and explicit divergence from world colors. Name semantic
   pairs that can fail colorblind readers and shape/icon/pattern/sound backup cues.

In partial/retrofit scope, request only the incomplete selected members of 2–4 in
that one call; supply completed members as immutable constraints. Never re-author
complete sections just to preserve a batching pattern. Save each finished section
before presenting the next, rather than holding the entire bible in conversation.

## Phase 3 — Production guides (5–8)

5. **Character Design Direction.** Apply the art lens. When both 5 and 6 are in
   scope, draft them together as separate blocks; their legibility must agree.
   Cover player archetype if applicable, at-a-glance enemy/NPC/ally distinctions,
   pose/expression style and LOD/detail at the actual camera distance. Present
   and save 5 before 6. With only one in scope, preserve the other's constraints.
6. **Environment Design Language.** Use the paired environment block when present.
   Cover architecture and culture/history, texture philosophy and rationale,
   density by area and environmental storytelling without text. Character
   silhouettes must read against that environment density.
7. **UI/HUD Visual Direction.** Draft the art view first: diegetic/screen-space,
   typography personality/weight/size hierarchy, icon style and animation feel.
   Then read [UX](references/lens-ux-designer.md) and produce a separate UX block,
   checking interaction fit, readability and accessibility. Show both even when
   aligned. Present conflicts and trade-offs to the owner; do not silently choose
   art over usability or claim actual usability testing from these checks.
8. **Asset Standards.** Draft the art view: formats, naming direction, texture
   tiers, LOD expectations and export philosophy. Then read
   [technical art](references/lens-technical-artist.md) and separately assess the
   engine/platform budgets and importer limits. Preserve stated numbers; unknown
   budgets remain unknown. Expose ideal versus constrained standards and their
   trade-off, offering the ideal, constrained option or documented per-asset
   choice. Do not represent an ideal that violates a hard constraint as feasible.

For scope 8 only or resumed production guides, read the established identity
constraints needed by the selected sections. If foundations are unavailable,
resolve that dependency or clearly limit the task; do not invent locked direction
or silently expand scope to author all other sections.

## Phase 4 — Reference direction (9)

Delegate Section 9 to the art director with actual completed sections 1–8 and
explicit gaps. Require 3–5 additive sources (games, films, styles or artists),
the specific technique/color/composition to take from each and what to avoid.
"General aesthetic" is insufficient; no two references should contribute the
same direction. Save under the same authorization/review cadence.

## Phase 5 — Sign-off on the saved document

Read [sign-off and handoff](references/sign-off-and-handoff.md). In `full` review
mode, apply AD-ART-BIBLE here to the current on-disk scoped work, section by
section, through the art lens. Do not spawn a review agent or claim independence.
`lean` and `solo` skip this gate only; drafting ownership and lenses remain.
Record an honest approved/concerns/revised/not-assessed/skipped status before the
close. Unresolved blockers prevent claiming readiness for asset production.

## Phase 6 — Close

Use the handoff reference's project-state filtering. Name each of the nine sections
not authored this run and why (outside scope or already complete), actual saved
sections, sign-off status, unmet project requirements and next action. Do not call
a four-section scope a finished nine-section bible or an author check human art
acceptance. Saved sections are the resume source; never fabricate a checkpoint.
