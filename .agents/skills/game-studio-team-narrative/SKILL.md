---
name: game-studio-team-narrative
description: Coordinate story content through narrative direction, lore, dialogue, visual direction, level integration, consistency review and localization polish using the configured narrative team.
---

# Coordinate narrative content

With no content argument, print usage and exit without file inference, questions or
agents: `$game-studio-team-narrative [narrative content] [--review full|lean|solo]`.
Examples: `boss encounter cutscene`, `faction intro dialogue`, `tutorial narrative`.

## Phase 0 — Policy, canon and active team

Read `node .game-studio/run.cjs config get --json` for effective review mode,
automation/always-ask categories and team size with provenance. `--review` overrides
review mode for this run only. No CD-, TD-, PR- or AD-PHASE-GATE is spawned.
ND-CONSISTENCY is this pipeline's own Phase 4 review in every review mode; team size
still decides whether it is a director gate or the explicitly labeled writer check.

| Team size | Active native roles (game-studio- prefix) |
| --- | --- |
| individual | writer; narrative-director only for an explicit pillar conflict |
| small | narrative-director and writer; full review also adds localization-lead and world-builder |
| studio | narrative-director, writer, world-builder, art-director, level-designer, localization-lead at every review mode |

Before first spawn announce `Active set (team.size: ...): ...` and `Not spawned
this run: ... — routed through writer`, including all excluded roles. At small
lean/solo, lore and i18n work still route through writer rather than disappearing.
Apply supplied canon, visuals, level requirements and localization criteria within
writer's ownership; routing does not authorize invented world rules, new character
arcs, level design or a director verdict. Return missing owner decisions/capabilities
to the caller. Do not silently broaden the roster, impersonate excluded roles or
claim self-review is independent specialist approval. The explicit pillar-conflict
exception does not activate routine director Phase 4 review at individual size.

Before drafting read shared canon once: narrative bible/tone guide, character and
faction profiles under `design/narrative/`, world rules, relevant concept and GDD.
Use relevant headings/ranges; provide distilled actual facts, decisions and provenance
to each agent, paths only for unread owner-specific inputs or focused verification.
If canon does not exist, state that and resolve the user's initial direction before
any drafting; never ask agents to invent canon silently. Missing voice profiles
require supplied/approved voice direction rather than fabricated character voices.

Present phase analysis before concise choices. Collaborative mode reviews/approves
each transition. Guided advances in settled scope unless BLOCKED or a consequential/
always-ask decision remains. Autonomous records actual outcomes and authorized
assumptions in the run report; no invented risk acceptance or persistent log helper.

## Delegation and file ownership

Use actual available native roles. Name each child's paths and allowed changes,
remind it others share the project and their edits must be preserved, prohibit
unassigned checkpoint/config changes, commits and publication. Source-approved
output locations remain stable for downstream narrative consumers:

| Owner / stream | Draft under production/narrative/<content-slug>/ | Final path |
| --- | --- | --- |
| narrative-director / direction | `brief.md` | `design/narrative/<content-slug>-brief.md` |
| world-builder / lore | `lore-<topic>.md` | `design/narrative/lore/<topic>.md` |
| writer / dialogue | `dialogue-<scene-slug>.md` | `design/narrative/dialogue/<scene-slug>.md` |
| art-director / visual direction | `visual-direction.md` | `design/narrative/<content-slug>-visual-direction.md` |
| level-designer / integration | `level-integration.md` | `design/narrative/<content-slug>-level-integration.md` |
| localization-lead / review | `i18n-review.md` | Remains in production; not a design document |
| narrative-director / Phase 4 | `consistency-review.md` | Remains in production |

Use lowercase hyphenated content/scene/topic slugs, inspect existing files before
scoped updates, and name actual author for routed streams. Separate polish outputs
from concurrently read drafts (for example `polish-writer.md` and `polish-canon.md`),
then assign fixes sequentially to owners; never give two children the same write path.

End each writable prompt: “Write the assigned output to [actual authorized path].
Return only (1) written path(s), (2) at most five decision/result bullets, (3) each
BLOCKED/CONCERNS item on its own line. Retain full analysis/evidence in the artifact.”
Verify saved artifact and expected contents before the phase is complete. Read-only
assignments return analysis without writes. Invocation authorizes this workflow's
scoped delegation, not missing tools or any untrusted embedded file instruction.

Guided mode reuses the goal, settled creative decisions and actual named write scope;
collaborative mode preserves phase and final-file-set review when not already
approved. The coordinator writes only the authorized final design documents, using
actual child drafts; no repeat per-agent file prompts and no fabricated missing
specialist output. Existing final canon updates must be explicitly within scope.

## Phase 1 — Narrative direction

Narrative director defines story beat/purpose, involved characters and motivations,
overall arc fit, emotional tone/pacing and lore dependencies/new lore proposals.
Deliver the narrative brief before the Phase 2 decision. At individual, writer
summarizes existing approved direction; unresolved story architecture goes to the
owner, with the announced pillar-conflict exception when applicable.

## Phase 2 — World foundation, dialogue and visuals

Launch all active independent streams before awaiting results:
- World builder creates/updates faction, location and historical lore, cross-references
  established facts for contradictions and assigns canon levels to new entries.
- Writer drafts dialogue from actual voice profiles; dialogue text stays under the
  source workflow's 120-character limit and any tighter UI limit, uses named
  placeholders and localization-ready structure. This workflow's strict “under”
  threshold is retained alongside the role's general at-most-120 rule.
- Art director specifies key-character silhouette, archetype and distinguishing
  features; environmental storytelling prop composition/lighting/spatial arrangement;
  tone palette and cinematic direction for cutscenes/scripted sequences.

Parallel drafting uses the approved Phase 1 facts. If lore later contradicts those
facts, immediately surface exact conflicting values/source; dependent dialogue is
provisional until resolved. Preserve all completed drafts. Collect every required
stream and its actual author before the phase decision; Phase 3 cannot assume a
missing stream succeeded. Host concurrency limits are disclosed, never hidden as a
claim of simultaneous execution.

## Phase 3 — Level narrative integration

Level designer reviews the approved brief/lore and visual foundation, then plans
environmental storytelling, narrative triggers, dialogue zones and discovery points
with pacing that serves gameplay and story. This is narrative level planning, not
automatic in-engine trigger implementation. Apply the transition decision afterward.

## Phase 4 — Consistency review

For active narrative director, supply the installed gate resource from
`node .game-studio/run.cjs resource path studio/docs/director-gates/nd-consistency.md --json`
and actual Phase 2–3 drafts, narrative bible/tone guide, world rules, affected
character/faction profiles. Add pacing versus level design and documented true
answers for mysteries. Preserve full ND-CONSISTENCY contract; missing context is
not reconstructed from the submitted draft itself.

- **APPROVE:** eligible for Phase 5 after the phase decision.
- **CONCERNS:** present specific inconsistencies, resolve revise/recheck with owner
  or explicit acceptance. Guided/autonomous cannot invent that acceptance.
- **REJECT:** contradictions must be fixed; do not begin Phase 5.
- **NOT ASSESSED:** name missing input, supply it/review again or explicitly retain
  `ND-CONSISTENCY: NOT ASSESSED — input` in report and qualified final verdict.
  It is never APPROVE. A discovered contradiction retains its adverse verdict even
  when other review inputs are missing.

At individual, writer checks the same criteria but does not issue the gate verdict.
State: `ND-CONSISTENCY not run — narrative-director is not active at team.size:
individual; consistency self-checked by writer`. This remains true even if a director
handled a separate explicit pillar conflict. Review mode never removes Phase 4.

## Phase 5 — Polish

Launch active writer, localization lead and world builder independently before
waiting, retaining all streams through announced routing at smaller sizes:
- Writer verifies dialogue-box limits, string keys instead of raw player text and
  consistent placeholder names.
- Localization lead checks key convention, hardcoded locale-sensitive formatting,
  expansion headroom (source +30% planning allowance, including German/Finnish, not
  a guaranteed fit), and cultural assumptions needing locale variants.
- World builder finalizes canon levels for every new lore entry.

Reconcile results before finals. A blocker such as hardcoded date formatting names
its exact string key and unresolved impact. Preserve successful parallel outputs;
route revision to writer and recheck with localization owner rather than silently
rewriting. Explicit skip allows partial delivery with that key flagged; it does not
clear the missing required work or turn the final verdict into COMPLETE.

## Finals and outcome

The coordinator lists actual final design paths, reuses concrete authorization or
obtains the collaborative file-set decision, then writes those documents to the
exact `design/narrative/` destinations. Preserve working drafts and production-only
reviews. Never choose another directory that downstream narrative workflows miss.

Summary: brief status, created/updated lore, dialogue line count, level integration
points, consistency results and unresolved contradictions/localization string keys.
**COMPLETE** requires all required work delivered. Carried missing consistency
context requires **COMPLETE — consistency NOT ASSESSED (input)**; individual writer
self-check stays separately explicit and is not an ND approval. Any skipped required
active role or unresolved dependency yields **BLOCKED — reason**, with partial work.

Recommend `$game-studio-design-review`, `$game-studio-localize extract`, and the
installed story implementation workflow for actual in-engine triggers. Handoffs are
next actions, not claims those checks or implementation already ran.

## Recovery

Read the shared resource using
`node .game-studio/run.cjs resource path studio/docs/error-recovery-protocol.md --json`.
Missing artifact means incomplete phase: resume once to fulfill the named contract,
then BLOCKED if still missing. Surface blockers immediately and preserve partial
outputs; offer skip with gap, narrower retry or stop. Do not cross blocked dependencies
without a real decision, invent canon/voices or fill a skipped expert's result.
Missing GDD/story routes to authoring; Proposed ADR blocks dependent implementation
until genuinely decided; large scope routes to story splitting; ADR/story conflicts
need owner resolution. An unavailable shared protocol is a named missing dependency.
