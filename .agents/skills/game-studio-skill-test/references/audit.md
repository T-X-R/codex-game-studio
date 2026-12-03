# Read-only coverage audit

Read the project's `studio-tests/catalog.yaml`; if absent, report first-run state
and still enumerate actual Skills/roles. Reconcile both filesystem sets and
catalog targets. Include uncatalogued targets by name, and expected-but-missing
files as gaps. Exclude only explicitly recorded retired aliases as duplicate
entrypoints; show their replacement rather than counting them as missing Skills.

For each Skill collect canonical target, category, adapted-spec existence at
`codex_spec`, historical source `spec` separately, priority, native instruction
review dates/results from `codex_checks`, and retained historical dates/results.
For an uncatalogued target, a matching file under `studio-tests/skills/` may be
listed as a discovered but unlinked spec; do not silently treat it as the catalog's
adapted spec. Distinguish existing, missing, absent field and unlinked.

For each actual or catalogued role do the same using the actual role spec path
(the adapted folder can be `studio-tests/roles/`, not an assumed old tier folder).
Filesystem roles missing from the catalog remain visible. Blank historical/native
fields are `never`/`—`, not pass. Report observed acceptance/evidence separately
from these instruction reviews; file existence alone does not prove evidence.

Output date and two tables:

- SKILLS: name, category, target present, adapted spec, historical source spec,
  last static/spec/category review and result, priority, uncatalogued/missing note.
- ROLES: name, category, target present, adapted spec, historical source spec,
  last spec/category review and result, uncatalogued/missing note.

Show actual totals, spec counts, never-reviewed counts, numerator/denominator
and percentage for each kind. The denominator is the reconciled covered set,
with actual installed count and missing expected count shown, not a historical
constant. Zero targets yields `0/0 — no targets`, not a fabricated 100%.
List the top five critical/high-priority missing-spec gaps, stating when priority
is unknown. Counts must reconcile with the tables.

No verdict, writes, new catalog, record updates or repairs. Recommend static all,
category all, a specific spec review or creation of the highest-priority missing
spec. Template resources are available without a maintainer checkout:

```sh
node .game-studio/run.cjs resource path studio/testing/skill-test-spec.md --json
node .game-studio/run.cjs resource path studio/testing/agent-test-spec.md --json
```

Read the resolved template only when drafting is requested; an audit does not
create specs by itself.
