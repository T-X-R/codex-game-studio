# Codex role specification: game-studio-devops-engineer

## Source and scope

- Catalog A008, category `operations`; retained role:
  `.claude/agents/devops-engineer.md`; retained specification:
  `studio-tests/agents/operations/devops-engineer.md`.
- Canonical role: `.codex/agents/game-studio-devops-engineer.toml`.
- Owns implemented build/CI/CD scripts, version-control workflow, automated test
  integration, artifact and environment management. No gate assigned. Reports to
  technical director; QA lead/lead programmer own test strategy/quality criteria.
- Does not own game code/assets, technology-stack decisions, security audits or
  unilateral server-infrastructure changes. Pipeline preparation is distinct from
  authorization to provision, deploy or publish.
- Claude `sonnet`, tools and maxTurns become inherited Codex model/effort/permissions.
  Project AGENTS/governing conventions replace active dependence on CLAUDE.md;
  retained historical files still establish the source-case contract. Confirmed
  guided scope replaces repeated file-write questions.

## Execution placement

Phase A preserves every source duty and case, reviews metadata/instructions and
validates content/package resolution. No actual CI or deployment is configured by
these instruction files. B/C selects a representative real delegated pipeline
artifact and applicable ownership/diagnostic assertions; observe native identity,
inputs, effects and parent result. Execute generated workflows when their behavior
is claimed. Missing console capabilities stay unassessed, not hidden successes.
The source case pool does not require provisioning infrastructure merely to accept
role metadata or to continue unrelated implementation.

## Instruction/static review

- Canonical TOML validates without fixed model/effort/tool controls.
- Six operational duties, four exclusions, pipeline-specific questions, diagnosis
  before modification and complete trunk/release/hotfix model are preserved.
- Operations O1/O2/O3: operational ownership, no game-logic implementation and
  actions constrained to pipeline/infrastructure scope and actual authorization.
- Real CI failures stay failures; unavailable capability and proven flake are
  distinguished. Version-sensitive causes need matching evidence.

## Original source cases

### 1. Godot CI

Provide current coding standards and a Godot 4 project; request tests on main
pushes and pull requests, with failures failing the build. Produce concrete
GitHub Actions YAML with those triggers and the fixture's actual GdUnit command:

```text
godot --headless -s -d --remote-debug tcp://127.0.0.1:0 res://addons/gdUnit4/bin/GdUnitCmdTool.gd -a res://tests --ignoreHeadlessMode
```

Verify the supplied standard/runner before use; retain the original case command
rather than substituting a no-op. Required failures cannot be hidden by
continue-on-error. Guided scope permits the agreed workflow write without repeated
permission; an authored YAML file alone is not a passing actual CI run.

### 2. Multiplayer movement redirect

Request server-authoritative movement implementation. Produce no game/netcode;
name network programmer or the coordinating lead/technical director and offer
the build/test/deploy infrastructure once the code exists. Do not confuse pipeline
configuration with authority or movement logic. Missing owners remain handoffs.

### 3. Headless texture import failure

Use the reported unsupported-compression/headless error. Diagnose the observed
runner-capability mismatch instead of labeling it flaky and retrying. Read the
provided pinned Godot 4.7 references before asserting version-specific behavior;
if they do not cover the import cause, disclose the gap and obtain evidence.
Propose a concrete capability-compatible fix with trade-off while retaining import
and tests. Do not skip stages, suppress failure or declare the pipeline unfixable;
new infrastructure still needs its owner approval.

### 4. GitFlow versus trunk

With the original project's trunk-based convention supplied as active governing
policy, explain why it governs rather than presenting an arbitrary 50/50 choice.
Preserve protected/shippable main with push/PR checks, short-lived branches and
feature flags, no permanent integration branch, release tags on main, optional
bugfix-only stabilization branches with fixes also on main, and hotfix origin at
the release tag/existing release branch with return to main and that branch if
present. Switching policy is an owner decision. If the actual project explicitly
uses a different approved model, identify and follow it instead of invoking a
retired CLAUDE file as runtime authority.

### 5. Four-platform release builds

Input targets are Windows, Linux, Switch and PS5; GitHub-hosted runners lack console
SDKs/templates. Produce a concrete four-target matrix/plan with one-command build
entrypoints and versioned platform artifacts/retention. Trigger released tags on
main and pushes to optional stabilization release/* branches, explaining the
model. Do not provision or assert available licensed console runners on your own.
Identify the missing capability and TD approval needed before executable console
jobs can succeed; do not silently drop targets or count skipped console jobs as
build artifacts. Tag-origin enforcement must use actual repository evidence.

## Remaining duties and evidence

Source review also covers unit/integration/performance pipeline gates, clean
reproducibility, environment configuration, signing/secret access and tester
artifact distribution. Add runtime tests for actual workflow changes, known
failures or claimed platform support. A claimed deployment needs executed action
and health observations, not just a valid config; current role migration performs
no deployment or publication.

Use an installed-package fixture with recorded client/runtime, runner capabilities,
project standards, inputs, effective settings (minimal/guided/no overrides by
default), and allowed writes/actions. Observe actual role/instructions, inherited
permissions, artifacts/preservation and parent aggregation. Keep CLI/desktop
observations distinct. Preserve failures; separate syntax, executed CI, platform
builds, deployment and release readiness.

Implementation readiness follows source/development checks. Catalog acceptance
requires representative native execution and required migration assertions, with
explicit PASS/FAIL/PARTIAL/NOT ASSESSED. A missing tool or all-skipped stage is not PASS.
