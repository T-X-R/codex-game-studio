# Shared register format and arithmetic

Read and edit docs/tech-debt-register.md, preserving unrelated text and all historical
rows. The story-done workflow writes this same schema; do not create a second format.
A new file starts:

```markdown
## Technical Debt Register
Last updated: [Date]
Total items: [N] | Estimated total effort: [T-shirt sizes summed]

| ID | Category | Description | Files | Effort | Impact | Priority | Status | Added | Sprint |
|----|----------|-------------|-------|--------|--------|----------|--------|-------|--------|
| TD-001 | Code Quality | [debt and why accepted] | [paths] | S | High | — | Open | YYYY-MM-DD | Backlog |
```

All writers use all ten columns in this order. ID is one above the largest existing
TD number, minimum three digits, TD-001 initially; never reuse an ID. Category is
Architecture / Code Quality / Test / Documentation / Dependency / Performance,
without “Debt”. Description includes what and WHY. Files are comma-separated paths,
or — without a single file. Effort S/M/L/XL and Impact Low/Med/High/Critical may be
— when unjudged (scan/story-derived observations must not invent them). Priority is
— until prioritize. Status starts Open; Resolved YYYY-MM-DD records the fix date;
Accepted — reason is a conscious disposition. Added is the original written date,
not reset during updates; Sprint is planned sprint or Backlog. Escape literal pipes
and newlines in cells. Refresh Last updated and actual totals after writing. Show
size buckets (e.g. 2 S + 1 M + 1 unknown), not fabricated total engineer-days.

Native observation commands (use the attached version's help to confirm availability):

```sh
node .game-studio/run.cjs resource path studio/scripts/registry.mjs --json
node <registry-path> --project . next-id td
node .game-studio/run.cjs debt score --json
node .game-studio/run.cjs debt score High XL --json
node .game-studio/run.cjs debt stats --since YYYY-MM-DD --until YYYY-MM-DD --today YYYY-MM-DD --json
node .game-studio/run.cjs debt match --file src/example.gd --category 'Code Quality' --json
```

Resolve the returned registry resource path before using it. Debt register commands
support project-relative --register for nondefault registers; the score pair does
not accept --register. The registry helper next-id
uses the canonical registry. They read, never mutate or issue a workflow verdict.
If not provided by the attached version, report the concrete missing capability;
read the actual register and apply the same arithmetic directly for this workflow,
without claiming the native helper ran or calling retained legacy scripts.

Impact Low=1, Med=2, High=3, Critical=4; effort S=1, M=2, L=3, XL=4. Round half-up to
one decimal: Low/XL=0.3, High/XL=0.8. The displayed score governs sorting. Legacy
case variants and Medium normalize; empty/dashes mean not judged, unrecognized values
stay unscored with an explanation. Open rank excludes Resolved/Accepted/other rows,
but sorting/scoring does not discard those historical rows. Re-read before write
and recheck next ID/matches so a concurrent addition cannot be overwritten.

The reader maps column names, preserves escaped pipes and exposes malformed rows,
duplicate IDs, missing columns, unknown statuses/values. These are assessment limits,
not permission to drop or repair historical data silently. Resolve any ambiguity
that would make the proposed write lose or misattribute a row before applying it.
Helper match normalizes category spelling/trailing Debt and leading ./ or backticks
on a path, tests exact comma-delimited file membership and Open state; inspect the
row's description for same-kind scan matching. More than one candidate is not an
automatic merge decision.

Stats show all row state counts; Open category and S/M/L/XL/unknown/other buckets;
Added and Resolved dates within inclusive since..until; net added−resolved; missing
dates; per-Open-entry age in days and Sprint. Optional --older-than N uses strictly
more than N days, never “N sprints”. Without a window, window totals remain unknown.
Use actual sprint records to establish current period and three-sprint aging; warn
about incomplete data before interpreting net counts as the full trend.
