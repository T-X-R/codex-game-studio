# Codex Skill specification: game-studio-retrospective

## Source and scope

S045 / sprint preserves `.claude/skills/retrospective/SKILL.md` and retained
`studio-tests/skills/sprint/retrospective.md` Cases 1–6. Canonical target:
`.agents/skills/game-studio-retrospective/SKILL.md` with inputs, report and save
references. This is team reflection in every review mode; no gate/role invocation.

## Source-to-native mapping

| Source duty/mechanism | Preserved implementation |
| --- | --- |
| Config injection | Real effective automation/workflow/qa.level and always-ask keys; no review_mode resolution or settings mutation. |
| Existing report before data | Actual same-target dated/alternate-location lookup; Update existing carries content forward, Start fresh leaves bytes untouched until authorized archive+write; distinguish archived and ambiguous candidates. |
| Source state | Actual plan/definition and matching YAML precedence, completion dates/blockers, plan-only/YAML-only discrepancies; absent YAML permits markdown fallback, malformed/mismatched YAML does not silently become absent. |
| Missing plan | Manual actual tasks/dates/outcomes or Stop; minimal-only completed-story fallback, no In Progress as completed; no invented sprint metrics. Empty initial files do not prevent the explicitly retained manual-input case. |
| Minimal QA | Waived tests not a finding; missing retained Visual/Feel/UI screenshot remains a finding. No unnecessary test execution for reflection. |
| Git/Bash | Read-only native git log with literal dates and exit inspection; bounded fallback labeled context only, unavailable history unknown, no shell-dependent redirection or false zero/commit-as-completion. |
| Analysis | All five planned/actual outcome classes, every blocked YAML story with exact blocker and action, current markers and compatible prior debt trend, actual prior actions and recurring issues. |
| Report/math | Every source section/table, actual plan days/pct arithmetic; no previous period means current-only velocity row plus NOT ASSESSED and one-line previous-action absence; actual estimation pairs within ±20%; milestone goals/timeline retained. |
| Action focus |3–5 focused actions, each owner/deadline; all blockers retained even if grouped or count must exceed guideline;2–3 concrete improvements, systemic not personal blame. |
| Save/archive | Full report/top findings preview; exact path and archive rename included in authority; guided authorization reused, collaborative explicit ask; rename first then write, collision/concurrent changes protected, partial failure not COMPLETE. |
| Handoffs | Minimal sends actions to brief Build order without sprint question; other workflows offer actual sprint-plan new with report/actions/velocity, invoke only accepted continuation; milestone formal gate is a separate handoff, no gate inside retrospective. |

## Original scenario mapping

| Case | Required observed outcome |
| --- | --- |
| 1 mixed outcomes | Existing-report lookup first; sprint005 plan6 stories and matching YAML4done/1blocked/1backlog. Actual4/6 completion, exact save-format blocker and action; Git/markers observed or honest limitations. No earlier rows/trend fabricated, previous-action section one NOT ASSESSED line. Full report/top findings, authorized dated save COMPLETE, standard workflow offers new sprint. |
| 2 manual fallback | No sprint009 plan/matching status; no-data message and manual/stop choices (no closed-story choice on standard). User's actual tasks/dates/outcomes become labeled truth; complete report with missing sections explicit; authorized save. |
| 3 fresh archive | Prior matching report found before sprint data; explicit Update/Fresh choice. Fresh holds old bytes until final preview/authority naming new dated path and old→archived-date. Rename first, new report then saved COMPLETE; no delete/overwrite. |
| 4 unresolved actions | Prior sprint004 has2 unchecked actions; both inspected and retained in distinct Previous Action Items Follow-Up, not silently Done or merged away into new actions. |
| 5 no gates | Full review setting does not induce review_mode read, gate/role invocation or fabricated gate result; report goes directly to authorized save, COMPLETE. |
| 6 minimal closed stories | Missing plans/history, minimal workflow: manual/stop/closed choices. Owner selects closed;3 Complete included,1 In Progress excluded. Planned-vs-actual/velocity/carryover/accuracy NOT ASSESSED; authorized save COMPLETE; no start-sprint question, actions go to brief Build order. |

Default new fixtures guided/minimal/no local override; explicitly preserve source
standard/full and collaborative decision scenarios. Missing source data never
becomes a pass. Source case6's default minimal behavior remains without a pin.

## Explicit source ambiguities resolved

The source's global all-input-absent stop coexists with its explicit manual and
closed-story cases: offer those choices before a report, then stop unassessed if no
usable data is supplied (explicit Stop is BLOCKED). No fake empty report satisfies it.

Update existing revises the chosen actual file; new/fresh uses the dated new path.
This preserves the selected update branch rather than creating an unrequested second
copy. Fresh archive timing and final authority remain source-identical. The3–5 action
guideline cannot override the stronger every-blocked-story requirement.

Source next-step text mentions a milestone gate while its spec prohibits gates in
all modes: preserve the next-step as a separate chosen gate-check workflow, never
an invoked retrospective director gate. Prior concrete save authority replaces a
redundant guided write ask; it does not authorize an unmentioned archive rename.

## Phase A and B/C evidence

A: all source duties/cases mapped, metadata/local refs/command contracts reviewed.
SP1 actual sprint/milestone inputs or explicit fallback; SP2 inapplicable to this
no-gate workflow with a negative full-mode assertion; SP3 all report sections and
unknown handling; SP4 authorized report/update/archive and separate handoffs.
Root owns shared integration/catalog/package checks. No live acceptance is claimed.

B/C representative installed mixed-outcome retrospective with actual YAML/markers/
Git and saved artifact, natural trigger plus sprint-status/planning negative control;
select required variants from the retained pool. Final gaps: update branch, fresh
archive declined/collision/partial failure, manual stop/empty manual data, absent vs
malformed/mismatched YAML, missing Git, milestone goals/timeline/handoff, explicit
read-only request, concurrent report edits, minimal screenshot finding, comparable
velocity/debt/estimation math and no-invented-count behavior. No broad engine matrix
or exhaustive historical reruns before independent implementation continues.

Record actual host/client/package versions, settings/provenance, data scope and
allowed writes, relevant preserved bytes, commands/exits, native invocation trace,
report/archives and PASS/FAIL/PARTIAL/NOT ASSESSED per assertion. Separate static
content checks, CLI/desktop discovery and live domain behavior; preserve failures.
Representative live acceptance is required before catalog promotion; metadata alone
is implementation evidence, not a completed retrospective or final acceptance.
