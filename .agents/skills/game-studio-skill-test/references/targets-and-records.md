# Targets, context and records

## Resolve files, names and context

Work in the explicitly selected project/maintainer root. Enumerate
`.agents/skills/*/SKILL.md` and `.codex/agents/*.toml`; include directories with a
missing entrypoint as unreadable candidates. Resolve a source name, canonical
name or explicit alias through `studio-tests/catalog.yaml` first. Use the matching
`skills` or `agents` row's `target`, not a guessed historical path. With no row,
use the existing canonical file; if both a Skill and a role share the name,
resolve the ambiguity rather than choosing one. If neither exists, report that
it is neither a Skill nor a role in those roots. No missing-Skill error for a role.
Retired aliases are aliases, not duplicate active workflows or coverage gaps.

If `CCGS Skill Testing Framework/catalog.yaml` exists, say first that the old
folder was renamed `studio-tests/` in upstream 1.2.0; this workflow reads only
`studio-tests/`. Ask the owner to migrate any personal specs through the project's
upgrade guidance; do not move or overwrite them automatically.

Read SKILL.md plus **every file in its references tree**, not only files linked
by the entrypoint. Read additional executable/templates as data when an assertion
actually concerns them. Roles use their full TOML `developer_instructions` and
explicitly required resources/Skills. Read applicable AGENTS.md and the referenced
coordination, coding, gate and other instructions needed by the scenario. Cite
which files are actually available; do not assume automatic imports, Skill preload,
parent conversation inheritance or unavailable host tools. A specific role cannot
override higher-priority instructions or the user's scope. Report contradictions.

The canonical metadata profile is the project's convention: Skill YAML has
nonempty `name` and `description`, optional mapping `metadata`, matching
`game-studio-*` folder name; roles have `name`, `description`,
`developer_instructions` only. This is not a universal claim about all Codex
versions. Unsupported user-owned namespaces remain outside native content-check
coverage unless independently reviewed under their own applicable profile.

## Available validators and missing capabilities

In an attached project, run the actual read-only installed validator:

```sh
node .game-studio/run.cjs check --kind content --json
```

It covers actual installed toolkit entrypoints, nested Markdown references,
canonical metadata and literal command examples; it lists excluded namespaces
and reports `checkedSources`, issues and `behaviorVerified: false`. It does not
score the seven semantic checks, the rubric, native discovery or live behavior,
and does not inspect the maintainer source catalog. Report relevant target issues
separately from unrelated project issues. Do not claim all targets passed from a
filtered result when the full command failed.

In the maintainer checkout with a current built runtime,
`npm --prefix toolkit run lint:content` also checks the source catalog and
inventory. Do not rebuild or run whole suites merely to review instructions;
if the required validator/runtime is unavailable, say which check was not run.
A malformed readable YAML/TOML file is a defect; a denied read is missing evidence.
There is no native semantic-spec runner, score updater or automatic improvement
command here: Codex performs the stated reading, edits and comparisons explicitly.
Never substitute execution of old host scripts or invent a command to fill a gap.

## Save actual reviews without rewriting history

Static and audit do not write results or dates. Spec and category first display
findings, proposed report path and exact catalog row/fields. Reuse an explicit
request to record those results in guided mode; otherwise offer recording and
wait for the user's choice. Honor a decline/read-only request. Collaborative
mode asks at its selected boundary. Save reports under
`studio-tests/results/skill-test-<spec|category>-<name>-<date>.md`; use a distinct
suffix for a repeat run, preserving previous failures and user edits.

The report identifies target/type, actual paths and content identity, spec/rubric,
date, settings and sources, reviewed context, per-assertion/metric results,
counts, overall result and limitations. Set `assessment: instruction` and record
observed behavior separately as NOT ASSESSED unless an existing cited live record
actually proves it. Do not synthesize missing runtime evidence.

Preserve historical `last_static`, `last_spec`, `last_category` and associated
results. Record new Codex instruction checks under the selected row's
`codex_checks.spec` or `codex_checks.category` mapping with `date`, `result`,
`report` (the actual project-relative saved path), and `assessment: instruction`.
For spec use PASS/PARTIAL/FAIL/NOT ASSESSED; category uses
PASS/WARNINGS/FAIL/NOT ASSESSED. These fields are review records, not acceptance.
Do not change source `spec`, target, category, priority, `codex_spec`,
`migration_state`, or acceptance `evidence` merely to record a check.

Before writing, re-read the targeted catalog entry and existing report. Apply a
scoped YAML edit preserving unrelated rows, comments and fields. Validate the
written mapping and referenced report; use the maintainer validator when present.
A concurrent change requires reconciling the actual row, not replacing the entire
catalog from a stale snapshot. Never write results into resolved package resources or change the installed bundle's catalog/rubric. Missing project catalog/row is reported; do not invent one
or silently create a catalog. A report-only write may proceed if authorized,
with catalog recording explicitly unavailable. If one write fails, report the
actual saved artifact and pending update instead of claiming both succeeded.
