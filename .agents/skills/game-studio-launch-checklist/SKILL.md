---
name: game-studio-launch-checklist
description: Assess game launch readiness across code, content, QA, distribution, infrastructure, community and operations, with scoped certification, factual confirmations and a go/no-go checklist. Use for launch assessment or its dry run, not release execution.
---

# Assess launch readiness

## Phase 1 — Parse the request

Accept a target launch date or `dry-run`. No argument means a normal assessment
with `Target Launch: not set`; it does not imply dry-run. A dry run is read-only:
no directories/files, no sign-off entries and no factual-confirmation phase.

This workflow spawns no agents or director gates. Sign-offs are evidence records,
not an instruction to obtain an invented director verdict. It does not fix code,
run deployment, tag, publish, send messages or change project.stage. Its explicit
invocation policy is retained in agents/openai.yaml.

## Phase 2 — Scope and context

Read `node .game-studio/run.cjs config get --json` from the game root. Use effective
modes.rigor, modes.workflow, project.stage, platform.cert_tier, automation and
actual platform/engine scope with provenance. Read project AGENTS/context, latest
production/milestones/ plan, existing production/releases/ checklists and
design/live-ops/content-calendar.md when present. Missing/unreadable input is a
named gap, not invented project context.

Read [scope and evidence](references/evidence.md) before scanning. Scope out
not-yet-reached phase requirements and process weight opted out of at minimal
rigor with reasons; this cannot waive an actual applicable safety/quality failure.
Keep the assessed stage/internal scope distinct from public-launch readiness.
Unresolved platform/stage yields NOT ASSESSED for affected items, not every track.

Certification uses only none / itch / steam / console. If unset, ask the actual
certification/store scope; unresolved means `NOT ASSESSED — cert tier unknown`,
never none. None omits the section with a reason. Other values emit only their
block in [complete checklist](references/checklist.md), with accessibility retained
outside certification at every tier. Do not select tier from a device label.

## Phase 3 — Observe codebase health

Use the four denominator-based scans in the evidence reference: TODO/FIXME/HACK,
debug output, placeholder assets and hardcoded test/dev values. Report actual
scanned-file counts and hits/locations, or NOT ASSESSED with the absent/invalid
input. Never turn zero files into zero defects or expose found secret values.

## Phase 4 — Assemble the checklist

Build the seven sections from the complete checklist, keeping every applicable
item with evidence, failed status, unknown status or explicit N/A. Read available
candidate-specific build/test/QA/security/performance/assets/store/operations data;
a document's existence is not proof it passed. Scope is assessment, not running
unrequested tests or creating missing sign-offs. Preserve workflow bug thresholds:
S1 is blocking throughout; full also forbids open S2/S3 with no exceptions.

Write unassessable scan items as `- [?]`, with
`[?] = not assessed — the input to this check was absent`.
Use unchecked failure/unconfirmed items with explicit status/reason; do not make
an unknown look like completed or merely unfinished implementation.

## Phase 4b — Confirm only remaining facts

In collaborative/guided mode, ask at most one grouped question for each of the
seven sections that still has facts no file/scan answered. List those items by
number; include relevant unconfirmed owner sign-offs with the owning section.
Answers per item: yes / no / not yet / N/A. Offer all yes, none yet, section N/A
or per-item answers. Use the actual host question mechanism or plain conversation;
do not assume a legacy widget. Reuse answers and never re-ask scan-derived counts.

Yes becomes `[x] (confirmed by the user)` with that attribution, not a claim this
agent ran the test. No/not yet is failed: Blocking unless a permitted documented
workaround or explicit accepted risk makes it Conditional. N/A states the reason
and leaves the assessed total/status. Unanswered remains unconfirmed and named.
Do not reinterpret a whole-section yes as unrelated evidence or approval to publish.

In autonomous mode and dry-run, skip this phase and say so. The skipped facts stay
unconfirmed; never answer for the user. Any known blocker still takes precedence
over missing facts. Dry-run omits sign-off entries entirely.

## Phase 5 — Decide and save

Use first-match status: **NOT READY** if Blocking Items exist; otherwise **NOT
ASSESSED** if any applicable `[?]`, unknown section or unconfirmed item remains;
otherwise **CONDITIONAL** if Conditional Items exist; otherwise **READY**.
Name every blocker, condition/accepted-risk owner and unknown, grouped by section.
A workaround cannot waive S1 or full-tier S2/S3 prohibitions. Full criteria and
sign-off requirements must not become passes through an invented exception.

Present target/generated dates, assessment scope, checklist and summary: total
applicable items, blocking/conditional/not-assessed counts, N/A/omitted count and
incomplete departments. State the counting basis; count each item once. Required
sign-off records remain actual approvals, attributed confirmations or pending.

Outside dry-run, save to production/releases/launch-checklist-[date].md when the
artifact write is already authorized. Use the supplied safe target date or the
actual generation date when target is unset; clarify path ambiguity before writing.
Guided scope avoids redundant per-file permission; collaborative cadence retains
its agreed draft review. If save is not authorized, ask about that concrete output.
Read-only/declined saves create nothing, including directories. Preserve existing
unrelated content and verify the actual save; readiness is not publication approval.

## Phase 6 — Next handoff

When stage is not Release (including unset), identify the installed
`game-studio-gate-check` release readiness transition first, then
`game-studio-team-release` for coordinated release actions. At Release, hand off
to team-release without rerunning the prior gate. Confirm workflow availability;
otherwise name the missing capability. These are recommendations, not automatic
gate execution or stage changes inside an assessment/dry run.
