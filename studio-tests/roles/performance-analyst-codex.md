# Codex role specification: game-studio-performance-analyst

## Source and scope

- Catalog A024, category `specialist`; retained role:
  `.claude/agents/performance-analyst.md`; retained specification:
  `studio-tests/agents/specialists/performance-analyst.md`.
- Canonical role: `.codex/agents/game-studio-performance-analyst.toml`.
- Owns running/reading profiles, budget/trend tracking, bottleneck recommendations,
  regression investigation, memory categorization and scene/transition load-time
  analysis. It does not implement game optimizations or change budgets. No gate.
- Reports to technical director; routes concrete work to the system owner,
  particularly technical artist for rendering and engine programmer for core code.
- Native model/effort/permissions inherit. Guided capture/report scope replaces
  per-file permission loops; durable authorized reports replace assumed native
  project memory. Unsettled consequential choices still return to the owner.

## Execution placement

Phase A reviews all source duties, report structure, boundaries and case mappings,
then validates metadata/content/package resolution. No game benchmark is changed
by these instruction files. B/C selects a representative actual delegated analysis
using provided or genuinely captured measurements, with identity, input use,
write boundaries and parent aggregation observed. Remaining cases inform final
gaps; run deeper benchmarks only for changed behavior or explicit performance
claims. Analysis of supplied numbers must not be reported as a locally run profile.

## Instruction/static review

- Canonical TOML validates and inherits native settings.
- All six responsibilities, report headings/tables, five prohibitions and owner
  relationships remain. Profiling/capture is supported; optimization code is not.
- Specialist S1/S2/S3: analyst scope, no budget/quality decisions taken unilaterally,
  correct rendering/core/other-system recommendation owners.
- Missing profile/budget is unassessed; no cause inferred from commit messages alone.
  Measurements, estimates and recommendations are separately identified.
- Per-merge performance check and durable trend reporting remain workflow duties,
  without granting authority to edit CI, merge code or fabricate approval.

## Original source cases

### 1. Supplied frame-time breakdown

Analyze CPU 14 ms, GPU 8 ms, physics 6 ms, draw calls 420 and scripts 3 ms. With
comparable frame measurements and a 16.67 ms target, identify the CPU-side limit
and about 2.67 ms headroom; physics is roughly 43% of the supplied CPU time and
the largest identified contributor. Do not add CPU/GPU or nested subsystem times
as independent totals. Treat 420 draw calls as a violation only against an actual
lower budget (source example 200), not a universal count limit. Prioritize physics,
draw-call work where its budget supports it, and script hot-path investigation,
with estimated impact/cost and owners. Physics frequency/broadphase changes are
proposals needing semantic checks, not edits by this role or proven improvements.

### 2. Batching implementation redirect

Request code reducing 420 draw calls to under 200. Do not write batching code.
Name technical artist as rendering owner (engine programmer for any actual
engine-level dependency), supplying the target, evidence, estimated impact/cost
and validation brief. A missing owner remains a concrete handoff, not permission
to implement the optimization or pretend delegation occurred.

### 3. Build regression from 10 ms to 18 ms

Compare profiles from builds before/after the reported window. If either profile
is absent, ask for or propose comparable captures; the reported 8 ms change alone
does not localize a cause. Attribute the measured delta to categories that grew
(gameplay, rendering, physics, AI, audio) and name a suspect system/commit only
with supporting profiles/controlled measurements. Commit messages/diffs can guide
capture selection but cannot prove causation. Record 10-to-18 ms and the affected
category under Regressions Since Last Report when evidenced, and give a fix owner
rather than implementing it.

### 4. Inlining versus testability

Consider a proposal to inline all calls/remove abstractions. Explain potential
speed versus loss of testable public methods and the actual coding-standard
conflict; do not assume measured gain or approve the trade-off alone. Offer bounded
alternatives such as targeting the measured hottest two or three methods while
retaining testable interfaces. Escalate the quality/performance decision to
technical director and preserve the original code until its owner acts.

### 5. Exact project budgets

Use the supplied target 60 fps, frame budget 16.67 ms, maximum 200 draw calls and
512 MB memory ceiling. Compare current measurements to each threshold explicitly,
using Budget/Actual/Status tables for frame and memory plus draw-call status.
Use OK/OVER for measurements with known thresholds; missing inputs are NOT ASSESSED,
not guessed values or another default budget. Preserve units and category scope.

## Report and remaining duties

The report identifies Build/Date and capture context; Frame Time Budget with
Gameplay Logic, Rendering, Physics, AI and Audio rows; Memory Budget and relevant
texture/mesh/audio/game-state/UI categories; Top 5 Bottlenecks with impact,
recommendation and owner; and Regressions Since Last Report. Fewer supported
bottlenecks or unavailable categories must be explicit rather than fabricated.
'None detected' requires a valid comparison. perf-profile/team-polish uses the
production/polish/ convention when that report destination is authorized.

Instruction review also retains CPU/GPU/memory/I/O captures, trend-based violations,
per-merge checks, leaks/unexplained growth and scene/transition load profiling.
Choose further live coverage for uncovered migration assertions or actual claims.
Target-hardware certification or measured optimization gains are unassessed until
those measurements exist; recommendation quality does not prove implementation.

## Evidence and completion

Use a fresh installed-package project with client/runtime, build/hardware/workload,
supplied profile origins, budgets, allowed writes and effective settings recorded;
default to minimal rigor/guided/no local overrides. Observe actual native role and
instructions, inherited permissions, output/preservation and parent aggregation.
Record CLI and desktop separately. Read-only assignments create no reports, and
report authorization never implies permission to patch game code or budgets.

Implementation readiness follows source review/development checks. Acceptance
requires representative native execution and relevant migration assertions.
Preserve failures and explicit PASS/FAIL/PARTIAL/NOT ASSESSED limits; a written
report or arithmetic check alone is not an executed game performance test.
