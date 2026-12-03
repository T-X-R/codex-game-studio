# Hotfix record, reviews and delivery

## Initial record

Write the initial record before branch creation within actual save authorization.
Retain each source section; unknown facts stay pending, not invented. The rollback
plan must be concrete before deployment, including actual prior release/ref and
relevant data compatibility/rollback limits. Do not claim it was tested without evidence.

## Hotfix: [Short Description]

Date: [Actual date]  
Severity: [Confirmed S1/S2 with rationale]  
Reporter: [Supplied reporter name or unknown, not session account details]  
Status: IN PROGRESS

### Problem

[Broken behavior, reproduction, affected build and player impact]

### Root Cause

[Actual investigation evidence; pending until investigated]

### Fix

[Approved minimal changes, actual files/commits, baseline and revision]

### Testing

[Configured commands, actual targeted/adjacent-system results, original failures,
unavailable coverage and actual QA re-entry verdict. For an explicit unverified-
deployment decision, retain who decided, why and NOT ASSESSED rather than PASS.]

### Approvals

- [ ] Fix reviewed by lead-programmer — [Actual APPROVE/evidence or pending]
- [ ] Regression test passed (qa-tester) — [Actual APPROVE/evidence or pending]
- [ ] Release approved (producer) — [Actual APPROVE/timing-plan evidence or pending]

### Rollback Plan

[Actual prior safe release, rollback action/owner, triggers, data compatibility
limits and tested/not-tested evidence. A rollback plan is not rollback authorization.]

## Review ownership

Use actual native roles, preserving one independent return per reviewer and revision.
Each writes a distinct authorized artifact under production/hotfixes/ (for example
hotfix-[date]-[slug]-lead-review.md, -qa-regression.md, -producer-approval.md and
-qa-reentry.md); the coordinator alone updates the main hotfix record from them.
Tell every child it shares the project, must preserve others' edits and may not
modify game code, the shared record, refs or deploy beyond its assignment.

Lead programmer reviews correctness/side effects; QA tester executes authorized
regression checks and reports actual results; producer evaluates timing/communication.
QA lead chooses/assesses re-entry scope after those three approve. Give all actual
candidate/build identifiers; old-revision approvals are not new-revision evidence.
Return artifact path, at most five findings/decision bullets and explicit blockers.
Verify each file and content. Missing output resumes the actual child with the unmet
contract; persistently unavailable/failed required review blocks the workflow. No
silent substitution or invented APPROVE. If already installed, the shared
studio/docs/error-recovery-protocol.md supplies the detailed bounded recovery.

## Original bug Fix Record

After authorized actual A/B integration, append to the numeric-matched original
bug file and update its header to Fixed — Pending Verification:

## Fix Record

**Fixed in**: [Actual hotfix branch/ref] — [Actual commit or supported description]  
**Fixed date**: [Actual date]  
**Status**: Fixed — Pending Verification

Preserve prior bug evidence. This is not Verified Fixed or Closed. Source fixed
branch spelling is recorded as actually used, including caller-required prefixes.
C stop performs no bug-file update; a failed integration is not a completed fix record.

## Delivery summary

Use `Hotfix Deployed: [short-name]` only for actual A deployment; use
`Hotfix Merged to main — release held: [short-name]` for B, no Tag line. C reports
stopped/IN PROGRESS, with no claimed merge/tag/deploy. Partial failures retain their
actual successful and failed steps without reusing the deployed title.

Include:
- Severity, one-line root cause and implemented fix.
- QA gate: actual full smoke PASS/PASS WITH WARNINGS or team-QA approval/conditions;
  or NOT ASSESSED with missing evidence and named producer emergency decision.
- All three actual approvals and their revision, not automatic checkmarks.
- Backport: verified fix on main and, for A when it exists, the release branch;
  otherwise NOT VERIFIED with the exact missing check. B leaves release branch held.
- Rollback plan from the record, actual targets, deployed tag/commit/environment
  when applicable, and unresolved actions/risks.
- Next bug-report verify on the deployed build, followed by authorized close only
  after successful verification; incident review within 48 hours.

A release tag or merge alone is not deployment evidence. Never deploy main HEAD
instead of the fixed release tag, reuse an immutable tag, or claim a meeting/message
was sent because a review plan exists. Actual external actions require their scoped
permission, independently of role approval and document preparation.
