# Implement the slice and keep recoverable build evidence

## Context and actual tools

Use the pinned engine/language/version and the existing architecture/control manifest.
Read relevant engine guidance and project-owned docs/technical-preferences.md.
Effective nonempty naming.* settings win per key; for absent/empty keys use existing
project-owned naming preferences, preserving their actual provenance. Do not write
new settings merely to fill this workflow's context. Legacy preference fallback, if
reported by the resolver, is compatibility input, not a new runtime dependency.

The directory is an isolated slice under prototypes/[concept-name]-vertical-slice/.
Keep all required core-loop systems together. Do not import production from the slice
or silently make the slice depend on production mutations. Preserve prior attempt
artifacts; choose a clear rerun identity and keep report/velocity history before any
same-destination update. Source files in comment-capable formats carry the required
slice/question/date header; binaries/JSON/generated engine files are exempt.

Implement real gameplay, feedback, failure/resolution and the chosen art/audio quality.
Placeholders are allowed but identify what they prevent assessing; they are not
representative art merely because a scene launches. Follow architecture layers and
actual naming, use config/constants for gameplay values, and handle critical errors.
Do not rename or refactor surrounding production code as part of this experiment.

There is no native `vertical-slice build` command. Discover the actual editor/toolchain
and project commands, including the slice's own engine project/target and working
directory. A root game's successful test does not prove a nested slice built. Use
verified commands for that slice, never a guessed binary path, target, flags or SDK.
The supported configured runner may record an actual approved command:

```sh
node .game-studio/run.cjs test --kind build --command "<actual slice build command>" --output production/evidence/vertical-slice-<unique-run> --timeout <supported-ms> --json
```

The wrapper's command is exact and run from the game root; include the slice target
or actual working-directory handling only when that command contract requires it.
Use installed help for bounds/options. Inspect report.json and stdout/stderr; a
zero exit does not certify all tests ran or a playable render. Keep build/check/
render/manual results separate. Preserve configured test commands and don't install
engines, plugins or packages outside the actual setup authorization.

A real render-capable engine run/player is required to observe visible gameplay;
engine headless compile/import is insufficient. For Godot use the project's actual
Godot binary and scene/project paths; Unity requires the real editor/player and
scene/build settings; Unreal requires its actual target/map and editor toolchain.
Do not fabricate binary engine assets through text edits or claim unperformed editor
operations. If required editor/tools are absent, identify the exact blocker and
continue independent authorized source work, but never mark the loop demonstrable.
Obtain the user's actual editor run when needed. Match version-sensitive guidance to
the pinned version at use time; migration of this Skill did not test an engine.

The actual source workflow is multi-turn: create implementation, run, receive errors
or observations, fix within scope, and repeat until the full loop works. Use native
execution when available, and ask the person for observation that automation cannot
supply. No waiting user response is a successful run. No arbitrary scaffolding-only
completion. A third planned build day without a demonstrable complete loop, or an
exceeded confirmed hard time limit, stops implementation for scope/architecture
reassessment. A decision to revise scope changes the question/plan visibly.

## Checkpoint transaction

Resolve/read `studio/docs/recovery.md` with
`node .game-studio/run.cjs resource path studio/docs/recovery.md --json` before saving.
Only the coordinator owns production/session-state/active.md. Keep concept, actual
validation question, systems, quality, hard time limit, current phase, dated daily
progress, evidence paths, blockers and next action, plus still-relevant existing
constraints/work. Do not replace another task's checkpoint silently.

Use `checkpoint show --json`, read its exact data.sha256 and relevant complete file,
and create a unique project-relative Markdown draft. Save with
`checkpoint save --input <draft> --expect-hash <actual-hash-or-missing> --dry-run`,
then the same authorized save. `missing` is valid only for an actually absent file.
Remove only the invocation's draft after success. A conflict means reread and
reconcile, not a blank replacement or retry with a fabricated hash. Missing command
or failed save is an explicit recovery gap; retain actual output and do not claim
the checkpoint exists. Shared runtime transactions create their own evidence/backup;
that is not proof the recorded gameplay assertions are true.

Record exact observed Branch/Stage or omit unknown Branch; annotations belong in
Evidence, not the parsed value. Updating current phase does not promote project.stage.
Resume from actual files/Git and the dated build log, not a historical preview URL.

## Velocity and report fallback

Record each actual build date/day and completed scope as it happens, retaining
elapsed calendar time separately from known work effort or blocked waiting. Do not
infer hours from assistant tokens/turns or invent multi-day progress. Estimate
comparable production scope units only from actual sample and identify limitations.
At minimal workflow this informs the brief's build order; standard/full can use it
for sprint planning. No schedule file is changed solely because velocity was observed.

Use the bundled full report first. If genuinely absent, retain all fallback sections:
- Vertical Slice Report — title/date.
- Executive Summary: PROCEED/PIVOT/KILL/NOT ASSESSED and two-sentence rationale.
- Core Loop Validation: what was tested, passed, failed and not assessed.
- Feel Assessment: specific animation/control/feedback observations.
- Technical Findings: actual performance, engine findings and architectural risks.
- Velocity Log: actual day-by-day progress, never omitted.
- Lessons Learned: broken assumptions, pipeline/architecture surprises and what
  should change about next slice's scope.
- Recommended Next Steps: actual verdict and effective workflow route.

For the full template, preserve sessions versus unique tester counts, actual or
unknown timing, critical/pipeline blockers and architecture surprises. Keep the
final recommendation and Director assessment as separate vocabularies. Template
phrasing about advancing Production must not override the gate-check workflow's
separate assessment and user-authorized stage update.
