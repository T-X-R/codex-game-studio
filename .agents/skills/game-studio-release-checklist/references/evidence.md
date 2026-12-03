# Scope and release evidence

## Scope and quality policy

- project.stage: identify items belonging to phases not reached and mark them out
  of scope with a reason rather than issuing an irrelevant giant checklist.
- modes.rigor: remove process-weight-only demands that the selected rigor opts out
  of; do not use rigor to waive an applicable hard defect or fake evidence.
- modes.workflow: apply the actual release gate's reductions. Full requires QA
  sign-off and no open S1/S2/S3. Standard recommends QA sign-off and treats S2/S3
  as risks; minimal also blocks S1 only for the bug threshold. Full forbids a
  'documented exception' for an open S2/S3. Keep independent applicable certification
  obligations distinct from workflow process requirements.
- If platform/stage cannot be determined, name the items that cannot be scoped as
  NOT ASSESSED — platform/stage unknown; do not silently include all platforms.
- Read the actual gate for additional tier/override requirements; this checklist's
  document/visual inventory is not a claim that the formal gate has passed.

Read `node .game-studio/run.cjs bug stats --json` for production/qa/bugs/
observations. Use the returned original statuses, per-record Severity and Status,
unrated fields and missingPaths; inspect relevant record content when needed.
The helper reports observations, not a release verdict. Closed and Verified Fixed are closed; other statuses remain open. Unknown
severity/status is an explicit unresolved record, not a clean count. Name every
blocking bug in the rationale. At standard/minimal, list open S2/S3 as risks rather
than emitting a failing S2/S3-required row. An open S4 does not fail these severity
thresholds. No bug files means 'NOT ASSESSED — no bug records'; do not write zero
or tick the zero-S1 check merely because the directory is absent. Unreadable files
are an access/error gap, not an empty directory.

## Resolve and scan actual source

Read `node .game-studio/run.cjs config get engine_row --json`. The actual layout is
`data.settings.engine_row.value`, with code_root, test_root and
excluded_code_directories. The CLI owns override/pin/detection semantics; do not
reimplement a permissive src fallback. Use code_root.value only when its state is
available. Invalid explicit overrides stay invalid; unresolved/ambiguous roots
stay unresolved. Report the supplied reason. A known root that is absent/empty
is 'NOT ASSESSED — no source files found to scan'; an invalid root is NOT ASSESSED
with its reason, not another directory silently substituted.

Read `node .game-studio/run.cjs check --kind markers --json` for the resolved
source scope, file/line denominators and TODO/FIXME/HACK observations. Its default
flat-root scan excludes the runtime's framework/dependency directories; use scoped
exclusions for other generated/vendor code where needed. Inspect the literal
text matches (comments and strings also count); they are not semantic defects.
Do not count assets, documentation or binary data as scanned code. Report:
'scanned [N] source files: [M] TODO, [M] FIXME, [M] HACK'. Give locations/severity,
show top five TODOs if many and all relevant FIXME/HACK findings. State any partial
scan/access limits. A denominator of zero is not a clean check. A source marker is
a finding to classify, not automatically proof of a release-blocking bug.

## Read execution evidence

Inspect available test output/CI logs and their revision, platform and scope; do
not run tests merely to manufacture a result for this report. With none, retain
'Test results: NOT ASSESSED — no test output or CI logs found'. Stale or unrelated
logs cannot prove the candidate passed; distinguish that gap from an actual failure.
Zero/all-skipped tests are not successful coverage.

For builds, assets, performance, soak/play and store/device checks, use actual
reports/artifacts or explicitly attributed human observations. If the observation
is absent, mark NOT ASSESSED. A screenshot cannot prove every controller/device
path, and a source build cannot prove a downloaded store build. Required sign-offs
are actual approvals or pending records; do not create them by naming a role.
