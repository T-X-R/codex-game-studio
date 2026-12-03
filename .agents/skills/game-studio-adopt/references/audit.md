# Audit actual structure, configuration and infrastructure

Check each in-scope file's internal structure, not presence alone. Missing or
unreadable required inputs produce unassessed entries with reasons, not a fabricated
format defect or clean compatibility. Respect effective system workflow overrides
via `config get modes.workflow --system <system-stem> --json` where applicable.

## GDDs and minimal brief

For every discovered GDD (including nonstandard paths), run separately:

```sh
node .game-studio/run.cjs check <actual-gdd-path> --kind gdd --json
```

Never use the no-path sweep to stand in for individually discovered files. Read
`files[].present`, `absent`, `placeholder`; Detailed Design satisfies Detailed
Rules. A command/discovery error means “could not audit [path]”, not all sections
missing. Presence is not quality: spot-check short/empty/stub bodies as needed.

| Workflow | Required sections |
| --- | --- |
| full | Overview, Player Fantasy, Detailed Rules, Formulas, Edge Cases, Dependencies, Tuning Knobs, Acceptance Criteria |
| standard | Overview, Detailed Rules, Edge Cases, Dependencies, Acceptance Criteria; Formulas when the system defines rates/curves/thresholds/costs or other numeric rules. Player Fantasy and Tuning Knobs are advisory. |
| minimal | Audit design/game-brief.md: Pitch, Core loop, Goal & fail state, Features (legacy MVP), Out of scope, Build order, all substantive. Other brief fields optional. No expected GDD/ADR/UX gaps. Existing GDDs may be checked at the standard bar, strictly advisory. |

Use the installed `studio/templates/game-brief.md` resource for accepted legacy
brief aliases. The GDD status header accepts optional blockquote `>` before
`**Status**:`. Valid statuses: Draft, In Design, Designed, In Review, Approved,
Implemented, Needs Revision. Do not flag template-produced blockquotes as absent.

## ADRs, systems index and stories

At non-minimal tiers, inspect in-scope ADRs. At standard, critical Foundation ADRs
are required; apply the relevant workflow's optionality to other decisions rather
than forcing the full architecture bar.

| Missing ADR section | Severity |
| --- | --- |
| Status | BLOCKING |
| ADR Dependencies | HIGH |
| Engine Compatibility | HIGH |
| GDD Requirements Addressed | MEDIUM |
| Performance Implications | LOW |

Record actual status and present/missing sections for each ADR. Existing optional
artifacts can still have advisory format findings; do not promote them to required
minimal gaps.

For an in-scope systems index, verify System name, Layer, Priority, Status columns.
A parenthetical Status such as `Needs Revision (see notes)` is BLOCKING for exact
matching. Valid cells are Not Started, In Progress, In Review, Designed, Approved,
Needs Revision; flag unknown values. Missing columns impair the actual consumers.

For each story, check Manifest Version header (LOW if absent), a TR reference
matching `TR-[a-z]+-[0-9]+` (MEDIUM if absent), an ADR reference, readable Status,
and checkbox Acceptance Criteria. A completed `[x]` criterion is still a criterion;
do not mark a completed story empty. Describe impacts of missing ADR/status/criteria
from the actual consumer instead of inventing an unsupported severity default.
The lack of new tracking fields does not justify regenerating active/done stories.

## Infrastructure

| Missing input | Severity |
| --- | --- |
| docs/architecture/tr-registry.yaml | HIGH |
| docs/architecture/control-manifest.md | HIGH |
| Manifest Version in control-manifest header | MEDIUM |
| production/sprint-status.yaml | MEDIUM (Markdown fallback remains possible) |
| Recorded project.stage or legacy stage fallback | MEDIUM |
| docs/engine-reference/<engine>/VERSION.md | HIGH |
| docs/architecture/requirements-traceability.md | MEDIUM |

At minimal, only the engine-reference row applies. Scope-specific modes inspect
their families, with engine-reference/config/migration common to all modes.

## Raw configuration audit, alongside effective settings

```sh
node .game-studio/run.cjs resource path studio/docs/configuration.md --json
```

Read project.yaml and technical preferences: native docs/technical-preferences.md,
then the retained legacy preference path when present (resolve
`studio/docs/configuration.md` with the resource command below). Legacy
files are user migration data, never an executable runtime dependency. A real value
in primary or applicable legacy input counts as configured; `[TO BE CONFIGURED]`
does not. Preserve actual precedence, invalid-value warnings and disagreements:
effective defaults are not proof the user configured a legacy field.

- Engine name/version/language/rendering/physics missing from all actual sources:
  HIGH, explain affected engine/ADR checks.
- Naming conventions missing: MEDIUM.
- Performance budgets missing: MEDIUM; invalid/non-numeric prose is visible, not
  an assumed default budget.
- Forbidden Patterns and Allowed Libraries: LOW if empty, as they start empty by
  design and have no project.yaml equivalent.

Run the [migration check](migration.md) for actual legacy inputs. Do not set
modes.review_mode during audit or adoption reporting.
