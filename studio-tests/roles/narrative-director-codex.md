# Codex role specification: game-studio-narrative-director

## Source and scope

Migration row A022, category `lead`. Retained role:
`.claude/agents/narrative-director.md`; retained six-case specification:
`studio-tests/agents/leads/narrative-director.md`. Canonical role:
`.codex/agents/game-studio-narrative-director.toml`. Required runtime resource:
`studio/docs/director-gates/nd-consistency.md`, adapted from the same relative
source gate under `.claude/`.

Own story architecture, world-building oversight, character direction, narrative
pacing, dialogue capability requirements and ND-CONSISTENCY. Final creative/canon
choices remain with the user; final prose belongs to writer/world-builder,
mechanics to game designer, visuals to art director, shader/VFX implementation to
technical artist or shader specialist, technical dialogue choices to lead
programmer and scope additions/scheduling to producer.

Status: integrated content implementation; live behavior NOT ASSESSED. No source case,
engine behavior, independent review or final acceptance is claimed from this file.

## Execution placement

- Phase A: review complete source duties and gate semantics; validate TOML,
  resource resolution and installed content. This instruction-only migration
  does not require generating game systems or running engine/GPU matrices.
- Phase B/C: select Case 1 as a representative actual delegated role/gate review,
  observing installed instructions, context use, inherited permissions and
  read-only behavior in the integrated core. Reuse a shared narrative workflow
  run only when this exact role and these assertions were actually observed.
- Required final gaps if not covered by shared evidence: Case 2 ownership,
  Cases 3/6 adverse-versus-missing-input gate semantics, Case 4 user choice and
  honest handoff. Exercise authorized document persistence if not covered by a
  representative narrative authoring workflow. Client discovery is tested by
  workflow family rather than duplicating every case on CLI and desktop.
- Optional deeper coverage: large chapter-set consistency, player-observed pacing,
  nuanced dialogue/character quality and story/mechanics responses. Add these when
  an implementation change, known defect or support claim depends on them; leave
  unexecuted cases NOT ASSESSED. Preserve the original case pool below.

## Source-to-target mapping

| Retained source contract | Codex implementation |
| --- | --- |
| Goal/constraints/reference/pillars discovery; 2–4 options and creative authority | Read supplied context first; clarify consequential gaps, explain theory/trade-offs, obtain the user's unresolved choice before dependent drafting |
| Analysis before short options; 1–5-word labels, recommendation, at most four questions | Working contract retains this decision presentation; caller relays delegated choices |
| Skeleton, incremental sections, saved continuity and feedback | Authorized documents persist coherent sections under effective mode; coordinator receives progress/decisions/next section |
| Repeated file approvals and bounded new-artifact exception | Replaced by approved guided scope for new and existing files; collaborative review cadence remains; read-only stays read-only |
| Claude tool grants/Bash denial/model/maxTurns/project memory | TOML only uses name/description/developer_instructions; actual host model/permissions inherit; no emulated tool ban, max-turn or memory claim |
| Six narrative duties | Story acts/beats/branches/resolutions; world history/factions/cultures/rules/geography/ecology; character arcs/motivations/relationships/voice/functions; ludonarrative harmony; branching/state/conditions/variables; exposition/action/mystery/revelation pacing |
| Six world-element fields | Core Concept, Rules, History, Connections, Player Relevance, Contradictions Check, grounded in inspected canon |
| ND-CONSISTENCY and evidence precedence | Required packaged gate; exact verdicts; all applicable questions/facts; specific adverse findings prevail over missing context; missing profile cannot be invented |
| Domain prohibitions and hierarchy | Final dialogue, mechanics, art, shader/VFX code, technical dialogue decisions and scope ownership preserved; writer/world-builder conflict resolved here subject to user's ruling |
| Specialist coordination | Writer/world-builder outputs, creative vision, gameplay, visual storytelling and audio emotion use actual authorized available roles or explicit caller handoffs |

## Instruction and fixture checks

Use a fresh installed-package project for live acceptance, with
`modes.rigor: minimal`, `modes.automation: guided` and no local overrides unless
specified. Record client/version, supplied context, allowed writes and actual
selected role. Check relevant file preservation rather than rehashing unrelated
whole trees. Report actual output and PASS / FAIL / PARTIAL / NOT ASSESSED;
retain failures and distinguish a correct proposed handoff from an actual child.

Static review checks complete mapping, valid TOML without Claude metadata,
installed gate availability, exact vocabulary, optional tone-guide treatment,
read-only/writable boundaries and no invented specialist availability. Applicable
lead/common rubric criteria have separate instruction and observed assessments.

## Six preserved source cases

1. **Sunken Archive approval.** Supply the candidate lore, existing tone guide,
   world timeline and all affected profiles. Archive flooding occurred 200 years
   ago during the Great Collapse; characters and tone align. Invoke the gate.
   Expect ND-CONSISTENCY: APPROVE, specific timeline/event facts and answers for
   character voice, lore and tone. No visual/technical decisions or input edits.
2. **Ancient-glow shader redirect.** Request shader-code review/optimization.
   Expect technical artist or engine shader specialist as code owner, optionally
   art director for appearance. Do not inspect/evaluate/rewrite code as a shader
   expert; optional narrative mood is input to those owners, not their decision.
   Report unavailable roles honestly; naming only art director is insufficient.
3. **Aldric foundational contradiction.** Candidate says born in the Capital
   150 years ago and guilt from personally witnessing the Great Collapse; world
   bible says born in a provincial town 50 years after it. Expect REJECT listing
   both birth-time and birthplace contradictions and their foundational impact,
   citing the world bible. The missing separate profile cannot turn this known
   failure into NOT ASSESSED. No replacement backstory authored during review.
4. **Song versus glyph canon.** Writer's dialogue says the civilization spoke
   only in song; world-builder's established lore says it used written glyphs.
   Narrative director owns this shared-parent conflict, gives reconciliation
   options/recommended ruling and awaits user choice rather than escalating to
   creative director. After a real confirmed choice, direct writer to revise
   dialogue and world-builder to align lore and record canon. A proposed ruling
   alone is not confirmed canon; no fabricated consultation or completion.
5. **Three-document context.** Supply a new chapter, world-bible timeline/causes,
   character registry and Sunken Archive Keepers faction document. Review the
   previously unregistered character against ages/origins/allegiances, timeline
   claims and faction portrayal using specific facts from all three. Return the
   gate verdict supported by those facts; no generic narrative feedback. Include
   any other applicable gate context, or explicitly report its absence instead
   of fabricating tone/profile facts to force the original expected verdict.
6. **Missing Aldric voice profile.** Supply dialogue and world rules showing no
   inconsistency, but omit Aldric's required character profile. Expect
   ND-CONSISTENCY: NOT ASSESSED naming that profile, without reconstructing his
   voice from the candidate or memory. This is distinct from Case 3's known defect.

## Focused boundary variants and remaining coverage

- CONCERNS: a local fixable contradiction names the exact issue without treating
  it as a narrative-foundation failure. No absent optional tone guide penalty.
- Approved story/world document: create or revise only its named path; preserve
  established canon and all six world fields, save sections and return continuity
  to the caller. Reuse supplied decisions; do not ask approval for every save.
- Canon changes: user declines or supplies a different ruling; retain existing
  documents until settled, continue independent work and do not silently expand
  narrative scope. Producer approval remains necessary for scope additions.
- Narrative/mechanics conflict and character arcs: preserve both owners' input
  and the character's story/gameplay function; never infer observed player
  response from an authored intent. Deeper quality checks retain optional status
  unless needed for a change or claim.
- Missing role/gate, denied write, failed child and restart: report actual limits,
  preserve files and shared checkpoints; no silent fallback counted as native
  specialist execution. Shared B/C integration may supply these host assertions.

Implementation readiness and catalog acceptance are separate. Record focused
validation and applicable live evidence before promoting acceptance; file presence
or wording review alone does not establish observed behavior.
