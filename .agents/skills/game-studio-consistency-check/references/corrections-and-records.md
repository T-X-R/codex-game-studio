# Corrections and records after analysis

The report precedes any write. Respect effective automation/always-ask settings
and the user's concrete scope. Guided mode reuses existing authorization for
routine named outputs; collaborative mode presents the proposed registry update,
new-entry additions and conflict-log append for approval. Treat these as separate
choices/effects, even when offered together. A read-only request forbids all of
them. New values/owners/design intent and consequential scope/schema decisions
remain pending until the owner resolves them. Autonomous mode does not invent
that authority or silently accept risk.

## Registry patches

For stale entries, name `design/registry/entities.yaml`, the entries and exact
proposed attributes before mutation. For newly encountered names, show source,
values and the more-than-one-GDD evidence; only actual cross-system facts qualify.
A failed unknown-name precondition is not an authorization to create that entry.

**Reread the current registry before every patch.** Find the entry in its actual
section and anchor on its current text, preserving concurrent referenced_by,
other entries, metadata and unknown fields. Do not rewrite the registry from the
initial snapshot. If another session changed the same attribute/owner, reconcile
the decision before applying it. Append a new entry after the current last entry
of its own section, including entries added since the first scan.

- Stale update: change only the approved value/attribute, set `revised` to today's
  date, and retain a YAML comment `# was: <old value> before <date>`.
- New entry: preserve the schema/header's required name, status, source,
  referenced_by, added date and kind-specific attributes. Quote YAML values as
  required; never import commented example values as real facts.
- Never delete registry entries. Authorized retirement uses `status: deprecated`
  only after actual evidence it was removed from all relevant GDDs; absence of
  a read is not removal. Preserve its history.

Resolve `studio/scripts/registry.mjs` via the pinned CLI resource path and run:

```sh
node <returned-registry-script-path> --project <game-root> validate
```

Inspect actual states/diagnostics, not only exit code: fix every DUPLICATE,
STATUS, LAYOUT or PATH_MISSING finding introduced for an entry/path changed by
this write, along with other introduced structural errors. Name unrelated
existing findings without silently repairing them. The helper is read-only and
`qualityAssessed:false` is not semantic agreement. Missing/failed validation must
be stated; reread the changed entries against the live header as a limited
fallback, retain unverified validation as open, and do not claim a clean pass.
Recheck affected comparisons and verify the saved fields before claiming correction.

## Conflict history

Every confirmed CONFLICT is eligible for an append to
`docs/consistency-failures.md`, whether fixed or still unresolved. Stale-only or
unverifiable findings are not conflict-log entries. Name the path and number of
entries in the authorized changeset; if not authorized, offer the append after
analysis. A missing file is a reason to create the approved log, not to discard
history. If declined/read-only, state that conflicts were not logged.

Create an absent authorized file with:

```markdown
# Consistency Failure Log

<!-- Maintained by game-studio-consistency-check. -->
<!-- One entry per detected conflict, in chronological order. -->

| Date | GDD A | GDD B | Conflict Type | Status |
|------|-------|-------|---------------|--------|
```

Append, preserving existing history, one entry per actual conflict:

```markdown
### <YYYY-MM-DD> — game-studio-consistency-check — CONFLICT
**Domain**: <system domains>
**Documents involved**: <source GDD> vs <conflicting GDD>
**What happened**: <named fact, attribute and differing values>
**Resolution**: <actual fix or Unresolved — manual action needed>
**Pattern**: <generalized lesson supported by this conflict>
```

Do not append duplicate entries merely because a completed run is resumed; inspect
existing history and distinguish new findings from updates to the same event.
A log entry is not proof the contradiction was fixed.

## Recovery breadcrumb

Adapt the source's shared active.md append to the installed checkpoint workflow.
Only when checkpoint recording is in scope, resolve/read `studio/docs/recovery.md`,
read `checkpoint show --json`, preserve current narrative/constraints, and save a
uniquely owned project-relative draft using the observed expected hash. The
coordinator alone owns this transaction; a conflict requires reread/reconciliation.

Retain date, GDD count, conflict count, real verdict, unresolved next action and
`Log: docs/consistency-failures.md`, stating whether that log was actually written,
already existed, or was not written. Do not invent a report path this workflow
never creates. Verify any saved files before claiming success. Without checkpoint
scope keep the breadcrumb in the final response; precondition NOT ASSESSED exits
never create it. No Hook trust or host-permission changes accompany recovery.
