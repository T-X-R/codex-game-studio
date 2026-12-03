# Producer feasibility and QA-plan checks

Run after the new/revised draft is shown and before persistence. Status-only
mode skips these planning checks and stays read-only.

## PR-SPRINT

Use the already resolved review mode:

- solo: “PR-SPRINT skipped — Solo mode.”
- lean: “PR-SPRINT skipped — Lean mode.”
- full: dispatch actual native `game-studio-producer` with gate PR-SPRINT.

Resolve the gate resource and give the **returned path** to the role to read in
its own context; the coordinator supplies the facts and aggregates the result:

```sh
node .game-studio/run.cjs resource path studio/docs/director-gates/pr-sprint.md --json
```

Use inherited model/reasoning/permissions and read-only ownership. Give the
complete proposed story titles, paths, estimates/unknowns, dependencies and order;
actual available team hours/days and conversion assumptions; carryover/backlog
debt; milestone goal/constraints/deadline; dates; and every missing goal prerequisite.
Ask for REALISTIC / CONCERNS / UNREALISTIC / NOT ASSESSED with reasons and specific
stories to defer. Do not impersonate an unavailable role or spawn a generic
substitute. Missing role/failed or empty return is NOT ASSESSED, never a passed
gate. Preserve partial findings and identify the actual retry scope.

Present the actual assessment and handle its own vocabulary:

- **REALISTIC**: continue to QA check; it authorizes no writes or implementation.
- **CONCERNS**: obtain the owner's unresolved choice: proceed accepting the named
  risks; adjust scope by deferring appropriate Should Have work; or extend dates
  and capacity. Reuse a prior explicit decision covering these exact concerns.
  Re-present any revision before proceeding; do not silently accept risk in guided
  or autonomous mode.
- **UNREALISTIC**: revise the selection with the named deferrals into Should Have
  or Nice to Have, keeping those real stories visible rather than deleting them.
  Do not write the original proposal. Re-present the revised plan and continue
  to QA check. Record the original assessment and how the draft changed; do not
  claim the revised plan was rated REALISTIC unless a real rereview said so.
  Any consequential choice not already settled returns to the owner.
- **NOT ASSESSED**: name the missing estimates/capacity/evidence; supply it and
  rerun when available. Otherwise only an explicit choice to proceed unassessed
  allows continuing. Put `PR-SPRINT: NOT ASSESSED — <reason>` in the plan header
  and repeat it in the final write preview. Do not show the CONCERNS risk options
  as though an assessment occurred; unknown is not REALISTIC.

Mid-sprint scope changes get the same full-mode feasibility review. Lean/solo
skip only this gate; no setting or flag skips the QA-plan check.

## QA-plan association in every mode

Enumerate `production/qa/qa-plan-*.md` and identify an actual file whose name or
content references this sprint number. Read enough to confirm identity; do not
associate another sprint's plan. If found, record `QA Plan: <actual path>`.
Existence/association is not test execution, complete test requirements or QA
sign-off. Name unreadable/placeholder content rather than presenting it as approval.

If none exists, state that test requirements are undefined and QA sign-off at
Production → Polish will be blocked without a plan. Obtain the still-unresolved
QA disposition:

- **Create QA plan before implementation (recommended)**: record
  “QA plan: run game-studio-qa-plan for this sprint before implementation begins.”
- **Defer for now**: record the explicit owner choice and this warning:
  “No QA Plan: run game-studio-qa-plan before the last story is implemented.
  Production → Polish requires QA sign-off, which requires a QA plan.”

These are alternatives about QA timing, not proof QA is done and not permission
to write the sprint files. Keep the source's deferred-warning boundary without
pretending the recommended before-implementation plan exists. Never make the
choice for the owner. If the destination Skill is unavailable, name that missing
capability and retain the same prerequisite/choice; do not waive QA or fabricate
its output. A chosen future handoff is not a command already executed.

After this decision, finalize the pair with its actual gate/QA state, then follow
save-and-handoff. In collaborative mode the QA choice and paired write approval
are separate questions. In guided mode reuse concrete prior write authority;
when none exists, ask for the named pair after the QA decision. A casual “yes” to
QA alone cannot stand in for file-write authority.
