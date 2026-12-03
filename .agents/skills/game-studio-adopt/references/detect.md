# Detect artifacts and locate nonstandard work

Inventory actual paths and readability for: recorded project.stage (project.yaml
then production/stage.txt), concept or minimal design/game-brief.md, systems index,
system GDDs excluding game-concept/systems-index, ADRs named adr-*.md, stories under
production/epics/**/*.md excluding EPIC.md, engine/configuration, engine-reference
VERSION.md, and newest dated docs/adoption-plan-*.md. Prior plans are context, not
a replacement for a fresh scan. Resolve the code root with engine inspect; missing
or ambiguous roots are unavailable observations, not a zero-file scan.

Use the configured stage when present. Without one, preserve this adoption-specific
fallback, most advanced first: >=10 source files → Production; stories →
Pre-Production; ADRs → Technical Setup; systems index → Systems Design; concept or
minimal brief → Concept; no substantive artifacts or source → Fresh. This fallback
uses artifact presence for adoption planning; it is not the separate stage-detect
heuristic (which uses engine presence and design completeness). Show uncertainty
when a required source scan did not run; do not call an unread project Fresh.

If truly Fresh, offer exactly the useful choices:
1. Start fresh with `$game-studio-start`; stop this audit and hand off only if chosen.
2. Existing documents live elsewhere; locate them as below.
3. Cancel; stop without an audit or plan write.

## Nonstandard locations

Search the user-nominated folder first; otherwise search the project for likely
Markdown documents. Exclude .git, framework internals (.agents/.codex/.game-studio,
retained .claude, toolkit/studio resources in a template checkout), studio-tests,
node_modules, engine-reference documentation and build/cache output. Do not move
framework specimens or silently search outside the user's requested workspace.

Recognize GDDs from Overview + Detailed Rules/Design; ADRs from Status + Decision;
stories from Acceptance Criteria + Status; concepts from Elevator Pitch or Game
Pillars; briefs from Core loop + Features/MVP. Inspect matches rather than counting
filenames alone. Show found groups and exact conventional destinations:
`design/gdd/<name>.md`, `docs/architecture/adr-NNNN-<name>.md`,
`production/epics/<epic>/story-NNN-<name>.md` (retain known epic grouping),
`design/gdd/game-concept.md`, or `design/game-brief.md` as appropriate.

If nothing matches, name the actual searched folders/headings and offer
`$game-studio-start`; do not invent a found artifact. Report detected phase and
actual GDD/ADR/story counts after detection.

Offer move all, move selected, or show manual moves. A move is a consequential
file deletion/relocation: reuse exact prior authorization, otherwise confirm the
actual source/destination pairs under always-ask policy. Never overwrite a target;
flag collisions for a choice. Preserve bytes and unrelated work. Use Git rename
for tracked files in a Git project when authorized (it stages that rename); use
filesystem rename otherwise. Do not stage anything else. Keep paths inside the
agreed project; unsafe/outside paths need an explicit scope decision. After moves,
rerun detection. For manual moves, list the concrete steps and stop until performed.
