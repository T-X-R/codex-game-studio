# Runtime and evidence policy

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

## Effective gates

Read `config get gate_level --json` plus the all-settings result's qa.level and
testing.strict.* values/sources. The resolver maps supported legacy boolean strict
settings to per-type values; do not independently parse a conflicting fallback.
Map Logic→logic, Integration→integration, Visual/Feel→visual, UI→ui, Config/Data→config.
Use actual derived level/source: explicit true blocking, explicit false advisory;
default Logic/Integration/Visual/UI blocking, Config advisory. To match current
story-done, QA full makes default Config blocking, while an explicit false remains
advisory. This clarifies the retained source's fixed-default Config row.

| Story type | QA minimal | QA standard/full evidence |
| --- | --- | --- |
| Logic | absent tests WAIVED; existing tests reviewed with advisory gaps | applicable automated unit tests |
| Integration | absent tests/playtest WAIVED; existing quality gaps advisory | integration tests or documented applicable playtest |
| Config/Data | absent smoke WAIVED; existing quality gaps advisory | applicable smoke report with actual results |
| Visual/Feel | screenshots and every listed lead sign-off row required | same |
| UI | screenshots of every changed screen/state required | same; no doc/sign-off prerequisite |

QA minimal never waives retained UI/Visual images. Thin counts/generic naming/
missing formula comments are quality signals, not automatically blocking. Only an
actual verification gap for a criterion takes the applicable gate level; ineffective
zero-outcome tests may be such a gap. Actual failed assertions/results are findings,
not converted to “waived and passed.” Existing tests at minimal still retain actual
quality verdict and advisory gaps. Waived means no required evidence was assessed.
No review mode starts a director, engine or QA helper here.

## Scope and evidence observations

Single path stays exact. Sprint selects the newest actual production/sprints/ plan
by mtime and extracts its actual story list; absent versus valid empty versus
unreadable/malformed are different states. System uses only its epic story glob.
Keep missing named members visible; an unknown type/path is NOT ASSESSED, not MISSING.
No stories stops before any 0-blocker summary. Overall evidence verdict priority:
MISSING > INCOMPLETE > NOT ASSESSED > ADEQUATE > WAIVED; all-waived reads WAIVED.
Known gap and unknown evidence can coexist: show both, never hide a real gap behind
an inaccessible unrelated artifact. Source read limits are addressed through complete
bounded sections, never arbitrary 8/15-line truncation.

Read actual stated evidence first, all paths. Search fallback only for genuinely
absent/unstated paths; names are candidates, not proof of story ownership. Respect
configured engine test roots and runner language. Read applicable GDD Formulas only
when actually referenced/existing; no architecture input is newly required at minimal.
Numeric/conditional criteria map to real test outcomes. Test existence/coverage,
execution result, image observation and human sign-off remain separate facts.

Resolve `studio/scripts/review-receipts.mjs` using resource path. From game root:
`node <review-receipts-path> check production/qa/evidence/<story-slug>/stamp.txt`.
It is read-only. Record CHANGED/GONE as POTENTIALLY STALE; NONE as no stamp, then
use observed dates with limits. Errors/NEW/unresolved paths are not unchanged.
Use explicit legacy evidence paths if that story references an older short slug.
Freshness notes alone do not change this Skill’s quality verdict (source contract);
they do limit applying that evidence to current-build closure. Never write a new
stamp here to hide staleness. Date/mtime is a heuristic and cannot prove a tester
ran that exact build.

## Full manual evidence template dependency

Resolve `studio/templates/test-evidence.md` with resource path and read it for
Visual/Feel sign-off/record structure. It is provided by the QA workflow batch,
not copied into a second divergent template. Required content: Story/Type/Date/
Tester/Build, What Was Tested/AC IDs, criterion results, actual screenshots/video,
test conditions, observations and Sign-Off table. Every listed Sign-Off row is
required for Visual/Feel; actual solo lead can sign deliberately. Deferred/missing
is not Approved and this workflow cannot sign for anyone. UI screenshot-only
records remain valid without imposing this optional document/signature as a gate.
A team-QA workflow may choose to produce a UI document for its own handoff.

## Output only

Show full results first. Optional production/qa/evidence-review-<date>.md is the
only permitted report write, only when requested/authorized; keep existing records
unless their actual update is in scope. No test/evidence/code/approval/story/status
edits, capture, execution, checkpoint or external messaging. Report saved path,
conversation-only or write failure separately from evidence verdict. COMPLETE is
review-process completion, not release approval or test PASS. Unknowns stay named.
