---
name: game-studio-team-live-ops
description: Coordinate a game's season or live event through scope, narrative, economy, analytics, written content and player communications into a production-ready season plan. Use for the cross-discipline live-ops planning pipeline.
---

# Coordinate a season or live event

Without a season name or event description, output usage and stop before project
reads, writes or delegation: `$game-studio-team-live-ops [season name or event
description] [--review full|lean|solo]`. Do not invent a season from project files.
This pipeline delivers actual planning and copy artifacts. Deployment, live economy
changes, telemetry implementation and publishing messages are later production work.

## Phase 0 — Context, active team and decisions

Read `node .game-studio/run.cjs config get --json` for effective team size, workflow,
review mode, automation and always-ask categories with provenance. `--review` changes
this run only. This pipeline has no CD/TD/PR/AD director gate at any review mode;
its own phase decisions remain decisions even when guided mode advances directly.

| team.size | Active native roles, each with game-studio- prefix |
| --- | --- |
| individual | live-ops-designer, economy-designer |
| small | Individual set plus analytics-engineer, community-manager |
| studio | Small set plus writer, narrative-director |

Before spawning, announce `Active set (team.size: ...): ...` and `Not spawned this
run: ... — routed through ...`, naming every excluded pipeline role. Economy work
routes through economy designer; other excluded roles through live-ops designer.
Routing means collecting supplied owner decisions and existing approved material,
not granting the contact narrative/copy/analytics authority it does not possess.
Do not invent a consultation or quietly expand team size. Where required new content
cannot be produced by the active owners, identify the missing owner/output and offer
an explicit roster change or supplied authorized artifact; retain BLOCKED until
required work is actually delivered. Review mode never fixes a missing capability.

Read shared inputs once, by relevant sections: actual game concept or minimal brief,
existing season/content capacity and relevant live-ops documents. Missing facts stay
missing; proposed dates, capacity or success targets are not observed results.
Explain the phase proposals before concise decisions. Collaborative asks at each
transition; guided proceeds within settled goals/write scope and asks unresolved
consequential choices; autonomous records actual outcomes/assumptions. Always-ask
categories, named ethical exceptions and final plan approval are never inferred.
Reuse an explicit decision already covering this exact plan rather than asking twice.

## Delegation and artifacts

Read [ownership and output contract](references/ownership-and-outputs.md). Use actual
native roles, inherited host settings, bounded briefs and one named write owner per
artifact. Give only needed facts from already-read documents; unread owner-only
inputs can be paths. Tell children others share the project and to preserve their
work; no commits, publication, checkpoint updates or out-of-scope writes. Return
exact path, at most five decision bullets and each BLOCKED/CONCERNS item. Verify
that the file exists and fulfills its contract before accepting a phase result.

## Phase 1 — Season/event scoping

Live-ops designer defines type (seasonal, limited-time event, challenge), duration,
theme direction, content list (modes, items, challenges, story beats), daily/weekly
retention hook and resource budget: new versus reused content. Deliver the season
brief, scope, content list and retention overview before narrative framing begins.
Store rotation cadence belongs here; its contents and prices belong to economy.

## Phase 2 — Narrative theme

Narrative director uses the accepted brief to connect the event to the game world,
define the central story hook and identify existing lore threads advanced by it.
Deliver theme, hook and lore connections. Unsettled canon goes to its actual owner;
size-excluded routing cannot silently invent canon or authorize seasonal story scope.

## Phases 3 and 4 — Independent economy and analytics

After Phase 2, issue both active owners' assignments before awaiting either result
when host capacity allows; disclose actual concurrency limits instead of inventing
parallel execution. Analytics does not require an economy result to start. Collect
both before Phase 5; preserve one successful result if the other blocks.

- **Economy designer:** read the season brief and `design/live-ops/economy-rules.md`.
  Missing rules are a named dependency, not a fabricated baseline. Design free-tier
  progression, premium-tier value proposition, seasonal currency, store rotation
  contents/prices, pity timers and bad-luck protection for random elements. Verify
  no pay-to-win premium items. Deliver reward tables, pricing and currency flows;
  use actual project values and acquisition calculations. Do not introduce premium
  monetization if not chosen; unresolved monetization policy needs its real owner.
- **Analytics engineer:** define participation target, retention-lift target and
  battle-pass completion target where applicable; design any proposed A/B tests
  such as reward cadence and specify new telemetry events. Deliver success criteria,
  experiment design and instrumentation requirements. Mark actual instrumentation
  present versus planned; a dashboard specification is not implemented tracking.

## Phase 5 — Content writing

Start after both previous outputs are collected and required dependencies resolved.
Use Phase 2 framing plus actual finalized rewards/objectives and constraints.
Narrative director directs any needed cutscene, NPC dialogue and world-event text;
writer authors final prose under that direction and authors event names, reward
item descriptions, challenge objectives and seasonal flavor text. Preserve both
narrative-text and copy deliverables. Director planning/review and independent copy
can run concurrently, but writer cannot finalize dependent prose before direction;
assign separate files and do not run two writers over the same artifact. Director
reviews completed narrative text when its authored intent needs confirmation.

## Phase 6 — Player communication plan

Community manager reads the brief, economy design and narrative framing. Draft the
launch announcement with tone, highlights and platform-specific versions, and a
calendar with pre-launch teaser, launch-day post, mid-season reminder and final-week
urgency/reminder copy (the source FOMO touchpoint). Keep claims truthful and apply
actual ethics policy; do not invent scarcity or promise unapproved dates/content.
Include the known-issues placeholder for day-one patch notes. Produce draft copy for
each touchpoint; this workflow does not send posts or messages.

## Phase 7 — Consolidation, ethics and sign-off

Present all six components: season brief, narrative framing, economy/reward tables,
analytics/success metrics, written content inventory and communication calendar.
Summarize content scope, economy fairness/non-predatory design, analytics readiness
(actual versus specified), ethics and open production decisions.

Check Phase 3 against `design/live-ops/ethics-policy.md`:
- Missing: prominently record `ETHICS REVIEW SKIPPED: design/live-ops/ethics-policy.md
  not found. Economy design was not reviewed against an ethics policy. Recommend
  creating one before production begins.` Preserve this flag in the final season
  design and recommend creating that policy. Absence alone does not block COMPLETE.
- Violation: name `ETHICS FLAG: [element] violates [policy rule]`. Block approval and
  final documents. Offer revise economy / explicit override with documented rationale /
  cancel. Revision returns to economy designer then rechecks Phase 7; refresh any
  copy or communications invalidated by the change. Override must be an actual
  authorized owner decision naming the rule, element and rationale; record it as an
  exception, never as compliance. A user override cannot authorize prohibited acts.
  Cancel or unresolved violation ends BLOCKED with drafts preserved.

Obtain actual final plan approval before production handoff; guided/autonomous do
not fabricate it. Coordinator compiles the three final documents from real drafts,
using the reference paths and content contract. Reuse explicit scoped write authority;
in collaborative mode present the named final file set for approval before saving.
Respect declined/read-only scope; drafts shown alone are not a saved production plan.

**COMPLETE** requires approved plan, required artifacts delivered and no unresolved
ethics violation. Report theme/scope, economy highlights, success metrics, content
list, communications, remaining production decisions and any documented policy
exception or missing-policy review. **BLOCKED** keeps partial results and names what
prevents delivery, including a required missing owner artifact.

## Recovery and next work

Resolve/read `studio/docs/error-recovery-protocol.md` through
`node .game-studio/run.cjs resource path studio/docs/error-recovery-protocol.md --json`.
Check named artifacts first; resume the unmet write contract once, then surface the
failure. Stop only dependent work, preserve parallel results, offer bounded retry,
skip-with-visible-gap or stop. A skipped required output stays BLOCKED; never fill
it by impersonating the absent specialist.

After COMPLETE, review the season design with installed game-studio-design-review;
schedule production through game-studio-sprint-plan when available at non-minimal
workflow, or add work to the minimal brief's build order within authorized scope.
Use game-studio-team-release when content is actually ready to deploy. A missing
follow-up Skill is an explicit handoff, not a claimed invocation. On ethics BLOCKED,
revise against the policy and rerun this pipeline before those production steps.
