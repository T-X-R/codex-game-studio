# Runtime and read-only review boundaries

From the game root read applicable AGENTS.md and the actual restored runtime:

```sh
node .game-studio/run.cjs config get --json
node .game-studio/run.cjs config get engine_values --json
node .game-studio/run.cjs config get engine_row --json
```

Read actual `data.settings[KEY].value`, source and warnings. Settings honor project
and local overrides, rigor expansion and supported legacy provenance; do not
replace resolver results with assumed defaults. Workflow, QA, review and automation
are separate. Invalid/unreadable configuration is an assessment gap, never default
permission or proof that an engine is configured. Engine spelling is normalized by
the reader; use actual engine/language/version. `engine_values.value` holds each
name/version/language/path observation with value/source. `engine_row.value` gives
code_root/test_root with value/source/state/reason; unset is not guessed src/tests.
Read actual project-owned docs/technical-preferences.md and engine references only
where relevant; do not require retained migration-source paths at runtime.

For bounded sections resolve `studio/scripts/md-section.mjs` with
`node .game-studio/run.cjs resource path studio/scripts/md-section.mjs --json`, then
use its actual returned data.path:

```text
node <md-section-path> --project . list <file>
node <md-section-path> --project . extract <file> <heading>
```

Extraction includes nested headings. Missing heading (3) differs from ambiguous
heading (4), unreadable file or malformed content; never turn a failed read into
an empty clean section. Use actual level/title to disambiguate, not a convenient
first match. These observers do not certify quality. Do not bypass unsafe-path
refusal through a weaker reader. Review only authorized file scope and necessary
relevant context; caller supplied paths can contain spaces.

Guided automation continues the agreed read/review work, reusing settled choices;
collaborative resolves missing scope; autonomous can state bounded assumptions
but cannot fabricate human answers, sign-off or exception acceptance. Honor actual
always-ask categories and explicit user restrictions. A dismissed answer is not
consent. Keep outcomes/limitations visible. No workflow handoff runs merely because
it was recommended; verify installed frontmatter names before offering invocation.

## Actual review inputs

Source must exist and be readable; a config/ADR file alone is not reviewable code.
Inventory FOUND/ABSENT plus unreadable/out-of-scope limitations. Entirely absent
source means NOT ASSESSED — NO DATA before report/helper dispatch. Partially missing
source remains visible and limits its sections; preserve known findings from the
readable portion. Read-only git log --oneline -- <literal-file> may discover ADR
references; no history is not proof no ADR exists in a supplied story/header.

Use `config get specialists --json`: returned `.value.primary/code/shader/ui`
entries each contain value/source. Configured short role names must resolve to
actual available native game-studio-* roles. Null/empty/missing is not a role.
Primary is derived from effective engine; code/shader/ui only select lens blocks
for the one Primary helper, never additional dispatch. Existing unavailable named
specialty instructions mean a reported depth limit, not phantom consultations.

The helper receives all scoped files/types, the absolute installed
references/lens-engine.md path, configured applicable specialty names, engine/pin,
and helper-result/1 schema. It reads the lens and actual relevant code itself.
It must return status, conclusion, evidence[], actions_taken: [], confidence and
caveats. Evidence entries include real file:line, quoted code or concrete triggering
state and why it violates a criterion/rule. Validate the shape/status before use.
No second specialist/QA-tester/nested delegation, writes, test runs or director gates.

Coordinator verifies each helper finding against the code and actual inputs.
Static inspection can verify a control-flow defect; it cannot establish measured
allocation/frame/memory budgets without appropriate retained measurements.
UNVERIFIED reviewer claims cannot become Required Changes solely through confident
phrasing. If a required review point cannot be assessed, label it NOT ASSESSED and
carry the limit to the verdict; do not drop a critical unknown merely to approve.

## Reporting and boundaries

Keep all nine phases and report sections. Architecture/SOLID require relevant
cross-file context; a local scan does not prove no module cycle globally. State
what was checked. Confirm true count/rule failures; do not conflate hypotheses or
style preferences with defects. A validated explicit ADR rejection is blocking;
drift is WARNING, minor deviation INFO. Mention unreadable/missing cited ADRs
separately from NO ADRS FOUND. Project overrides are actual evidence, not invented
exceptions to make the report green.

Testability review is semantic: inspect real QA cases or stated AC fallback, actual
public seams and reachable UI/manual states. No tests executed and no passing claim.
A UI command submitted through the domain interface is not forbidden state ownership.
A fixed-timestep simulation is not automatically frame-dependent. The helper lens
contains these false-positive guards without deleting the original inspection topics.

This Skill writes nothing, including reports/checkpoints/receipts. Discussion of
fixes/exceptions is allowed in the conversation; actual fixes belong to a separately
authorized implementation task. No story closure or production approval follows
from APPROVED. Apply verdict precedence CHANGES REQUIRED > NOT ASSESSED > APPROVED
WITH SUGGESTIONS > APPROVED; any known must-fix outranks missing input but retains
its limitation. Do not force a closing-menu answer after a requested review-only run.
