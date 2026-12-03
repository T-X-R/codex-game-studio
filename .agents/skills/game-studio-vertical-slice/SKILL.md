---
name: game-studio-vertical-slice
description: Build and validate a complete game-loop vertical slice at representative quality, recording actual delivery velocity, unguided play evidence and the person's proceed, pivot or kill decision. Use for pre-production or post-pivot validation after design and architecture, including report and carry-forward records.
---

# Build and validate one complete loop

This validates production pipeline, execution feasibility, survival of the concept's
fun and actual build velocity: **can this team build this full loop at representative
quality on schedule?** It requires actual implementation and play evidence, not only
a plan, scaffold or report. Default timing is late Pre-Production after design,
architecture and relevant UX specifications. After a PIVOT, rerun after revisions,
using the prior PIVOT-NOTE.md to frame what the next slice must prove differently.

An early core-idea experiment belongs to the appropriate prototype workflow.
An existing browser one-shot grows through game-studio-prototype; do not impose this
throwaway engine-slice route on in-place Web growth. Preserve the chosen engine.

## Phase 1 — Resolve policy and actual design context

Read effective settings with `node .game-studio/run.cjs config get --json`, including
review mode, automation/always-ask categories, workflow, engine/language/version,
naming and actual command provenance. `--review full|lean|solo` overrides this run
only. Use workflow, not rigor alone, for handoffs. Collaborative retains scope,
implementation and artifact decisions; guided reuses settled scope and writes and
asks unresolved consequential choices; autonomous cannot invent human play answers,
a creative verdict or authorization for a scope change.

Read applicable AGENTS.md, relevant concept/GDD/ADR/control-manifest sections and
existing UX specs. Read design/gdd/game-concept.md pillars/core fantasy, or the minimal
brief's pitch, core loop and “what they feel” as explicit stand-ins, not imaginary
pillars. Read systems-index MVP/priorities, architecture layers and control manifest
technical rules when present. Minimal missing GDD/index is not an automatic full-GDD
requirement; use its actual brief/design record. Missing required implementation
contracts/engine choices are named dependencies, not silently invented architecture.

Inspect prior slice directories, reports and PIVOT notes before selecting the concept
and destination. Preserve earlier evidence and user edits. Distinguish resuming the
same attempt from a post-pivot rerun; keep previous attempt reports/velocity data
rather than overwriting the only history. Reconcile actual files and evidence with
the checkpoint; it does not prove a process survived or a build already worked.

## Phase 2 — Confirm scope and falsifiable question

Define both parts: “Does a player, starting from nothing, experience [actual core
fantasy] within [N] minutes without developer guidance — and can we build one such
loop in [X] days at representative quality?” Use explicit measurable success criteria.

Include every system necessary for one **start → challenge → resolution** cycle.
Retain the source studio target of **3–5 minutes** of polished continuous gameplay
and **1–3 weeks** total effort; these are project-planning guidance, not a universal
industry standard or invented completion estimate. If longer, cut content before
quality, preserving the entire loop; do not add “almost ready” systems to the scope.
Confirm actual systems, question and quality before dependent implementation.

## Phase 3 — Plan, checkpoint and recovery

Plan systems/GDD sections exercised, the exact loop, art/audio quality (placeholder
acceptable with stated limits, representative preferred), measurable criteria and
hard time limit X days. If the hard limit is exceeded, stop and reassess scope or
architecture rather than silently extending it. Read
[implementation and checkpoint contract](references/build-and-checkpoint.md).

Name production/session-state/active.md in the plan/save decision. Save the actual
concept, question, systems, quality and Phase 4 — Implement via the supported
checkpoint transaction, preserving unrelated state/history. Update at each actual
build day's end with completed work and next step. Missing checkpoint save is
reported explicitly before claiming recoverability; retain actual plan/drafts.

## Phase 4 — Implement and demonstrate the loop

Confirm/reuse authorization for `prototypes/[concept-name]-vertical-slice/` and
implementation, then create/revise only this slice and named supporting records.
Follow actual architecture layers, project naming conventions and critical-path
error handling; use constants/config rather than hardcoded gameplay values.
Every authored comment-capable file inside the slice starts with these fields in
its own valid syntax:

```text
VERTICAL SLICE - NOT FOR PRODUCTION
Validation Question: [actual question]
Date: [actual creation date]
```

Use # for GDScript/Python, // for C#/C++/JavaScript, -- for Lua, HTML comments for
HTML/Markdown. JSON, generated scene/project files and other non-comment formats
are exempt; a label must not make a file invalid. Keep production source separate.

Implement the actual loop, run available real configured build/check/launch tooling
against the slice, retain failures, fix within agreed scope and obtain the player's
observations. The reference explains engine/version and binary/editor boundaries;
no invented slice command or unsupported scaffold shortcut. If tools cannot launch
or the user must operate the editor/player, request the concrete run/observations
and wait. A narrated run, unexecuted test or editor file on disk is not playable proof.
Continue build → observed errors/feedback → fixes until the whole loop is demonstrable.

**Day 3 checkpoint:** if the full loop is not demonstrable by the third planned
build day, stop and surface the actual scope/architecture blocker. Reassess rather
than continuing from sunk cost. Keep actual dated velocity; do not manufacture days
or use model turn count as elapsed development time.

Conduct at least one actual playtest once the loop is demonstrable. Read the
[playtest, review and verdict contract](references/playtest-and-verdicts.md), including
naive-player, team rotation, solo, silent, think-aloud, remote and Wizard of Oz options.
Do not contact testers or send builds outside the user's communication scope. A
simulated NPC validates design intent only; implementation/feasibility stays explicit.

## Phase 5 — Actual playthrough and debrief

Before report generation ask for the complete from-scratch playthrough with no
shortcuts, using the reference's exact invitation. Ask the six debrief questions
**one at a time**, waiting for real answers, reusing already supplied exact observations.
They cover unaided loop completion, first meaningful action time, fantasy/feel,
blockers, developer pipeline/velocity and the person's recommendation. Clarify vague
answers with the specific moment; never supply a preferred answer for the player.

A known NO on unaided loop, learning what to do within two minutes, core-mechanic
feel or absence of critical fun blockers makes PROCEED unavailable. The person
chooses PIVOT or KILL. First-action timing is evidence about onboarding, not automatic
proof of understanding; preserve the two-minute source threshold and actual answers.
Nobody played, or an incomplete playthrough without a known failure, yields
**NOT ASSESSED** with reason. Known adverse evidence takes precedence over unknowns;
unknown required evidence takes precedence over PROCEED. Unavailable capability
is not a fabricated PIVOT/KILL, and a built-but-unplayed slice is never PROCEED.

## Phase 6 — Report and index

Resolve/read the existing full bundled template through
`node .game-studio/run.cjs resource path studio/docs/templates/vertical-slice-report.md --json`.
Use every applicable field: validation/risky assumption, built scope and deliberate
shortcuts/cuts, day-by-day actual velocity, sessions/tester counts/times, specific
observations and metrics/feel, recommendation and rationale, production/architecture/
scope/performance implications, appropriate follow-up and lessons learned. Do not
fill unknown counts, durations or performance with estimates presented as measured.
If the resource is genuinely unavailable, use the complete fallback in the reference,
not an invented abbreviated report. Day-by-day velocity is never omitted.

Reuse authorization or obtain one named decision for REPORT.md and prototypes/index.md.
Write the report, then append the concept/date/verdict/report-link row in the vertical
slice table, creating the index only if absent. Record first run versus post-PIVOT
rerun. Update that attempt's row on subsequent review rather than duplicating it;
preserve other attempts/concepts and all prior velocity evidence. If a later write
fails, report actual partial synchronization, never both files updated by assumption.

The template's standard/full sprint wording must adapt at workflow minimal: velocity
feeds the brief's build order, and its next steps are stories then implementation.
A written report is the prerequisite for full-mode director review, not evidence
that the game itself passed.

## Phase 7 — CD-PLAYTEST review

Apply review mode: solo → `CD-PLAYTEST skipped — Solo mode.`; lean →
`CD-PLAYTEST skipped — Lean mode.` Full dispatches the actual native
`game-studio-creative-director` after the report exists, except slice NOT ASSESSED →
`CD-PLAYTEST skipped — the slice has not been played yet.` No other director gate.

Resolve `studio/docs/director-gates/cd-playtest.md` through the resource command and
pass its returned path for the director to read, full report inline, validation
question and actual pillars/fantasy or brief stand-ins. Preserve missing-input facts
rather than inventing pillars. Use a bounded reply-only review; no report/index
writes by the reviewer and no self-issued independent verdict.

Apply the gate's distinct APPROVE/CONCERNS/REJECT/NOT ASSESSED as the reference says.
APPROVE leaves the report/recommendation unchanged. CONCERNS belongs to the person's
Revise / Accept with noted concerns / Discuss decision. REJECT cannot leave PROCEED:
ask PIVOT or KILL; existing PIVOT/KILL stands. Gate NOT ASSESSED neither confirms nor
overturns the recommendation: supply missing input and rerun or record the gap.
A missing required native reviewer/resource is also unassessed, never fake approval.

For CONCERNS/REJECT/NOT ASSESSED, use named authorization to update REPORT.md and its
index row with director reason and final recommendation if changed. Keep the actual
unresolved decision visible; do not continue a stale PROCEED route after a reject.

## Phase 8 — Follow the real recommendation

Summarize validation question, actual velocity and final recommendation, linking the
actual report and disclosing any report/index/checkpoint or review gap. Follow all
per-verdict duties in the reference: PROCEED plans production through the correct
workflow tier; PIVOT obtains two carry-forward answers and writes PIVOT-NOTE.md;
KILL applies the five soundness questions and appends GRAVEYARD.md; NOT ASSESSED
resumes actual play/debrief before updating the report/index.

PROCEED does not itself advance the stage or guarantee every Production gate passes.
Use installed game-studio-gate-check production for a separate evidence assessment
and authorized stage change where appropriate. One documented successful session is
the slice's minimum; three or more are recommended, not a new blocking requirement.
A minimal project can explicitly run this workflow without making a slice mandatory
for all minimal projects. This workflow's stricter actual-slice validation still applies.

Slice code remains **reference only**: production implementation is written afresh,
with no production imports from prototypes and no direct refactor of slice code into
production. Preserve source feasibility lessons without pretending slice shortcuts
met full production standards. For networked mechanics, local zero-latency play
cannot validate network feel: require actual peers or measured simulated latency for
that claim and keep the limitation visible when only the local loop was assessed.
