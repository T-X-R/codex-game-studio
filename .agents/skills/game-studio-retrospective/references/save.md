# Save, preserve history and hand off

Present the complete report and top findings first. Select the actual target:
- New sprint: `production/retrospectives/retro-sprint-<N>-<YYYY-MM-DD>.md`, preserving
  the selected sprint's real slug/padding.
- New milestone: `production/retrospectives/retro-<milestone-name>-<YYYY-MM-DD>.md`.
- Update existing: the selected existing report path, carrying forward its content
  and revisions. Do not silently create a second report instead of the chosen update.

For Start fresh, name both the new dated path and the original-to-archive rename
`<original-stem>-archived-<YYYY-MM-DD>.md` in the concrete save preview. Choosing
Start fresh earlier does not authorize an early rename. Reuse authorization only
when it covers this exact write and archive operation. Guided mode continues such
already authorized routine work; collaborative mode asks for the named operations.
Always-ask rules and explicit read-only instructions take precedence. Declining the
save means neither rename nor write happens: BLOCKED — user declined write.

Before mutation, recheck the original and destination for concurrent changes and
collisions. Resolve a conflicting archive/new path; never overwrite another report
or delete the original. Once authorized, rename first then write, as the source
workflow requires. Preserve the archived bytes. If the subsequent write fails,
retain the archive and report the partial state/paths; do not claim COMPLETE or
silently delete it. A safe restoration must avoid overwriting intervening edits.
For an update, preserve unrelated content and verify the final selected file.
Create the output directory when needed, verify the actual saved report and any
archive, then report **COMPLETE — retrospective saved** and its real path.

At minimal workflow, skip the sprint-planning question: point to this report and
say its action items inform the brief's Build order. Do not edit that brief as a
side effect. Otherwise offer to start `$game-studio-sprint-plan new` with the saved
retrospective path, action items and actual velocity change/limitations preloaded.
Invoke it only when selected or already explicitly authorized as a continuation;
otherwise leave a useful handoff. If the Skill is not installed, say what is missing
instead of claiming an invocation.

After a milestone retrospective, recommend `$game-studio-gate-check` as a separate
formal readiness workflow. This retrospective itself invokes no director gate and
prints no fabricated gate result, even in full review mode. Stage advancement,
plan changes, commits and publication require their own actual authorized workflow.
