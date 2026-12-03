# Sign-off and next steps

## Review mode and evidence

For `lean`, say "AD-ART-BIBLE skipped — Lean mode." For `solo`, say
"AD-ART-BIBLE skipped — Solo mode." Within authorized document writes, replace
only the sign-off header with:
`> **Art Director Sign-Off (AD-ART-BIBLE)**: SKIPPED [date] — [solo|lean] mode`
Collaborative mode asks before this header write; guided mode reuses scope.
A recorded skip is not a performed gate or proof of production readiness.

For `full`, resolve and read
`node .game-studio/run.cjs resource path studio/docs/director-gates/ad-art-bible.md --json`.
The authoring Skill applies its Prompt as a checklist itself: this is the explicit
exception to the resource's general selected-role wording. No review child runs.
Read the art lens and the saved bible by section, not from draft memory.

Inputs: actual bible path; all game pillars/core fantasy (brief pitch and feeling
when no formal pillars exist); platform/performance constraints with provenance;
visual identity anchor (current Look and references or legacy brief art direction).
Use the actual scope and workflow requirement; optional unselected sections are
not automatically defects, while a required missing section remains a finding.

Check every applicable gate question: palette versus mood, shape versus identity,
asset standards versus constraints, useful character direction without excessive
prescription, cross-section consistency and actionable outsourcing guidance.
Look for missing UI colors, backup cues and budgets as well as existing text.
Name the section behind every finding. Separate unprovided external review input
from something the required bible should contain but lacks.

Print `AD-ART-BIBLE: VERDICT` first on its own line, followed by reasons:
- APPROVE: applicable constraints met; record `APPROVED [date]`, retaining scope
  so approval of a voluntary core does not imply all production guides exist.
- CONCERNS: name specific sections/issues. Offer Revise flagged items, Accept
  and proceed, or Discuss further. Only an actual user acceptance records
  `CONCERNS (accepted) [date]`; automation must not invent risk acceptance.
- REJECT: name fundamental inconsistencies; no asset-production/stage advancement
  while blockers remain. Authorized corrective drafting may proceed.
- NOT ASSESSED: name missing/unreadable gate input; supply it and rerun or record
  `NOT ASSESSED [date] — [missing input]`. Never record approval for this state.
  A defect actually found still receives the appropriate adverse verdict.

Revisions use the original draft owner: art-director for 1–4/9, local art lens for
5–8, plus separate UX view at 7 or technical view at 8. Present both views again
where relevant and persist under the chosen mode. Record `REVISED [date]` for
actual correction; it is not a new APPROVED verdict unless a fresh check supports
it. Preserve the issue history and unresolved findings. No write is fabricated
if the header update was declined or denied; report actual document state.

## Close from actual project state

First list every section not authored and why. Then inspect:
- `design/gdd/systems-index.md` for completed mapping.
- Effective `engine.name`, or a non-placeholder Engine in
  `docs/technical-preferences.md`, for configuration (not installed capability).
- Actual system GDDs under `design/gdd/` for design work; concept/index alone do
  not constitute a system GDD.
- `design/gdd/gdd-cross-review-*.md` for a recorded cross-review, distinguishing
  file presence from its result and whether it is current.
- Existing stories and their actual status for the next implementation step.

At `minimal`, offer create-stories when there are no stories, otherwise dev-story
for the actual next ready story, plus Stop here. Do not force GDD/architecture
workflows onto the minimal path.

At `standard`/`full`, offer only relevant destinations:
- map-systems if the systems index is missing;
- setup-engine if unconfigured; note asset standards may need revisiting;
- design-system if no system GDD exists;
- review-all-gdds when GDDs exist but a current cross-review is missing;
- asset-spec and consistency-check when GDDs exist and their prerequisites allow
  the requested action;
- create-architecture and Stop here remain available, with existing-architecture
  update/resume rather than an implied destructive recreation.

Use `$game-studio-` names only for actually installed Skills. An unavailable
workflow remains an explicitly missing dependency with a concrete intended task,
not an invoked command or completed handoff. Assign short labels to the actual
options, mark the most useful pipeline step as recommended, and let the user
choose when the next action is not already authorized. Do not auto-run a new
workflow just because the bible was written.
