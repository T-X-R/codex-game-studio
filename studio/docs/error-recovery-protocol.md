# Agent workflow error recovery

For actual delegated workflows, surface a blocked agent immediately and preserve
a partial report. Apply the invoking workflow's dependencies, allowed overrides
and write scope; recovery does not authorize new side effects or impersonation.

## Trigger 0 — observe the named artifact

Before treating a phase as complete, verify each return-contract path exists and
inspect the expected content/evidence. A named file absent from disk is a failed
phase however fluent the response. An existing file alone proves neither freshness,
execution nor success; match it to the assigned input/revision and actual outcome.

If missing:
1. Do not advance dependent phases or summarize the phase as done.
2. Resume the same agent when available, explicitly naming the unmet write/return
   contract and accepting an honest inability-to-write answer. Preserve its work
   and context rather than restarting the investigation unnecessarily.
3. If the second attempt still produces no artifact, mark BLOCKED and use the
   procedure below. Do not spin in an unbounded respawn/retry loop.

## BLOCKED, error or cannot complete

1. Immediately report `Role: BLOCKED — reason`, naming missing input/path or actual
   error before dependent progression. Do not suppress a known failure until the end.
2. Identify dependent phases. Stop at blocked prerequisites; independent work may
   continue only as independent work, not as a substitute for the missing output.
3. Offer the caller a narrowed retry, stop to resolve the blocker, or skip and retain
   the named gap. Use the actual host question mechanism or plain conversation.
   Never fill a skipped specialist's section yourself and call it that role's work.
4. Always provide the completed work and a partial report of pending/failed/skipped
   work, reasons and next actions. Keep artifacts and historical failures. The
   invoking coordinator may report conversationally if delegated writers are absent;
   do not violate its file-ownership contract to create a report.
5. A skip does not clear the block: a team pipeline missing a required active role's
   work remains BLOCKED, even if other phases ran. A user choice to skip can authorize
   independent continuation but not a COMPLETE verdict or invented sign-off.

Use actual existing authorization for retries and document updates; do not request
redundant file permission. New scope, consequential overrides or external mutations
still need their applicable authorization. Distinguish unavailable roles/tools from
size-excluded roles, failed checks from missing evidence, and planned actions from
completed actions. Preserve source uncertainty instead of filling it with a pass.
