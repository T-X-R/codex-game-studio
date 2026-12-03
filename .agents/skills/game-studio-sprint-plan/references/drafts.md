# Draft the plan and status together

For new/update, prepare the complete pair in context and show the revised plan
before feasibility/QA decisions. Do not write either draft early.

## Goal prerequisites: report, do not solve

Quote the milestone goal if one exists; otherwise state one sentence justified
by the selected stories. Before presenting a new plan, or an update changing the
goal/Must Have set, check what showing that goal needs:

- A playable/end-to-end/playtest goal needs its scene/level and startup setting:
  Godot `*.tscn` plus `project.godot` run/main_scene; Unity `Assets/**/*.unity`
  plus `ProjectSettings/EditorBuildSettings.asset`; Unreal `Content/**/*.umap`
  plus `Config/DefaultEngine.ini` GameDefaultMap. For Web use the actual declared
  entry page/route and project startup configuration, without assuming a scene
  format or running a browser. An unresolved engine permits name/path checks,
  but the engine-specific scene search is explicitly not run.
- Add any file/scene/system named by selected stories' acceptance criteria,
  notes or dependencies that no selected story builds. A logic-and-tests-only
  goal with nothing to run/show needs none.
- Each prerequisite is **exists**, **built by <story ID>**, or **missing**. Actual
  file presence is not proof that it runs or satisfies the goal; state that limit.
  If none, include “None: the goal has nothing to run or show.”

Copy each missing prerequisite into Risks and state the three possible remedies
as part of the draft, not a separate mandatory question: pull in the actual Ready
story that builds it (name range/dependency/capacity effects); author its story
first with create-stories; or reword the goal to promise only what can be shown.
This check reports and does not itself block planning. Never create a task/story,
widen a selected story, add setup work to it or edit story files to hide the gap,
even for a small test level/input map. The owner can choose a remedy in the normal
plan decision; the missing prerequisite remains missing until that action occurs.

## Complete Markdown plan

Use `# Sprint N — Start Date to End Date`, actual dates and these sections:

1. **Sprint Goal**: one sentence tied to the milestone/backlog.
2. **Goal Prerequisites**: Needed to show the goal | Status.
3. **Capacity**: total team working days, **20% buffer**, available days after
   buffer, and assumptions. Do not confuse a calendar date difference with team
   working capacity. Show known workload and unknown estimates separately.
4. **Tasks**, with separate Must Have (Critical Path), Should Have and Nice to
   Have tables: ID | Task | Agent/Owner | Est. Days | Dependencies | Acceptance
   Criteria. Use real story IDs/files; owner assignments are proposed/confirmed
   as actually known. Deferring work to Should/Nice does not make its effort
   vanish—separate committed/optional load and show remaining overload or risks.
5. **Carryover from Previous Sprint**: Task | Reason | New Estimate; each row
   once only, retaining the previous priority/current status in the YAML.
6. **Risks**: Risk | Probability | Impact | Mitigation, including goal gaps and
   absent calibration/unknown inputs when relevant.
7. **Dependencies on External Factors**: actual factors and unresolved state.
8. **Definition of Done** below, plus real Producer/QA status once known.

Definition of Done retains all requirements, unchecked until actual evidence:

- All Must Have tasks completed and every task passes its acceptance criteria.
- Sprint-specific QA plan exists at the actual
  `production/qa/qa-plan-<sprint-slug>-<date>.md` path.
- All Logic/Integration stories have passing unit/integration tests.
- Sprint smoke check passed.
- QA sign-off report is APPROVED or APPROVED WITH CONDITIONS.
- No S1/S2 bugs in delivered features.
- Design documents updated for deviations.
- Code reviewed and merged.

These are future completion criteria, not claims that planning ran tests, obtained
sign-off or merged code. Preserve any condition attached to a future QA approval.

Use read-only arithmetic when helpful:

```sh
node .game-studio/run.cjs plan days <start-date> <end-date> --json
node .game-studio/run.cjs plan pct <completed-count> <total-count> --json
```

Use real numeric/date arguments. Null/zero-denominator and invalid inputs remain
unknown, not 0%/healthy. Arithmetic observations do not certify velocity or feasibility.

## Matching machine-readable status

Prepare `production/sprint-status.yaml` from the same final story set. Preserve
this contract (substitute actual values; unknown numeric estimates remain null,
not a fabricated zero-day commitment):

```yaml
# Managed by the authorized sprint and story workflows.
# YAML ↔ story Status: backlog=Not Started; ready-for-dev=Ready;
# in-progress=In Progress; review=In Review; done=Complete; blocked=Blocked.
sprint: 3
goal: "Actual sprint goal"
start: "YYYY-MM-DD"
end: "YYYY-MM-DD"
generated: "YYYY-MM-DD"
updated: "YYYY-MM-DD"
stories:
  - id: "actual epic-story ID"
    name: "Actual story title"
    file: "production/epics/actual-epic/story-003-actual-slug.md"
    priority: must-have
    status: ready-for-dev
    owner: ""
    estimate_days: null
    blocker: ""
    completed: ""
```

For new work: Must Have → must-have / ready-for-dev; Should Have → should-have /
backlog; Nice to Have → nice-to-have / backlog. Carryover retains its **current**
status and previous priority, with revised estimate and actual metadata. Every
path is the actual observed path, never a title-derived invention.

For update, reread and preserve existing statuses, owner/blocker/completed values
and unknown fields for retained stories. Add selected real stories, remove only
approved eligible dropped stories, and change only agreed attributes. Never reset
in-progress/done to ready-for-dev or rewrite generated history unnecessarily.
YAML and Markdown must contain the same revised selection and estimates. Do not
copy stale YAML for another sprint or claim YAML syntax validity from the line-
observation helper alone. Verify syntax/values through available read-only parsing
and inspect the saved pair; unresolved format ambiguity requires reconciliation.
