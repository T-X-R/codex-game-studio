# Save the revised pair and hand off

Name both actual targets: the selected plan and `production/sprint-status.yaml`.
For **new**, allocate `production/sprints/sprint-NNN.md` with N zero-padded to at
least three digits. For **update**, retain the selected existing plan's actual
path and filename, including its padding; updating `sprint-7.md` must not create
`sprint-007.md` or another alias of the same sprint number.
The displayed content must include all Producer-driven revisions, carryover,
goal gaps and final QA disposition. Repeat any unassessed PR-SPRINT reason.

Reuse an existing authorization covering this concrete pair and final decisions.
Otherwise preview it and ask to write **both** files, after the gate/QA decisions.
Collaborative mode retains its paired write question. A gate verdict, QA timing
choice or earlier vague assent is not by itself authorization to write. If the
user declines, **Verdict: BLOCKED — user declined write**; preserve existing files.

Before mutation reread current plan/YAML and compare with the version used for
planning. A claimed new number is not a reservation; an unexpectedly existing new
destination or concurrent status/story-list change requires reconciliation, never
overwrite from an old draft. Preserve unrelated entries/fields and ongoing story statuses.
Create missing directories only for authorized outputs. Apply the agreed pair;
individual file writes are not a cross-file atomic transaction. If one fails,
report the actual partial state and reconcile before retrying. Do not announce
COMPLETE or leave the pair silently inconsistent.

Verify both saved files exist and match the final story set, real paths,
priorities, estimates, preserved statuses and actual QA/gate notes. Then state
**Verdict: COMPLETE — sprint plan and status file created/updated**, naming the
paths. This is plan delivery only, not a passing gate, QA sign-off, code completion
or authorization to implement. No automatic checkpoint, commit or publication.

Handoff according to the actual plan:

- If QA was chosen before implementation: “Sprint plan written. Create the sprint
  QA plan next, then begin implementation.” Use actual installed
  `game-studio-qa-plan` if available; otherwise name the missing workflow.
- If QA was explicitly deferred: retain the warning/accepted timing and state
  that QA remains open and sign-off blocked; do not represent deferral as approval.
- `game-studio-story-readiness <actual-story-path>` before the first story,
  then `game-studio-dev-story <actual-story-path>` when its real prerequisites hold.
- `game-studio-sprint-status` for subsequent progress.
- If selected work exceeds the original epic scope, recommend
  `game-studio-scope-check <actual-epic>` before implementation; no automatic cuts.

Verify each named workflow is installed before offering a runnable invocation.
Do not launch it, mark stories done or broaden the chosen task merely because it
is the next recommendation. An explicit request to continue is honored within its
actual authorized scope and unresolved decisions.
