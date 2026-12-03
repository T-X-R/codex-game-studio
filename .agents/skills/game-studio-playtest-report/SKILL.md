---
name: game-studio-playtest-report
description: Output a blank game playtest report or structure existing player notes into findings, design-intent conflicts and routed actions, with the configured creative-director review. Use for text playtest feedback analysis.
---

# Structure playtest feedback

## Phase 1 — Mode and configuration

Accept `new` or `analyze <path-to-notes>` and optional `--review full|lean|solo`.
No mode: ask New blank template / Analyze notes and supplied path. Do not silently
select a notes file. `new` ends after Phase 2A; analyze requires a readable actual
notes source. A missing source is BLOCKED, not an empty completed report.

Read effective review mode and automation/always-ask settings via
`node .game-studio/run.cjs config get --json` when analyzing. Explicit review override
applies to this run only. Collaborative retains review/save decisions; guided uses
settled authorization without per-file prompts and asks unresolved consequential
choices. Autonomous records real decisions without inventing player observations,
director approval or publication permission.

## Phase 2A — Blank template

Read [the complete template](assets/playtest-report.md) and output it with every
heading, field and bracketed placeholder unfilled. Do not read notes, invent results,
route actions, spawn a director, ask to save or write a file. End **COMPLETE — blank
template output; nothing saved**. A template request is not a playtest execution.

## Phase 2B — Analyze actual notes

Read the supplied notes and the full template. Fill every applicable section using
only observed/reported facts; mark unknown or not recorded information explicitly.
Preserve tester/build/date/platform/input/session type when known. Missing identity
for the destination must be resolved or explicitly labeled unknown, not invented.

Locate relevant design headings and read complete needed sections, including intent,
not arbitrary fixed-line slices. Cross-reference the existing GDD or minimal brief.
Explicitly flag observations conflicting with intended experience. Missing design
context limits that comparison; do not fabricate pillars, mechanics or intent.

Defects such as crashes, framerate drops and softlocks belong in **Bugs Encountered**,
not Gameplay Flow/Pain points. Pain points describe how playing feels. A reported
defect is not proof of independently reproduced behavior: mark reproducibility from
the supplied notes, or unknown. Distinguish player statements, measured numbers,
design comparisons and analyst inferences. Do not invent telemetry or assume one
player's preference represents the whole audience.

## Phase 3 — Action routing

Present findings in all four buckets, explicitly empty where none:
- **Design changes needed:** fun/confusion, broken mechanics or design-intent conflicts.
  Recommend game-studio-propagate-design-change on the exact affected document to
  find downstream impacts before changes.
- **Balance adjustments:** wrong numbers, difficulty spikes or flatness. Recommend
  game-studio-balance-check for the actual system before tuning values.
- **Bug reports:** clear implementation defects; preserve actual reproducibility
  evidence and recommend game-studio-bug-report to formalize/reproduce them.
- **Polish items:** nonblocking friction/feel; hand off to the production polish
  backlog at that phase.

These are recommendations, not automatic design edits, bug creation or backlog writes.
Check a named follow-up is installed before invoking it; an unavailable follow-up
is disclosed without pretending its impact analysis ran. Prioritize the report's
top three grounded findings; fewer observed findings do not justify making up extras.

## Phase 3b — Creative Director player-experience review

Apply review mode before delegation:
- solo: `CD-PLAYTEST skipped — Solo mode.`
- lean: `CD-PLAYTEST skipped — Lean mode.` It is not a PHASE-GATE.
- full: dispatch actual `game-studio-creative-director` with CD-PLAYTEST. Resolve
  `studio/docs/director-gates/cd-playtest.md` using
  `node .game-studio/run.cjs resource path studio/docs/director-gates/cd-playtest.md --json`
  and give the path to the director to read. Pass structured report inline, the actual
  tested hypothesis, and game pillars/core fantasy from `design/gdd/game-concept.md`.
  If missing, pass `design/game-brief.md` pitch and "Who it's for / what they feel"
  as stand-ins, explicitly not invented pillars. If neither exists, say `No pillars
  available — assess against the hypothesis alone.` A missing hypothesis is disclosed
  to the director, not fabricated to obtain review.

Use a bounded reply-only brief; no director write/publication side effect or duplicate
reading of already supplied context. No other director gate is spawned. Unavailable
required role/resource means CD review NOT ASSESSED; never simulate its approval.
Present the real assessment before saving. APPROVE gets an approval note; CONCERNS,
REJECT or NOT ASSESSED gets a `## Creative Director Assessment` section with verdict,
feedback or missing inputs. Report generation can complete despite these adverse or
unknown assessments; it cannot call them creative acceptance. REJECT's redesign
recommendation remains visible before further playtesting.

## Phases 4 and 5 — Save and follow up

Present the report and exact destination
`production/qa/playtests/playtest-[date]-[tester].md`, using actual safe identity
components and preserving an existing report. Reuse explicit guided save scope or
obtain the named write decision in collaborative mode; create directories only for
an authorized save. If declined/read-only, return the report in conversation and say
nothing saved. **COMPLETE — playtest report generated** describes the produced
report, with saved/shown status and the real CD verdict/skipped state, never proof
that gameplay was validated. Missing raw notes still cannot produce COMPLETE.

Act on the highest-priority finding category first. After design changes, use the
installed design-review workflow on the updated GDD; after bug fixes, bug-triage
updates priorities. No code fix, actual play session, video analysis or external
player communication is implied by generating this text report.
