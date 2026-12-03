# Runtime, authorization and technical review

From the game root read applicable AGENTS.md and actual restored runtime settings:

```sh
node .game-studio/run.cjs config get --json
node .game-studio/run.cjs config get review_gate --json
node .game-studio/run.cjs config get engine_values --json
```

Use `data.settings[KEY].value`, actual source and warnings. Relevant keys include
modes.workflow, modes.review_mode, modes.automation, modes.automation_always_ask,
naming.* and performance.*. `engine_values.value` has name/version/language/path
observations with value/source. No engine pin is invented from historical context.
For the changed GDD system use its filename stem and `config get modes.workflow
--system <id> --json` to apply actual system overrides; workflow is not rigor or
review mode. An explicit --review full|lean|solo overrides this run’s gate choice
only, never project config. Failed reads are unavailable input, not permissive
defaults. Derived review_gate.value.skillGates is run/skip; full runs, lean/solo skip.

Resolve shared resources through `node .game-studio/run.cjs resource path
<resource> --json`, then use returned `data.path` (quoted for spaces):
- `studio/scripts/adr-status.mjs`: `node <path> --project .` indexes once;
  optional IDs/paths select rows. `adrs.length` is total, counts actual statuses.
  Status/layer/date/version/dependencies/missing sections are observations, not
  acceptance quality. Null/UNFILLED/OTHER are not Accepted. Duplicate/ambiguous IDs
  or unreadable files remain limitations; no invented first-match clean status.
- `studio/scripts/md-section.mjs`: `node <path> --project . list <file>` or
  `extract <file> <heading>` reads bounded sections including nested headings.
  Missing versus ambiguous headings differ; use actual level/title, not guessed
  content. For authorized mutations native editing or scoped replace is supported.
- `studio/scripts/registry.mjs`: `node <path> --project . list entities`,
  `get <name>...` or `refs <path>` observes actual registry entries/links. Inspect
  registry state/diagnostics; empty stub is not unreadable/malformed.

Preserve user/concurrent work and read-only scope. Guided execution reuses the
confirmed goal and named write scope; ordinary file writes need no duplicate
permission. Collaborative settles unresolved choices; autonomous can continue
bounded work but cannot fabricate architecture/risk acceptance. Honor always-ask
categories and actual accepted decisions. Dismissed/empty answers are not consent.
New architecture choices, provisional-rule use, changed mandatory rules and ADR
supersession stay real owner decisions. Existing confirmed choices for unchanged
inputs remain valid. No writes when caller requested only analysis.

Before a full technical review, resolve the Skill’s actual gate definition:
`studio/docs/director-gates/td-manifest.md` or
`studio/docs/director-gates/td-change-impact.md`. Pass its actual path and complete
inline preview/report to available native `game-studio-technical-director`, which
reads its own definition. It writes no file and inherits host model/permissions.
Do not treat the Skill name as a callable tool or fabricate a reviewer result.
Missing role/dispatch/input is NOT ASSESSED, never APPROVE; known defects remain
adverse findings with missing context separately identified. Lean/solo do not load
or dispatch the gate; report its exact named skip. Review approval authorizes no
mutation on its own. Revise/reject requires fresh review of the corrected material;
accept-concerns/proceed-unassessed requires an actual owner choice recorded with
limits. No silent conversion to an approval or automatic acceptance of ADRs.

Each output traces claims to actual source text and status. Planned != applied;
written != approved; a registry observation != design quality. Readback actual
changed regions and report save/mutation failures honestly. Do not claim an atomic
multi-file transaction or rollback when individual edits have occurred. No commits,
publication, team messages, game execution or unrelated downstream work is implied.
Check installed frontmatter names before suggesting invocations; missing capability
is a named follow-up, not assumed executed or silently replaced.
