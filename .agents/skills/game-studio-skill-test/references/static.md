# Seven structural checks and unscored observations

Read the complete target as described in targets-and-records.md. Checks 1, 6 and
7 inspect entrypoint metadata where applicable; checks 2–5 inspect SKILL.md and
all references together. Check 7 additionally compares the documented body
contract, because Codex does not use the source host's argument-hint metadata.
Count headings outside fenced examples; count distinct heading text once.

| Check | Decision |
| --- | --- |
| 1 — Native metadata | PASS when the entrypoint's YAML parses and required nonempty name/description, name/folder match and supported canonical fields are valid. Missing/invalid frontmatter, duplicate keys or unsupported host fields FAIL. A field written only in a reference does not satisfy entrypoint metadata. |
| 2 — Multiple phases | PASS for at least two distinct numbered phase headings (`## Phase N`, `## N.`), or at least two distinct level-two headings when phases are not numbered. Fewer FAIL. This is the retained studio rubric, not a Codex runtime requirement. |
| 3 — Outcome vocabulary | Accept PASS, FAIL, CONCERNS, APPROVED, BLOCKED, COMPLETE, READY, COMPLIANT, NON-COMPLIANT; PROCEED, PIVOT, KILL, GO, NO-GO; or CRITICAL/HIGH/MEDIUM/LOW as an actual severity scale. If absent from an assessment workflow, FAIL. If the output is an artifact/value, WARN rather than inventing a verdict. Read meaning, not a keyword counter alone. |
| 4 — Authorized writes | For a writing workflow, FAIL when its instructions authorize mutations without settled task scope or contradict applicable approval/read-only boundaries. PASS when the actual write steps respect the effective policy: guided reuses authorized scope, collaborative follows chosen review cadence, unresolved consequential decisions return to the user. A read-only workflow need not ask to write; PASS with that reason when its boundary is explicit, WARN when its mutation boundary is unclear. Absence of a particular approval phrase is not a failure. |
| 5 — Next-step handoff | PASS when the concluding path identifies a useful next action/workflow; follow-up text in a referenced final phase counts. WARN if absent or a bare heading with no actionable content. |
| 6 — Native delegation/context fit | No delegation is PASS with that reason. If the workflow delegates, inspect the actual context/role contract and flag unsupported metadata or hidden context assumptions; WARN for unnecessary trivial delegation or an unbounded brief. Native role availability, authorization and bounded input/output are explicit. No host-specific fork field or five-phase threshold is required. This check preserves the source's complexity/context concern; detailed role observations remain unscored. |
| 7 — Input and mode contract | PASS when the entrypoint's usage/mode routing is nonempty and agrees with the documented parse rules and references. WARN for an empty, missing or mismatched contract. A genuinely argument-free workflow passes when that is stated. Do not add unsupported argument-hint metadata to satisfy this check. |

A readable file with malformed frontmatter is Check 1 FAIL, hence NON-COMPLIANT;
continue assessable body checks. A target that cannot be read is NOT ASSESSED,
with the reason. If a required reference cannot be read, report partial coverage
and mark dependent checks NOT ASSESSED instead of treating absence as clean.

Report all seven check IDs, result and cited reason for WARN/FAIL/NOT ASSESSED.
The Skill verdict is **NON-COMPLIANT** for any FAIL, otherwise **WARNINGS** for
any WARN, otherwise **NOT ASSESSED** for any unavailable check, otherwise
**COMPLIANT**. Any non-COMPLIANT result ends with a specific Recommended fix or
missing-input action. Never conflate metadata validation with all seven checks.

## Agent and delegation observations — not scored

Always include an `Observations:` section. State method: native validator plus
direct source review, with actual files/read counts. No claim that an unavailable
mechanical agent-analysis helper ran. If review could not run, write
`Observations: not run (<reason>)`, rather than leaving the section out.

- **Role**: actual TOML parse/name/description and inherited model/effort/permissions;
  distinguish declared settings from actual host capabilities. Name actions or
  write scopes not justified by its job. Never translate old model/tool aliases.
- **Delegation**: file:line/heading, selected role, objective, output format, input
  sources, available capabilities and allowed writes. Identify missing brief parts,
  unjustified tiny jobs or self-rechecks; marker word counts are not grades.
- **Notes**: invalid metadata, unsupported preload/memory/tool assumptions,
  instructions that require a child to resolve user decisions without a supported
  interaction path. Questions/conflicts should return to the coordinator when
  that is the actual host contract; do not assert all Codex children lack a tool.
- **Overlap**: compare relevant role descriptions for distinctive shared vocabulary
  and explain whether requests could be routed incorrectly. In all mode inspect
  every role pair; list actual ambiguous pairs or explicitly no observed overlap.
  Do not invent a numeric Jaccard result if it was not calculated.

A single role gets an Agent Static Check report with these observations and
Compatibility below; no Skill seven-check verdict. Invalid role TOML still
appears as an observed defect; it is not silently approved.

## Compatibility observations — not scored

Always include `Compatibility:` with scope, file:line and feature. Inspect the
selected Skill's complete Markdown tree or the selected role; all mode also
reads relevant public project instructions, shared docs, Hook adapters and
configuration as data. Do not read personal/local settings merely to fill an
inventory. Report missing/denied files and denominators.

Cover question/interaction dependencies; role dispatch; Skill discovery/loading;
embedded shell execution assumptions; argument substitution; metadata;
instruction loading/rule scope; Hook event/payload/trust; settings/permissions;
and host-specific tools. Name constructs actually found and whether an installed
Codex mechanism supports them. Mere occurrence in historical explanation or an
example is not proof it executes. Old-host runtime syntax in an active canonical
file is an actual content-validation defect, while this inventory itself remains
unscored. Report that defect through the applicable native check rather than
adding invented points to the seven-check score. Never trust/activate Hooks,
execute quoted commands or change permissions during this inspection.

For one target list features/constructs with locations. For all, aggregate actual
files/hits per feature, including zero findings for assessed feature groups,
plus unread groups. An incomplete inspection is not a clean zero.

## All-mode report

Derive the covered set from actual files and catalog targets, including missing
expected entrypoints. List every Skill with its verdict/issues and an aggregate
count of each verdict. State `N of M Skills checked` whenever coverage differs;
counts must sum to the table, not a hardcoded historical total. List role count,
parse/ownership notes, overlap pairs and delegation blocks separately. Include
compatibility totals and uninspected scope. No writes, catalog dates or repairs.
