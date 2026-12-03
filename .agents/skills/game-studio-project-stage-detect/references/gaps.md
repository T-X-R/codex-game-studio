# Interpret gaps and offer only relevant work

| Effective workflow | Required-gap interpretation |
| --- | --- |
| full | Surface missing required GDDs, Art Bible, UX specs and ADRs as well as missing concept/index, architecture and production artifacts appropriate to the stage |
| standard | Surface required GDDs for implemented systems and critical Foundation ADRs; Art Bible only for visually significant stories, non-core UX optional; assess other required stage artifacts without imposing the full bar |
| minimal | Brief and engine are the normal path. GDDs, Art Bible, UX, ADRs, epics, sprint plans, milestones and roadmap are not required gaps. Track actual stories against brief Build order. |

Resolve a system's workflow override with
`node .game-studio/run.cjs config get modes.workflow --system <system-stem> --json`
when judging that system. Do not turn one override into project-wide requirements.
For each real gap ask the useful question: is the work external, intentionally
omitted, still experimental, or should it be reconstructed? Record the answer; no
answer is not agreement to fabricate a missing artifact.

Focus recommendations without suppressing global evidence:
- programmer: architecture, actual code/test coverage and undocumented decisions;
- designer: GDD completeness, system dependencies and prototype knowledge;
- producer: real production progress, sprint context and roadmap;
- no role: holistic priority order.

Recommend actual installed workflows for the gaps found:
- Minimal and missing brief: with a known count of at least 10 source files,
  `$game-studio-reverse-document design <actual-code-root>`; below 10,
  `$game-studio-brainstorm`. If the source count could not run, keep that branch
  undecided instead of selecting brainstorm from a fabricated zero.
- Required concept with no index: `$game-studio-map-systems`; not for a normal
  minimal project that does not require an index.
- Required missing GDDs/undocumented implementation: `$game-studio-reverse-document`.
- Critical undocumented architecture: `$game-studio-architecture-decision`, or
  reverse-document architecture when existing code is the source of truth.
- Prototype knowledge needing a concept: reverse-document concept.
- Missing required sprint planning: `$game-studio-sprint-plan`; no sprint-plan
  recommendation merely because a minimal project has no sprint.
- Actual milestone health: `$game-studio-milestone-review`.

Check installed availability. Report a missing dependency by name rather than
claiming to run it. These are offers, not automatic handoffs, gates or mutations.
