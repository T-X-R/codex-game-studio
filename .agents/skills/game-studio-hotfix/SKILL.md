---
name: game-studio-hotfix
description: Execute an explicitly requested emergency S1/S2 game fix with released-base isolation, minimal implementation, independent approvals, QA re-entry, authorized patch deployment and verified backport. Use for urgent hotfixes, not ordinary lower-severity bug work.
---

# Execute an emergency hotfix

This workflow retains explicit-only invocation through agents/openai.yaml. Do not
auto-start it merely because a report mentions a severe bug. Read effective settings
via `node .game-studio/run.cjs config get --json` and resolve/read
studio/docs/bug-lifecycle.md through `resource path` for shared severity/identity/
status rules. No formal director gate IDs or review-mode reductions apply here.

## Phase 1 — Assess and confirm severity

Read the supplied bug ID/description, or the clearly identified existing hotfix
record when resuming. Find numeric bug IDs using the shared lookup, not exact
padding. If no issue/context exists, ask before creating work. Rate actual impact:
S1 crash/data loss/complete feature failure; S2 major broken feature but playable;
S3 or lower has a workaround/cosmetic impact. Security issues use their player
impact here, not an automatic imported security-audit label.

Present assessment/rationale and obtain the real decision: S1 / S2 / S3-or-lower
normal fix route. Reuse a settled same-issue decision; no automatic severity escalation
under pressure. S3-or-lower selection stops **REDIRECTED** before records, branches,
code or agents. Preserve conflicting impact evidence rather than silently relabel it.

## Phase 2 — Record and rollback plan

Read [record and delivery contract](references/record.md). Draft
production/hotfixes/hotfix-[date]-[safe-short-name].md with problem/impact, actual
severity/reporter, IN PROGRESS, investigation/fix/testing, three approval records
and rollback plan. Unknown cause stays unknown until investigated. Save within
already-authorized guided scope or resolve concrete save scope first; respect
collaborative review and read-only/declined writes. Write the initial record before
branch creation; never invent approvals or a rollback that was tested nowhere.

## Phase 3 — Isolate from the affected release

Check actual Git/workspace/branch and caller branch policy without discarding edits.
Identify the release the bug affects using deployed-build evidence and available
tags/release branches. Newest tag is only a candidate, not proof of what is live.
Base the fix on that release's tag or existing stabilization release/* branch,
never main HEAD just because it is convenient and may contain unreleased work.

Present the proposed hotfix branch (source convention hotfix/[slug], adjusted to
the caller's required prefix) and verified base. Obtain/use explicit authorization:
create from this base / specify another base / user creates it. Validate another
base against the affected release and flag mismatches; don't treat user-entered ref
text as executable shell. Preserve existing work and never recreate an occupied
branch. If Git is absent, state "Not a git repository — create the branch manually"
and skip Git creation; record actual source baseline and explain that Git merges/
tags/backport cannot be claimed. If manual isolation is chosen, verify the actual
workspace/base before modifying dependent code. Skipping branch creation does not
permit overwriting unrelated or unreleased production work.

## Phase 4 — Investigate and propose

Find the root cause in actual code/reproduction evidence. Propose the minimum change
with affected files, behavior and deliberately excluded work. No cleanup, refactor
or added features. Get the concrete fix scope/decision approved before dependent
implementation, reusing an already explicit approval of that exact fix in guided
mode. A request to inspect or an unresolved architecture choice is not permission
to change it. If complexity exceeds about four hours, escalate to the actual
technical-director with scope/risk/options instead of silently extending the hotfix.

## Phase 4b — Implement and test

Implement the approved minimum fix. Run relevant targeted tests using the project's
effective commands.test and actual engine test root/runner contract, narrowed only
where supported; preserve required arguments and workdir. Do not invent a runner
line or drop flags from the configured command. Check adjacent-system regressions.
No command, missing covering tests or unavailable/incomplete execution records
`Tests: NOT RUN — [reason]` or the actual failed/incomplete result, never a pass.
Update the hotfix record with actual root cause, changes, commands, results and
remaining observations. The subsequent QA re-entry still applies.

## Phase 5 — Three independent blocking approvals

Dispatch actual game-studio-lead-programmer, game-studio-qa-tester and
game-studio-producer independently before awaiting returns, subject to disclosed
host concurrency limits. This explicit workflow requires all three regardless of
team size or review mode: correctness/side effects, targeted regression execution,
and deployment timing/communication plan respectively. Give common candidate
identity, scoped inputs and distinct return artifacts; do not have three writers
append the hotfix record. The coordinator integrates their actual evidence.

All three must return **APPROVE**. CONCERNS or REJECT stops before Phase 5b/6;
surface and resolve it, then obtain current approvals. Missing/unavailable role,
missing evidence or a generic replacement is not approval. Do not manufacture an
independent review by repeating your own reasoning. Publication/merge authority
still belongs to the user, not a producer-agent verdict.

## Phase 5b — QA re-entry

Dispatch actual game-studio-qa-lead with description/system, Phase 5 regression
results and actual callers/adjacent systems touching changed files. It chooses:
- Full smoke check sufficient: execute installed game-studio-smoke-check against
  this hotfix build; PASS/PASS WITH WARNINGS permits next phase, retaining warnings.
  A quick check is not the full smoke gate.
- Targeted QA required: execute installed game-studio-team-qa for the affected
  feature/system; APPROVED/APPROVED WITH CONDITIONS permits next phase, with conditions.
- Full QA required: execute that workflow for the sprint/full relevant scope; S1
  core-system changes may require this despite the emergency time pressure.

Read team-QA's assessment, conditions and tested build identity. Its process
COMPLETE only means the cycle finished; it is not QA approval.

A smoke FAIL or team-QA NOT APPROVED/BLOCKED sends the issue back to Phase 4:
review and approve the revised concrete fix, implement it, rerun all three Phase 5
sign-offs including regression, then re-enter QA. Do not reuse approvals of the old
revision. An advisory smoke failure at minimal policy remains a failed hotfix gate.

NOT ASSESSED is unmet, never pass. Obtain the named missing evidence, or take the
specific decision to producer to deploy unverified. Record who decided, why and the
actual unassessed result in Testing; this source emergency exception does not waive
the three APPROVE sign-offs or the user's later merge/deploy authorization, and it
does not apply to an observed FAIL. A missing workflow/role is disclosed, not a
simulated invocation. Do not skip QA merely because time is short.

## Phase 6 — Merge, tag and deploy only within the actual decision

Present exact targets, fixed revision, next unused patch tag, rollout/rollback and
QA state. Obtain/use explicit same-action authorization in every automation mode:
A merge and deploy / B merge to main only, hold release / C stop. If QA is unassessed,
say so with producer's recorded decision; do not falsely announce "validated".
A GO/sign-off alone or branch-creation approval is not merge/deploy authorization.

- A: integrate the fix to main and to this release's existing release/* branch if
  it has one. Tag the fixed release build (release branch head if applicable,
  otherwise fixed hotfix head), not newer main HEAD; deploy that exact immutable
  tag. Choose next unused patch version, never move/reuse a released tag. Execute
  actual configured deployment within authorized target/access scope; missing
  capability is a blocker, not a fabricated deployment command/result.
- B: main receives the fix only; no release-branch merge, tag or deployment. Report
  "Hotfix Merged to main — release held" without a Tag line.
- C: no merge/tag/deploy or original bug-file update; record stays IN PROGRESS.

Verify the fix's actual presence on every authorized merged target (main and
release branch when A applies), using content/commit evidence and relevant checks.
A successful merge message alone is not backport verification. State NOT VERIFIED
when it was not checked. Main-only B must not imply the release branch was updated.
Follow the caller's Git integration policy; do not overwrite unrelated changes or
force-push to achieve this model. A failure stops subsequent dependent actions and
leaves its real partial status visible.

After actual A/B integration, update an existing original bug file only within its
authorized update scope: append the Fix Record and set header
`Fixed — Pending Verification`. Guided permission covers this agreed update without
a second file prompt; otherwise present the concrete update first. No bug record
means record that fact, not invent a verified/closed bug or a fabricated ID.
Use the matching delivery summary in the reference; deployed means actual deployment,
not merely a tag or plan. A failed deployment is explicitly failed/partial.

## Phase 7 — Deployed-build verification and incident follow-up

After A deployment, execute installed game-studio-bug-report verify for the actual
bug/build. VERIFIED FIXED can proceed to explicitly authorized close; STILL PRESENT
reopens Open immediately, assesses rollback and escalates without pretending the
hotfix succeeded. CANNOT VERIFY leaves it unclosed until required named-build play/
evidence arrives. No bug ID means use the recorded issue/reproduction and state
that formal bug-record verification/closure is unavailable; do not invent an ID.
B/C do not run a deployed-build verification against a release that did not change.

Arrange the post-incident review within 48 hours with actual owners/timing within
communication/scheduling authorization; an intended review is not a scheduled meeting.
Resolve/read studio/docs/templates/incident-response.md for its record. A sprint/
milestone retrospective has no invented incident mode; raise lessons at the next
actual retrospective. Offer next full smoke evidence, installed patch-notes drafting
or stop, without treating those choices as automatic publication.
Return implementation/approval/QA/merge/tag/deploy/backport/bug-status evidence and
remaining work. Preserve BLOCKED/held/failed/unverified outcomes and partial records;
never call the whole hotfix complete solely because its code was written.
