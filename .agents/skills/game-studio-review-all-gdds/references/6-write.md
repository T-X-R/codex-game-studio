# Authorized outputs

Present the complete report first. Reuse the user's concrete write scope and
resolved automation policy. Guided mode continues ordinary authorized output;
collaborative mode previews and asks for the named changes. Unresolved design,
scope, schema or other always-ask decisions still require the owner. A request
for findings alone does not authorize design rewrites or extra records.

## Report and index

The report path is `design/gdd/gdd-cross-review-YYYY-MM-DD.md`, using an ISO date:
the incremental scope command selects the lexically latest report. Check for a
same-date report; do not silently overwrite history. Preserve prior content and
use an explicitly authorized distinct filename/order or replacement if needed,
and ensure the actual filename still sorts as intended by `review scope`.

When output is not already authorized, offer the concrete report write and, as a
separate choice if GDDs were flagged, the named systems-index updates. Do not
make index mutation an unavoidable consequence of requesting a report. Update
only the approved rows in `design/gdd/systems-index.md` with exactly
`Needs Revision`, without parenthetical suffixes. Reread the current index and
preserve other sessions' changes. Do not create a missing index or alter GDD
content as a review side effect. Verify each written report/index change before
claiming it succeeded, and name any partial failure.

## Recovery record

The retained session extract becomes the installed checkpoint contract, not a
silent append to shared state. When checkpoint recording is in the authorized
scope, resolve and read `studio/docs/recovery.md` through `resource path`. The
coordinator reads `checkpoint show --json`, prepares a uniquely owned project-
relative draft preserving current narrative/constraints, and saves with the
actual expected hash. A conflict requires rereading/reconciliation. Children
never write this shared record. Do not auto-trust Hooks or alter host settings.

Retain: date/workflow; actual verdict; N of M GDDs; phases not run; flagged GDDs;
blocking issues; next action; and the real report path **only if written**.
If declined/read-only, record “report not written” with the actual reason when a
checkpoint itself was authorized. Never point to a fabricated artifact. Confirm
“Session state updated” only after the checkpoint transaction succeeds. Without
checkpoint authority, keep these facts in the final handoff instead.
