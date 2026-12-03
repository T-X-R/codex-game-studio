---
name: game-studio-release-checklist
description: Assess a game's pre-release checklist with stage, workflow, device and certification scope, evidence gaps and READY/NOT ASSESSED/NOT READY. Use for release preparation, not automatic phase advancement or publishing.
---

# Assess a scoped release checklist

Work from the game root. Read
`node .game-studio/run.cjs config get --json`
and inspect modes.rigor, modes.workflow, project.stage, platform.cert_tier and
modes.automation
and use effective values, provenance and warnings. Read project AGENTS/context,
version/targets and the current production/milestones/ plan. Ask for an unresolved
version or scope before a dependent output path; do not invent settings after a
read failure. Device input is pc, console, mobile or all (default all), constrained
by the actual requested/project scope. Device and certification are separate axes.

This Skill collects readiness evidence and authors the checklist. It invokes no
director gates or subagents, even in full review mode. Listed sign-offs are records,
not permission to spawn reviewers. Do not fix code/assets, rerun an unrequested
release pipeline, change configuration/stage, tag, upload or launch here. Reuse
confirmed goals and guided document-write scope; respect read-only requests and
explicit collaborative review cadence.

## 1. Scope before collecting evidence

Read [scope and evidence](references/evidence.md) for stage/workflow reductions,
bug records and code-root/count handling. Use the actual release-gate policy from
`node .game-studio/run.cjs resource path studio/docs/phase-gates/gate-release.md --json`
when resolving required versus recommended quality items; reading it is not running
that gate. Unknown policy is NOT ASSESSED rather than a guessed permissive value.

Certification branches only on platform.cert_tier = none, itch, steam or console.
Unset remains a missing decision: ask which certification/store scope applies;
without an answer report 'Certification: NOT ASSESSED — cert tier unknown'. Do not
emit every track or treat unknown as none. None explicitly omits the certification
section and explains why. The device argument never selects the certification tier.

## 2. Build the checklist from observations

Use the complete [checklist sections](references/checklist.md), loading only the
applicable device/certification blocks. Preserve required item distinctions while
omitting inapplicable stages/process weight with reasons. An early-stage/internal
checklist is not approval for a public release. State applicability, requirement
level, status and evidence/reason for each retained item. Never tick a box from
file existence alone or turn missing records into zero failures.

Report source-file denominator and TODO/FIXME/HACK locations; actual bug severity/
status counts; available build/test/performance results; content, store and launch
observations. Keep known failures and unknowns visible together. Supplied human
answers may fill observations only as attributed answers, not invented execution.

## 3. Decide, present and save

End with `### Go / No-Go: [verdict]` using first-match precedence:
1. **NOT READY** if a blocking item fails.
2. Otherwise **NOT ASSESSED** if any applicable item/section is unassessed; name each.
3. Otherwise **READY** for the assessed scope.

The rationale lists specific blockers and expected resolution time when grounded,
remaining unknowns and nonblocking risks. Unknown effort stays unknown. Give the
total item count and known blockers; do not count every TODO/FIXME/HACK automatically
as a release-blocking defect without classification and the governing policy.
Preserve S1/S2/S3 blocking rules and do not offer exceptions prohibited at full tier.

Default output is production/releases/release-checklist-[version].md. Present the
checklist and save if this artifact write is already authorized; otherwise ask
about that concrete path. Collaborative mode keeps its chosen draft review. A
read-only or declined save writes nothing. Preserve existing unrelated content,
verify the saved result, and report actual saved/not-saved status. A favorable
checklist does not grant release authorization or change project.stage.

## 4. Hand off the next work

Recommend drafting missing changelog/patch notes, then the actual game-studio-gate-check
release transition; after a suitable gate outcome, launch-checklist/team-release
coordinate the authorized launch. Confirm the named Skill is installed before
showing an invocation, or describe the missing capability. Do not run these steps
or send an announcement here. Missing bug records can be created through the
available bug-report workflow; the absence itself is never a clean bug list.
