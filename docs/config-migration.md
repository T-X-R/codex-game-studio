# Legacy configuration migration

For a v1 project without project.yaml, run the installed CLI before attachment:

```sh
game-studio config migrate --project ./my-game --dry-run --json
game-studio config migrate --project ./my-game --json
```

Preview is read-only. Conversion creates project.yaml and
production/migration-report.md in one guarded transaction, retaining the original
files. Attach refuses to generate default configuration over detected legacy
settings. Read the report, resolve warnings, then attach/restore normally.

Stage, review mode, engine, platform/input, naming, budgets, testing, coverage and
specialist preferences are mapped from the retained inputs. The legacy preference
file and docs/technical-preferences.md are supported; conflicting configured
values in both files require reconciliation. None becomes solo for review mode.
No new rigor/workflow defaults are pinned; the report explains the native minimal
default and explicit review precedence. Unknown enum values remain raw with
warnings. Numeric prose, invalid integer/range values, custom sections and
unresolved legacy role identifiers require manual review. No role is dispatched.

The response distinguishes action/reason, actual changes, preserved values,
warnings, manualReview and unmigrated inputs. readGuards are concurrency checks,
not writes. Noop is not a completed conversion. Existing matching YAML and legacy
mirrors need no migration; matching mirrors plus an existing report require report
review/finalization. Genuine disagreements are blocked with exit 4. This normalizes
the source script's coexistence exit 3 to the toolkit's conflict contract.

After reviewing the report and authorizing retirement separately:

```sh
game-studio config migrate --project ./my-game --finalize --dry-run --json
game-studio config migrate --project ./my-game --finalize --json
```

Finalization verifies preserved mapped settings and removes only legacy stage and
review-mode files. Mismatches or stale inputs abort the transaction. Technical
preferences remain because their unmapped prose still matters. Conversion does not
authorize finalization. Backups/recovery use the existing installation transaction.

This bootstrap command runs the explicitly invoked CLI version and requires the
project directory explicitly when not run at its root; it works before runtime
attachment and does not install or change the runtime pin. An attached project's
`node .game-studio/run.cjs config migrate ...` uses that project's pinned runtime.

The native port fixes source grep prefix/path comparisons, unsafe scalar quoting,
multiline single-value data loss, unverified finalization and report overwrites.
Markdown examples/comments cannot become live preference values. Source parity
covers ordinary mappings and coexistence/finalization outcomes; these intentional
corrections are separately tested, not described as identical source behavior.
