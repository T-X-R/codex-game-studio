# Runtime, sources and authorization

From the game root read applicable AGENTS.md, then the pinned runtime:

```sh
node .game-studio/run.cjs config get --json
node .game-studio/run.cjs config get review_gate --json
node .game-studio/run.cjs config get engine_row --json
```

Use actual `data.settings[KEY].value`, source and warnings. Relevant keys are
modes.workflow, modes.review_mode, modes.automation, modes.automation_always_ask,
modes.story_granularity, docs.density, qa.level, engine.* and naming.*.
`review_gate.value.skillGates` determines run/skip; `--review full|lean|solo`
overrides review only for this invocation. Do not mutate policy. Resolve each
known GDD filename stem with `config get modes.workflow --system <system-id> --json`
for system overrides; project workflow selects overall input shape. Keep rigor,
workflow, review and QA distinct. Failed reads are unavailable input, not defaults.
`engine_row.value` supplies engine, code_root and test_root observations with
value/source/state/reason; unset remains unset. Never infer a language from engine
name or a pinned version from historical context. Read actual engine configuration.

Resolve shared resources using `node .game-studio/run.cjs resource path <resource>
--json`, then use returned `data.path` (quote paths with spaces):
- `studio/scripts/adr-status.mjs`: `node <adr-status-path> --project . [ID ...]`.
- `studio/scripts/md-section.mjs`: `node <md-section-path> --project . extract <file> <heading>`;
  `list <file>` supplies headings. Missing sections/inputs remain visible.
- GDD inventory: `node .game-studio/run.cjs check --kind gdd --json` gives system
  files, excluding governance docs. Structural completeness is not design approval.
ADR rows observe statuses, versions, dependencies and omissions. Read required
sections once; exact registry system/ID matching avoids combat/combat-ai collisions.
Ambiguous IDs, malformed/unreadable inputs are not Accepted or an empty inventory.
No helper success is a quality verdict.

Show scoped deliverables before writing. Reuse existing authorization for the goal
and key choices: guided mode continues approved file writes without repeated
per-epic/per-file confirmation; collaborative asks for unresolved decisions and
a coherent write scope; autonomous executes bounded approved scope and records
assumptions. Honor actual always-ask settings and explicit user restrictions.
Never treat a dismissed question as consent or silently accept a review concern.
Pause only for an unresolved consequential scope/architecture decision, needed
input or unavailable authorization; ordinary same-scope writing is already covered.
Existing files are edited surgically or skipped, never replaced wholesale. Recheck
file existence immediately before new creation; a collision means preserve/reconcile,
not overwrite. Record actual changed paths, not just intended writes.

Before handing off, verify the installed frontmatter name/exposed capability.
Named destination Skills are not tools and are not presumed installed/executed.
If missing, name the unavailable capability and explain the intended next action.
This workflow writes planning artifacts only; downstream implementation/closure
requires the explicit request those Skills require. No automatic chained start.
For full review resolve the indicated `studio/docs/director-gates/<gate>.md` and
pass its actual path to the native role, which reads its definition. The coordinator
supplies inline drafts, not nonexistent artifact paths. Actual separate review is
required; missing role/dispatch is NOT ASSESSED, never an impersonated verdict.
