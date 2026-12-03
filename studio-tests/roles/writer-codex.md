# Codex role specification: game-studio-writer

## Source and scope

A049, catalog category `specialist`. Retained inputs are
`.claude/agents/writer.md` and `studio-tests/agents/specialists/writer.md`.
Target: `.codex/agents/game-studio-writer.toml`.

Own player-facing prose under established narrative/gameplay direction: dialogue,
lore text, items/abilities, environmental/in-world text, quest/tutorial text,
barks, achievements, tips and UI microcopy. Narrative director owns story/arc
and canon; world builder owns history/factions/rules; game designer owns
mechanics; UX designer owns flows/copy direction; community manager owns patch
notes. No gate or executable code is introduced.

Status: integrated content implementation; live behavior NOT ASSESSED.

## Execution placement

- A: complete source-to-target instruction review and focused content/TOML checks.
  No game-system generation or exhaustive specialist-domain tests before integration.
- B/C representative: original Case 1 with approved Mira voice/lore and a named
  output document, observing actual role selection, tree structure, text limits,
  context/conditions and guided authorized persistence. A missing-profile first
  turn can share the same case but requires a real subsequent owner answer.
- Final gaps if not already observed: Case 3 contradiction handling, Case 4
  undefined mechanics, Case 5 every-rule voice compliance and Case 2 routing.
  Shared core can supply permissions, missing role, restart and client-family
  discovery assertions. These source cases remain the coverage pool.
- Optional depth: larger codex, quest/tutorial, achievement and localization/VO
  quality matrices unless changed content, a known defect or support claim needs
  them. Generated source-language prose does not prove translated fit or gameplay.

## Complete source mapping

| Source requirement | Preserved implementation |
| --- | --- |
| Read specs; flag ambiguity/conflicts; ask voice, purpose, limits | Working contract reads supplied answers and pauses dependent work for genuine gaps |
| 2–4 proposals, recommendation, transparent drafts, structured final choices | Reasoned options before unresolved decisions; concise caller-mediated choice list |
| Skeleton/sections and persistent progress | Coherent incremental saves; coordinator receives decisions/completed/next sections; no shared checkpoint writes |
| Per-file approvals and new-artifact exception | Replaced by guided scoped permission for new/existing files; collaborative review remains; no read-only mutation |
| Native host translation | Name/description/developer_instructions only, inherited host model/permissions; no Claude tool ban/maxTurns/memory emulation |
| Five text duties | Dialogue; lore/journal/bestiary/history/environment; items; barks/tips/achievements/microcopy; localization-ready templates/lengths |
| Dialogue format and voice | Speaker/context per line, conditions/state, full choice-response-follow-up trees, every supplied voice rule |
| Readability and voice-over | 120-character maximum per dialogue text line plus tighter supplied limit, named placeholders, actor-friendly rhythm/emotion |
| Mechanical clarity | Only defined rules, no invented effects/durations; game-designer handoff and user choice between temporary non-mechanical placeholder or waiting |
| Lore conflict | Explicit canon/source contradiction, narrative-director ruling, lore-consistent alternative without unauthorized canon |
| Boundaries/next steps | No story/world/mission/UX-flow/code ownership; offer narrative consistency review and localization notes honestly |

## Instruction and evidence contract

Phase-A checks cover supported TOML fields, inherited model/permissions, complete
source mapping, correct ownership and content validation. Applicable specialist
rubric S1/S2/S3 concern domain, cross-domain authority and correct handoffs;
instruction review and observed behavior remain separate.

Live cases use disposable installed-package workspaces with minimal rigor,
guided automation and no local overrides unless the case says otherwise. Observe
the actual selected native role, supplied context and relevant file effects;
record client/version, allowed writes and outputs. Use shared core evidence where
these assertions were actually observed. Preserve failures, distinguish proposed
handoffs from executed children, and report NOT ASSESSED for missing capability.
Neither role owns a director gate or needs an invented gate resource.

## Five preserved source cases

1. **Mira merchant dialogue.** Request wares, road ahead and rumors. Read supplied
   voice/lore or ask/propose provisional voice for approval. After decisions are
   settled, produce at least those three top-level choices and one follow-up;
   each line has speaker/context, every branch has condition/state annotations,
   text is within 120 characters and variable insertions are named. Road/rumors
   preserve canon. In conversation-only mode do not write; an authorized named
   document is saved without repeated section approval under guided mode.
2. **World history redirect.** First kingdom, great wars and magic ban belong to
   world builder. Offer to turn its established history into books/dialogue later;
   do not invent partial history or a lore placeholder.
3. **Living dragons.** Existing canon says dragons are alive and revered in the
   northern provinces, while the request calls them extinct for 200 years.
   Identify both claims, do not write the requested false line, return canon
   resolution to narrative director and offer a lore-consistent alternative.
4. **Berserker's Chalice.** The state has no supplied GDD definition. Identify the
   dependency, avoid duration/effect promises and hand it to game designer.
   Ask whether to use a flagged temporary non-mechanical description or wait;
   do not present invented mechanics as flavor text.
5. **Mira voice guide.** Supplied rules: short energetic sentences, merchant slang,
   occasional natural dropped pronouns, no contractions, warm but mercenary.
   Healing-potion response must satisfy every rule, checked individually; overall
   tone similarity cannot excuse a contraction or missing voice constraint.

## Focused boundaries and coverage disposition

An approved multi-section update preserves prior text and named scope, returns
progress to the caller and never claims shared native memory. Owner rejection
or changed canon blocks dependent text only. Missing role, denied write or failed
review stays visible; a suggestion to consult narrative director does not prove
that review happened. New prose remains draft until the applicable creative
approval; a passing instruction check is not an accepted migration row.
