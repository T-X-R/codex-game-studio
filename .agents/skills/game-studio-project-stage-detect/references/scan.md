# Scan artifacts and determine independent stage indicators

Run first:

```sh
node .game-studio/run.cjs check --kind artifacts --json
```

Use the default all-phase catalog, preserving PRESENT, ABSENT, SHORT, PATTERN_MISS,
NO_CHECK and unavailable/unknown observations. Presence is not quality or a stage
verdict. Continue with these bounded inspections rather than treating the catalog
as a complete domain review:

| Area | Required observations |
| --- | --- |
| Design | Concept (or minimal brief), pillars, systems index, GDD count; designed systems versus total indexed systems; GDD required-section completeness; narrative and level document counts |
| Code | Actual source-file count across the resolved root's languages, approximate LOC, directories with at least 5 source files as major-system indicators, counts for core/gameplay/ai/networking/ui where present |
| Production | Active sprint plans, milestone definitions and roadmap; at minimal, completed stories against the brief's Build order instead of missing sprint paperwork |
| Prototypes | Prototype directories, presence of README/documentation, evidence of active versus archived work; timestamps alone do not prove lifecycle state |
| Architecture | ADR count and actual architecture overview/index |
| Tests | Test-file count at the resolved root and an explicitly labeled coverage heuristic only where actual comparable code/test units support it; execution evidence separately |

For GDD structure, inspect each actual path with
`node .game-studio/run.cjs check <path> --kind gdd --json`, apply tier requirements,
and inspect content needed for substantive completeness. A missing/read-error
result is a failed observation, not eight missing sections. Exclude generated,
vendor, engine-cache and tool/framework files from game source counts. Respect
actual engine root resolution and excluded directories; do not substitute an
unrelated `src/` or count tests as game code. If the root is unresolved, the code
count and dependent Production check are NOT ASSESSED, never zero.

## Configured stage

Report actual `project.stage` and provenance from project.yaml, else the legacy
production/stage.txt fallback, else not set. Invalid/ignored values and conflicts
remain visible. It is the authoritative recorded stage, not evidence that every
artifact expected at that stage exists. Never write a guessed stage.

## Observed stage

Evaluate the most advanced supported rule first, regardless of a configured stage:

1. Production: at least 10 source files, with actual development context.
2. Pre-Production: engine configured and fewer than 10 source files.
3. Technical Setup: systems index exists and engine is not configured.
4. Systems Design: concept exists but systems index is missing or incomplete.
5. Concept: no concept exists.

At minimal workflow the brief provides concept evidence; full GDD documentation is
not required. Polish and Release require explicit configuration; do not infer them
from file counts. Show their recorded status separately from lower artifact-based
indicators. If a rule's required count/check is unknown, do not silently skip to a
confident lower stage; describe the supported candidate and the unresolved higher
rule. Evidence that fits no rule cleanly is ambiguous, not an invented category.

Always show configured and observed results separately. A mismatch can mean stale
configuration or work maintained elsewhere: ask instead of deciding which source
to overwrite. At workflow minimal, the configured stage is not advanced by normal
work; lag behind observed progress is expected and alone does not cause CONCERNS.
This exception does not excuse established critical gaps or a configured stage
claiming more progress than the evidence supports.
