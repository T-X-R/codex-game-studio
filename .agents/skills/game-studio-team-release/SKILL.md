---
name: game-studio-team-release
description: Coordinate a game's release team from a named candidate through evidence-backed quality checks, go/no-go, authorized staging/production deployment and post-release handoff. Use for executing the release pipeline, not merely drafting launch copy or a checklist.
---

# Coordinate a release

Read [coordination and artifact contracts](references/coordination.md) before
spawning. The coordinator integrates decisions and gives the conversational report;
scoped native agents or real authoring workflow execution own artifact/code writes.
Do not impersonate missing roles or fabricate nested Skill/tool calls.

## Phase 0 — Version, policy and stage

Use the supplied version. `next` or no version reads production/session-state/active.md
and the latest production/milestones/ file, reports an evidence-based candidate and
confirms it before dependent work. Reuse an already explicit confirmed version;
if none is discoverable, ask and wait. Never default to v1.0.0 or treat `next` as
an artifact version. Validate the label for paths/commands, not shell interpolation.

Read `node .game-studio/run.cjs config get --json` for effective modes.review_mode,
modes.automation, modes.automation_always_ask, team.size, modes.workflow and
project.stage with provenance. A supplied `--review full|lean|solo` changes only this
run's director-review depth, not team size or workflow obligations.

If stage is not Release (Polish, earlier or unset), stop before Phase 1 and spawn
nothing. State that the release readiness gate has not passed and identify
`game-studio-gate-check` for release. Offer stop/run that gate (recommended), or an
explicit stage-check override. Never infer the override in autonomous mode. If the
user overrides, obtain their reason and carry
`Stage override: project.stage was [stage] — release gate not passed; the user chose to proceed: [reason]`
into the planning brief, go-no-go record and final report. A previously explicit
same-scope override can be reused; it is not a passing gate or stage mutation.
Stop choice yields BLOCKED, no agents or files, and a conversational partial report.

Announce actual active and not-spawned sets before any spawn using the coordination
reference. There are no CD/TD/PR/AD-PHASE-GATE calls in this pipeline. Phase 5's
full-mode technical-director review is a distinct required review, not a formal
stage gate; it is not silently removed by the ordinary team-size collapse.

Collaborative automation approves transitions after analysis. Guided advances
within agreed scope unless blocked or a consequential/always-ask decision is open.
Autonomous records actual phase outcomes and bounded assumptions; it cannot invent
risk acceptance, version confirmation, stage override or deployment permission.
No legacy question/logging helper is assumed. Ordinary authorized document/build
work does not require a second per-file prompt.

## Phase 1 — Release planning

Assign producer (or the disclosed active-core route) the milestone acceptance
criteria, candidate scope and deferred work. Confirm target date, dependencies and
release authorization scope; prepare the team communication within actual sending
authorization. Write release-plan-[version].md. An artifact saying authorized is
not itself the user's authority for a later tag, push, deployment or public post.

## Phase 2 — Candidate and checklist

Release manager coordinates version bumps in the relevant approved files. The
source release model is trunk-based: the version-bump commit on main identifies
the candidate; no release branch by default. Respect the caller's actual branch/
commit policy and scope: do not switch/commit/merge main or hide dirty work merely
to satisfy this description. Preparation on another branch stays preparation until
an authorized candidate commit is identified; record its exact revision.

Use the Polish-stage game-studio-release-checklist for this candidate, checking
revision/scope freshness; run the actual installed workflow if none exists, or
refresh stale evidence rather than accepting an unrelated checklist. A release/*
stabilization branch is only for an agreed freeze/certification need, bug fixes
only, with every fix also landing on main through authorized integration. No
unrequested branch/tag/push actions. Write the candidate/checklist record.

## Phase 3 — Parallel quality work

Launch distinct active owners before waiting, with disjoint paths and inputs from
the same candidate. Disclose host concurrency limits; do not claim parallelism if
serialized. At collapsed sizes, the core route retains separate workstreams/files
and honest authorship; it does not invent independent specialist sign-off.

- QA lead: execute the authorized full regression suite and critical paths, inspect
  open bugs. S1 blocks every workflow; full also blocks S2 and S3. Preserve actual
  failures, skipped tests and missing test capability. Write qa-gate-[version].md.
- DevOps: build release artifacts for all target platforms, verify clean reproducible
  builds and CI tests with their actual revision/platform results. Write build record.
- Security engineer: authentication, anti-cheat and privacy/security audit when
  online, multiplayer or player data applies; write security sign-off.
- Network programmer: multiplayer lag compensation, reconnect and loaded bandwidth
  stability; write netcode sign-off.

Resolve online/multiplayer/player-data applicability from actual config and project
facts even if a smaller roster routes that work through the core. Unset flags are
not false: ask rather than assume offline, and retain unknown applicability if
unanswered. Name each condition-based skip with reasons; size-exclusion is a
different reason and cannot erase applicable work or fabricate specialist review.
Surface failure immediately before dependent phases, not only at go/no-go.

## Phase 4 — Localization, performance and analytics

With independent resources these streams may run alongside Phase 3; otherwise
retain the dependency order and disclose limits. Assign separate files:
- Localization lead: verify completeness of every shipped locale/string against
  actual artifacts/QA evidence; do not invent translations to clear a miss.
- Performance analyst: benchmark the release build against stated hardware/targets;
  unavailable hardware or benchmark results remain NOT ASSESSED.
- Analytics engineer: verify actual release-build events and receiving dashboards,
  including onboarding/progression and applicable monetization funnels.

Retain scope gaps in each return and collect all required Phase 3/4 evidence before
production approval. For a blocking stream, a producer assessment may record NO-GO
using the partial evidence; it does not authorize bypassing the missing prerequisite.

## Phase 5 — Technical review, then go/no-go

At full review mode, the coordinator dispatches actual game-studio-technical-director
before producer's decision, even though producer cannot spawn it. Request GO /
CONCERNS / NO-GO or NOT ASSESSED naming unreadable/missing inputs, with its distinct
technical-signoff artifact. At lean/solo, do not spawn it and record
`technical-director sign-off: not run (review_mode: [mode])`.
An unavailable required full-mode director or NOT ASSESSED response is a real gap,
not sign-off. This review has no PHASE-GATE ID or automatic stage effect.

Producer (or declared core routing) receives all actual QA, release-manager, DevOps,
applicable security/network, localization/performance/analytics and director results.
Carry the stage override verbatim in substance. Judge open issues and return GO or
NO-GO with rationale in go-no-go-[version].md; all missing results remain named.

On NO-GO, immediately surface `PRODUCER: NO-GO — [rationale]`. Offer fixing and
rerunning the affected phase, deferring release, or an explicit documented override.
Until a real override is selected with written justification, skip Phase 6 entirely:
no tag, staging, production, patch-note finalization or announcement dispatch.
Preserve a partial report and BLOCKED verdict. For an override, collect its actual
written justification, have the owning agent record `Override Justification: [text]`
before Phase 6, and retain the original NO-GO/failures. An override is permission to
advance under that risk, not evidence the defects were fixed or checks passed.
It cannot manufacture a skipped required agent's work or expand external authorization.

## Phase 6 — Explicitly authorized deployment

Before tagging/deployment, obtain the concrete user's decision for this version,
targets and actions: deploy staging+production / staging only, hold production /
stop here. This is required in every automation mode and is independent of a GO,
review result or configured always-ask categories. Reuse an existing explicit
same-action authorization instead of asking twice. For NO-GO override, state that
actual verdict/justification rather than falsely saying producer returned GO.

Assign disjoint ownership: release manager coordinates immutable release tag and
finalizes the Polish changelog through installed game-studio-write-changelog;
DevOps executes the authorized staging deployment/smoke, then production only if
approved and staging succeeded. Tag, push, storefront and publishing scope must be
explicit; do not infer public actions from permission to prepare/build. A changed
candidate needs affected evidence refreshed, not a stale approval reused blindly.

Release manager finalizes actual game-studio-patch-notes concurrently where safe,
using the verified release range, to docs/patch-notes/[version].md plus its canonical
archive copy. Then community manager drafts announcement/known issues from those
notes, including shipped S3+ issues when applicable; it does not regenerate the
notes or claim unverified fixes. Concurrent assignments must not write one file.
The copy is ready to publish after confirmed deployment, not already published.

Staging-only or stop means the production-release goal is not COMPLETE: report
BLOCKED / held with exact achieved scope and pending decision, without treating a
healthy staging build as a production deployment. No automatic production retry.

## Phase 7 — Post-release and honest completion

Release manager writes what shipped/deferred, metrics, actual deployment evidence
and the monitoring plan. Producer updates milestone tracking and communicates only
within sending authorization. QA watches incoming regression reports; community
publishes authorized player communication after deployment confirmation and watches
sentiment; analytics verifies live dashboards and missing critical events.

Assign actual owners for 48-hour bug/dashboard/sentiment monitoring and a 48-hour
retrospective handoff, with a retrospective if significant issues occurred. Release
manager additionally retains its 72-hour reporting duty. Do not claim elapsed
monitoring, sent messages, scheduled meetings or reminders from a plan. Record
handoff commitments, observed window so far and pending observations explicitly.

Return version/candidate/scope, quality results, overrides, go/no-go, actual staging/
production/publication status, reports and monitoring ownership. **COMPLETE** requires
actual authorized production deployment and delivered required phase outputs/actions;
state any permitted documented NO-GO override and unresolved risks, never relabeling
readiness as passed. Planned future monitoring is explicitly pending, not a 48-hour
observation claim. Any skipped required active agent, missing artifact or unresolved
required action remains **BLOCKED**, including post-release failures; preserve the
actual deployment state even if a later duty blocks completion.

Use the [recovery contract](references/coordination.md#recovery) for failures and
always provide a partial report. Never change project.stage or production/stage.txt:
only the actual gate workflow updates stage; Release is terminal, with live status
recorded in the release report. Recommend the installed retrospective workflow
when applicable, without inventing its execution.
