# Runtime, authorization, delegation and checkpoint

From the game root read AGENTS.md and actual pinned settings:

```sh
node .game-studio/run.cjs config get --json
node .game-studio/run.cjs config get engine_row --json
node .game-studio/run.cjs config get engine_values --json
node .game-studio/run.cjs config get specialists --json
node .game-studio/run.cjs config get perf_budgets --json
node .game-studio/run.cjs config get gate_level --json
```

Use `data.settings[KEY].value`, its source and warnings. Resolve project workflow,
qa.level, automation and always-ask categories independently. The story's system is
its GDD filename stem, or its TR-ID system only when no GDD path exists; use
`config get modes.workflow --system <id> --json`. With neither use project workflow,
not a guessed slug. `engine_row.value.code_root/test_root` carry value/source/state/
reason. Unresolved roots mean no code/test writes; never default to src/ or tests/.
`engine_values.value` contains name/version/language/path observations, each with
value/source. `specialists.value` contains primary/code/shader/ui/additional entries
with value/source. Use code, plus shader for materials and ui for UI; primary is
fallback when code is unset. Deduplicate identical roles. A retained short name
maps to a `game-studio-` frontmatter name only after checking actual native role
availability. Do not fabricate specialty support, silently substitute another
engine or presume team.size/review_mode waives this implementation check.

Read project-owned `docs/technical-preferences.md` when present for forbidden
patterns and allowed libraries; config supplies resolved naming/commands/performance
and legacy provenance. Do not create a parallel preference source or require an
absent legacy document. Read pinned `docs/engine-reference/<engine>/VERSION.md`
and API references for changed APIs; if absent use the explicitly selected runtime
reference and label provenance, never claim an unverified installed version.
Unknown risk stays NOT ASSESSED/HIGH for checking, not LOW.

Resolve shared resources with `node .game-studio/run.cjs resource path <resource>
--json` and use actual returned `data.path`:
- `studio/scripts/story-facts.mjs`: `node <path> --project . <story>` or `--all`.
- `studio/scripts/adr-status.mjs`: `node <path> --project . <ADR-ID>...`.
- `studio/scripts/md-section.mjs`: `node <path> --project . extract <file> <heading>`;
  list/status and scoped set-field/replace are available; a native edit is valid too.
- `studio/scripts/registry.mjs`: `node <path> --project . get <TR-ID>...` gives exact
  ID observations, never a prefix match or requirement quality approval.
- `studio/scripts/review-receipts.mjs`: from game root `node <path> hash <file>...`.
- `studio/scripts/godot-parse-check.gd`, `studio/docs/error-recovery-protocol.md`,
  `studio/docs/recovery.md` when their relevant phase runs.
Helpers observe structure/content, not behavior. Missing/duplicate/ambiguous ADRs,
unreadable statuses and malformed registry data must not become Accepted, empty
scope or fake N/A. At full, absent cited TR entry prevents implementation just as
an absent registry does; standard may proceed with the reported gap. A referenced
ADR and its named dependencies must be Accepted before using their guidance.
Status blocking precedes freshness handling. No named ADR means no lookup at any
tier; N/A requires its actual reason. When the story has several ADRs compare each
version separately. No story stamp means trusted unverified, not falsely fresh.

## Authorization and real ownership

An explicit request to implement includes ordinary same-scope game code, test,
evidence and progress/checkpoint writes and relevant verification. Guided continues
that scope; collaborative resolves remaining scope/record choices coherently;
autonomous can make bounded implementation choices but cannot invent user risk
acceptance, accept a changed replay or silently change architecture. Honor actual
always-ask categories and prior choices. A dismissed/empty answer is not consent.
New design/architecture, out-of-scope files or changed requirements require an
owner decision. Reuse settled decisions, not redundant per-file approvals.

Source code is implemented by the selected actual native programmer; Config/Data
is edited by the coordinator. The Unity capture bootstrap is the source's explicit
coordinator code exception. Other project-owned config/data sidecars needed by
approved gameplay belong in the assigned write scope. The coordinator owns story,
sprint and checkpoint edits; workers must not commit, modify those records or
change other agents' files. Capture preparation must be disclosed in changed files.
No commit, push, publication or engine installation follows merely from this Skill.

A missing worker, refusal, incomplete output or absent claimed artifact is a real
failure/limitation. Verify artifact presence and fresh relevant content; apply
shared recovery (one focused resume retry for missing output, then blocked/partial
report). No duplicate blind spawn or self-authored specialist approval. Independent
work may continue only when it does not depend on the failed step. Resolve actual
remaining work and preserve existing user edits.

## Checkpoint on every outcome

Use `checkpoint show --json`; inspect its exact whole-file `data.sha256`, branch
and actual current story. The preview is capped and omits Own calls/Same-seed run:
read the bounded CHECKPOINT region of active.md for complete relevant fields.
Confirm a selected story when scope isn't already explicit; do not trust another
branch's stale checkpoint. Story-facts TODO means Ready/Not Started; no stories
means stop, no fabricated options. Missing selected story remains that error.

Before first save read resolved recovery.md. Create one unique project-relative
draft with the actual checkpoint block fields from Phase 7 using native editing.
Preview `checkpoint save --input <draft> --expect-hash <actual-sha256-or-missing>
--dry-run`, then apply the same authorized save without --dry-run. Use `missing`
only when absent. On conflict reread/reconcile; never replace history to force it.
Remove only this draft after success. Saves replace CHECKPOINT, not narrative;
no extra legacy session template/helper is required. A failed save remains reported
and does not undo already-written game files. Preserve exact observed branch/stage,
constraints, unresolved questions and evidence paths. No unknown branch is invented.
Explicit read-only/declined checkpoint scope forbids saving, even on failure.

Before printing downstream invocations verify actual installed frontmatter names.
If code-review/team-QA or another destination is absent, name the intended action
and missing capability. Do not claim it ran; no automatic implementation/closure
chain. Current implementation can finish with a separately reported verification
gap, but observed broken code or unfinished criteria are INCOMPLETE, and closure
still belongs to the explicitly requested story-done workflow.
