---
name: game-studio-day-one-patch
description: Execute an explicitly requested fix-only launch patch after the gold master, with scope selection, a written rollback plan, actual minimal fixes, independent QA and a complete patch record. Use for known bugs or certification feedback after release gating.
---

# Prepare and implement a day-one patch

This workflow preserves explicit-only invocation through agents/openai.yaml. It
handles post-gold-master known bugs, minor cert feedback or must-fix prelaunch
playtest findings. It is a bounded fix cycle, not permission for features, refactors,
production deployment or an emergency hotfix's broader authority. Accept scope
`known-bugs`, `cert-feedback` or `all`; absent scope includes both applicable sources.
Unknown arguments require correction before implementation.

Read effective settings with `node .game-studio/run.cjs config get --json`, including
stage, automation, workflow, commands.test and engine. Resolve/read
`studio/docs/bug-lifecycle.md` with
`node .game-studio/run.cjs resource path studio/docs/bug-lifecycle.md --json` for actual
bug identity, severity and statuses. Read [record and sign-off contract](references/record.md)
when drafting rollback/patch records. Keep real issue IDs, build identity and evidence
through every phase; documentation or a passed earlier build is not a passed patch.

Guided mode reuses explicit same-scope decisions and writes; collaborative presents
scope and named output/file-set choices. Always-ask or consequential scope/risk
choices remain real decisions. No additional per-file loop after the exact proposed
fix set is authorized. This pipeline has no director gates or review-mode reductions.

## Phase 1 — Verify release context and the premise

Read actual project stage (effective project.stage, legacy production/stage.txt only
where the resolver permits fallback), latest applicable release-gate record in
`production/gate-checks/`, bug records under `production/qa/bugs/` with Open or
Fixed — Pending Verification status, latest shipped sprint evidence when present,
cert feedback and latest `production/security/security-audit-*.md` open items.
At minimal workflow/no sprint, use actual release/brief/history context; do not create
or require a sprint. Interpret security impact and cert evidence explicitly, not
as automatically fixed or an inferred severity. Known-bugs/cert-feedback scope
filters proposed changes, not visibility of other launch risks.

Only Release or Polish is eligible; otherwise state current stage and stop before
scoping/agents/writes. Verify actual gold-master tag/commit and target patch version
from release context or ask. Never fabricate a tag or increment a released tag in place.

- No release-gate record: `Release gate: NOT ASSESSED — no gate-check record found`.
  Explain that reduced QA lacks its premise; offer installed game-studio-gate-check
  first or an explicitly selected full QA pass. Wait for the decision before scope,
  rollback or fixes. The full-QA alternative is real game-studio-team-qa on the
  relevant release baseline, with actual QA approval/conditions retained; it also
  commits this run to the broader required QA, not a silent reduced pass. Missing
  capability or unassessed/rejected baseline cannot clear entry.
- Latest applicable release gate FAIL, CONCERNS or NOT ASSESSED: name the record
  and stop. Do not fall back to an older PASS or call this late release gating a
  day-one patch. Gate-check itself is a separate chosen workflow, not an automatic
  director spawn here.
- A PASS must actually cover the identified gold master. Wrong-build or untraceable
  evidence is NOT ASSESSED, not validated by project.stage alone. Report its gap and
  obtain appropriate gate/full-QA evidence before continuing.

## Phase 2 — Scope safe fixes

For each candidate show ID, severity, priority, description, estimate, affected files
and inclusion/deferral reason. Use these rules together, not one permissive row alone:
- Safe S1/S2 and P1/P2 launch fixes are candidates; cert-required minor fixes are
  candidates. Neither severity nor certification overrides an unsafe implementation.
- No new features, cleanup/refactoring, architecture change or new code paths.
  Defer such changes to 1.1 even for S1. Keep the minimum viable corrective change.
- Retain the source table's strict under-four-hour per-fix budget; four or more
  estimated hours is deferred. An unknown estimate needs investigation/owner sizing,
  not a fabricated safe estimate.
- Data/config-only can be included when its actual effect is safe and testable.
  S3/S4 are included only for trivial config fixes; other S3/S4 are deferred. This
  specific exception qualifies the source's general P1/P2-only summary.
- Already Fixed — Pending Verification items require verification first; do not
  reimplement a fix that already exists or mark it verified from its header.

Present included and deferred tables. Obtain/reuse the concrete choice Approve scope /
Adjust items / No day-one patch needed. The last choice reports no patch needed,
hands off to game-studio-launch-checklist and stops without agents or writes.
Sum actual estimates; if over one day of the project's available capacity, show
hours/capacity and obtain proceed/reduce decision. If capacity is unknown, ask for it
rather than silently asserting eight hours. Adjustments must still meet safety rules.

## Phase 3 — Write rollback plan before any fix

Dispatch actual game-studio-release-manager with the verified base/platforms and
approved scope. Require rollback to gold master per platform, constraints (including
platforms that cannot roll back certified builds), actual trigger owner and player
communication. Name unresolved platform capability rather than inventing commands
or promising a rollback impossible on that platform. Select/document the viable
fallback with the owner before relying on it.

Present and save `production/releases/rollback-plan-[version].md` within authorized
scope, reusing guided authorization or the collaborative named write decision. Verify
it exists and contains the required procedure/owners. No Phase 4 until written;
a draft in conversation does not satisfy rollback-first. Missing required role or
unresolved rollback dependency blocks with partial results retained.

## Phase 4 — Actually implement the approved fixes

Work from the verified gold-master baseline/candidate; inspect current workspace and
uncommitted changes before edits. Preserve other work. If the current checkout
contains unreleased changes or cannot be tied to the base, resolve isolation with
the caller before edits; do not silently reset, switch or patch a different release.

For code bugs:
1. Actual game-studio-lead-programmer reads the reproduction/root-cause evidence
   and Technical Context, returns the minimum fix, affected files, owner and test
   scope **without writing code**. Investigate an unknown cause before guessing.
2. Present one concrete BUG-ID → file-set/fix summary for the set. Obtain/use the
   same-action implementation authorization; no code edits before it. A broad request
   to investigate is not approval of an unresolved fix.
3. Lead programmer coordinates the matching actual implementation owner: gameplay,
   UI, AI, network, engine or tools programmer according to the affected domain.
   These are game-studio-prefixed native roles. Give the approved plan and exact
   files, minimum-change constraint, shared-work preservation and no commit/deploy
   authority. The owner implements the fix and meaningful targeted tests; lead
   reviews actual changes. Missing implementing capability is BLOCKED, not a plan
   labeled fixed. Lead's review-only native role is not instructed to write features.
4. Run actual effective commands.test with its real working directory/arguments,
   narrowed only where the configured runner supports selection. Use actual engine
   roots from `node .game-studio/run.cjs config get engine_row --json`; do not replace
   the configured command with a remembered runner or invent tests from filenames.
   When unset, record `Tests: NOT RUN — commands.test unset` for the bug. Missing
   execution/zero tests is NOT ASSESSED; actual assertions/errors remain FAIL.
5. Actual game-studio-qa-tester independently tries the original reproduction on
   the fixed candidate and records commands/steps, build, results and limits. No
   access/manual observation means unverified, not a passed bug.

For config/data-only items, coordinator may apply the approved exact file/key old→new
change directly, without a programmer. Show that concrete edit before authorization;
reuse an already settled edit decision. Confirm value/diff and run the relevant real
smoke check; data-only is not automatically regression-free. Preserve unrelated keys.

Keep one writer per file, collect actual results before dependent work, and preserve
failed attempts. Do not change original bug status to closed merely because code
was edited. Use shared lifecycle workflow for authorized status transitions.

## Phase 5 — Patch QA gate

Dispatch actual game-studio-qa-lead with candidate identity, all changed files,
fixed bug IDs and independent verification states, and affected-system smoke scope.
Ask it to choose targeted smoke versus broader regression based on actual impact;
do not preselect its answer. If Phase 1 chose full QA, retain that requirement.

- Targeted smoke: execute installed game-studio-smoke-check in its full default
  mode; it takes no system argument. Supply affected context without inventing a
  system positional parameter or substituting the reduced quick mode.
- Broader regression: run affected-system suites through actual commands.test and
  resolved engine test roots (Godot/Web tests/unit and tests/integration, Unity
  Assets/Tests, Unreal module Private/Tests are conventions, not authority to ignore
  project discovery). Unset command means broader regression NOT ASSESSED.
- Full-QA alternative: execute actual game-studio-team-qa for the agreed release
  scope. Its process COMPLETE is not QA approval; retain its QA verdict, build and
  conditions and obtain the lead's patch QA verdict from that evidence.

Only actual **PASS** or **PASS WITH WARNINGS** on the final included candidate clears
this patch gate. A minimal-policy automation waiver alone is not PASS; actual smoke
observations still apply. **FAIL**: remove/defer the failing fix to 1.1 within concrete
owner-approved scope, preserve others, verify removal and rerun the required QA on
that resulting candidate. Do not merely relabel a table while the bad change remains.
**NOT ASSESSED**: obtain the named missing evidence or defer the affected fix. It is
never PASS WITH WARNINGS, and this workflow has no unverified-deployment exception.
If nothing remains, report no releasable patch rather than a passed empty candidate.

An unfinished run may save an honest partial record with FAIL/NOT ASSESSED, but may
not proceed as if approved. Any change after assessment invalidates stale sign-offs
for affected scope; collect current evidence before calling the final patch ready.

## Phase 6 — Patch record and required player notes

Compile the full reference record at
`production/releases/day-one-patch-[version].md`, retaining fixed/deferred tables,
actual base/patch identities, QA scope/verdict/reviewer/date/warnings/unassessed work,
rollback link/triggers/owner, four deployment approval rows and drafted player notes.
Unknown patch tag remains not yet tagged; do not manufacture a commit or a signature.
Save with the named authorization, preserving prior records. Each approval row
needs that actual owner's decision; future approvals stay unchecked.

Execute installed game-studio-patch-notes for this verified version to produce the
required player-facing notes, using real changes and community-manager review as
needed. No auto-publication. Source's optional-looking next-step menu does not waive
its explicit required patch-notes output. If user stops before notes, report that
remaining deliverable rather than full completion.

## Phase 7 — Delivery and post-launch follow-up

Report actual scope/changes/tests, rollback and patch record paths, required notes,
QA verdict and approvals still required before deployment. This workflow itself has
no merge/tag/deploy phase: **COMPLETE — patch preparation** means fixes, evidence,
records and notes are delivered, not that the patch is live or release-approved.
Blocked implementation/evidence/output stays **BLOCKED** with the partial record.
Route deployment/submission through the authorized release workflow and actual
owner decisions; an agent approval is not user publication authority.

After actual deployment, game-studio-bug-report verify runs for each fixed bug
against that deployed build; only verified fixes may proceed to authorized close.
Still-present defects reopen/remain open, unverified ones remain unclosed. Run
bug-triage for every deferred issue: schedule 1.1 work into the sprint if one exists,
otherwise into the minimal brief's build order; no fabricated sprint.

Surface every still-open S1 and add its actual risk and rollback trigger implications
to the rollback plan within approved scope. Scope deferral is not automatic risk
acceptance: record the explicit accepted risk/owner if given; otherwise mark acceptance
pending. Other safe fixes can proceed, but release approval must see that open risk.

Arrange the source's 48–72-hour post-launch milestone review with actual owner/time
when authorized, using game-studio-retrospective for the actual launch milestone if
installed. No invented scheduler success, missing milestone or incident mode. Offer
remaining patch-notes work, post-deploy bug-report or stop. Check follow-up availability;
a missing future workflow is an explicit dependency, not a fabricated execution.

For unavailable roles/errors, resolve/read shared recovery through
`node .game-studio/run.cjs resource path studio/docs/error-recovery-protocol.md --json`;
verify outputs, stop dependent work, retain partial artifacts, and offer bounded
retry/skip-with-gap/stop. Skipping required work cannot clear this patch's QA gate.
