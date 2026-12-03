# Legacy configuration migration

A legacy project needs conversion when project.yaml is absent and at least one of
production/stage.txt, production/review-mode.txt, or technical preferences with
real migratable values exists. Read the original import preference path in the installed configuration guide:

```sh
node .game-studio/run.cjs resource path studio/docs/configuration.md --json
```

Preserve that file as data. Template prose
such as Required Tests is not a configured value. Migratable keys cover engine,
language, rendering, physics, platform/input, naming, performance, test framework,
coverage and specialists; `[TO BE CONFIGURED]` is unconfigured.

The converter is a deterministic runtime dependency, not a prose rewrite. The
adoption audit needs a read-only preview, an explicit conversion producing
project.yaml plus production/migration-report.md while retaining all legacy files,
and a separate finalize invocation after report review. Do not execute retained
.claude scripts or hand-migrate via individual config writes.

Use the installed command's schema first; an older runtime that lacks it remains
NOT ASSESSED and needs an explicit toolkit upgrade. Before attachment use the
installed global CLI; after attachment the pinned launcher is available:

```sh
game-studio config migrate --project . --dry-run --json
game-studio config migrate --project . --json
node .game-studio/run.cjs config migrate --project . --finalize --dry-run --json
node .game-studio/run.cjs config migrate --project . --finalize --json
```

During the audit run only the first preview (or its pinned-launcher equivalent).
Read action/reason, mapped preserved values, warnings, manualReview and unmigrated
values. changes lists mutations; readGuards are only concurrency checks. A noop
is not a conversion; a refused plan requires reconciliation, never manual bypass.
In the first-action phase, show the concrete project.yaml/report changes and
confirm or reuse authorization, then run conversion. Verify both actual outputs;
conversion retains all legacy files. For a project without the launcher, do this
before attach, which refuses to hide legacy settings behind generated defaults.

Tell the user to read production/migration-report.md. Finalize is a separate,
consequential file-deletion decision, never implicit in approving conversion. Its
required contract is all-or-none preservation verification before removing only
production/stage.txt and production/review-mode.txt. A mismatch deletes nothing
(exit 4 in the retained source contract); technical preferences always remain
because Forbidden Patterns and Allowed Libraries have no YAML equivalent.

Interpret coexistence precisely:
- Genuine disagreement between primary and legacy values requires the owner's
  authority choice; preserve the refusal, never choose whichever file is newer.
- Agreement plus an existing migration report means conversion already ran:
  report review/finalize is next, not a second conversion (source exit 3).
- Agreement without a report can be ordinary synchronized mirrors; it is a
  successful no-op, not a split-brain conflict or a reason to delete the mirror.
- Existing YAML without legacy data, or no legacy data and no YAML, needs no
  conversion. Missing optional review mode must remain unset, not pinned to lean.

Keep explicit legacy review choices (including the documented none→solo rename)
and explain that an explicit review_mode outranks rigor. Do not invent new mode
choices. Unknown enum values, nonnumeric budget prose and custom sections require
visible warnings/manual review, never silent coercion or discarded legacy data.
