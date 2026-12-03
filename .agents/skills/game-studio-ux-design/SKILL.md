---
name: game-studio-ux-design
description: Author or resume a screen/flow UX specification, HUD design, interaction pattern library or project-wide accessibility requirements, preserving existing completed sections and design dependencies.
---

# Design game UX

Author decisions and specifications; do not implement UI code or silently change
other owners' game rules. This workflow owns its target document and coordinator
recovery record. It has no director gate; the separate UX review validates the
finished spec. A named role in prose is not an automatic host role assignment.

## 1. Choose mode and resolve policy

| Request | Mode | Output |
| --- | --- | --- |
| `hud` | Persistent in-game HUD | `design/ux/hud.md` |
| `patterns` | Shared interaction patterns | `design/ux/interaction-patterns.md` |
| `accessibility` | Project-wide accessibility | `design/accessibility-requirements.md` |
| Screen or flow name | UX specification | `design/ux/<kebab-name>.md` |

Accessibility is deliberately outside `design/ux/`; other workflows consume that
exact project-wide path. Preserve an existing target filename; normalize only a
new screen name, without interpreting it as an arbitrary path. With no target,
ask for a specific screen/flow, HUD, pattern library, accessibility requirements,
or help choosing. Do not fail or create a file before the mode is known.

Read `node .game-studio/run.cjs config get --json` for effective automation,
always-ask categories, workflow, density and platform/input context with provenance.
Review mode does not control this Skill and creates no gate or skip message.
Full workflow requires specs per screen; standard covers core screens (main menu,
HUD and primary loop); minimal is voluntary. Density changes depth, not fields:
terse wireframe/interaction bullets, balanced flow explanations, thorough research
and alternatives where supported. Do not invent research to fill the thorough tier.

## 2. Gather context and detect retrofit

Read [context](references/2-gather-context.md) before design or questions beyond
mode selection. Gather concept/brief, player journey, every applicable GDD UI
requirement, linked screens, pattern catalog, art direction, committed accessibility
and actual input methods. For HUD, enumerate system GDDs first; a missing UI
Requirements heading is an unresolved coverage gap, not proof a system is headless.
Show context and existing-section status before drafting. Resume existing files;
complete sections and committed tier choices remain unchanged.

## 3. Create only the needed skeleton

Read [skeletons](references/3-file-skeleton.md). Use the selected mode's headings
and appropriate platform/author metadata. Guided authorization covers a new
skeleton and later scoped section writes; collaborative mode keeps its skeleton
review. A declined or read-only write creates neither skeleton nor checkpoint.
Read templates/guides via `node .game-studio/run.cjs resource path studio/templates/ux-spec.md --json`
substituting the other concrete resource names below; only load the active mode and current
section's guidance.

## 4. Author sections incrementally

Read [authoring](references/4-authoring.md), then only the active mode resource:

| Mode | Section instructions | Shared depth guide |
| --- | --- | --- |
| Screen/flow | [UX spec](references/sections-ux-spec.md) | `studio/templates/guidance/ux-spec-guide.md` |
| HUD | [HUD](references/sections-hud.md) | `studio/templates/guidance/hud-design-guide.md` |
| Patterns | [Patterns](references/sections-patterns.md) | `studio/templates/guidance/interaction-pattern-library-guide.md` (routes to three topics) |
| Accessibility | Tier first, then project feature/test/audit sections | `studio/templates/guidance/accessibility-requirements-guide.md` |

Matching canonical templates are `studio/templates/ux-spec.md`,
`studio/templates/hud-design.md`, `studio/templates/interaction-pattern-library.md`
and `studio/templates/accessibility-requirements.md`. The existing
`studio/templates/player-journey.md` supplies missing journey authoring; this Skill
reads that document and does not create it as a hidden side effect.

Settle information hierarchy before screen layout and complete HUD information
categorization before its zones. Aesthetic choices and conflicts with requirements
need an owner decision; never silently drop a requirement or expand layout/scope.
Keep each completed section durable instead of generating a whole undecided spec
as a fait accompli. Trace decisions to GDDs, journey, research or actual owner input.

The project accessibility document is the tier authority. Its Basic/Standard/
Comprehensive/Exemplary names are studio commitments, not a certification scheme.
Use its selected feature targets rather than conflicting example tier labels.
Template numbers and pattern behaviors are proposed studio defaults until adopted, not observed
performance, user research or universal device limits. Preserve required coverage
and expose choices; do not copy sample PASS values into a real document. Verify
engine implementation notes against pinned references before asserting APIs or
feasibility; this Skill specifies requirements, not architecture or code.

## 5. Cross-check and hand off

Read [cross-reference and handoff](references/5-crossref-handoff.md). Assess GDD
coverage, pattern references/new patterns, navigation matches, accessibility and
empty states. No author check counts as the separate UX review. Report COMPLETE
only for the actual finished authoring scope, with unreviewed implementation/
accessibility evidence stated separately; otherwise report remaining sections or
decisions. Do not mark a skeleton or incomplete tier as approved.

## Recovery and specialists

After resumption, reread the current phase reference, actual target file (including
`design/accessibility-requirements.md` in that mode) and checkpoint observations.
Continue the next incomplete section; a checkpoint cannot override file truth.
Use the coordinator checkpoint transaction described in the authoring reference,
not direct concurrent edits to `production/session-state/active.md`.

The available `game-studio-ux-designer` can be consulted for a concrete UX question;
this workflow is not automatically running as that role. Other scoped consultations:
art director for aesthetics, UI programmer for component/engine feasibility, game
designer for data ownership, narrative director for visible story text, accessibility
specialist for unclear criteria. The user chooses a project accessibility tier.
Use actual `game-studio-` roles only when available and delegation is authorized.
Supply screen, concept, precise question, relevant paths and read-only child scope.
Show the analysis to the owner; this session owns every document write. Missing
roles are explicit dependencies, never fabricated consultation or approval.
