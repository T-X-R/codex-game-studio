# Codex Game Studio verification

This directory preserves the original Claude Code Game Studios domain contracts
and tracks their migration to Codex. It tests the toolkit's Skills and roles;
it is separate from tests of a user's game. The complete migration scope remains
75 primary Skills, three retired aliases and 49 roles, plus the rule, Hook and
helper queues in [the implementation plan](../tasks/todo.md).

Start with [catalog.yaml](catalog.yaml). `spec` identifies the retained source
contract, `target` identifies the intended canonical Codex entrypoint, and
`migration_state` is `pending`, `partial` or `verified`. A target name is not
proof that it is installed. Source specs and historical result fields are not
Codex acceptance evidence. Current support and limitations are recorded in
[implementation status](../docs/implementation-status.md).

## Verification sequence

Follow the [2026-12-03 execution revision](../tasks/plan.md#execution-revision-agreed-on-2026-12-03):

1. **A — Implement everything:** preserve every domain contract and reference;
   review instructions and run content checks, relevant build/type checks and
   focused tests for changed code. Test installation/bundling when affected.
   Do not wait for exhaustive per-item live acceptance to develop other items.
2. **B — Test the integrated core:** run the commands below on the complete
   package, plus the CLI/desktop, installation, Web journey, collaboration,
   recovery and key Hook checks listed in the plan. Fix and retest failures.
3. **C — Close gaps:** reuse existing applicable evidence, then test uncovered
   representative Skill/role behaviors and relevant risk/platform boundaries.
   Deep engine/GPU/professional-domain cases need a changed executable behavior,
   known defect or explicit support claim; they are not default per-role gates.

Older specs retain their source requirements and scenario pools. Their exhaustive
case lists do not override this schedule or require every case to run. Map required
migration assertions to evidence and explain deferred optional coverage. Never
reclassify a known required failure as optional just to complete a row.

Record implementation readiness in `tasks/todo.md` independently of final
acceptance. Catalog `partial` can include fully implemented content awaiting live
verification. This distinction does not change the catalog schema or automatically
promote existing entries.

## Maintainer checks

From the repository root, after installing maintainer dependencies:

```sh
npm --prefix toolkit ci --ignore-scripts
npm --prefix toolkit run build
npm --prefix toolkit run typecheck
npm --prefix toolkit run lint:content
npm --prefix toolkit run test
npm --prefix toolkit run test:pack
npm --prefix toolkit run test:browser
```

During A, run the subset appropriate to the change; B uses the integrated suite.
The [development test trigger table](../tasks/plan.md#core-suite-and-timing)
defines that subset and its stopping point. Documentation-only planning changes
need consistency review. Instruction changes need source/content and affected
resource checks, not a rerun of unchanged validator unit tests or a full package
lifecycle for every role. Batch package checks at relevant integration points.
The full regression suite starts in B after A-READY; a batch integration does not
trigger it by itself, and A-READY does not need a duplicate full run. Stop focused
checks once their relevant assertions pass and return to implementation. In C,
name the uncovered assertion or affected evidence before adding a test run.
Build first, then run tests against stable generated resources. `test:browser`
requires an available Chromium-family browser. These commands do not replace
scheduled live host checks or prove native-engine execution.

`lint:content` checks canonical metadata, references, explicit command examples
and the source catalog. `-- --complete` additionally checks complete declarations
and evidence-file presence; it currently fails because migration is unfinished.
Neither mode judges the truth of behavioral evidence. See the exact checks and
limits in [content validation](../docs/content-validation.md).

The retained `.claude` linter and `/skill-test` examples in upstream specs are
migration inputs, not the current Codex maintainer interface. Do not run those
old checks and interpret a result as Codex compliance. No replacement
`game-studio-skill-test` workflow is advertised until its own row is implemented
and verified. `CLAUDE.md` here is retained historical guidance; Codex maintainers
use [AGENTS.md](AGENTS.md) and the current rubric.

## Behavioral acceptance

Use [the Codex rubric](quality-rubric.md) alongside the original domain spec.
Draft a Codex spec using the [Skill template](templates/skill-test-spec.md) or
[role template](templates/agent-test-spec.md). Preserve domain outcomes; explicitly
map changed host mechanics, automation policy and unsupported capabilities.
Do not silently waive an upstream requirement because a current implementation
cannot satisfy it.

For scheduled live tests, use disposable installed-package fixtures. Record the
tested revision/package, relevant host/OS/Node/engine versions, input state,
native observations, process results and expected-vs-observed assertions. Use
content hashes and file snapshots when they prove an actual identity/preservation
claim; avoid repeated whole-tree inventories. Keep concise durable result/log
references, reuse valid evidence and retain failures. Keep instruction review
separate from live behavior. Test the CLI
and desktop independently; delegated fixtures or CLI success alone do not prove
native Skill discovery or desktop compatibility. Human play and approval need
actual human observations.

Only mark a case PASS when its complete assertions are observed. Missing inputs,
capabilities or unrun checks are NOT ASSESSED; contradictions are FAIL; mixed or
incomplete coverage is PARTIAL. Preserve failed attempts with their explanation
and the exact subsequent recheck, rather than replacing them with later success.

## Recording migration progress

- Keep `spec`, source identity, category and original scope intact.
- Move `pending` to `partial` when the canonical target is added. Include required
  references in the package and update content/packed-install coverage.
- Add `codex_spec` pointing to the adapted behavior specification. Record sanitized
  results under `docs/evidence/`; transcripts may be summarized with trace IDs,
  hashes and concrete assertions, without secrets or private source payloads.
- Set `verified` only after full source/domain implementation review and the
  required migration acceptance under plan section 10, including a representative
  live scenario for that item and its applicable core/risk assertions. Account
  for remaining optional source/rubric cases without pretending they ran. Supply
  the catalog evidence paths; static green status or file existence is insufficient.
- Update the corresponding S/A task and any parent gate only when its complete
  acceptance scope is proved. Alias rows require the approved replacement and
  absence of a duplicate active entrypoint. Rules/Hooks/helpers retain their
  separate full inventory and acceptance queues.

No live result or aggregate count in this directory implies permission to
publish, trust Hooks, weaken a sandbox or change another project's files.
