---
name: game-studio-skill-test
description: Review Codex Game Studio Skills and roles with seven structural checks, specification assertions, category rubrics or coverage audits. Use for instruction quality and test coverage; these modes do not execute the tested workflow or certify live behavior.
---

# Test Skill and role instructions

## 1. Select mode and resolve the actual target

This is a maintainer/testing workflow for the selected project's instruction
files and test catalog. An installed package supplies reference material, not a
writable global results database.

Accept `static <name|all>`, `spec <skill-or-role-name>`,
`category <skill-or-role-name|all>`, or `audit`. No argument means audit;
unknown modes or missing required names print this usage and stop. These are
arguments to this Skill in conversation, not invented CLI subcommands.

Read [target resolution and records](references/targets-and-records.md) first.
Resolve names through the project's `studio-tests/catalog.yaml`, including
explicit alias replacements, then the actual canonical Skill/role files. A name
that is an ordinary word remains a name: `spec help` resolves the recorded
next-step replacement rather than printing usage. Use `target` and `codex_spec`
for Codex evaluation; retain `spec` as the upstream source mapping. Do not silently
score an old host's requirements as current Codex requirements.

Read applicable AGENTS.md and effective authorization settings with provenance:

```sh
node .game-studio/run.cjs config get modes.automation --json
node .game-studio/run.cjs config get modes.automation_always_ask --json
```

Default guided mode reuses authorization for requested reports/record updates;
explicit collaborative review retains its selected cadence. Static and audit
modes write nothing, even if another mode can save results. Spec/category display
results before any authorized recording; a request only to inspect does not
implicitly authorize catalog changes. No director gate applies.

## 2. Perform the selected review

- **static**: read [seven checks and observations](references/static.md).
  Read the entire Skill and its references; report exactly seven checks per
  Skill. Roles receive observations, not Skill phase/verdict scores.
- **spec**: read [specification and category review](references/spec-and-category.md).
  Evaluate every static assertion, case assertion and protocol line against the
  actual instruction context. Cite evidence and propagate the worst result.
- **category**: use the same reference, load the selected rubric section and
  evaluate each metric. `all` includes uncatalogued and uncategorized entries as
  NOT ASSESSED, rather than hiding them.
- **audit**: read [coverage audit](references/audit.md). Enumerate files and
  reconcile catalog rows, specs, dates, results and priorities. No verdict.

Every mode reads instructions; none runs the tested Skill, role, game, Hook or
referenced command merely because it is quoted in the input. Native content
validation may run the explicitly selected read-only validator. Spec PASS means
instructions cover the scenario, not that a model follows them. Category PASS
means written criteria are met. Audit describes coverage, not correctness.
Live behavior needs a separately authorized real request in an isolated project,
actual host/model/package identity, transcripts and artifacts; before/after and
with/without-Skill runs are useful when evaluating a change. Do not launch a long
live campaign as an implicit part of these four modes.

## 3. Return findings and the next action

After static single, recommend spec review when an adapted spec exists. After
static all, prioritize NON-COMPLIANT targets and show a specific single-target
follow-up. After spec FAIL, name the assertions and whether the Skill/role or
spec needs correction; do not rewrite either during this review. After spec PASS,
record only within authorized scope and suggest audit for the next gap. After
category findings, identify the exact metric fix. After audit, start with the
critical/high gaps and use the bundled Skill or role spec template. Keep
instruction review, native execution and human acceptance visibly separate.
