# Cross-GDD review scope observations

Development builds provide `game-studio review scope --project ROOT --json`.
This read-only replacement for review-scope.sh reports actual direct system GDDs,
the lexically latest `gdd-cross-review-*.md` report, changed existing documents and
their declared first-level dependencies. It does not review design quality or write
a report. `qualityAssessed` is false even when the change set is empty.

Only direct regular `.md` files under `design/gdd/` are considered. Source governance
exclusions remain: game-concept, systems-index, game-pillars, gameplay-tags,
fixture-swap-ledger, entity-registry and sound-bible. Cross-review reports are not
system documents. Links and nested directories are not included.

With no previous report, `fullReviewRequired` is true and `changed` contains every
current system GDD. The source's early return leaves dependencies empty in this
case. Zero system files mean no observed design input, not a successful full review.

For a report with reachable Git history, its latest commit is the baseline. The
result combines changes since that commit with staged/working/untracked observations,
retaining only currently existing system GDDs. NUL-delimited paths preserve spaces,
Unicode and rename targets; nested game projects resolve repository-relative status
paths back to their own root. Deleted documents are outside this helper's returned
current-document set; the consuming review may need separate deletion analysis.

When Git/history is unavailable or the report is uncommitted, `basis: mtime` and
an explicit warning identify the lower-confidence fallback: include files strictly
newer than the report. This cannot establish a historical diff. Report ordering
assumes the consumer's ISO-dated filename convention.

If a known-baseline scan fails, output is truncated/malformed or a changed file
cannot be read completely, the command returns `not_assessed`, exit 3,
`basis: unavailable` and `changed: null`. It never converts that failure into a
successful empty change set. Files are not locked; concurrent edits can affect a
read-only observation and any observed read failure is retained.

Dependencies preserve the source parser: second-level headings beginning with
Dependencies (including numbered headings), followed by ASCII `.md` filenames.
They are declarations, not proof the target exists or transitive graph expansion.
The helper invokes Git without a shell, optional locks, external diff, textconv or
fsmonitor; output and execution time are bounded. It does not fetch or change refs.

`review-scope.test.mjs` uses isolated Git fixtures without Bash. The separately
invoked `review-scope-parity.mjs` compares actual Git, mtime and full-scope source
fixtures. Host workflow and platform acceptance remain separate requirements.
